// Shared by the score endpoints. Files starting with _ are not routes on Vercel.
const crypto=require('crypto'),postgres=require('postgres');
// keys the IP digests for the limits: without it a digest of an IPv4 address could be reversed by trying them all
const SALT=process.env.RATE_LIMIT_SALT;
if(!SALT)throw new Error('RATE_LIMIT_SALT is not set: add it to the environment (Vercel: Production and Preview)');
const url=new URL(process.env.POSTGRES_URL);
url.search=''; // Supabase's pooled URL carries options postgres.js would pass on as server settings
const sql=postgres(url.href,{prepare:false,max:1,onnotice:()=>{},ssl:url.hostname==='localhost'?false:'require'});

const SCHEMA=`
create table if not exists players(id bigserial primary key,name text not null,token text not null unique,created_at timestamptz not null default now());
create unique index if not exists players_name on players(lower(name));
create table if not exists runs(id uuid primary key default gen_random_uuid(),player bigint not null references players,level int not null,seed bigint not null,started_at timestamptz not null default now(),done_at timestamptz,score int);
create index if not exists runs_player on runs(player,started_at);
create table if not exists best(player bigint not null references players,level int not null,score int not null,stars int not null,primary key(player,level));
alter table players add column if not exists prim int not null default 0;
alter table players add column if not exists inv jsonb not null default '{}';
create table if not exists challenges(code text primary key,level int not null,seed bigint not null,player bigint not null references players,log jsonb not null,created_at timestamptz not null default now());
create table if not exists chruns(id uuid primary key default gen_random_uuid(),code text references challenges,level int not null,seed bigint not null,started_at timestamptz not null default now(),done_at timestamptz);
create table if not exists chscores(code text not null references challenges,player bigint not null references players,score int not null,primary key(code,player));
alter table runs add column if not exists pack boolean not null default false;
alter table best add column if not exists pack boolean not null default false;
create table if not exists moves(code text primary key,player bigint not null references players,exp timestamptz not null);
alter table players enable row level security;alter table runs enable row level security;alter table best enable row level security;alter table moves enable row level security;
alter table challenges enable row level security;alter table chruns enable row level security;alter table chscores enable row level security;
create table if not exists rooms(code text primary key,mode text not null,level int not null,host bigint references players,guest bigint references players,joined boolean not null default false,created_at timestamptz not null default now());
create table if not exists rruns(id uuid primary key default gen_random_uuid(),code text not null references rooms,side int not null,level int not null,seed bigint not null,started_at timestamptz not null default now(),done_at timestamptz,score int,done boolean);
create table if not exists cobest(a bigint not null references players,b bigint not null references players,level int not null,score int not null,primary key(a,b,level));
alter table rooms enable row level security;alter table rruns enable row level security;alter table cobest enable row level security;
alter table rooms add column if not exists who text;alter table rooms add column if not exists prev text;alter table rooms add column if not exists rematch int not null default 0;
create unique index if not exists rooms_prev on rooms(prev);create index if not exists rooms_who on rooms(who,created_at);
alter table chruns add column if not exists who text;alter table chruns add column if not exists prev text;create index if not exists chruns_who on chruns(who,started_at);
alter table challenges add column if not exists prev text;alter table challenges add column if not exists rematch int not null default 0;
alter table chscores add column if not exists at timestamptz not null default now();
alter table challenges add column if not exists who text;create index if not exists challenges_who on challenges(who,created_at);`;
// rooms, rruns: Faz 5's rooms and their shifts (side 0 is the host); rooms.level is a co-op room's next airport. cobest: a co-op pair's best per airport.
// runs.pack: a seed handed out ahead for a shift played offline (flight pack); best.pack: that best score came from one. moves: name transfer codes.
// who (rooms, chruns, challenges): who opened it, for the limits in _limits.js. prev: the room or challenge this one is a rematch of; rematch: how many in a row.
// chscores.at: the player's last finish there, which starts the rematch window.
// RLS on with no policies: Supabase's public API keys can't read or write these tables; only this server can.
let ready=null;
const db=()=>ready??=sql.unsafe(SCHEMA).then(()=>sql,e=>{ready=null;throw e});

const hash=t=>crypto.createHash('sha256').update(t).digest('hex');
// the browser keeps the token; the database only has its hash
const player=async(sql,token)=>typeof token==='string'&&/^[0-9a-f]{64}$/.test(token)?(await sql`select id,name,prim,inv from players where token=${hash(token)}`)[0]:null;

// a person for the limits: their player id, or without a name their IP (only its HMAC is kept, for 7 days). Vercel sets x-forwarded-for itself.
const ipKey=ip=>'ip:'+crypto.createHmac('sha256',SALT).update(ip).digest('hex');
const who=(req,p)=>p?'p'+p.id:ipKey(String(req.headers['x-forwarded-for']||'').split(',')[0].trim()||req.socket&&req.socket.remoteAddress||'');
// IP digests go after 7 days; the longest limit window is a day. Run with every opening, so no scheduled job is needed.
const sweep=sql=>Promise.all(['rooms','chruns','challenges'].map(t=>sql`update ${sql(t)} set who=null where who like 'ip:%' and ${sql(t==='chruns'?'started_at':'created_at')}<now()-interval '7 days'`));
// seconds until one more is allowed, 0 if it is now. rules: [count, seconds, extra condition]; at most count rows of this person in the last seconds.
// shortcut: two requests at the same instant can both pass, fine for a limit against spam; use an advisory lock if it ever matters
async function wait(sql,table,time,person,rules){
  await sweep(sql);let w=0;
  for(const[n,s,more=sql``]of rules){
    const[r]=await sql`select extract(epoch from ${sql(time)}+${s}::int*interval '1 second'-now())::float8 w from ${sql(table)}
      where who=${person} and prev is null ${more} and ${sql(time)}>now()-${s}::int*interval '1 second' order by ${sql(time)} desc offset ${n-1} limit 1`;
    if(r)w=Math.max(w,Math.ceil(r.w));
  }
  return w;
}
const busy=(res,w)=>{res.setHeader('Retry-After',String(w));return{status:429,error:'busy',wait:w}};

// fn returns the JSON reply; {status, error} for a refusal. The iOS app's page (capacitor://localhost) may call from its own origin; nothing else may.
const APP='capacitor://localhost';
const api=fn=>async(req,res)=>{
  res.setHeader('Vary','Origin');
  if(req.headers&&req.headers.origin===APP){res.setHeader('Access-Control-Allow-Origin',APP);res.setHeader('Access-Control-Allow-Headers','content-type')}
  if(req.method==='OPTIONS')return res.status(204).end();
  try{const out=await fn(req.body||{},await db(),req,res);res.status(out.status||200).json(out)}
  catch(e){console.error(e);res.status(500).json({status:500,error:'server'})}
};
module.exports={api,player,hash,sql,who,wait,busy,ipKey};
