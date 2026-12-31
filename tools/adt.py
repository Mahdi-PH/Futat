# الإعلانات بمكافأة
import time,json
from playwright.sync_api import sync_playwright
bad=[];n=0
def ok(k,v,d=''):
    global n;n+=1
    if not v:bad.append(k);print('✗',k,d)
BASE={"load":["fire","ice","broth"],"opt":{"diff":"hard"},"st":{"runs":14,"wins":2,"best":600,"kills":900},"wpn":"fork","un":[],"tr":[],"hwin":0,"cafe":{"ing":{"bread":1},"done":[],"n":0,"warm":0,"t":0,"base":0,"mem":[0]},"ob":{"all":1,"on":[],"n":14,"r":-1,"k":0,"les":[]}}
NEW={"load":["fire","ice","broth"],"st":{"runs":0,"wins":0,"best":0,"kills":0},"ob":{"all":0,"on":[],"n":0,"r":-1,"k":0,"les":[]}}
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"])
    def new(save,extra=''):
        pg=b.new_context(viewport={"width":412,"height":860}).new_page();pg.on('pageerror',lambda e:(bad.append('ERR '+str(e)),print('ERR',n,(e.stack or '')[:260])));pg.route("**/fonts.g*/**",lambda r:r.abort());pg.add_init_script("window.noQ=1;"+extra+";if(!localStorage.futat)localStorage.futat="+json.dumps(json.dumps(save)))
        pg.goto('http://localhost:8123/index.html');pg.wait_for_function("window.futat&&(futat.s.R3||ERR3)",timeout=90000);pg.evaluate("window.w8=()=>new Promise(r=>setTimeout(r,250))&&0;0");return pg
    ST="start(%s);filmOff();enter('%s');filmOff();FILM=null;run.ing={bread:16,olive:9,gem:2};stat.t=%d;0"
    DIE="P.inv=0;P.dw=0;P.arm=0;P.shield=0;P.rev=0;hurt(99999);0"
    def die(E,o='{}',room='fight',t=200):E(ST%(o,room,t));time.sleep(.6);E(DIE);time.sleep(.9)
    pg=new(BASE);E=pg.evaluate;sh=lambda:not E("$('ad').hidden")
    die(E);ok('offer on hard',sh() and E("AD.k")=='rev' and E("mode")=='play',E("[mode,cur,opt.diff]"));ok('hud frozen',E("(()=>{const t=stat.t;return new Promise(r=>setTimeout(()=>r(stat.t===t),500))})()"))
    ok('grey',E("document.body.classList.contains('fell')"));ok('back does not end run',E("adBack()") and sh() and E("mode")=='play');pg.keyboard.press('Escape');ok('esc same',sh() and E("mode")=='play')
    pg.click('#adg',force=True);time.sleep(.6);ok('trial ad',not E("$('adx').hidden"));pg.click('#adg',force=True) if False else None
    pg.click('#adq');time.sleep(.3);ok('closed early: no prize',sh() and E("P.hp")==0 and E("adLeft()")==2 and 'لم يكتمل' in E("$('ad').textContent"))
    E("window.bh=B?B.hp:0;0");pg.click('#adg',force=True);time.sleep(7.4);ok('counted',E("adLeft()")==1);time.sleep(.6)
    ok('risen',not sh() and E("mode==='play'&&cur==='play'&&Math.abs(P.hp-P.max*.5)<1"),E("[mode,cur,P.hp,P.max]"));ok('grey off',not E("document.body.classList.contains('fell')"));ok('run marked',E("run.av")==1);ok('safe after',E("P.inv")>.5)
    ok('trial blocked',E("(()=>{trial('edge');return SAVE.tr.length})()")==0);E("keepRun();0");ok('kept in save',E("SAVE.cur.run.av")==1)
    ok('moves',E("(()=>{const t=stat.t;return new Promise(r=>setTimeout(()=>r(stat.t>t),700))})()"))
    E(DIE);time.sleep(.9);ok('once per run',not sh() and E("mode")=='end');time.sleep(1.2)
    ok('loot badge',E("cur")=='end' and not E("$('adl').hidden"),E("[cur,run.gl,adLeft()]"));ok('gem excluded',not E("'gem' in run.gl"))
    c0=E("({...CF.ing})");gl=E("run.gl");E("if(XO){XO=null;$('xo').hidden=true}0");pg.click('#adl',force=True);time.sleep(.6);ok('loot open',sh());pg.click('#adn',force=True);time.sleep(.2);ok('decline keeps',not sh() and E("cur")=='end' and E("({...CF.ing})")==c0)
    pg.click('#adl',force=True);time.sleep(.4);pg.click('#adg',force=True);time.sleep(7);c1=E("({...CF.ing})");ok('doubled exactly',all(c1.get(k,0)-c0.get(k,0)==gl.get(k,0) for k in c1),(c0,c1,gl));ok('saved',E("JSON.parse(localStorage.futat).cafe.ing")==c1)
    ok('note updated',str(sum(gl.values())*2+2) in E("$('note').textContent"),E("$('note').textContent"));ok('badge gone',E("$('adl').hidden"));pg.click('#adg',force=True);time.sleep(.2);ok('closed',not sh())
    ok('cap',E("adLeft()")==0);die(E);ok('no offer after 2',not sh() and E("mode")=='end');time.sleep(1.2);ok('no loot after 2',E("$('adl').hidden"))
    pg.reload();pg.wait_for_function("window.futat&&(futat.s.R3||ERR3)",timeout=90000);ok('cap persists',E("adLeft()")==0)
    E("lsS('futat.ad',{d:today()-1,n:2});0");ok('next day',E("adLeft()")==2)
    # رفض الفرصة
    die(E);w=E("SAVE.st.wins");pg.click('#adn',force=True);time.sleep(1.3);ok('declined ends',E("mode==='end'&&cur==='end'&&P.hp===0") and not sh());ok('lose bg',E("$('s-end').classList.contains('lose')"))
    for o in["dayRun()","{kind:'duel',foe:{parts:['chili','mint'],lv:1}}"]:
        E("start("+o+");filmOff();if(cur==='map'||cur==='choose')enter('fight');filmOff();FILM=null;stat.t=200;0");time.sleep(.6);E(DIE);time.sleep(.9);ok('none in '+o[:14],not sh() and E("mode")=='end',E("[mode,cur,run.kind,P.hp]"));time.sleep(1.2)
    die(E,t=10);ok('too short',not sh());time.sleep(1)
    # الفوز في اللحظة نفسها
    E(ST%('{}','fight',200));time.sleep(.5);E("P.inv=0;P.dw=0;P.rev=0;hurt(99999);finish(true);0");time.sleep(.5);ok('tie is a win',not sh() and E("mode")=='end');time.sleep(3)
    E(ST%('{}','fight',200));time.sleep(.5);E("P.inv=0;P.dw=0;P.rev=0;hurt(99999);coin(5);choose();0");time.sleep(.5);ok('room cleared together',not sh());E("0")
    # منح «النهوض» الأصلي أولًا
    E(ST%('{}','fight',200));time.sleep(.5);E("P.inv=0;P.dw=0;P.arm=0;P.rev=1;hurt(99999);0");time.sleep(.4);ok('own revive first',not sh() and E("P.hp")>0)
    # أول جولتين
    pg=new(NEW);E=pg.evaluate;sh=lambda:not E("$('ad').hidden");die(E);ok('new player no ads',not sh() and E("mode")=='end')
    # مزوّد التطبيق
    FA="window.CALL=[];window.RD=true;window.FutatApp={version:()=>0,ready:()=>0,old:()=>false,ok(){},adReady:k=>RD,adShow:k=>{CALL.push(k)}}"
    pg=new(BASE,FA);E=pg.evaluate;sh=lambda:not E("$('ad').hidden");E("RD=false;0");die(E);ok('no ad ready: normal loss',not sh() and E("mode")=='end');time.sleep(1.2);ok('badge hidden',E("$('adl').hidden"))
    E("RD=true;0");die(E);pg.click('#adg',force=True);time.sleep(.3);ok('native called',E("CALL")==['rev'] and E("$('adx').hidden"));E("adDone(false);0");time.sleep(.2);ok('native fail',sh() and E("adLeft()")==2)
    pg.click('#adg',force=True);time.sleep(.2);E("adDone(true);adDone(true);0");time.sleep(1.6);ok('native ok once',not sh() and E("adLeft()")==1 and E("P.hp")>0,E("adLeft()"))
    b.close()
bad=sorted(set(bad));print(n,'checks',len(bad),'bad',bad)
