/* فُتات — المشاهد: دخولية كل وحش وزعيم، لحظة الغضب، الضربة الأخيرة، وجوّ الساحة */
let FILM=null,BLN=null,PUN=0,FCAM=null;/* BLN: انتقال ناعم من المشهد إلى كاميرا القتال، PUN: ارتجاج العدسة */
const io_=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},eo_=u=>1-(1-clamp(u,0,1))**3,mx3=(a,b,t)=>[0,1,2].map(i=>lerp(a[i],b[i],t));
/* بُعد الكاميرا الذي يُدخل عرضًا وارتفاعًا في الكادر، عموديًا كان الهاتف أو أفقيًا */
const frD=(w,h,f)=>{const t=Math.tan(f/2);return Math.max(w/2/(t*W/H),h/2/t)};
/* لقطة تدور حول نقطة: c المركز، w,h الكادر، a زاوية البدء والنهاية، y ارتفاع العدسة، z تقريب */
const orb=(c,w,h,f,a0,a1,y0,y1,z0=1,z1=.88)=>u=>{const e=io_(u),p=typeof c==='function'?c(u):c,a=lerp(a0,a1,e),d=frD(w,h,f)*lerp(z0,z1,e);return[[p[0]+Math.sin(a)*d,Math.max(.35,p[1]+lerp(y0,y1,e)*d),p[2]+Math.cos(a)*d],p,f]};
const fTitle=(k,n,s,c='')=>{const e=$('film');e.className='f-on f-tt f-'+c;$('fk').textContent=k||'';$('fn').textContent=n;$('fs').textContent=s||'';void e.offsetWidth;e.classList.add('f-go');if(c!=='rage')sfx('braam',{v:.62});sfx('shing',{w:.10,v:.55})};
const film=o=>{if(FILM)filmEnd(1);FILM={t:0,i:0,st:0,ev:0,dim:.6,...o};input.x=input.z=0;input.hit=false;$('hud').classList.add('cn');const e=$('film');e.className='f-on'+(o.live?' f-lv':'');e.hidden=false;if(!o.live)$('toast').style.opacity=0;BLN=null};
const filmEnd=q=>{const F=FILM;if(!F)return;FILM=null;const e=$('film');e.classList.add('f-out');clearTimeout(film.h);film.h=setTimeout(()=>{if(!FILM){e.hidden=true;e.className=''}},450);$('hud').classList.remove('cn');if(FCAM&&!q)BLN={t:.8,T:.8,c:F.live?FCAM:[[P.x+.6,3.1,P.z+frD(3.6,3.4,.7)],[P.x*.8,1.2,P.z-1.6],.06,.7]};if(F.end)F.end();FCAM=null};
/* الفحوص الآلية تتجاوز المشهد وتبدأ القتال كما كان */
const filmOff=()=>{const F=FILM;if(!F)return;FILM=BLN=FCAM=null;$('film').hidden=true;$('film').className='';$('hud').classList.remove('cn');if(F.off)F.off();else if(F.end)F.end()};
const filmTick=dt=>{const F=FILM;if(!F)return;F.t+=dt;F.st+=dt;const s=F.shots[F.i],u=Math.min(1,F.st/s.T);if(!F.live){P.run=false;P.inv=Math.max(P.inv,.6);for(const k of['cast','atk'])P[k]-=dt;for(const l of['zones'])0}
 if(s.on)s.on(u,dt,F.st);while(s.ev&&F.ev<s.ev.length&&F.st>=s.ev[F.ev][0])s.ev[F.ev++][1]();
 if(FILM===F&&F.st>=s.T){F.st-=s.T;F.i++;F.ev=0;if(F.i>=F.shots.length)filmEnd()}};
/* كاميرا هذه اللحظة: المشهد، أو الرجوع منه */
const filmCam=(eye,to,sh,dt)=>{const s=FILM&&FILM.shots[FILM.i],S=calm.matches?0:Math.min(.8,shake)*.16;
 if(s&&s.cam){const[e,l,f]=s.cam(Math.min(1,FILM.st/s.T)),j=()=>rnd(-S,S);FCAM=[[e[0]+j(),e[1]+j(),e[2]+j()],l,s.sh||0,f];if(FILM.live&&FILM.t<.3){const q=io_(FILM.t/.3);return[mx3(eye,FCAM[0],q),mx3(to,FCAM[1],q),lerp(sh,FCAM[2],q),lerp(.7,f,q)]}return FCAM}
 if(BLN){BLN.t-=dt;const q=io_(1-BLN.t/BLN.T),c=BLN.c;if(BLN.t<=0)BLN=null;return[mx3(c[0],eye,q),mx3(c[1],to,q),lerp(c[2],sh,q),lerp(c[3],.7,q)]}return null};
const skipFilm=()=>{if(FILM&&!FILM.live&&FILM.t>.35){sfx('tap');filmEnd()}};
addEventListener('pointerdown',e=>{if(FILM&&!FILM.live&&cur==='play'){e.preventDefault();e.stopPropagation();skipFilm()}},true);addEventListener('keydown',e=>{if(FILM&&!FILM.live&&['Space','Enter','Escape'].includes(e.code)){e.preventDefault();e.stopPropagation();skipFilm()}},true);

/* ---------- مؤثرات مشتركة ---------- */
const thud=(v,x=0,z=-4)=>()=>{shake=Math.max(shake,.22+v*.5);sfx('stomp',{v:.5+v,r:1.1-v*.35});for(let i=0;i<(LITE?6:14);i++){const a=rnd(0,TAU),r=rnd(1,7);bits.push({x:Math.cos(a)*r,y:.12,z:Math.sin(a)*r,vx:0,vy:rnd(1.5,3.2+v*3),vz:0,c:[.88,.64,.34],l:rnd(.4,.8),s:rnd(.08,.2)})}buzz(20+v*40)};
const shock=(x,z,r,c=[2.2,1.1,.4],t=.55)=>fx.push({k:'shock',x,z,r,c,t,T:t});
const rays=(o,c=[2.4,1.5,.5],t=1.6)=>fx.push({k:'rays',o,c,t,T:t});
const spit_=(b,n=16)=>{const x=b.x+Math.sin(b.a)*2*b.sc,z=b.z+Math.cos(b.a)*2*b.sc;for(let i=0;i<n&&bits.length<BTM+30;i++)bits.push({x,y:1.7*b.sc,z,vx:Math.sin(b.a)*rnd(3,9)+rnd(-3,3),vy:rnd(0,4),vz:Math.cos(b.a)*rnd(3,9)+rnd(-3,3),c:i%3?[.88,.64,.34]:[.9,.75,.9],l:rnd(.5,.9),s:rnd(.07,.18)})};
const roar_=(b,v=1)=>{jRoar(b,v);b.roar=1.35;vx(b,'roar',{x:undefined,v});sfx('imp',{v:.8*v,w:.04});shake=Math.max(shake,.55*v);PUN=.022*v;shock(b.x,b.z,7*b.sc,[1.7,.7,.5],.8);spit_(b);duck(.25,1.4);buzz(90)};
/* رد البطل: فلفلة مشتعلة فوق كفه، كما في الشعار */
const heroShot=(T=1.25)=>({T,sh:.10,dim:.45,foc:7,at:()=>[P.x,P.z],on:()=>{P.a=turn(P.a,B?ang(P,B):Math.PI,.2);P.cast=.2},ev:[[.05,()=>{$('film').classList.remove('f-tt');sfx('fire',{v:.7,r:.9})}],[.35,()=>{shock(P.x,P.z,3.4,[2.4,.9,.15],.5);PUN=.012}]],cam:u=>orb([P.x-.05,1.42,P.z],2.35,2.5,.60,Math.PI-.66,Math.PI-.34,-.10,-.16,1.06,.88)(u)});
/* كم مرة رأيت هذه الدخولية: كاملة أول مرتين، ثم مختصرة */
const seenF=k=>{const s=SAVE.flm??={};s[k]=(s[k]||0)+1;return s[k]};

/* ---------- دخولية الوحوش الثلاثة ---------- */
const PIN=['شمّ رائحة طبخك من بعيد','عاد أكبر وأشرس','رفع صوته هذه المرة','رائحة الاحتراق منه','آخر لقمة بينكما'];
const filmBeast=b=>{if(calm.matches||run.kind==='last'&&0)return false;const n=seenF(b.bk||'big'),full=n<3,sc=b.sc,k=b.bk,z0=-4.4,X_=P.x,Z_=P.z;P.x=0;P.z=3;P.a=Math.PI;
 const nm=run.kind==='last'?'العشاء الأخير':run.kind==='duel'?'وحش صديقك':bName(b),sb=run.kind==='last'?'جاء إلى المائدة':run.kind==='duel'?'لا يعرف الصداقة':k?BKN[k].in:PIN[Math.min(stage,4)],kk=run.kind==='normal'||run.kind==='daily'?ENV[Math.min(stage,LASTS)].n:'';
 const face=k==='coon'?[0,2.28,.7]:k==='crab'?[0,1.62,.7]:[0,1.95,1.3],fc=()=>[b.x+face[0],face[1]*sc,b.z+face[2]*sc],set=o=>Object.assign(b,o);
 const end=()=>{set({s:'walk',t:1.1,go:false,x:0,y:0,z:z0,a:0,roar:.25,ps:null,ld:1,mv:0,tt:1});P.a=Math.PI;bits=bits.filter(q=>q.l<.5)},off=()=>{set({s:'drop',t:1.5,go:false,x:0,y:14,z:-7,a:0,roar:0,ps:null,tt:1,ld:0});P.x=X_;P.z=Z_};
 const back=(T,ev,on)=>({T,sh:.04,foc:9,dim:.75,at:()=>[0,-1],ev,on,cam:u=>{const e=io_(u),d=frD(3.4,3.2,.80);return[[.85+e*.35,.85+e*.15,P.z+d*(1-.10*e)],[0,1.7+e*.8,z0+2],.80]}});
 const name=(T,ev=[],on)=>({T,nh:1,sh:.02,foc:8,dim:.5,at:()=>[b.x,b.z],on,hx:1,ev:[[.42,()=>fTitle(kk,nm,sb,k||'big')],...ev].sort((p,q)=>p[0]-q[0]),cam:orb(fc,(k==='crab'?4.3:3.5)*sc,(k==='crab'?3.6:3.7)*sc,.62,-.62,.16,-.12,-.05,1.10,.92)});
 let S;
 if(k==='coon'){set({y:0,x:-9,z:-2.2,s:'walk',a:Math.PI/2});
  S=[{T:1.75,sh:.05,foc:8,dim:.6,at:()=>[0,1],on:(u,dt,t)=>{const r=clamp((t-.25)/.95,0,1);set({x:lerp(-7,7,r),z:-1.6,a:Math.PI/2,mv:1,s:'walk'});b.walk+=dt*20;if(r>0&&r<1&&Math.random()<.4)dust(b.x-.6,b.z,.8,undefined,3);P.a=t<.75?.10+Math.sin(t*9)*.12:turn(P.a,t<1.25?Math.PI*.55:Math.PI,dt*9)},ev:[[.3,()=>sfx('dash',{x:-4,r:1.2})],[.62,()=>sfx('plop',{r:1.6})],[1.0,()=>sfx('dash',{x:4,r:1.35})]],cam:u=>{const d=frD(3.0,3.0,.72);return[[-.3+.6*u,1.35,P.z+d],[0,1.45,P.z-1],.72]}},
   {T:1.35,nh:1,sh:.05,foc:9,dim:.55,at:()=>[b.x,b.z],on:(u,dt,t)=>{const r=clamp(t/.72,0,1);if(r<1){set({s:'roll',go:true,x:lerp(9,0,eo_(r)),z:lerp(-7.5,z0,r),a:-1.35});if(Math.random()<.5)dust(b.x+.8,b.z,1,undefined,3)}else set({s:'plate',go:false,tt:1,t:Math.max(.12,1.35-t),x:0,z:z0,a:turn(b.a,0,dt*9)})},ev:[[.02,()=>sfx('charge',{x:5,r:1.4})],[.72,()=>{slam_(0,z0,2.4*sc);shake=.4;sfx('stomp',{r:1.3})}],[.8,()=>sfx('swell',{r:1.5,v:.6})]],cam:u=>{const d=frD(5.2*sc,4.2*sc,.74),e=eo_(u);return[[1.6-e*.9,.75+.5*e,z0+d],[lerp(2.6,0,e),1.45*sc,z0],.74]}},
   name(2.35,[[.05,()=>{set({s:'plate',go:true,t:1});sfx('swingBig',{r:1.3})}],[.30,()=>{set({s:'walk',go:false,mv:0});roar_(b,.8)}]],(u,dt,t)=>{b.roar-=dt;if(t>.3)b.a=Math.sin(t*3)*.05})]}
 else if(k==='crab'){set({x:0,z:z0,y:-3.6*sc,s:'walk',a:0});const boil=(n,y=.2)=>{for(let i=0;i<n;i++){const a=rnd(0,TAU),r=rnd(0,2.2);sprite(Math.cos(a)*r,y+rnd(0,1.4),z0+Math.sin(a)*r,rnd(.4,1.1),[.72,.60,.52],.32,19)}};
  S=[back(1.55,[[.1,thud(.2)],[.65,thud(.45)],[1.15,thud(.7)],[.2,()=>sfx('swell',{v:1.2,r:.6})],[.9,()=>sfx('steam',{v:1.3})]].sort((p,q)=>p[0]-q[0]),(u,dt)=>{boil(LITE?2:4);glow(0,z0,3+u*4,[2.2,.55,.12],u);if(Math.random()<u*.6)crack(rnd(-2,2),z0+rnd(-2,2),1+u*2,2.5);if(Math.random()<.5)burst(rnd(-2,2),.2,z0+rnd(-2,2),[.6,.85,1],2,4)}),
   {T:1.65,nh:1,sh:.04,foc:9,dim:.55,at:()=>[0,z0],on:(u,dt,t)=>{const r=eo_(t/.7);b.y=lerp(-3.6*sc,0,r);if(t<.95)set({s:'slam',go:false,tt:1,t:Math.max(.05,1-t)});else set({s:'slam',go:true,t:.5});if(t<.8)boil(LITE?2:5,.4)},ev:[[.02,()=>{crack(0,z0,4.4*sc);shock(0,z0,8,[2.2,.8,.3]);burst(0,.3,z0,[.95,.8,.6],LITE?16:34,8);shake=.8;sfx('boom',{v:.8});sfx('breakP')}],[.95,()=>{slam_(-1.3,z0+3*sc,2.8*sc,[.7,.55,.42]);burst(-1.3,.3,z0+3*sc,[.75,.55,.38],20,7);shake=.9;stop=.05;PUN=.024;sfx('slam',{r:.6,v:1.4});sfx('stomp');buzz(80)}]],cam:u=>{const d=frD(6.2*sc,4.6*sc,.80),e=io_(u);return[[2.4-1.6*e,.55+.35*e,z0+d*(1-.12*e)],[-.3,1.5*sc,z0],.80]}},
   name(2.35,[[.28,()=>{set({s:'walk',go:false});roar_(b,1)}]],(u,dt)=>{b.roar-=dt})]}
 else{set({x:0,z:z0,y:16,s:'drop',t:2,a:0});
  S=[back(1.65,[[.12,thud(.15)],[.62,thud(.4)],[1.12,thud(.75)],[1.2,()=>vx(b,'gr',{x:undefined,v:1.4,r:.8})]],(u,dt)=>{glow(0,z0,2+u*3,[.5,.08,.8],u*.9)}),
   {T:1.15,nh:1,sh:.02,foc:10,dim:.5,at:()=>[0,z0],on:(u,dt,t)=>{const r=clamp(t/.40,0,1);b.y=16*(1-r*r);b.t=t<.75?2:.5},ev:[[.40,()=>{b.ld=1;slam_(0,z0,5*sc);shock(0,z0,11,[2.4,1.3,.6],.7);burst(0,.3,z0,[.95,.85,.7],LITE?18:40,9);shake=1;stop=.06;PUN=.030;sfx('stomp',{v:1.3});sfx('imp',{v:1.2});duck(.2,1.4);buzz(120)}]],cam:u=>{const d=frD(6.0*sc,5.2*sc,.82),e=eo_(u*1.3);return[[-2.2+1.0*e,.55,z0+d],[0,lerp(5.2,1.9*sc,clamp(u*2.6,0,1)),z0],.82]}},
   name(2.5,[[.30,()=>{set({s:'walk',go:false});roar_(b,1.15)}]],(u,dt)=>{b.roar-=dt})]}
 film({shots:full?[...S,heroShot()]:S.slice(-2),end,off});if(!full&&k==='crab')b.y=0;return true};

/* ---------- الزعماء الصغار ---------- */
const MIN={tea:'يغلي من الغيظ منذ الصباح',cleaver:'لا يعرف نصف ضربة',ice:'قلبه أبرد من الثلاجة',mitt:'لا يصافح أحدًا',sponge:'تمتص كل شيء إلا الهزيمة',queen:'في قدر نسيه أحدهم'};
const filmMini=e=>{if(calm.matches||!e||!MIN[e.mb])return false;const n=seenF(e.mb),q=e.mb==='queen',z0=q?-2.6:-3.4,H_=q?1.7:1.35,w=q?4.6:3.4,o0={x:e.x,z:e.z,s:e.s,c:e.c,born:e.born};P.x=0;P.z=q?4.4:3;P.a=Math.PI;zones=[];shots=[];Object.assign(e,{x:0,z:z0,a:0,born:0,y:q?0:13,s:'walk'});
 const S=[{T:n<3?1.15:.95,nh:1,sh:.03,foc:9,dim:.55,at:()=>[0,z0],on:(u,dt,t)=>{if(q){e.op=0;for(let i=0;i<3;i++)gspr(1,rnd(-1,1),1.6+rnd(0,1),z0+rnd(-.6,.6),rnd(.5,1),.35)}else{const r=clamp(t/.38,0,1);e.y=13*(1-r*r)}},ev:[[.38,()=>{if(!q){slam_(0,z0,3.4);shock(0,z0,8);burst(0,.3,z0,FT[e.t].c,LITE?14:28,7);stop=.05;PUN=.024;sfx('stomp',{v:1.3});sfx('slam',{r:.8});buzz(80)}shake=.6;q&&sfx('swell',{r:.5,v:1.3})}]],cam:u=>{const d=frD(w*1.25,w*1.2,.80);return[[2.0-1.1*io_(u),.6,z0+d],[0,lerp(q?1.6:4.4,H_,clamp(u*2.6,0,1)),z0],.80]}},
  {T:2.05,nh:1,hx:1,sh:.02,foc:8,dim:.5,at:()=>[0,z0],on:(u,dt,t)=>{e.y=0;if(q){e.op=clamp((t-.12)*3,0,1);e.a=Math.sin(t*2)*.15}else{const g=clamp(t/.7,0,1);if(t<.95){e.s='wind';e.w=.7;e.c=.7*(1-g);e.at??=MB[e.mb].at[0]}else{e.s='walk';e.hop+=dt*5}}},ev:[[.18,()=>{vx(e,'roar',{x:undefined});sfx('imp',{v:.7});duck(.3,1);shake=.45;PUN=.022;shock(0,z0,6.5,LC(FT[e.t].c).map(v=>v*2.4),.7)}],[.30,()=>fTitle('زعيم الساحة',MB[e.mb].n,MIN[e.mb],'mini')]],cam:orb([0,H_,z0],w,w,.62,-.60,.14,-.10,-.02,1.08,.90)}];
 film({shots:n<3?[...S,heroShot(1.0)]:S,end:()=>Object.assign(e,{x:0,z:z0,y:0,s:'walk',c:1.0,at:undefined,op:q?1:e.op}),off:()=>Object.assign(e,o0,{y:0,at:undefined})});return true};

/* ---------- الثلث الأخير ---------- */
const RUP={big:'جوعه الأخير',coon:'الآن يسرق بجد',crab:'احمرّ من الغضب!'};
const filmRage=b=>{if(calm.matches)return false;const m=!!b.mb,sc=m?1:b.sc,ey=m?[0,b.mb==='queen'?1.9:1.45,0]:b.bk==='coon'?[0,2.62,.75]:b.bk==='crab'?[0,2.25,.9]:[0,2.40,1.5],a=ang(b,P),P3=()=>[b.x+Math.sin(b.a)*ey[2]*sc,(ey[1]*sc)+(b.y||0),b.z+Math.cos(b.a)*ey[2]*sc],w=m?1.9:2.0*sc,nm=m?MB[b.mb].n:bName(b),o0=b.a;b.a=a;
 film({rage:1,shots:[{T:.62,nh:1,sh:0,foc:8,dim:.8,at:()=>[b.x,b.z],on:(u,dt)=>{b.a=a;P.a=ang(P,b);glow(b.x,b.z,3*sc,[2.2,.2,.05],u);if(m){b.s='wind';b.w=1;b.c=1-u*.8;b.at??='x'}},ev:[[0,()=>{sfx('heart',{v:1.6});duck(.12,1.2)}],[.34,()=>sfx('heart',{v:1.8,r:1.1})]],cam:u=>orb(P3(),w,w*.8,.55,a+.34,a+.10,-.02,.04,1.15,.92)(u)},
  {T:1.20,nh:1,hx:1,sh:.03,foc:9,dim:.35,at:()=>[b.x,b.z],on:(u,dt)=>{b.roar=Math.max(0,(b.roar||0)-dt);if(m)b.s='walk';if(Math.random()<.75){const q=a+Math.PI+rnd(-1.3,1.3),r=rnd(1.7,2.6)*sc;flame(b.x+Math.sin(q)*r,rnd(.2,1.6)*sc,b.z+Math.cos(q)*r,1.2,.34)}},ev:[[0,()=>{if(m){vx(b,'rage',{x:undefined,v:1.1});sfx('imp',{v:.7});b.roar=1}else{b.roar=1.35;vx(b,'rage',{x:undefined,v:1.15});sfx('braam',{v:1});sfx('imp',{w:.03});PUN=.03;spit_(b);duck(.2,1.6)}jRoar(b,1.5);ink([1,.42,.22],.07);lines(b,.45,.8);dim_(.45,1.0);lite_(b.x,2.4*sc,b.z,[12,2,.4],14,1.1);comet(b.x,1.4*sc,b.z,10,VHT,{v:9});rays({x:b.x,z:b.z,y:1.6*sc},[2.6,.35,.08],1.2);shock(b.x,b.z,12,[2.8,.45,.10],.8);crack(b.x,b.z,4*sc,7);shake=1;PUN=.030;stop=.04;buzz(140)}],[.12,()=>fTitle('الثلث الأخير',m?nm:RUP[b.bk||'big'],m?'الآن بلا رحمة':'أسرع، وأقوى، وضربته لا تُتوقع','rage')]],cam:u=>orb([b.x,1.5*sc,b.z],m?4.2:5.0*sc,m?3.8:4.4*sc,.72,a+.10,a-.22,.0,.10,.80,1.06)(eo_(u*1.2))}],
  end:()=>{b.a=o0;b.a=a;if(m){b.s='walk';b.c=.35;b.at=undefined}else{b.s='up';b.t=Math.min(b.t,.12);b.up=Math.min(b.up,.35)}},off:()=>{b.a=o0;if(m){b.s='walk';b.c=.6;b.at=undefined}}});return true};
/* ---------- الضربة الأخيرة ---------- */
const filmFell=(b,T=1.7)=>{if(calm.matches)return false;const c={x:b.x,z:b.z},sc=b.sc||1,a=ang(b,P);rays({x:c.x,z:c.z,y:1.5*sc},[2.6,1.7,.55],T);sfx('imp',{v:1.2});vx(b,'end',{x:undefined,w:.1});shock(c.x,c.z,12,[2.6,1.8,.7],.9);ink([1,.88,.60],.09);lines({x:c.x,z:c.z},.6,.9);dim_(.42,1.3);swv(c.x,1.6*sc,c.z,14,.052,1);swv(c.x,1.6*sc,c.z,8,.034,.8,.2);lite_(c.x,2*sc,c.z,[13,8,2.4],16,1.4);comet(c.x,1.6*sc,c.z,12,VGL,{v:10});PUN=.028;film({live:1,shots:[{T,sh:.04,foc:10,dim:.25,at:()=>[c.x,c.z],cam:u=>orb([c.x,1.5*sc+Math.min(b.y||0,5)*.55,c.z],6.0*sc,4.8*sc,.72,a+.5,a-.30,.02,.14,1.0,.90)(u)}]});return true};

const poof_=b=>{const sc=b.sc;burst(b.x,1.5*sc,b.z,[.5,.25,.6],LITE?20:46,9);burst(b.x,2*sc,b.z,[1,.75,.2],LITE?16:36,11);shock(b.x,b.z,10,[2.8,1.8,.6],.7);vPow(b.x,1.7*sc,b.z,3.4*sc,[2.8,1.2,.10],.34);vSmoke(b.x,1.2*sc,b.z,16,[.48,.30,.55],{r:1.5*sc,s:1.0,s1:2.6,l:1.3,up:2.4,v:5,a:.6});vSpark(b.x,1.5*sc,b.z,26,VGL,16,{up:1});vTwk(b.x,1.5*sc,b.z,20,VGL,3*sc,1.6);swv(b.x,1.6*sc,b.z,13,.05,.9);flash([1.7,1.1,.4],.26,.4);lite_(b.x,2*sc,b.z,[14,8,2],16,1);comet(b.x,1.6*sc,b.z,14,VGL,{v:11});PUN=.028;shake=.7;sfx('boom');sfx('swish',{r:.7})};
/* ---------- جوّ الساحة: ضوء يتبع الموقف، أشعة، ذرات، حرارة الغضب ---------- */
const EMV={},MD={d:0,r:0,l:0};const ragey=()=>B&&solid()&&B.ph>2||foes.some(e=>e.rg);
const moodEnv=dt=>{const E=ENV[Math.min(stage,LASTS)],s=FILM&&FILM.shots[FILM.i],k=v=>1-Math.exp(-v*dt);MD.d+=((s?s.dim??.5:0)-MD.d)*k(7);MD.r+=((ragey()||FILM&&FILM.rage&&FILM.i?1:0)-MD.r)*k(3);const d=MD.d,r=MD.r*(.85+.15*Math.sin(time*3.1)),pr=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
 EMV.n=E.n;EMV.ld=E.ld;EMV.lc=pr(E.lc.map(v=>v*(1-.42*d)),[2.9,1.35,.80],r*.42);EMV.sk=pr(E.sk.map(v=>v*(1-.34*d)),[.62,.16,.20],r*.40);EMV.gr=pr(E.gr.map(v=>v*(1-.40*d)),[.70,.10,.04],r*.50);EMV.fg=pr(E.fg.map(v=>v*(1-.35*d)),[.17,.018,.012],r*.60);EMV.hi=pr(E.hi,[1.7,.30,.05],r*.65);EMV.tint=pr(E.tint,[1.07,.97,.93],r*.7);env=EMV;PUN=Math.max(0,PUN-dt*(.05+PUN*3.2))};
const AIRC=[[[1.5,1.0,.5],.05,-.10],[[.9,1.3,.5],.055,-.16],[[.8,1.2,1.7],.06,-.55],[[2.6,.9,.15],.06,.9],[[.8,1.3,1.7],.10,.35]];
const shaft=(x,y,z,dx,dy,dz,w,L,c,a)=>{const e=[EYE[0]-x,EYE[1]-y,EYE[2]-z];let u=[dy*e[2]-dz*e[1],dz*e[0]-dx*e[2],dx*e[1]-dy*e[0]];const l=Math.hypot(...u)||1;u=u.map(v=>v/l*w);spr.push({m:ME.quad,B:[new Float32Array([u[0],u[1],u[2],0,dx*L,dy*L,dz*L,0,0,0,1,0,x,y,z,1])],s:ONE,c,a,k:36,g:0})};
const drawAir=()=>{const st=Math.min(stage,4),[c,sz,vy]=AIRC[st],n=LITE?16:40,r=MD.r,ox=FCAM?FCAM[1][0]:cx,oz=FCAM?FCAM[1][2]:cz;
 for(let i=0;i<n;i++){const sp=.05+.05*((i*.37)%1),q=(time*sp*Math.max(.35,Math.abs(vy)*2)+i*.6180)%1,h=vy>0?q*7:7-q*7,a=i*2.4,R=2.5+((i*.7548)%1)*10,x=ox*.6+Math.cos(a)*R+Math.sin(time*.5+i)*.7,z=oz*.6+Math.sin(a)*R+Math.cos(time*.43+i*1.7)*.7,f=Math.sin(q*Math.PI)*(.55+.45*Math.sin(time*2+i*3));sprite(x,h+.2,z,sz*(1+((i*.31)%1)),c,f*.85)}
 /* شرر الغضب يصعد من الأرض */ if(r>.05){const m=(LITE?12:30)*r|0;for(let i=0;i<m;i++){const q=(time*(.28+.2*((i*.43)%1))+i*.618)%1,a=i*2.4+time*.25,R=2+((i*.7548)%1)*10;sprite(Math.cos(a)*R+Math.sin(time*2+i)*.4,q*6.5,Math.sin(a)*R,.05+.05*((i*.27)%1),[3,.9-.5*q,.10],(1-q)*r)}}
 /* أشعة ضوء مائلة من مصدر العالم */ if(!LITE){const l=Math.hypot(...env.ld),d=env.ld.map(v=>v/l),k=FILM?1.6:1;for(let i=0;i<4;i++){const x=ox*.5+(i-1.5)*5.4+Math.sin(time*.13+i)*1.2,z=oz*.5-3.5+(i%2)*5;shaft(x,3.6,z,d[0],d[1],d[2],1.1+.5*(i%3),7.5,env.lc.map(v=>v*.5),(.055+.02*Math.sin(time*.7+i*2))*k)}}};
/* الرسم الخاص بالصدمة والأشعة المنبثقة، يُستدعى من drawFeel */
const drawFilmFx=f=>{const u=1-f.t/f.T;if(f.k==='shock'){const r=f.r*eo_(u);spr.push({m:ME.disc,B:[trs([f.x,.09,f.z],Z,[r,1,r])],s:ONE,c:f.c,a:(1-u)**1.4*.9,k:37,g:0});if(!LITE&&u<.6)glow(f.x,f.z,f.r*.6,f.c,(1-u/.6)*.6)}
 if(f.k==='pf')sprite(f.x,f.y+u*.7,f.z,f.r*(.7+u*.8),[.40,.37,.52],.75*(1-u),19);
 if(f.k==='rays'){const k=Math.sin(Math.min(1,u*1.1)*Math.PI)**.6,n=LITE?6:11;for(let i=0;i<n;i++){const a=i/n*TAU+time*.35,e=.25+.5*((i*.618)%1),L=4.2+2*((i*.37)%1),dx=Math.cos(a)*Math.cos(e),dy=Math.sin(e),dz=Math.sin(a)*Math.cos(e);shaft(f.o.x+dx*L*.9,f.o.y+dy*L*.9,f.o.z+dz*L*.9,-dx,-dy,-dz,.55+.3*(i%3),L,f.c,.30*k)}sprite(f.o.x,f.o.y,f.o.z,3.2*k,f.c,.5*k)}};

/* بقعة الضوء تتبع البطل وخصمه، وظل ناعم يثبّت كل شخصية على الأرض */
const SPC=[[.37,.26,.42],[.36,.38,.29],[.30,.43,.66],[.50,.28,.25],[.34,.47,.64]];
const lightPool=(dt,T)=>{const st=Math.min(stage,4),q=1-Math.exp(-3.2*dt),x=T?lerp(P.x,T.x,.45):P.x,z=T?lerp(P.z,T.z,.45):P.z,R=(T?7.4+dist(T,P)*.38:8.0)*(FILM?.92:1),r=MD.r,c=SPC[st];if(SPT[3]<.02){SPT[0]=x;SPT[1]=z;SPT[2]=R}SPT[0]+=(x-SPT[0])*q;SPT[1]+=(z-SPT[1])*q;SPT[2]+=(R-SPT[2])*q;SPT[3]=1;
 for(let i=0;i<3;i++)SPE[i]=lerp(c[i]*(1-.18*MD.d),[.62,.24,.20][i],r*.6);SPE[3]=st+1;
 const S=(o,k,a)=>flat.push({m:ME.disc,B:[trs([o.x+.10*k,.046,o.z+.02],Z,[k,1,k*.86])],s:ONE,c:[.05,.02,.05],a:a*clamp(1-(o.y||0)/5,0,1),k:35,g:0});if(!(FILM&&FILM.shots[FILM.i]?.nh))S(P,1.15,.62);for(const e of foes)if(!(e.born>0))S(e,e.mb?1.9:1.15,.58);if(B&&!(B.hid>0)&&B.hp>0)S(B,(B.bk==='coon'?2.0:2.7)*B.sc,.66)};
