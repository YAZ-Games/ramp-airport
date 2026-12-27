function fit(force){
  // the board is laid out at real pixel size so labels stay readable; it only scales on very wide or very narrow screens
  const w=board.clientWidth||800,portrait=w<640,cl=(v,a,b)=>Math.round(Math.max(a,Math.min(b,v)));
  const maxH=innerHeight-(board.getBoundingClientRect().top+scrollY)-24-$('keys').offsetHeight-parseFloat(getComputedStyle(document.body).paddingBottom); // 24: the page's bottom padding; the key hints below the board; then the iPhone home bar (safe area)
  const H=portrait?cl(maxH,500,740):cl(maxH,480,600),W=portrait?cl(w,330,480):cl(w*Math.max(1,H/maxH),640,1000); // a landscape phone scales the board down to its height: more board units keep it wide
  if(force||!G||G.pt!==portrait||G.W!==W||G.H!==H){G=geo(S.L,portrait,W,H);if(S.mode==='play'||S.mode==='pause')S.log.push([S.tick,-1,+portrait,W,H])}
  const s=Math.min(w/W,maxH/H),cw=W*s,ch=H*s;
  cv.style.width=cw+'px';cv.style.height=ch+'px';
  const dpr=Math.min(2,devicePixelRatio||1);
  cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);scale=cv.width/G.W;
}

