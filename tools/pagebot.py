"""The game page with a bot that plays at 8x speed, for the browser tests (a Co-op Bulut guest follows at 8x too). window.T exposes the state and a way to start a shift."""
bot="""const bot=()=>{
  if(Math.random()<.003){const k=Math.random()<.3?'smart':ITEMS[Math.random()*ITEMS.length|0][0];if(S.have[k]>0)useItem(k)}  // smart arms, the bot's next tap picks the switch
  if(S.flt&&S.flt.r<0)return toggle(S.flt.n);
  if(Math.random()<(window.NOISE||.003))return toggle(G.sw[Math.random()*G.sw.length|0]);
  const near={};for(const b of S.bags){if(b.hold>0||!G.nd[b.node].kids)continue;if(!near[b.node]||b.t>near[b.node].t)near[b.node]=b}
  for(const n in near){const b=near[n],w=want(b),k=w?S.sinks.findIndex(g=>g.sp===w):b.f.k;let m=G.leaves[k];
    while(m>0&&G.nd[m].par!=n)m=G.nd[m].par;if(m>0&&G.nd[n].kids.indexOf(m)!==S.sw[n])toggle(+n)}};"""
def rep(s,a,b):
    assert s.count(a)==1,a;return s.replace(a,b)
def page(s):
    s=rep(s,"for(acc+=dt;acc>=DT&&run();acc-=DT)step(DT);","for(acc+=dt*8;acc>=DT&&run();acc-=DT){if(S.mode==='play')bot();step(DT)}")
    s=rep(s,"follow(dt);else","{if(S.mode==='play')bot();follow(dt*8)}else")
    s=rep(s,"let acc=0;",bot+"let acc=0;")
    return rep(s,"const ro=new ResizeObserver","window.T={S,dur,go:(i,seed,inv,bare)=>{S.li=i;launch(LV[i],seed,inv,bare)}};const ro=new ResizeObserver")
