#!/usr/bin/env python3
"""Plays the multiplayer modes in a real browser against the local API (tools/dev.js and Postgres), with the bot at 8x speed.
A player without a name makes a challenge and names themself after the shift; a second player opens the link, sees the
ghost's score and joins the board. The two then race in a private room and play Co-op Bulut in a public one, over the real
Supabase Realtime (the browser goes through HTTPS_PROXY when it is set). Local co-op takes turns and ends when a player
loses all lives. Usage: python3 tools/test_modes.py"""
import json,os,pathlib,re,subprocess,time,urllib.request,pagebot
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
DB=os.environ.get('POSTGRES_URL','postgres://postgres:pw@localhost/ramp')
# every chute delivery as [airport, tick, score, lives]: a Co-op Bulut guest's list must be the start of the host's
html=pagebot.rep(pagebot.page((root/'index.html').read_text()),"deliver:(b,k,p,f)=>{","deliver:(b,k,p,f)=>{(window.TR=window.TR||[]).push([S.li,S.tick,S.score,S.lives]);")
srv=subprocess.Popen(['node',str(root/'tools/dev.js'),'3917'],env={**os.environ,'POSTGRES_URL':DB},stdout=subprocess.DEVNULL)
url='http://localhost:3917/'
for _ in range(50):
    try:urllib.request.urlopen(url);break
    except Exception:time.sleep(.1)
tag=str(int(time.time()))[-6:]

def context(br):
    c=br.new_context(viewport={'width':1280,'height':800},locale='tr-TR')
    c.route(re.compile(r'^http://localhost:3917/(\?.*)?$'),lambda r:r.fulfill(body=html,content_type='text/html'))
    def api(r):  # the bot plays at 8x, faster than the server allows: move the run's start back before it is finished
        b=r.request.post_data_json or {}
        if 'log' in b:subprocess.run(['psql',DB,'-qc',f"update {'rruns' if r.request.url.endswith('/room') else 'chruns'} set started_at=now()-interval '10 minutes' where id='{b['run']}'"],check=True)
        r.continue_()
    c.route('**/api/challenge',api);c.route('**/api/room',api)
    return c
def shift(pg):
    pg.wait_for_function("T.S.mode==='play'",timeout=20000);pg.wait_for_function("T.S.mode!=='play'",timeout=120000)
    return pg.evaluate('T.S.mode'),pg.evaluate('T.S.score')
def home(pg,u=url):
    pg.goto(u);pg.wait_for_timeout(1800);ungift(pg)
def ungift(pg):  # the daily gift opens over the home screen when docs/gunluk.sql has run
    if pg.locator('#card [data-act=giftGo]:visible').count():pg.click('#card [data-act=home]');pg.wait_for_timeout(900)
def card(pg):return pg.inner_text('#card')

try:
  with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');br=p.chromium.launch(**({'proxy':{'server':px,'bypass':'localhost'}} if px else {}))
    # a player without a name makes a challenge: every airport is open, the shift has no items, the name comes after
    a=context(br).new_page();home(a);a.click('[data-act=anon]');a.click('[data-act=modes]')
    assert a.locator('#hNav button').count()==7 and a.locator('#hNav button:disabled').count()==0,'every mode is out'
    a.click('[data-act=chal]');a.wait_for_selector('.lvs');assert a.locator('[data-ch]:disabled').count()==0
    a.click('[data-ch="0"]');mode,score=shift(a);assert mode=='done',mode
    assert not any(a.evaluate('T.S.have').values()),'no surprise packs in a challenge'
    a.fill('#card .hin','yaratan'+tag);a.click('[data-act=claim]');a.wait_for_selector('[data-act=chLink]')
    link=a.get_attribute('#card a[href*="?c="]','href');assert ('yaratan'+tag) in card(a) and str(score) in card(a)
    assert not json.loads(a.evaluate("localStorage.getItem('ramp-airport')||'{}'")).get('best'),'a challenge never touches the career'
    # the link: the same shift, the ghost's score live in the HUD, then the board with both
    b=context(br).new_page();home(b,link.replace('https://ramp-airport.yazgames.app/',url));b.wait_for_selector('[data-act=chGo]')
    assert ('yaratan'+tag) in card(b) and '?c=' not in b.url
    b.click('[data-act=chGo]');b.wait_for_function("T.S.mode==='play'",timeout=20000)
    assert b.inner_text('#hRvL')=='yaratan'+tag
    b.wait_for_function("+document.getElementById('hRv').textContent>0",timeout=60000)
    mode,_=shift(b);assert mode=='done',mode
    assert f'yaratan{tag} {score} puan' in card(b),card(b)  # the ghost ends on the challenger's own score
    b.fill('#card .hin','rakip'+tag);b.click('[data-act=claim]');b.wait_for_selector('[data-act=chLink]')
    assert b.locator('#card .lb li').count()==2,card(b)
    # a limit hit: "Biraz bekle" with the server's wait running down, then the card says it can be tried again
    assert a.evaluate('[T.dur(5),T.dur(75),T.dur(3725)]')==['0:05','1:15','1:02:05']
    a.route('**/api/challenge',lambda r:r.fulfill(status=429,content_type='application/json',body='{"status":429,"error":"busy","wait":2}'))
    a.click('[data-act=chAgain]');a.wait_for_selector('#cd');assert 'Biraz bekle' in card(a) and a.inner_text('#cd') in ('0:02','0:01'),card(a)
    a.wait_for_function("document.getElementById('card').innerText.includes('Şimdi yeniden deneyebilirsin.')",timeout=5000);a.unroute('**/api/challenge')
    # Gerçek Zamanlı Yarış in a private room: the code typed by hand, the same shift at once, the rival in the HUD, faults sent
    for pg in (a,b):home(pg);pg.click('[data-act=modes]')
    a.click('[data-act=race]');a.click('[data-act=rmPriv]');a.click('[data-rc="0"]');a.wait_for_selector('#card .code')
    code=a.inner_text('#card .code');assert re.fullmatch('[A-HJKMNP-Z2-9]{6}',code),code
    b.click('[data-act=race]');b.fill('#rc',code.lower());b.click('[data-act=rmJoin]')
    for pg in (a,b):pg.wait_for_function("T.S.mode==='play'&&T.S.bare==='race'",timeout=20000)
    assert a.evaluate('T.S.plan.map(b=>b.t+b.f.c).join()')==b.evaluate('T.S.plan.map(b=>b.t+b.f.c).join()'),'the same shift'
    b.wait_for_function(f"document.getElementById('hRvL').textContent.startsWith('yaratan{tag} · ')",timeout=10000)
    heads=[]
    for pg in (a,b):pg.wait_for_function("['Kazandın!','Kaybettin','Berabere!'].includes(document.querySelector('#card h2').textContent)",timeout=150000);heads.append(pg.inner_text('#card h2'))
    assert sorted(heads) in (['Kaybettin','Kazandın!'],['Berabere!','Berabere!']),heads
    assert '+100' in card(a) and 'rakip'+tag in card(a) and 'yaratan'+tag in card(b),card(a)
    assert any(e[1]==-3 for e in a.evaluate('T.S.log')+b.evaluate('T.S.log')),'five in a row sends the rival a fault'
    # the Rematch button: its countdown, the rival sees the ask, and once both asked they race again on a new seed
    first=a.evaluate('T.S.plan.map(b=>b.t+b.f.c).join()')
    for pg in (a,b):pg.wait_for_selector('[data-act=rv]');assert re.search(r'Rövanş için 0:[0-5]\d kaldı',card(pg)) and 'Art arda 5 rövanş' in card(pg),card(pg)
    a.click('[data-act=rv]');b.wait_for_function("document.getElementById('card').innerText.includes('Rakibin rövanş istiyor.')",timeout=10000)
    assert 'Rakibinin cevabı bekleniyor.' in card(a) and a.locator('[data-act=rv]').count()==0
    b.click('[data-act=rv]')
    for pg in (a,b):pg.wait_for_function("T.S.mode==='play'&&T.S.bare==='race'",timeout=20000)
    again=a.evaluate('T.S.plan.map(b=>b.t+b.f.c).join()');assert again==b.evaluate('T.S.plan.map(b=>b.t+b.f.c).join()') and again!=first,'the rematch is a new shift for both'
    # Co-op Bulut in a public room, picked from the list: one board, taking turns, the guest's taps logged by the host as player 1
    for pg in (a,b):home(pg);pg.click('[data-act=modes]')
    a.click('[data-act=coopNet]');a.click('[data-act=rmPub]');a.wait_for_selector('#card .code');code=a.inner_text('#card .code')
    b.click('[data-act=coopNet]');b.wait_for_selector(f'[data-rj="{code}"]',timeout=15000);assert 'yaratan'+tag in b.inner_text('#rml')
    b.click(f'[data-rj="{code}"]');done=0
    for li in (0,1):
        for pg in (a,b):pg.wait_for_function(f"T.S.mode==='play'&&T.S.bare==='coop'&&T.S.li==={li}",timeout=20000)
        assert a.inner_text('#hRvL')=='Sıra' and a.inner_text('#hRv')=='Sen' and b.inner_text('#hRv')=='yaratan'+tag
        a.wait_for_function("T.S.mode!=='play'",timeout=150000);b.wait_for_function("T.S.mode!=='play'",timeout=20000)
        ta,tb=[[e for e in pg.evaluate('TR') if e[0]==li] for pg in (a,b)]
        assert len(tb)>2 and tb==ta[:len(tb)],(ta,tb)
        assert any(len(e)==3 and e[2]==1 for e in a.evaluate('T.S.log')),'the guest moved'
        over=a.evaluate("T.S.mode")=='over';b.wait_for_function("document.querySelector('#card h2')",timeout=10000)
        assert a.inner_text('#card h2')==b.inner_text('#card h2'),(card(a),card(b))
        if over:break
        done+=1;a.wait_for_selector('[data-act=cbNext]',timeout=10000);assert 'Odayı açan' in card(b)
        if li==0:a.click('[data-act=cbNext]')
    home(a);b.wait_for_function("document.getElementById('card').innerText.includes('Diğer oyuncu oyundan çıktı.')",timeout=15000)
    if done:  # both have names: the pair is on the co-op board
        a.click('[data-act=lb]');a.click('[data-act=coLb]');a.wait_for_function(f"document.getElementById('lbl').innerText.includes('yaratan{tag} + rakip{tag}')||document.getElementById('lbl').innerText.includes('rakip{tag} + yaratan{tag}')",timeout=10000)
    print(f'rooms ok: race {heads}, co-op {done} shifts done')
    # local co-op: player 1, then player 2 on the same shift, then the next airport; a lost shift ends the game
    # (the home screen's name form still works the old way: a bad name is refused there, a good one opens the menu)
    c=context(br).new_page();home(c);c.fill('#hNav .hin','ab');c.click('[data-act=claim]');c.wait_for_function("document.getElementById('hStats').textContent.includes('3–16')")
    c.fill('#hNav .hin','coop'+tag);c.click('[data-act=claim]');c.wait_for_selector('[data-act=modes]');c.wait_for_timeout(1500);ungift(c);c.click('[data-act=modes]');c.click('[data-act=coop]')
    c.wait_for_selector('.lvs');assert c.locator('[data-co]:disabled').count()==0;c.click('[data-co="0"]')
    sc=[]
    for turn in (1,2):
        c.wait_for_selector('[data-act=coGo]');c.click('[data-act=coGo]');c.wait_for_function("T.S.mode==='play'",timeout=20000)
        assert c.inner_text('#hRv')==str(turn)
        seed=c.evaluate('T.S.plan.map(b=>b.t+b.f.c).join()');sc.append(shift(c))
        if turn==1:first=seed
    assert first==seed,'both players get the same shift'
    assert all(m=='done' for m,_ in sc)
    c.wait_for_selector('[data-act=coGo]');assert 'Kapadokya' in card(c)
    c.evaluate('window.NOISE=1');c.click('[data-act=coGo]');c.wait_for_function("T.S.mode==='play'",timeout=20000)
    c.evaluate('T.S.lives=1');assert shift(c)[0]=='over'  # one life and random taps: the first wrong bag ends the game
    c.wait_for_selector('[data-act=coop]');rows=c.locator('#card .lb li b').all_inner_texts()
    assert rows==[str(sc[0][1]),str(sc[1][1])],rows;assert c.locator('#card [data-act=home]').count()==1
    br.close()
  print('modes ok')
finally:srv.kill()
