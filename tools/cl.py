# لا أحد يدخل في أحد: لاعب آلي يخوض كل المواجهات، ونقيس أعمق تداخل بين كل جسمين بعد كل خطوة
import json
from playwright.sync_api import sync_playwright
JS='''(sc)=>{const R={},rec=(k,v,w)=>{const q=R[k]??={max:0,n:0,run:0,long:0,w:''};if(v>.10){q.n++;q.run++;q.long=Math.max(q.long,q.run);if(v>q.max){q.max=v;q.w=w}}else q.run=0};let N=0,stuck=0,sk=0,far=0,hits=0,err='';
 const pen=(a,b,R_)=>R_-Math.hypot(a.x-b.x,a.z-b.z);
 try{for(let i=0;i<sc.n;i++){P.hp=P.max;P.rev=9;if(P.sp)for(const s of P.sp)s.cd=Math.min(s.cd,3);const T=near(P,40)[0],t=i/60;
  if(i%50===0)sc.m=Math.random();let a=T?ang(P,T):Math.sin(t)*3;if(sc.m<.25)a+=1.5;else if(sc.m<.45)a-=1.5;else if(sc.m<.6)a+=3.1;if(G_&&Math.random()<0)0;input.x=Math.sin(a);input.z=Math.cos(a);input.hit=sc.m>.3;if(Math.random()<.02)dash();if(Math.random()<.01)cast(Math.random()*3|0);if(Math.random()<.004){P.feast=100;feast()}if(Math.random()<.004&&pet){P.bd=100;duo()}
  if(sc.keep&&!foes.length){const e=spawn(pickFoe());e.max=e.hp}if(B){B.hp=sc.ph===3?B.max*.3:sc.ph===2?B.max*.5:B.max*.9}for(const e of foes)if(e.mb)e.hp=e.max*(sc.ph===3?.3:.8);if(goal){if('hp'in goal)goal.hp=100;if(goal.T&&goal.k!=='cook')goal.t=Math.min(goal.t,goal.T*.6);if(goal.k==='cook')goal.n=0}
  const px=P.x,pz=P.z;stop=0;slo=0;FILM=null;LATER=LATER.slice(-40);step(1/60);N++;if(mode!=='play'){err='left play '+mode+' '+phase;break}
  if(sc.m<.45&&Math.hypot(P.x-px,P.z-pz)<.012&&P.atk<=0&&!(P.beam>0)){if(++sk>45){stuck++;if(Math.hypot(P.x,P.z)<8.55*AZ)err='boxed r'+Math.hypot(P.x,P.z).toFixed(1)+' '+(B?B.s:foes.map(e=>e.t+e.s).join())+' chill'+(P.chill>0)+' pull'+(P.pull>0)}}else sk=0;
  if(!isFinite(P.x+P.z)||Math.hypot(P.x,P.z)>8.7*AZ)far++;
  const F=foes.filter(e=>e.hp>0&&!e.gone&&e.s!=='cling'&&!((e.y||0)>.7)&&!(e.born>.25)),gh=ghostP(),pot=goal&&(goal.k==='pot'||goal.k==='cook')?POT_R:goal&&goal.k==='dish'?PLATE_R:0;
  let m=0,w='';for(const e of F){if(!(strikeOn(e)&&(gh||P.inv<=0))&&!(gh)){const v=pen(P,e,frad(e)+HR);if(v>m){m=v;w=e.t+'/'+e.s+'/'+(e.at||'')}}}rec('hero-foe',m,w);
  m=0;w='';for(let x=0;x<F.length;x++)for(let y=x+1;y<F.length;y++){const v=pen(F[x],F[y],frad(F[x])+frad(F[y]));if(v>m){m=v;w=F[x].t+F[x].s+'-'+F[y].t+F[y].s}}rec('foe-foe',m,w);
  if(B&&!bUp(B)){const C=bcirc(B);if(!(strikeOn(B)&&(gh||P.inv<=0))){m=Math.max(...C.map(c=>c[2]+HR-Math.hypot(P.x-c[0],P.z-c[1])));rec('hero-beast',m,B.s+(B.go?'+':'')+' y'+(B.y||0).toFixed(1)+(gh?' dash':''))}m=0;for(const e of F)for(const c of C)m=Math.max(m,c[2]+frad(e)*.9-Math.hypot(e.x-c[0],e.z-c[1]));rec('foe-beast',m,B.s)}
  if(pot){rec('hero-pot',pot+HR-Math.hypot(P.x,P.z),'');m=0;for(const e of F){const v=pot+frad(e)-Math.hypot(e.x,e.z);if(v>m){m=v;w=e.t+e.s}}rec('foe-pot',m,w)}
  m=0;for(const s of SF){for(const e of F)m=Math.max(m,pen(s,e,s.pr+frad(e)*.95));if(B&&!bUp(B))for(const c of bcirc(B))m=Math.max(m,c[2]+s.pr*.9-Math.hypot(s.x-c[0],s.z-c[1]))}rec('friend',m,'');
 }}catch(e){err=String(e.stack).slice(0,300)}
 return{N,stuck,far,err,tk:Math.round(stat.tk||0),dmg:Math.round(stat.dmg),R}}'''
S=[]
for k in('big','coon','crab'):
    for ph in(1,3):S.append((f'beast {k} {ph}',f"stage=2;env=ENV[2];phase='beast';nodeK='beast';run.kind='normal';beast();FILM=null;B.bk={'null' if k=='big' else repr(k)};B.ph={ph}",ph))
for k in('tea','cleaver','ice','mitt','sponge'):S.append((f'mini {k}',f"stage=2;B=null;phase='wave';nodeK='mini';waves=0;miniMake(spawn(0),'{k}');{'foes[0].rg=1;' if k in('mitt','ice') else ''}for(const e of foes)e.max=e.hp",3))
S.append(('queen',"stage=2;B=null;phase='wave';nodeK='queen';waves=0;queenIn();FILM=null",1))
for g in('pot','cook','dish','thief'):S.append((g,f"stage=2;B=null;phase='wave';nodeK='{'germ' if g=='dish' else 'fight'}';waves=0;goalStart('{g}')",1))
S.append(('crowd',"stage=3;B=null;phase='wave';nodeK='fight';waves=0;for(let i=0;i<9;i++){const e=spawn(i%7);e.hp=e.max=9e3}",1))
bad=0
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"]);pg=b.new_page(viewport={"width":412,"height":860});pg.on('pageerror',lambda e:print('ERR',e));pg.add_init_script("window.noQ=1;window.G_=0");pg.route("**/fonts.g*/**",lambda r:r.abort())
    pg.goto('http://localhost:8123/index.html');pg.wait_for_function("window.futat&&(futat.s.R3||ERR3)&&GRDY===1&&BRDY===1",timeout=120000)
    pg.evaluate("SAVE.ob.all=1;SAVE.pets=[{parts:['chili','coffee'],sk:'chili',sx:['coffee'],n:1,xp:50}];SAVE.pet=0;0")
    pg.evaluate("start({});filmOff();enter('fight');filmOff();0");__import__('time').sleep(1.5)
    import sys
    for n,c,ph in S:
        if len(sys.argv)>1 and sys.argv[1] not in n:continue
        pg.evaluate("(()=>{start({});filmOff();FILM=null;mode='play';foes=[];shots=[];zones=[];LATER=[];P.x=0;P.z=4;opt.auto=false;cur='pause';"+c+"})()")
        r=pg.evaluate(JS,{'n':3600,'ph':ph,'keep':n in('pot','cook')})
        f=[f"{k}: max {v['max']:.2f} n{v['n']} long{v['long']} {v['w']}" for k,v in r['R'].items() if v['n']]
        bad+=sum(v['long']>12 for v in r['R'].values())+(r['stuck']>0)+(r['far']>0)+bool(r['err']);print(f"{n:14} N{r['N']} stuck{r['stuck']} far{r['far']} tk{r['tk']} dmg{r['dmg']} {r['err']} | "+' ; '.join(f),flush=True)
print('BAD',bad)
