#!/usr/bin/env python3
"""Offline play end to end in a real browser, against tools/dev.js and a local Postgres: a shift in airplane mode plays a flight-pack
seed and waits with ✈, goes to the leaderboard and loses the ✈ once the network is back, and is never counted twice. Also: seeds that are someone
else's, used or expired are refused, CORS lets only the iOS app's origin in, and deleting and moving a name work from Settings.
Usage: python3 tools/test_offline.py (POSTGRES_URL defaults to postgres://postgres:pw@localhost/ramp)"""
import json,os,pathlib,socket,subprocess,time,urllib.request,pagebot
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
db=os.environ.setdefault('POSTGRES_URL','postgres://postgres:pw@localhost/ramp')
def psql(q):subprocess.run(['psql',db,'-qc',q],check=True,capture_output=True)
page=pagebot.rep(pagebot.page((root/'index.html').read_text()),'window.T={S,','window.T={S,FL:()=>FL,t,hop,intro,goHome,lbCard,total,')
with socket.socket() as s:s.bind(('127.0.0.1',0));port=s.getsockname()[1]
srv=subprocess.Popen(['node','tools/dev.js',str(port)],cwd=root,stdout=subprocess.DEVNULL)
url=f'http://localhost:{port}/'
for _ in range(50):
    try:urllib.request.urlopen(url+'api/top');break
    except Exception:time.sleep(.2)
def api(path,body=None,origin=None,method=None):
    r=urllib.request.Request(url+'api/'+path,data=None if body is None else json.dumps(body).encode(),method=method,headers={'content-type':'application/json',**({'origin':origin} if origin else {})})
    try:
        with urllib.request.urlopen(r) as f:return f.status,dict(f.headers),json.loads(f.read() or b'null')
    except urllib.error.HTTPError as e:return e.code,dict(e.headers),json.loads(e.read() or b'null')
tag=str(int(time.time()))[-6:]
try:
    with sync_playwright() as p:
        br=p.chromium.launch()
        def device():
            ctx=br.new_context(viewport={'width':390,'height':844})
            pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.route(url,lambda r:r.fulfill(body=page,content_type='text/html'))
            pg.add_locator_handler(pg.locator('#card [data-act=giftGo]'),lambda b:pg.locator('#card [data-act=home]').click())  # the daily gift opens over the home screen when docs/gunluk.sql has run
            pg.goto(url);pg.wait_for_timeout(1600);return ctx,pg,errs
        def claim(pg,name):
            pg.fill('.hin',name);pg.click('[data-act=claim]')
            pg.wait_for_function("T.FL().pack.length===6",timeout=10000)
            return pg.evaluate("JSON.parse(localStorage.getItem('ramp-airport-player'))")
        fl=lambda pg:pg.evaluate("T.FL()")
        def career(pg):pg.click('[data-act=modes]');pg.click('#hNav [data-lv]');pg.wait_for_function("T.S.mode==='play'",timeout=10000)

        # 1. airplane mode: the shift plays the flight pack's next seed and its record waits on the phone
        ctx,pg,errs=device();name='fly'+tag;me=claim(pg,name)
        psql(f"update runs set started_at=now()-interval '10 minutes' where pack and player=(select id from players where name='{name}')")  # the pack came earlier than this 8x shift
        ctx.set_offline(True)
        career(pg)
        f=fl(pg);seed=pg.evaluate("T.S.fly")
        assert seed and seed['level']==0 and f['burn']==[seed['run']] and len([s for s in f['pack'] if s['level']==0])==2,f
        assert pg.inner_text('#ban') not in pg.evaluate("[T.t('noSeed'),T.t('noName')]"),'a pack shift is ranked, so it shows the tip'
        pg.wait_for_function("T.S.mode==='done'",timeout=60000);pg.wait_for_timeout(300)
        f=fl(pg);assert len(f['q'])==1 and f['q'][0]['run']==seed['run'] and f['burn']==[],f
        assert pg.inner_text('#net')==pg.evaluate("T.t('flyWait')"),pg.inner_text('#net')
        assert api(f'top?me={name}')[2]['me'] is None,'nothing reached the server yet'
        pg.evaluate("T.hop(T.lbCard)");pg.wait_for_selector('#lbl li.me',timeout=10000)
        mine=pg.evaluate("T.total()");assert pg.inner_text('#lbl li.me').split('\n')==[name+' ✈',str(mine)] and mine>0,pg.inner_text('#lbl')
        assert pg.evaluate("T.t('lbFly')") in pg.inner_text('#card')
        print('ok  offline shift played on a pack seed, record waits, ✈ on the leaderboard')

        # 2. back online: the record is sent and ranked, the open leaderboard drops the ✈, and the same record can't be counted again
        ctx.set_offline(False)
        pg.wait_for_function("T.FL().q.length===0",timeout=10000)
        top=api(f'top?me={name}')[2];row=[r for r in top['top'] if r['name']==name][0]
        assert top['me']['total']==row['total']==mine,top
        q=f['q'][0];code,_,again=api('finish',{'token':me['token'],'run':q['run'],'log':q['log']})
        assert code==404 and api(f'top?me={name}')[2]['me']['total']==row['total'],'sent twice, counted once'
        pg.wait_for_selector('#lbl li.me',timeout=10000)
        assert pg.inner_text('#lbl li.me span').endswith(name) and '✈' not in pg.inner_text('#card'),pg.inner_text('#card')
        print('ok  sent when back online, ✈ gone from the open leaderboard, not counted twice')

        # 3. seeds that are another player's, already used or expired are refused
        _,_,other=api('claim',{'name':'oth'+tag})
        spare=[s for s in fl(pg)['pack'] if s['level']==1]
        assert api('finish',{'token':other['token'],'run':spare[0]['run'],'log':q['log']})[0]==404,"another player's seed"
        assert api('finish',{'token':me['token'],'run':q['run'],'log':q['log']})[0]==404,'a used seed'
        psql(f"update runs set started_at=now()-interval '8 days' where id='{spare[1]['run']}'")
        assert api('finish',{'token':me['token'],'run':spare[1]['run'],'log':q['log']})[0]==404,'an expired seed'
        print('ok  other, used and expired seeds refused')

        # 4. no seed left offline, or no name: the shift plays but says it won't be ranked
        pg.goto(url);pg.wait_for_timeout(1600);ctx.set_offline(True);pg.evaluate("T.FL().pack=[]")
        career(pg)
        assert pg.inner_text('#ban')==pg.evaluate("T.t('noSeed')") and not pg.evaluate("T.S.fly"),pg.inner_text('#ban')
        c2,p2,e2=device();p2.click('[data-act=anon]');p2.wait_for_timeout(500);career(p2)
        assert p2.inner_text('#ban')==p2.evaluate("T.t('noName')"),p2.inner_text('#ban');c2.close()
        print('ok  unranked shifts say so at the start')

        # 4b. offline, Challenge and the rooms say they need the internet at their door; Local Co-op still plays
        pg.evaluate("T.hop(T.goHome)");pg.click('[data-act=modes]');pg.click('[data-act=chal]')  # the way the menu goes home: it ends the shift, which would otherwise finish on top of the next cards
        pg.wait_for_function("document.getElementById('card').innerText.includes(T.t('chNet'))",timeout=5000)
        for m in ('race','coopNet'):
            pg.evaluate("T.hop(T.intro)");pg.click('[data-act=modes]');pg.click(f'[data-act={m}]')
            pg.wait_for_function("document.getElementById('card').innerText.includes(T.t('rmNet'))",timeout=5000)
            assert pg.locator('#card p').count()==1,'one line'
        pg.evaluate("T.hop(T.intro)");pg.click('[data-act=modes]');pg.click('[data-act=coop]');pg.click('[data-co="3"]');pg.click('[data-act=coGo]')
        pg.wait_for_function("T.S.mode==='play'&&T.S.li===3",timeout=10000);ctx.set_offline(False)
        print('ok  offline: Challenge and the rooms say they need the internet, Local Co-op plays from the airport picked')

        # 5. CORS: the app's origin gets in, another origin's page is blocked by the browser
        code,h,_=api('top',origin='capacitor://localhost');assert h.get('Access-Control-Allow-Origin')=='capacitor://localhost',h
        code,h,_=api('finish',origin='capacitor://localhost',method='OPTIONS');assert code==204 and h.get('Access-Control-Allow-Headers')=='content-type',h
        code,h,_=api('top',origin='https://example.com');assert 'Access-Control-Allow-Origin' not in h,h
        blocked=pg.evaluate(f"fetch('http://127.0.0.1:{port}/api/top').then(()=>'passed',()=>'blocked')")
        assert blocked=='blocked',blocked
        print('ok  CORS: capacitor://localhost allowed, other origins blocked')

        # 6. deleting the name from Settings frees it
        pg.goto(url);pg.wait_for_timeout(1600)
        pg.click('[data-act=settings]');pg.wait_for_timeout(400);pg.click('[data-act=del]');pg.wait_for_timeout(500)
        pg.click('[data-act=delGo]');pg.wait_for_function("!localStorage.getItem('ramp-airport-player')",timeout=10000)
        pg.wait_for_function("document.getElementById('card').innerText.includes(T.t('delDone'))",timeout=5000)
        assert api('shop',{'token':me['token']})[0]==401 and api('claim',{'name':name})[0]==200,'gone, and the name is free'
        print('ok  delete from Settings')

        # 7. moving the name: a code on the old device, typed on the new one; the old key stops working
        c3,p3,e3=device();old=claim(p3,'mov'+tag)
        p3.click('[data-act=settings]');p3.wait_for_timeout(400);p3.click('[data-act=move]')
        p3.wait_for_selector('.code',timeout=10000);mcode=p3.inner_text('.code')
        c4,p4,e4=device();p4.click('[data-act=code]');p4.wait_for_selector('#mc')
        p4.fill('#mc',mcode.lower());p4.click('[data-act=codeGo]')
        p4.wait_for_function("JSON.parse(localStorage.getItem('ramp-airport-player')||'null')?.name==='mov"+tag+"'",timeout=10000)
        new=p4.evaluate("JSON.parse(localStorage.getItem('ramp-airport-player'))")
        assert new['token']!=old['token'] and api('shop',{'token':old['token']})[0]==401 and api('shop',{'token':new['token']})[0]==200
        p3.evaluate("dispatchEvent(new Event('online'))")
        p3.wait_for_function("!localStorage.getItem('ramp-airport-player')",timeout=10000)  # the old device lets go on its next call
        print('ok  move with a code')
        for e in (errs,e3,e4):assert not e,e
        br.close()
finally:srv.terminate()
print('offline ok')
