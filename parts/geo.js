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
  document.documentElement.style.overflow=ch>0?'hidden':''; // it all fits: the page holds still. A window too short for the board still scrolls
  const dpr=Math.min(2,devicePixelRatio||1);
  cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);scale=cv.width/G.W;
}

