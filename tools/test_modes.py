#!/usr/bin/env python3
"""Plays the Faz 4 modes in a real browser against the local API (tools/dev.js and Postgres), with the bot at 8x speed.
A player without a name makes a challenge and names themself after the shift; a second player opens the link, sees the
ghost's score and joins the board; local co-op takes turns and ends when a player loses all lives. Usage: python3 tools/test_modes.py"""
import json,os,pathlib,re,subprocess,time,urllib.request,pagebot
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
DB=os.environ.get('POSTGRES_URL','postgres://postgres:pw@localhost/ramp')
html=pagebot.page((root/'index.html').read_text())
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
        if 'log' in b:subprocess.run(['psql',DB,'-qc',f"update chruns set started_at=now()-interval '10 minutes' where id='{b['run']}'"],check=True)
        r.continue_()
    c.route('**/api/challenge',api)
    return c
def shift(pg):
    pg.wait_for_function("T.S.mode==='play'",timeout=20000);pg.wait_for_function("T.S.mode!=='play'",timeout=120000)
    return pg.evaluate('T.S.mode'),pg.evaluate('T.S.score')
def home(pg,u=url):
    pg.goto(u);pg.wait_for_timeout(1800)
def card(pg):return pg.inner_text('#card')

try:
  with sync_playwright() as p:
    br=p.chromium.launch()
    # a player without a name makes a challenge: every airport is open, the shift has no items, the name comes after
    a=context(br).new_page();home(a);a.click('[data-act=anon]');a.click('[data-act=modes]')
    assert a.locator('#hNav button:disabled').count()==2,'Live Race and Online Co-op are not out yet'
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
    # local co-op: player 1, then player 2 on the same shift, then the next airport; a lost shift ends the game
    # (the home screen's name form still works the old way: a bad name is refused there, a good one opens the menu)
    c=context(br).new_page();home(c);c.fill('#hNav .hin','ab');c.click('[data-act=claim]');c.wait_for_function("document.getElementById('hStats').textContent.includes('3–16')")
    c.fill('#hNav .hin','coop'+tag);c.click('[data-act=claim]');c.wait_for_selector('[data-act=modes]');c.click('[data-act=modes]');c.click('[data-act=coop]')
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
