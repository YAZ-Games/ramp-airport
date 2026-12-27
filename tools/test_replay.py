#!/usr/bin/env python3
"""Plays shifts in a real browser with a bot (at 8x speed, with a resize mid-shift, using market items), then checks that
replaying the recorded taps in Node gives exactly the same result, items left over included. Usage: python3 tools/test_replay.py"""
import json,pathlib,subprocess,threading,http.server,functools,pagebot
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
s=(root/'index.html').read_text()
s=pagebot.page(s)
srv=pathlib.Path('/tmp/replay-srv');srv.mkdir(exist_ok=True);(srv/'index.html').write_text(s)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(srv)))
threading.Thread(target=h.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{h.server_address[1]}/'
cases=[(10,77,(1280,800),.04),(0,11,(1280,800),0),(7,12345,(1280,800),0),(13,987654321,(390,844),0),(19,4242,(1280,800),0),(38,2026,(390,844),0),(7,555,(1280,800),0,True),(7,777,(1280,800),0,'race'),(4,31337,(390,844),0,'race'),(9,818,(820,1180),0)]
# 39 Chicago: pets, speed-ups and blizzards. (7,555) is bare (Meydan Okuma, Co-op); the race ones take faults sent by a rival as they come, Mardin (4) has none of its own; the last is a tablet turned on its side
full={k:2 for k in ['slow','long','fix','xray','life','ins','smart','brk']}
fails=won=used=smart=0
with sync_playwright() as p:
    br=p.chromium.launch()
    for li,seed,vp,noise,*bare in cases:
        bare=bare[0] if bare else False
        pg=br.new_page(viewport={'width':vp[0],'height':vp[1]});pg.goto(url);pg.wait_for_timeout(1500);pg.evaluate(f'window.NOISE={noise or 0.003}')
        inv=full if li and not bare else {}  # level 1 is the fixture for test_api.js, which expects a shift with no items
        pg.evaluate(f'T.go({li},{seed},{json.dumps(inv)},{json.dumps(bare)})')
        if bare=='race':pg.evaluate("setInterval(()=>{if(T.S.mode==='play'){T.S.log.push([T.S.tick,-3]);T.S.pend++}},600)")  # what the game does with a rival's {e:'f'}
        pg.wait_for_timeout(2500)
        pg.set_viewport_size({'width':vp[1],'height':vp[0]} if vp[0]==820 else {'width':vp[0]-200 if vp[0]>900 else vp[0]+60,'height':vp[1]-100})  # layout changes mid-shift
        pg.wait_for_function("T.S.mode!=='play'",timeout=240000)
        got=pg.evaluate("({mode:T.S.mode,score:T.S.score,stars:T.S.stars,log:T.S.log,have:T.S.have,used:T.S.used})")
        out=json.loads(subprocess.run(['node','-e',f"const s=require('{root}/parts/sim.js');console.log(JSON.stringify(s.replay({li},{seed},JSON.parse(require('fs').readFileSync(0,'utf8')),{json.dumps(inv)},{json.dumps(bare)})))"],input=json.dumps(got['log']),capture_output=True,text=True,check=True).stdout)
        lays=sum(1 for e in got['log'] if e[1]==-1)
        ok=out and out['done']==(got['mode']=='done') and out['score']==got['score'] and out['stars']==got['stars'] and out['have']==got['have'] and out['used']==got['used'] and not (bare and any(got['have'].values()))
        smart+=sum(1 for e in got['log'] if e[1]==-2 and e[2]=='smart' and len(e)==4)
        won+=sum(got['have'].values())+got['used']-sum(inv.values());used+=got['used']
        if bare=='race':ok=ok and sum(1 for e in got['log'] if e[1]==-3)>3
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
