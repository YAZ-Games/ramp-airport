// POST {name} -> {name, token}. The first to take a name keeps it; the token is the only key to it.
const crypto=require('crypto'),{api,hash}=require('./_db');
// Names are public on the boards (App Store rule 1.2). Folds Turkish letters and look-alike digits, then checks words.
// shortcut: a short fixed list, widen it when players report names.
const PART=['orospu','amcik','amcuk','yarrak','yarak','siktir','sikis','sikerim','pezevenk','gavat','kahpe','ibne','pust','fuck','nigger','nigga','faggot','cunt','whore','bitch','pussy','penis','vagina','hitler'];
const WORD=new Set(['sik','sex','amk','aq','oc','ass','dick','cock','slut','porn','porno','rape','nazi','nazis','neonazi']);
const one=x=>x.replace(/(.)\1+/g,'$1'),PARTS=PART.map(one),WORDS=new Set([...WORD].map(one));
const fold=s=>one(s.toLocaleLowerCase('tr').replace(/[ıİ]/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c')
  .replace(/[013457@$]/g,c=>({0:'o',1:'i',3:'e',4:'a',5:'s',7:'t','@':'a','$':'s'})[c]));
// a part made only of digits is a number, not a disguised word: Ahmet_45 must not read as "as"
const rude=name=>{const w=name.split(/[_.-]+/).filter(x=>!/^\d+$/.test(x)).map(fold),all=w.join('');return PARTS.some(x=>all.includes(x))||w.some(x=>WORDS.has(x))||WORDS.has(all)};
module.exports=api(async({name},sql)=>{
  name=typeof name==='string'?name.trim():'';
  if(!/^[\p{L}\p{N}_.-]{3,16}$/u.test(name))return{status:400,error:'name'};
  if(rude(name))return{status:400,error:'rude'};
  const token=crypto.randomBytes(32).toString('hex');
  const[p]=await sql`insert into players(name,token) values(${name},${hash(token)}) on conflict do nothing returning name`;
  return p?{name:p.name,token}:{status:409,error:'taken'};
});
