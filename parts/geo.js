function fit(force){
  // the board is laid out at real pixel size so labels stay readable; it only scales on very wide or very narrow screens
  const w=board.clientWidth||800,cl=(v,a,b)=>Math.round(Math.max(a,Math.min(b,v)));
  const maxH=innerHeight-(board.getBoundingClientRect().top+scrollY)-24-$('keys').offsetHeight-parseFloat(getComputedStyle(document.body).paddingBottom); // 24: the page's bottom padding; the key hints below the board; then the iPhone home bar (safe area)
  const portrait=w<640||maxH>w; // a phone, or a tablet held upright
  // the board takes the shape of the space it has: more board units on a short phone, fewer and larger ones on a tablet
  const pw=cl(w,330,480),H=portrait?cl(maxH*Math.min(1,pw/w),500,740):cl(maxH,480,600),W=portrait?pw:cl(w*H/maxH,640,1000);
  if(force||!G||G.pt!==portrait||G.W!==W||G.H!==H){G=geo(S.L,portrait,W,H);if(S.mode==='play'||S.mode==='pause')S.log.push([S.tick,-1,+portrait,W,H])}
  const s=Math.min(w/W,maxH/H),cw=W*s,ch=H*s;
  cv.style.width=cw+'px';cv.style.height=ch+'px';
  const dpr=Math.min(2,devicePixelRatio||1);
  cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);scale=cv.width/G.W;
}
// where the countdown tag waits, in board units: the empty corner between the desks, the X-ray and the first switch.
// Every cart, switch and belt has to stay in sight while it counts (Furkan); tools/test_levels.js checks all airports
function countAt(g){
  const m=g.desks[0].pts[2],n=g.nd[0],[sx,sy]=g.scan;
  // portrait: the wider side of the X-ray. landscape: above it, a landscape phone's message floats over the foot of the board
  const[x0,x1]=!g.pt?[m[0]+17,n.x-17]:sx>g.W/2?[12,sx-54]:[sx+54,g.W-12],[y0,y1]=g.pt?[m[1]+15,n.y-20]:[12,sy-43];
  return{x:(x0+x1)/2,y:(y0+y1)/2,h:Math.min(y1-y0,(x1-x0)*3)};
}
