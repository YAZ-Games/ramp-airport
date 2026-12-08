function geo(L,pt,W=pt?480:1000,H=pt?740:600){
  const D0=.345,PS=.16,DL=pt||W<800?.8:.83,main=pt?H-24:W-28,cross=pt?W-24:H-36;
  const map=pt?(p,b)=>[12+b*cross,12+p*main]:(p,b)=>[14+p*main,18+b*cross];
  const cnt=t=>Array.isArray(t)?cnt(t[0])+cnt(t[1]):1,dep=t=>Array.isArray(t)?1+Math.max(dep(t[0]),dep(t[1])):0;
  const NL=cnt(L.tree),MD=dep(L.tree),nd=[],leaves=[],sw=[];
  const walk=(t,d,par)=>{
    const i=nd.length,o={par,kids:null,leaf:-1,dist:0};nd.push(o);
    if(Array.isArray(t)){sw.push(i);o.p=D0+(DL-D0)*d/MD;o.kids=[walk(t[0],d+1,i),walk(t[1],d+1,i)];o.b=(nd[o.kids[0]].b+nd[o.kids[1]].b)/2}
    else{o.leaf=leaves.length;o.p=DL;o.b=(leaves.length+.5)/NL;leaves.push(i)}
    return i};
  walk(L.tree,0,-1);
  const poly=q=>{const pts=q.map(c=>map(c[0],c[1])),seg=[];let len=0;for(let k=1;k<pts.length;k++){const s=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);seg.push(s);len+=s}return{pts,seg,len}};
  nd.forEach((o,i)=>{[o.x,o.y]=map(o.p,o.b);if(i){const p=nd[o.par];o.edge=poly([[p.p,p.b],[p.p,o.b],[o.p,o.b]]);o.dist=p.dist+o.edge.len}});
  sw.sort((a,b)=>nd[a].p-nd[b].p||nd[a].b-nd[b].b);
  const rb=nd[0].b,desks=Array.from({length:L.desks},(_,i)=>{const b=rb+(i-(L.desks-1)/2)*.2;return poly([[.035,b],[.09,b],[.09,rb],[D0,rb]])});
  const deskMax=Math.max(...desks.map(e=>e.len));
  return{W,H,pt,nd,leaves,sw,desks,deskMax,scan:map(PS,rb),scanD:(D0-PS)*main+(pt?24:32),maxPath:deskMax+Math.max(...leaves.map(i=>nd[i].dist)),sp:cross/NL,belt:pt?18:22,sr:pt?15:18,bw:pt?34:40,bh:pt?22:26};
}

function fit(force){
  // the board is laid out at real pixel size so labels stay readable; it only scales on very wide or very narrow screens
  const w=board.clientWidth||800,portrait=w<640,cl=(v,a,b)=>Math.round(Math.max(a,Math.min(b,v)));
  const maxH=innerHeight-(board.getBoundingClientRect().top+scrollY)-10;
  const W=portrait?cl(w,330,480):cl(w,640,1000),H=portrait?cl(maxH,500,740):cl(maxH,480,600);
  if(force||!G||G.pt!==portrait||G.W!==W||G.H!==H)G=geo(S.L,portrait,W,H);
  const s=w<W?w/W:Math.max(1,Math.min(w/W,maxH/H)),cw=W*s,ch=H*s;
  cv.style.width=cw+'px';cv.style.height=ch+'px';
  const dpr=Math.min(2,devicePixelRatio||1);
  cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);scale=cv.width/G.W;
}

