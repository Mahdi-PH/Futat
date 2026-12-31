# موت الوحش: لقطات متتابعة (الوقت محسوب بالخطوات لا بسرعة هذا الجهاز)
import sys,time
from playwright.sync_api import sync_playwright
from PIL import Image
rows=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"]);pg=b.new_page(viewport={"width":330,"height":640});pg.on('pageerror',lambda e:print('ERR',e));pg.add_init_script("window.noQ=1;const R_=requestAnimationFrame.bind(window);window.CB=null;window.MAN=0;const ST_=setTimeout.bind(window);window.setTimeout=(f,t,...a)=>window.MAN&&t>2400?0:ST_(f,t,...a);window.requestAnimationFrame=f=>{if(!window.MAN)return R_(f);window.CB=f;return 1}");pg.route("**/fonts.g*/**",lambda r:r.abort())
    pg.goto('http://localhost:8123/index.html');pg.wait_for_function("window.futat&&(futat.s.R3||ERR3)&&BRDY===1",timeout=120000)
    pg.evaluate("SAVE.ob.all=1;SAVE.st.runs=9;setTier(4);start({});filmOff();0");time.sleep(6)
    for bk,end in(('null',0),("'coon'",0),("'crab'",0),('null',1)):
        pg.evaluate(f"MAN=0;stage={4 if end else 1};env=ENV[stage];foes=[];phase='beast';nodeK='beast';go('play');mode='play';beast();filmOff();0");time.sleep(1.2)
        pg.evaluate(f"MAN=1;0");time.sleep(.4)
        pg.evaluate(f"B.bk={bk};B.s='walk';B.y=1.5;B.x=.5;B.z=-1;P.x=-.5;P.z=3.2;P.hp=P.max;B.v={{}};window.T0=performance.now();window.FRM_=n=>{{for(let i=0;i<n;i++){{T0+=33.3;const f=CB;CB=null;f&&f(T0)}}}};FRM_(3);B.hp=0;0")
        I=[]
        for n in(2,8,8,8,8,8,8,10,14):
            pg.evaluate(f"FRM_({n})");pg.screenshot(path='/tmp/dy_.png');I.append(Image.open('/tmp/dy_.png').convert('RGB'))
        print(bk,end,pg.evaluate("[mode,phase,stage,!!B,B&&B.dy,VX.length,cur]"));rows.append(I)
    W=Image.new('RGB',(330*9,640*len(rows)))
    for j,r in enumerate(rows):
        for i,m in enumerate(r):W.paste(m,(i*330,j*640))
    W.resize((W.width*2//3,W.height*2//3)).save('/tmp/dy.png')
