# رحلة لاعب جديد ولاعب قديم مع دفتر الطاهي
import time,json
from playwright.sync_api import sync_playwright
from PIL import Image
bad=[];I=[];n=0
OLD={"load":["fire","ice","broth"],"opt":{"diff":"mid"},"st":{"runs":14,"wins":2,"best":600,"kills":900},"wpn":"spoon","un":["spoon","coin"],"tr":["clean"],"cafe":{"ing":{"bread":5},"done":[0,1,2],"n":3,"warm":0,"t":0,"base":0,"mem":[0]},"ob":{"all":1,"on":[],"n":14,"r":-1,"k":0,"les":[]},"seen":True,"hwin":0}
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"])
    def new(save=None):
        cx=b.new_context(viewport={"width":412,"height":860},has_touch=True);pg=cx.new_page();pg.on('pageerror',lambda e:bad.append('ERR '+str(e)));pg.on('console',lambda m:m.type=='error' and 'fonts' not in m.text and 'ERR_FAILED' not in m.text and bad.append('CON '+m.text[:200]));pg.route("**/fonts.g*/**",lambda r:r.abort())
        if save:pg.add_init_script("if(!localStorage.futat)localStorage.futat="+json.dumps(json.dumps(save)))
        pg.goto('http://localhost:8123/index.html');pg.wait_for_function("window.futat&&(futat.s.R3||ERR3)",timeout=90000);return pg
    def ok(k,v,d=''):
        global n;n+=1
        if not v:bad.append(f'{k} {d}');print('✗',k,d)
    def shot(pg):pg.screenshot(path='/tmp/xf_.png');I.append(Image.open('/tmp/xf_.png').convert('RGB'))
    pg=new();E=pg.evaluate
    ok('fresh pristine',E("JSON.stringify(SAVE.xp)===JSON.stringify(PRISTINE.xp)"));ok('lv1',E("XL()")==1 and E("spoons()")==0)
    E("CF.mem=[0];go('menu',true);0");time.sleep(.6);ok('no overlay for new',E("$('xo').hidden"));shot(pg)
    ok('locks',E("[...document.querySelectorAll('#s-menu .lk_')].map(b=>b.dataset.go+b.dataset.l).join()")!='' ,E("[...document.querySelectorAll('#s-menu .lk_')].map(b=>b.dataset.go+b.dataset.l).join()"))
    pg.click('[data-go=gear]');time.sleep(.2);ok('lock text','المستوى 5' in E("$('obt').textContent"),E("$('obt').textContent"))
    pg.click('#play');time.sleep(1);ok('playing',E("cur")=='play');E("lesEnd();stat.t=40;for(let i=0;i<4;i++){const e=spawn(0);e.hp=0}0");time.sleep(.5);ok('kill xp',E("SAVE.xp.t")>4,E("SAVE.xp.t"))
    E("finish(false);0");time.sleep(2.2);ok('end',E("cur")=='end');ok('lv2 after first',E("XL()")>=2);time.sleep(3.2);ok('overlay pick',not E("$('xo').hidden"));shot(pg)
    h=E("P.max");c=pg.locator('.pk_');ok('3 cards',c.count()==3);c.nth(1).click();time.sleep(.3);shot(pg);pg.click('#xok');time.sleep(1);ok('closed',E("$('xo').hidden"));ok('1 card',E("xCards()")==1)
    pg.click('#home');time.sleep(1.8);ok('cafe popup',not E("$('obc').hidden"));shot(pg);pg.click('#ocz');time.sleep(.6)
    E("SAVE.xp.t=XCUM[6]+5;menuUI();0");time.sleep(2.2);ok('menu levelup',not E("$('xo').hidden") or not E("$('obc').hidden"));shot(pg)
    # لاعب قديم
    pg=new(OLD);E=pg.evaluate;ok('retro',E("XL()")>6 and E("SAVE.xp.hi")==1,E("[SAVE.xp.t,XL()]"));ok('mastery retro',E("SAVE.xp.w.spoon")>0)
    pg.mouse.click(200,400);time.sleep(2.6);ok('welcome',not E("$('xo').hidden"));shot(pg);pg.click('#xnx');time.sleep(.7);ok('book',E("cur")=='xbk');shot(pg)
    pg.click('#xbg');time.sleep(1.2);N=E("picks()")
    for i in range(N):
        pg.locator('.pk_').first.click();time.sleep(.08);pg.click('#xok');time.sleep(.75)
    ok('all picked',E("picks()")==0 and E("$('xo').hidden"),E("[picks(),xCards()]"));shot(pg)
    pg.locator('.xs_').nth(0).click();time.sleep(.6);shot(pg);pg.click('#xcl');time.sleep(.2)
    pg.click('#xbg');time.sleep(.1);pg.click('#xbg');time.sleep(.2);ok('reset',E("xCards()")==0 and E("picks()")==N)
    ok('spoons',E("spoons()")==2+1+1+E("XL()/5|0"),E("spoons()"))
    # الحفظ والاستبدال
    ok('save reload',E("(()=>{save();const s=JSON.parse(localStorage.futat);return s.xp.t===SAVE.xp.t})()"))
    ok('core stable',E("(()=>{const a=packSave(),o=JSON.parse(a);delete o.xp;return coreOf(a)===coreOf(JSON.stringify(o))})()"))
    ok('apply old save',E("(()=>{const o=JSON.parse(packSave());delete o.xp;applySave(JSON.stringify(o));return SAVE.xp&&SAVE.xp.t>0&&SAVE.xp.f.h===0})()"))
    # داخل الجولة
    E("SAVE.xp.no=0;SAVE.xp.hi=0;start({});filmOff();0");time.sleep(1.4);ok('ask on map',not E("$('xo').hidden") and E("cur")=='map');shot(pg);h=E("P.max")
    r=E("xOffer().indexOf('s')")
    if r>=0:pg.locator('.pk_').nth(r).click();pg.click('#xok');time.sleep(.8);ok('hp +5 now',E("P.max")==h+5,E("P.max"))
    pg.click('#xlt');time.sleep(.3);ok('later',E("$('xo').hidden"));E("go('map');0");time.sleep(.7);ok('not again',E("$('xo').hidden"))
    # قدرات النكهات العشرين تعمل بلا أخطاء
    E("SAVE.xp.f={h:10,s:10,l:10,w:10};for(const k in WPN)SAVE.xp.w[k]=3000;for(const k of SID)SAVE.xp.s[k]=3000;0")
    for w in('fork','spoon','sticks','pan','pin'):
        E(f"start({{wpn:'{w}'}});filmOff();enter('fight');filmOff();0");time.sleep(.5)
        E("(()=>{for(let i=0;i<5;i++){const e=spawn(i%5,P);e.hp=e.max=900;e.born=0}P.sp=SID.slice(0,4).map(id=>({id,lv:1,cd:0}));drawSpells()})()")
        k={'fork':0,'spoon':4,'sticks':8,'pan':0,'pin':4}[w];E(f"P.sp=SID.slice({k},{k}+4).map(id=>({{id,lv:1,cd:0}}));drawSpells();input.hit=true;[0,1,2,3].forEach(i=>cast(i));0");time.sleep(1.0)
        if w in('fork','spoon'):shot(pg)
        time.sleep(1.2);E("input.hit=false;P.hp=20;P.inv=0;hurt(4);0");time.sleep(.2);ok('last stand '+w,E("P.arm")>0)
        E("for(const e of foes){e.burn=2;e.hp=.1}0");time.sleep(.8)
    ok('duel fair',E("(()=>{const k=run.kind;run.kind='duel';const v=xf('h',0);run.kind=k;return v})()")==0)
    b.close()
print(n,'checks',len(bad),'bad',bad)
w,h=300,626;W=Image.new('RGB',(w*7,h*((len(I)+6)//7)))
for i,m in enumerate(I):W.paste(m.resize((w,h)),(i%7*w,i//7*h))
W.save('/tmp/xf.png')
