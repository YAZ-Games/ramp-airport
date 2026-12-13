// Local server: the game plus the /api functions, the way Vercel serves them. node tools/dev.js [port]
// Needs POSTGRES_URL (default postgres://postgres:pw@localhost/ramp).
process.env.POSTGRES_URL??='postgres://postgres:pw@localhost/ramp';
process.env.RATE_LIMIT_SALT??='dev'; // only for local runs; Vercel has its own
const http=require('http'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
http.createServer((req,res)=>{
  const u=new URL(req.url,'http://x'),m=u.pathname.match(/^\/api\/(\w+)$/);
  if(!m){const f=path.join(root,u.pathname==='/'?'index.html':path.normalize(u.pathname));
    return fs.readFile(f,(e,d)=>{res.writeHead(e||!f.startsWith(root)?404:200);res.end(e?'':d)})}
  let body='';req.on('data',c=>body+=c);req.on('end',()=>{
    Object.assign(req,{body:body?JSON.parse(body):{},query:Object.fromEntries(u.searchParams)});
    res.status=c=>(res.statusCode=c,res);res.json=o=>{res.setHeader('content-type','application/json');res.end(JSON.stringify(o))};
    require(path.join(root,'api',m[1]+'.js'))(req,res);
  });
}).listen(+process.argv[2]||3000,()=>console.log('http://localhost:'+(+process.argv[2]||3000)));
