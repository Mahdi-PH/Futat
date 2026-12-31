# منحنى الخبرة، الترقية من الجدول السابق، استلام المهام ومهام اليوم، وموت الوحش
import time,json
from playwright.sync_api import sync_playwright
bad=[];n=0
def ok(k,v,d=''):
    global n;n+=1
    if not v:bad.append(k);print('✗',k,d)
O=[0,0]
for l in range(1,50):O.append(O[l]+int((60+22*l**1.25)/10+.5)*10)
OLD={"load":["fire","ice","broth"],"opt":{"diff":"mid"},"st":{"runs":14,"wins":2,"best":600,"kills":900},"wpn":"spoon","un":["spoon"],"tr":[],"cafe":{"ing":{},"done":[],"n":0,"warm":0,"t":0,"base":0,"mem":[0]},"ob":{"all":1,"on":[],"n":14,"r":-1,"k":0,"les":[]},"seen":True,"hwin":0,
 "xp":{"t":O[17]+400,"f":{"h":9,"s":3,"l":2,"w":2},"w":{"spoon":300},"s":{},"ll":17,"r":17,"no":0,"z":3,"hi":0},"dq":{"d":1,"p":{},"got":["kills"]}}
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"])
    def new(save=None):
        pg=b.new_context(viewport={"width":412,"height":860}).new_page();pg.on('pageerror',lambda e:bad.append('ERR '+str(e)));pg.route("**/fonts.g*/**",lambda r:r.abort());pg.add_init_script("window.noQ=1")
        if save:pg.add_init_script("if(!localStorage.futat)localStorage.futat="+json.dumps(json.dumps(save)))
        pg.goto('http://localhost:8123/index.html');pg.wait_for_function("window.futat&&(futat.s.R3||ERR3)",timeout=90000);return pg
    pg=new();E=pg.evaluate
    N=E("Array.from({length:49},(_,i)=>XCUM[i+2]-XCUM[i+1])");r=[N[i+1]/N[i] for i in range(48)];ok('growth 8%',all(1.05<x<1.11 for x in r),(min(r),max(r)));print('need',N[0],N[4],N[9],N[19],N[29],N[48],'total',E("XCUM[50]"))
    ok('pristine',E("JSON.stringify(SAVE.xp)===JSON.stringify(PRISTINE.xp)"))
    pg=new(OLD);E=pg.evaluate
    ok('same level',E("XL()")==17,E("XL()"));ok('same fraction',abs(E("xFrac()")-400/(O[18]-O[17]))<.02,E("xFrac()"));ok('picks kept',E("[xCards(),picks()]")==[16,0]);ok('k',E("SAVE.xp.k")==2);t=E("SAVE.xp.t")
    ok('once',E("(()=>{save();const s=JSON.parse(localStorage.futat);xpMig(s.xp);return s.xp.t===SAVE.xp.t})()"))
    ok('cloud old',E("(()=>{const o=JSON.parse(packSave());o.xp="+json.dumps(OLD['xp'])+";const a=sumOf(JSON.stringify(o)).lv;applySave(JSON.stringify(o));return a===17&&XL()===17&&SAVE.xp.t==="+str(t)+"})()"))
    ok('old dq not paid twice',E("(()=>{const i=JSON.stringify(CF.ing);dqNow();return i===JSON.stringify(CF.ing)&&dqReady().length===0})()"))
    E("CF.mem=[0];go('menu',true);0");time.sleep(.4);ok('not auto',E("SAVE.un.length")==1)
    E("SAVE.mixes=['a','b'];SAVE.st.wins=3;menuUI();0");ok('badge 2',E("$('qd').textContent")=='2' and E("SAVE.un.length")==1,E("$('qd').textContent"));ok('weapon still locked',not E("owned('sticks')"))
    s0=E("spoons()");x0=E("SAVE.xp.t");pg.click('[data-go=quest]');time.sleep(.5);ok('button',not E("$('qzc').hidden"));pg.click('#qzc',force=True);time.sleep(.3);ok('claimed',E("owned('sticks')") and E("spoons()")>=s0+1 and E("SAVE.xp.t")==x0+120,E("[SAVE.un,SAVE.xp.t]"))
    time.sleep(1.6);ok('next selected',E("qsl")=='shop' and not E("$('qzc').hidden"));pg.click('#qzc',force=True);time.sleep(.2);ok('second',E("done('shop')"));ok('hidden',E("$('qzc').hidden"));ok('no double',not E("qTake('shop')"))
    E("go('menu',true);0");time.sleep(.3);ok('badge off',E("$('qd').hidden"))
    # مهام اليوم
    E("for(const q of dqNow().q)bump(q[0],99);menuUI();0");ok('daily badge',E("$('dqd').textContent")=='3');i0=E("SAVE.tok||0")
    pg.click('[data-go=duel]');time.sleep(.5)
    for k in range(3):pg.locator('.tk1').first.click(force=True);time.sleep(.2)
    ok("daily all",E("SAVE.tok+SAVE.hf/2")==i0+.5 and E("dqReady().length")==0 and E("document.querySelectorAll('.tk1').length")==0)
    ok('daily leftover',E("(()=>{SAVE.dq={d:3,p:{},got:['kills','pd'],cl:['kills']};const t=SAVE.xp.t;dqNow();return SAVE.xp.t-t})()")==40)
    # من شاشة النهاية إلى المهام
    E("start({});filmOff();enter('fight');filmOff();SAVE.cnt.pd=20;stat.t=60;finish(false);0");time.sleep(2);ok('end note',E("$('note').querySelector('.v').dataset.q")=='quest',E("$('note').textContent.slice(0,80)"));pg.click('#note');time.sleep(.5);ok('to quests',E("cur")=='quest' and E("mode")=='menu' and not E("$('qzc').hidden"))
    # موت الوحش يبقى على الأرض
    E("start({});filmOff();go('play');mode='play';P.hp=P.max=999;stage=1;env=ENV[1];nodeK='beast';beast();filmOff();B.s='walk';B.y=2;0");time.sleep(.5);E("window.YM=0;window.IV=setInterval(()=>{if(B&&B.s==='flee'&&B.dy>.4)YM=Math.max(YM,B.y)},16);B.hp=0;0");time.sleep(1.2);ok('dying',E("B&&B.dy")>0)
    for _ in range(60):
        if E("!B"):break
        time.sleep(.25)
    ok('gone, stage up',E("!B&&stage")==2);ok('stays on ground',E("YM")<.2,E("YM"));ok('choose or map',E("mode")=='choose',E("[mode,cur]"))
    b.close()
print(n,'checks',len(bad),'bad',bad)
