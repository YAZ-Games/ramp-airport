#!/usr/bin/env python3
"""Plays shifts in a real browser with a bot (at 8x speed, with a resize mid-shift, using market items), then checks that
replaying the recorded taps in Node gives exactly the same result, items left over included. Usage: python3 tools/test_replay.py"""
import json,pathlib,subprocess,threading,http.server,functools
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
s=(root/'index.html').read_text()
def rep(s,a,b):
    assert s.count(a)==1,a;return s.replace(a,b)
bot="""const bot=()=>{
  if(Math.random()<.003){const k=Math.random()<.3?'smart':ITEMS[Math.random()*ITEMS.length|0][0];if(S.have[k]>0)useItem(k)}  // smart arms, the bot's next tap picks the switch
  if(S.flt&&S.flt.r<0)return toggle(S.flt.n);
  if(Math.random()<(window.NOISE||.003))return toggle(G.sw[Math.random()*G.sw.length|0]);
  const near={};for(const b of S.bags){if(b.hold>0||!G.nd[b.node].kids)continue;if(!near[b.node]||b.t>near[b.node].t)near[b.node]=b}
  for(const n in near){const b=near[n],w=want(b),k=w?S.sinks.findIndex(g=>g.sp===w):b.f.k;let m=G.leaves[k];
    while(m>0&&G.nd[m].par!=n)m=G.nd[m].par;if(m>0&&G.nd[n].kids.indexOf(m)!==S.sw[n])toggle(+n)}};"""
s=rep(s,"for(acc+=dt;acc>=DT&&run();acc-=DT)step(DT);","for(acc+=dt*8;acc>=DT&&run();acc-=DT){if(S.mode==='play')bot();step(DT)}")
s=rep(s,"let acc=0;",bot+"let acc=0;")
s=rep(s,"const ro=new ResizeObserver","window.T={S,go:(i,seed,inv)=>{S.li=i;launch(LV[i],seed,inv)}};const ro=new ResizeObserver")
srv=pathlib.Path('/tmp/replay-srv');srv.mkdir(exist_ok=True);(srv/'index.html').write_text(s)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(srv)))
threading.Thread(target=h.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{h.server_address[1]}/'
cases=[(10,77,(1280,800),.04),(0,11,(1280,800),0),(7,12345,(1280,800),0),(13,987654321,(390,844),0),(19,4242,(1280,800),0),(38,2026,(390,844),0)]  # 39 Chicago: pets, speed-ups and blizzards
full={k:2 for k in ['slow','long','fix','xray','life','ins','smart','brk']}
fails=won=used=smart=0
with sync_playwright() as p:
    br=p.chromium.launch()
    for li,seed,vp,noise in cases:
        pg=br.new_page(viewport={'width':vp[0],'height':vp[1]});pg.goto(url);pg.wait_for_timeout(1500);pg.evaluate(f'window.NOISE={noise or 0.003}')
        inv=full if li else {}  # level 1 is the fixture for test_api.js, which expects a shift with no items
        pg.evaluate(f'T.go({li},{seed},{json.dumps(inv)})');pg.wait_for_timeout(2500)
        pg.set_viewport_size({'width':vp[0]-200 if vp[0]>900 else vp[0]+60,'height':vp[1]-100})  # layout changes mid-shift
        pg.wait_for_function("T.S.mode!=='play'",timeout=240000)
        got=pg.evaluate("({mode:T.S.mode,score:T.S.score,stars:T.S.stars,log:T.S.log,have:T.S.have,used:T.S.used})")
        out=json.loads(subprocess.run(['node','-e',f"const s=require('{root}/parts/sim.js');console.log(JSON.stringify(s.replay({li},{seed},JSON.parse(require('fs').readFileSync(0,'utf8')),{json.dumps(inv)})))"],input=json.dumps(got['log']),capture_output=True,text=True,check=True).stdout)
        lays=sum(1 for e in got['log'] if e[1]==-1)
        ok=out and out['done']==(got['mode']=='done') and out['score']==got['score'] and out['stars']==got['stars'] and out['have']==got['have'] and out['used']==got['used']
        smart+=sum(1 for e in got['log'] if e[1]==-2 and e[2]=='smart' and len(e)==4)
        won+=sum(got['have'].values())+got['used']-sum(inv.values());used+=got['used']
        print('OK ' if ok else 'FAIL',f"level {li+1}: browser {got['mode']} {got['score']} pts {got['stars']}*, replay {out}, {len(got['log'])} events, {lays} layouts")
        fails+=not ok;pg.close()
        if li==0:(root/'tools'/'fixture_run.json').write_text(json.dumps({'li':li,'seed':seed,'log':got['log'],'score':got['score'],'stars':got['stars'],'secs':out['secs']}))  # used by test_api.js
        if li==19:  # tampering: the score always follows from the taps, so dropping them or tapping a missing switch can't keep it
            bad=[e for e in got['log'] if e[1]<0]
            for log in (bad,got['log']+[[got['log'][-1][0],999]],got['log']+[[got['log'][-1][0],-2,'smart',999]]):
                r=subprocess.run(['node','-e',f"const s=require('{root}/parts/sim.js');console.log(JSON.stringify(s.replay({li},{seed},JSON.parse(require('fs').readFileSync(0,'utf8')),{json.dumps(inv)})))"],input=json.dumps(log),capture_output=True,text=True).stdout.strip()
                print('  tampered log ->',r);fails+=r==json.dumps(out,separators=(',',':'))
    br.close()
assert fails==0,f'{fails} replay mismatches'
assert won and used and smart,f'no surprise pack won ({won}), no item used ({used}) or no smart switch picked ({smart})'
print(f'{used} items used ({smart} smart switches), {won} surprise units won')
print('all replays match')
