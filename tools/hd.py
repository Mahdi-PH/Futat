import time
from playwright.sync_api import sync_playwright
bad=[];n=0
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"])
    for w,h in((360,780),(412,915),(360,640),(384,732),(860,412),(768,1024)):
        pg=b.new_context(viewport={"width":w,"height":h},has_touch=True).new_page();pg.on('pageerror',lambda e:bad.append(str(e)));pg.route("**/fonts.g*/**",lambda r:r.abort());pg.add_init_script("window.noQ=1");pg.goto('http://localhost:8123/index.html');pg.wait_for_function("window.futat&&(futat.s.R3||ERR3)",timeout=90000);E=pg.evaluate
        E("SAVE.ob.all=1;CF.done=[0,1,2,3,4];go('menu',true);$('accn').textContent='عبدالرحمن محمد';0");time.sleep(.3)
        for s,c in(('#accb','acc'),('#lvlb','xbk'),('#hdr .tkn','tix'),('#cafeb','cafe'),('#fireb','fire')):
            E("go('menu',true);0");time.sleep(.15);pg.tap(s);time.sleep(.25);n+=1
            if E("cur")!=c:bad.append((w,h,s,E("cur")))
        E("go('menu',true);go('settings');0");time.sleep(.2);pg.tap('#hq');time.sleep(.2);n+=1
        if E("cur")!='how':bad.append((w,h,'hq'))
        E("goBack();0");n+=1
        if E("cur")!='settings':bad.append((w,h,'back',E("cur")))
        E("go('menu',true);0");time.sleep(.1)
        r=E("""()=>{const q=['#accb','#lvlb','#hdr .tkn','#cafeb','#fireb'].map(s=>[s,document.querySelector(s).getBoundingClientRect()]),o=[];for(const[s,a]of q){if(a.left<-1||a.right>innerWidth+1||a.top<-1)o.push('out '+s);if(Math.min(a.width,a.height)<30)o.push('small '+s+Math.round(a.width)+'x'+Math.round(a.height));for(const[t,c]of q)if(s<t&&a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1)o.push(s+' over '+t)}return o}""");n+=1
        if r:bad.append((w,h,r))
        pg.close()
    b.close()
print(n,'checks',bad)
