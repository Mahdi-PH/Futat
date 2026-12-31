/* فُتات — مفسدات الطعام: سلوكها، معركة «احمِ الطبق»، ملكة الجراثيم، والبكتيريا النافعة */
/* h: تلميح أول لقاء، k: نقطة الضعف في الموسوعة */
const GINF={
 mold:{t:20,n:'العفن',h:'العفن بطيء، لكن زغبه يزحف إلى الطبق. النار تمحوه، وضربتان تكفيان.',d:'بطيء وثقيل، ويفرش زغبًا أخضر يزحف نحو الطبق.',k:'النار. من احترق منه لا يترك خلفه شيئًا.'},
 bact:{t:21,n:'البكتيريا',h:'البكتيريا إن تركتها صارت اثنتين، ثم أربعًا. الثلج يوقف تكاثرها.',d:'واحدة تصير اثنتين، ثم أربعًا، وتضحك وهي تفعل.',k:'السرعة، والثلج الذي يوقف تكاثرها.'},
 virus:{t:22,n:'الفايروس',h:'الفايروس يبحث عن جندي ليدخل جسمه ويتحكم به. اضربه قبل أن يصل.',d:'ضعيف وحده. لكنه إن دخل جسم جندي تحكم به وقوّاه.',k:'اضربه قبل أن يصل إلى غيره.'},
 shroom:{t:23,n:'الفطر السام',h:'الفطر السام ينفث غبارًا يبطئك. اخرج من الدائرة، ثم عد إليه.',d:'يضغط قبعته، فيخرج من تحتها غبار أصفر يخنق ويبطئ.',k:'بعد النفثة مباشرة، قبل أن يملأ قبعته من جديد.'},
 yeast:{t:24,n:'الخميرة',h:'الخميرة تنتفخ ثم تنفجر. ابتعد، أو اهزمها قبل أن تكمل. وانفجارها يؤذي رفاقها أيضًا!',d:'تكتم نفسها حتى تنفجر، ولا تسأل من يقف بجانبها.',k:'اتركها تنتفخ بين رفاقها، وراوغ.'},
 para:{t:25,n:'الطفيلي',h:'الطفيلي يقفز ويلتصق بك ويسحب صحتك. راوغ مرة واحدة، فيسقط.',d:'يقفز ويلتصق بساقك، ويشرب صحتك على مهل.',k:'المراوغة تنفضه عنك، فيسقط دائخًا.'}};
const GK=Object.keys(GINF),gkOf=e=>GK[e.t-20];
for(const[k,o]of Object.entries({mold:{hp:98,w:.85,s:1,c:[.32,.5,.04],sp:1.7,ing:'bread'},bact:{hp:46,w:.6,s:1,c:[.04,.6,.6],sp:3.0,ing:'olive'},virus:{hp:38,w:.65,s:0,c:[.95,.35,.05],sp:3.5,ing:'pepper'},shroom:{hp:66,w:.85,s:1,c:[.85,.12,.06],sp:2.1,ing:'onion'},yeast:{hp:62,w:1.5,s:1,c:[.9,.7,.4],sp:2.7,ing:'flour'},para:{hp:42,w:.55,s:0,c:[.95,.45,.05],sp:3.0,ing:'raisin'}}))FT[GINF[k].t]={n:GINF[k].n,coin:2,r:2,turn:6,...o};
MB.queen={t:26,n:'ملكة الجراثيم',at:['sweep','spit','call'],c:[.35,.75,.05]};FT[26]={n:MB.queen.n,hp:100,coin:25,w:.9,r:9,s:2,c:[.35,.75,.05],sp:0,turn:2.4,ing:'gem'};
REL.queen={n:'البكتيريا النافعة',t:'صديق بخوذة لبن. يأتيك في أول كل معركة ويقاتل معك.'};
GOALS.dish={n:'احمِ الطبق',t:'لا تدع مفسدات الطعام تصل إليه.'};
SAVE.gs={seen:[],dish:0,fresh:0,queen:0,...SAVE.gs};
/* ---------- المجسمات: ملف مستقل يُحمّل بهدوء بعد القائمة ---------- */
let GRDY=0,GLOAD=null;/* 0 لم تجهز، 1 جاهزة، -1 تعذّرت */
const germLoad=()=>GLOAD??=(async()=>{try{const L=await unpackMeshes('germs.json');if(!L)throw 0;for(const[,f]of GJ){await calmT();READY=L;f();READY=null;await nap()}GRDY=1;await fxTex();for(const k of[30,31,32])mainV(k).begin()}catch(e){READY=null;GRDY=-1;GLOAD=null;console.warn('germs',e)}})();
/* ---------- أدوات ---------- */
const DISH_R=1.95,gdish=()=>goal&&goal.k==='dish'?goal:null;
/* رفق الطبق: 1 على الهادئة، نصفه على المتوسطة، ولا شيء على العالية */
const dEase=()=>D()===DIFF.hard?0:D()===DIFF.mid?.5:1;
/* من يقصد الطبق الآن؟ يحمل علامة حمراء */
const toDish=e=>!!gdish()&&e.hp>0&&!(e.born>0)&&(e.t===20||(e.t===21||e.t===24)&&!!e.tg||!!e.tp);
/* الضربة الكبيرة قرب الطبق تدفع عنه من يقصده */
const dishPush=()=>{const G=gdish(),k=dEase();if(!G||!k||Math.hypot(P.x,P.z)>5)return;let n=0;for(const e of foes)if(toDish(e)&&Math.hypot(e.x,e.z)<4.4){const a=ang({x:0,z:0},e),v=4+9*k;e.kx=Math.sin(a)*v;e.kz=Math.cos(a)*v;if(e.s==='wind'&&e.t!==24){e.s='walk';e.c=.5+.6*k}n++}if(n){shock(0,0,4.6,[1.5,2.0,.5],.45);sfx('guard',{x:0,r:.8,v:.5})}};
const spoil=(n,x=0)=>{const G=gdish();if(!G||G.hp<=0)return;G.hp=Math.max(0,G.hp-n*(1.5-.45*dEase())*D().dmg**.7*(1+stage*.05));G.hit=.35;if(n>=3){num(x,2.6,0,'-'+Math.round(n*(1.5-.45*dEase())),'p');sfx('gulp',{v:.35,r:1.5})}};
const dizzy=(e,t)=>{e.wk=Math.max(e.wk||0,t);e.s='walk';e.y=0;e.c=Math.max(e.c,.5)};
const gzone=(k,x,z,r,t,o={})=>{const q={x,z};keep(q,8.6*AZ);zones.push({k,x:q.x,z:q.z,r,t,L:t,rot:rnd(0,TAU),...o});return q};
const fuzz=(x,z,r=1.15)=>{if(zones.filter(q=>q.k==='fuzz').length<8)gzone('fuzz',x,z,r,13,{hp:2})};
/* ---------- الذكاء ---------- */
const germAI=(e,ed,v,d)=>{const p=P,k=gkOf(e),G=gdish(),F=FT[e.t],tm=D().tm,C0={x:0,z:0},dd=Math.hypot(e.x,e.z),aim_=q=>{e.a=turn(e.a,ang(e,q),ed*7)};
 if(e.wk>0){e.wk-=ed;return}
 if(k==='mold'){const T=G||p,dt_=G?dd:d;aim_(T);if(e.s==='walk'){if(dt_>(G?2.7:1.5))go2(e,T,v);if(e.c<=0)windUp(e,F.w)}
  else{mark('disc',e.x,e.z,0,[1.9,1,1.9],[.35,.8,.03],.55,1-e.c/e.w);if(e.c<=0){e.hitA=.25;e.s='walk';e.c=rnd(3.0,3.9)-stage*.15;sfx('slam',{x:e.x,v:.6,r:1.3});dust(e.x,e.z,1.6,[.45,.62,.12]);if(d<1.95)hurt(9);const a=ang(e,T);fuzz(e.x+Math.sin(a)*1.2,e.z+Math.cos(a)*1.2)}}}
 else if(k==='bact'){e.tg??=Math.random()<.55;const T=G&&e.tg?C0:p,dt_=T===p?d:dd,n=foes.filter(o=>o.t===21).length;
  if(e.s==='walk'){aim_(T);if(dt_>(T===p?3.4:DISH_R+.25))go2(e,T,v);if((e.dv??=rnd(6,8.5)*tm**.5)>0)e.dv-=v;else if(n<7&&(e.gen||0)<2){e.s='split';e.c=e.w=1.15*tm**.5;sfx('swell',{x:e.x,r:1.4});return}if(e.c<=0&&dt_<(T===p?4.6:DISH_R+.5))windUp(e,F.w)}
  else if(e.s==='split'){if(e.c<=0){e.gen=(e.gen||0)+1;e.dv=rnd(6.5,9)*tm**.5;e.s='walk';e.c=.8;e.hp=Math.max(6,e.hp*.72);e.max=Math.max(e.hp,e.max*.72);const a=e.a+Math.PI/2,o={...e,x:e.x+Math.sin(a)*.8,z:e.z+Math.cos(a)*.8,hp:e.max,v:{},kx:Math.sin(a)*4,kz:Math.cos(a)*4,c:1.1,hop:rnd(0,6),tg:undefined,dv:undefined};e.kx=-o.kx;e.kz=-o.kz;foes.push(o);burst(e.x,1,e.z,F.c,12,4);sfx('plop',{x:e.x,r:1.4});num(e.x,2.4,e.z,'صارتا اثنتين!','w')}}
  else if(e.s==='wind'){if(T===p){if(e.c>.35)aim_(p);mark('box',e.x+Math.sin(e.a)*2.3,e.z+Math.cos(e.a)*2.3,e.a,[1.5,.01,4.6],[.8,.03,.02],.6,1-e.c/e.w)}if(e.c<=0){if(T===p){e.s='act';e.c=.38;sfx('dash',{x:e.x,r:1.2})}else{e.hitA=.25;e.s='walk';e.c=1.5;spoil(4,e.x*.5);sfx('stab',{x:e.x})}}}
  else if(e.s==='act'){e.x+=Math.sin(e.a)*12*ed;e.z+=Math.cos(e.a)*12*ed;if(d<1.0)hurt(10);if(e.c<=0||keep(e,8.3*AZ)){e.s='walk';e.c=1.7;e.tg=undefined}}}
 else if(k==='virus'){if(e.s==='walk'){const H=foes.filter(o=>o.t<2&&!o.vr&&o.hp>0&&o.born<=0).sort((a,b)=>dist(e,a)-dist(e,b))[0];e.sp_=(e.sp_||0)+v*7;
   if(H){aim_(H);go2(e,H,v);if(dist(e,H)<.95){H.vr=1;H.max*=1.7;H.hp=Math.min(H.max,H.hp+H.max*.45);H.elite=0;H.tp=G?1:0;H.s='walk';H.c=.8;e.gone=1;fx.push({k:'nova',x:H.x,z:H.z,t:.4,T:.4,r:1.8,c:[2.4,.8,.1]});burst(H.x,1.2,H.z,F.c,14,5);sfx('fireB',{x:H.x,v:.5,r:1.6});num(H.x,2.7,H.z,'تحكّم به!','p')}}
   else{aim_(p);if(d>4.2)go2(e,p,v,.85);if(e.c<=0&&d<6)windUp(e,F.w)}}
  else if(e.s==='wind'){if(e.c>.3)aim_(p);mark('box',e.x+Math.sin(e.a)*4,e.z+Math.cos(e.a)*4,e.a,[1.7,.01,8],[.8,.03,.02],.6,1-e.c/e.w);e.sp_=(e.sp_||0)+ed*16;if(e.c<=0){e.s='act';e.c=.72;sfx('charge',{x:e.x,r:1.5,v:.6})}}
  else if(e.s==='act'){e.x+=Math.sin(e.a)*11.5*ed;e.z+=Math.cos(e.a)*11.5*ed;e.sp_+=ed*20;if(d<1.05)hurt(11);if(e.c<=0||keep(e,8.3*AZ)){dizzy(e,1.1);e.c=1.6}}}
 else if(k==='shroom'){aim_(p);if(e.s==='walk'){go2(e,p,v,d>6?1:d<3.6?-.7:0);if(e.c<=0){e.at=d<2.3?'butt':'puff';windUp(e,e.at==='butt'?.65:F.w);e.tx=p.x;e.tz=p.z;if(G&&e.at==='puff'&&Math.random()<.35){const a=ang(C0,e);e.tx=Math.sin(a)*1.6;e.tz=Math.cos(a)*1.6}}}
  else if(e.s==='wind'){const g=1-e.c/e.w;if(e.at==='butt')mark('sector',e.x,e.z,e.a,[2.9,1,2.9],[.8,.03,.02],.6,g);else mark('disc',e.tx,e.tz,0,[2.2,1,2.2],[1.0,.62,.03],.7,g);if(e.c<=0){e.hitA=.3;e.s='walk';if(e.at==='butt'){e.c=1.6;sfx('slam',{x:e.x,r:1.2});if(d<3&&Math.cos(ang(e,p)-e.a)>.8){hurt(13);const a=ang(e,p);p.x+=Math.sin(a)*1.3;p.z+=Math.cos(a)*1.3}}else{e.c=rnd(3,3.8);gzone('pois',e.tx,e.tz,2.2,4.2);sfx('steam',{x:e.x,r:.8,v:.8});e.open_=stat.t+1.6;dizzy(e,.7)}}}}
 else if(k==='yeast'){e.tg??=Math.random()<.6;const T=G&&e.tg?C0:p,dt_=T===p?d:dd;aim_(T);if(e.s==='walk'){e.sw=Math.max(0,(e.sw||0)-ed*2);if(dt_>(T===p?1.9:DISH_R+.3))go2(e,T,v);else if(e.c<=0){e.s='wind';e.c=e.w=Math.max(1.15,F.w*tm**.6);sfx('swell',{x:e.x,r:.7,v:1.2})}}
  else{e.sw=1-e.c/e.w;mark('disc',e.x,e.z,0,[2.7,1,2.7],[.9,.10,.02],.65,e.sw);if(e.c<=0){e.gone=1;shake=Math.max(shake,.35);sfx('blast',{x:e.x,r:.8});burst(e.x,1,e.z,F.c,26,8);fx.push({k:'gfx',i:7,x:e.x,z:e.z,y:1.2,r:2.6,t:.4,T:.4});slam_(e.x,e.z,2.2,[.9,.75,.5]);if(d<2.75)hurt(17);if(dd<4.2)spoil(11,e.x*.5);for(const o of foes)if(o!==e&&!o.mb&&dist(o,e)<3)hitFoe(o,48,true,e,8);gzone('dough',e.x,e.z,2.0,4.5)}}}
 else if(k==='para'){if(e.s==='cling'){e.x=p.x+Math.sin(p.a+2.4)*.38;e.z=p.z+Math.cos(p.a+2.4)*.38;e.a=ang(e,p);p.gas=Math.max(p.gas||0,.12);if((e.tk=(e.tk||0)-ed)<=0){e.tk=.6;const n=Math.max(1,Math.round(2.4*D().dmg));if(P.hp>n+1){P.hp-=n;stat.tk=(stat.tk||0)+n;num(p.x,2.7,p.z,'-'+n,'p')}e.hp=Math.min(e.max,e.hp+3);sfx('gulp',{v:.3,r:2})}if(p.dash>0||e.c<=0){const a=p.a+Math.PI;e.kx=Math.sin(a)*9;e.kz=Math.cos(a)*9;P.para=null;if(p.dash>0){num(e.x,2.4,e.z,'انتفض!','c');dizzy(e,2.4)}else dizzy(e,.6);e.c=2.2}return}
  if(e.s==='walk'){aim_(p);if(d>3.2)go2(e,p,v);if(e.c<=0&&d<4.4)windUp(e,F.w)}else if(e.s==='wind'){if(e.c>.2){aim_(p);e.tx=p.x;e.tz=p.z}mark('disc',e.tx,e.tz,0,[1.15,1,1.15],[.95,.35,.02],.65,1-e.c/e.w);if(e.c<=0){e.s='act';e.c=.42;sfx('dash',{x:e.x,r:1.6})}}
  else if(e.s==='act'){const q=Math.min(1,ed*9);e.x+=(e.tx-e.x)*q;e.z+=(e.tz-e.z)*q;e.y=Math.sin(clamp(e.c/.42,0,1)*Math.PI)*1.5;if(e.c<=0){e.y=0;if(d<1.25&&p.inv<=0&&p.dash<=0&&!(P.para&&P.para.hp>0)){P.para=e;e.s='cling';e.c=5;e.tk=.4;num(p.x,2.7,p.z,'راوغ لتنفضه!','p');sfx('chomp',{x:e.x,r:1.5,v:.6})}else{dizzy(e,.9);e.c=1.6}}}}
 /* لا أحد يقف داخل الطبق */
 if(G&&e.s!=='cling'){const r=Math.hypot(e.x,e.z)||1;if(r<DISH_R){e.x*=DISH_R/r;e.z*=DISH_R/r}}};
/* نقاط الضعف */
const germTake=(e,d,spell)=>{const k=gkOf(e);if(e.wk>0||e.open_>stat.t)d*=1.5;if(k==='mold'&&(spell==='fire'||spell==='beam')){num(e.x,2.5,e.z,'احترق!','c');e.brn=1;return d*1.9}if(k==='bact'&&spell==='ice'){e.dv=(e.dv||0)+5;if(e.s==='split'){e.s='walk';e.c=1}return d*1.5}if(k==='virus')return d*1.15;return d};
const germDies=e=>{const k=gkOf(e);if(k==='mold'&&!e.brn&&!(e.burn>0))for(let i=0;i<2;i++){const a=rnd(0,TAU);fuzz(e.x+Math.sin(a)*1.1,e.z+Math.cos(a)*1.1,.85)}if(P.para===e)P.para=null};
/* جندي حرّره موته من الفايروس */
const virusOut=e=>{if(!e.vr||mode!=='play')return;e.vr=0;const at_={x:e.x,z:e.z};setZ(.01,()=>virusBack(at_))};
const virusBack=e=>{const o=spawn(22,e);o.x=e.x;o.z=e.z;o.max=o.hp;o.hp*=.55;o.born=.05;o.kx=Math.sin(ang(P,e))*8;o.kz=Math.cos(ang(P,e))*8;o.c=1.4;dizzy(o,1.3)};
/* ---------- المناطق ---------- */
const wiped=q=>{const p=P;if(p.atk>0&&q.cb!==p.combo+(p.atkN||0)&&dist(q,p)<q.r+2.0&&(dist(q,p)<q.r||Math.cos(ang(p,q)-p.a)>-.1)){q.cb=p.combo+(p.atkN||0);q.hp--;burst(q.x,.3,q.z,[.4,.65,.08],5,3);if(q.hp<=0)return true}
 for(const f of fx)if((f.k==='nova'||f.k==='storm'||f.k==='stuck')&&dist(f,q)<(f.r||2.2)+q.r*.6)return true;if(p.beam>0){const dx=q.x-p.x,dz=q.z-p.z,u=dx*Math.sin(p.a)+dz*Math.cos(p.a);if(u>0&&u<11&&Math.abs(dx*Math.cos(p.a)-dz*Math.sin(p.a))<q.r+.5)return true}if(p.orb>0&&dist(q,p)<2.6+q.r*.5)return true;return zones.some(z=>(z.k==='fireZ'||z.k==='yog'||z.k==='blast'||z.hot)&&dist(z,q)<z.r+q.r*.4)};
const stepGerm=(dt,ed)=>{const p=P,G=gdish();if(p.para&&!(p.para.hp>0&&foes.includes(p.para)))p.para=null;
 for(const q of zones){
  if(q.k==='fuzz'){if(wiped(q)){q.t=0;for(let i=0;i<5;i++)fx.push({k:'puff',x:q.x+rnd(-.6,.6),z:q.z+rnd(-.6,.6),t:.5,T:.5});sfx('plop',{x:q.x,v:.4,r:1.5});continue}const dd=Math.hypot(q.x,q.z);if(G){if(dd>1.5){const s=.42*ed/dd;q.x-=q.x*s;q.z-=q.z*s}if(dd<2.6+q.r*.3){q.t=Math.max(q.t,1);G.hp=Math.max(0,G.hp-(2.3-.7*dEase())*D().dmg**.7*ed);G.hit=Math.max(G.hit||0,.1)}}if(dist(q,p)<q.r*.8){p.gas=Math.max(p.gas||0,.1);if((q.tk=(q.tk||.5)-dt)<=0){q.tk=1.2;hurt(4)}}}
  if(q.k==='pois'){if(dist(q,p)<q.r){p.gas=.4;if((q.tk=(q.tk||.35)-dt)<=0){q.tk=1;hurt(6)}}if(G&&Math.hypot(q.x,q.z)<q.r+1.2)G.hp=Math.max(0,G.hp-1.1*ed)}
  if(q.k==='slime'){if(dist(q,p)<q.r){p.gas=.3;if((q.tk=(q.tk||.25)-dt)<=0){q.tk=1;hurt(7)}}}
  if(q.k==='dough'&&dist(q,p)<q.r)p.gas=Math.max(p.gas||0,.1);
  if(q.k==='yog'){for(const e of foes)if(dist(q,e)<q.r+.3){e.slow=Math.max(e.slow,.3);if(!e.mb)e.hp-=7*dt}if(G&&Math.hypot(q.x,q.z)<q.r+2.2)G.hp=Math.min(G.max,G.hp+1.5*dt)}}
 if(G){const r=Math.hypot(p.x,p.z);if(r<DISH_R-.1){const k=(DISH_R-.1)/(r||.01);p.x=r?p.x*k:0;p.z=r?p.z*k:DISH_R}}stepGood(dt)};
/* ---------- البكتيريا النافعة ---------- */
let GB=null;
const goodIn=(life=16)=>{if(GRDY!==1)return;const a=rnd(0,TAU);GB={x:Math.sin(a)*4.5,z:Math.cos(a)*4.5,a:0,life,cd:1,fl:2.2,hop:0,s:'walk',born:.5,hitA:0};toast('وصلت البكتيريا النافعة!',1.5);sfx('call',{v:.7,r:1.5});sfx('heal',{x:GB.x})};
const stepGood=dt=>{const g=GB;if(!g)return;g.born-=dt;g.hitA-=dt;g.life-=dt;if(g.life<=-1.8){for(let i=0;i<6;i++)fx.push({k:'puff',x:g.x+rnd(-.5,.5),z:g.z+rnd(-.5,.5),t:.6,T:.6});GB=null;return}if(g.life<=0){g.s='sit';return}
 const T=near(g,13)[0],G=gdish(),home=G?{x:0,z:0}:P;if((g.fl-=dt)<=0&&(T||G)){g.fl=7.5;const q=G?{x:Math.sin(ang(home,g))*2.7,z:Math.cos(ang(home,g))*2.7}:T;gzone('yog',q.x,q.z,2.4,6);g.s='floor';g.st=.7;sfx('plop',{x:g.x,r:.8});return}
 if(g.st>0){g.st-=dt;if(g.st<=0)g.s='walk';return}
 if(T){g.a=turn(g.a,ang(g,T),dt*8);const d=dist(g,T);if(d>5.2||G&&Math.hypot(g.x,g.z)>6){const a=d>5.2?g.a:ang(g,home);g.x+=Math.sin(a)*3.6*dt;g.z+=Math.cos(a)*3.6*dt;g.hop+=dt*11}if((g.cd-=dt)<=0&&d<7){g.cd=1.35;g.hitA=.3;fx.push({k:'gshot',a:{x:g.x,z:g.z},x:g.x,z:g.z,to:T,t:.38,T:.38});sfx('spit',{x:g.x,r:.8})}}
 else if(dist(g,P)>3){g.a=ang(g,P);g.x+=Math.sin(g.a)*3.4*dt;g.z+=Math.cos(g.a)*3.4*dt;g.hop+=dt*10}
 if(G){const r=Math.hypot(g.x,g.z)||1;if(r<DISH_R+.2){g.x*=(DISH_R+.2)/r;g.z*=(DISH_R+.2)/r}}keep(g,8.4*AZ)};
/* ---------- معركة «احمِ الطبق» ---------- */
const DPOOL=[['mold','bact'],['mold','bact','virus','yeast'],['mold','bact','virus','yeast','shroom'],GK,GK];
const dishStart=()=>{const G=goal;G.hp=G.max=100;G.w=0;G.W=3;G.nx=1.1;G.hit=0;G.i0={...run.ing};G.fr=1;P.x=0;P.z=3.6};
const dishWave=()=>{const G=goal,first=SAVE.gs.dish<1&&!stage,L=first?DPOOL[0]:DPOOL[Math.min(stage,4)],n=(first?3:5)+G.w+Math.min(3,stage)+(HEAT(1)?1:0)+(D()===DIFF.hard?1:0)-(first?0:dEase()>.9||dEase()&&G.w?1:0),N=[];
 for(let i=0;i<n;i++){let k=L[run.rng()*L.length|0];if(k==='para'&&N.filter(q=>q==='para').length>1||k==='virus'&&N.filter(q=>q==='virus').length>1)k='bact';N.push(k)}
 if(L.includes('virus')&&G.w&&!N.includes('virus')&&run.rng()<.5)N[0]='virus';
 /* من كل الجهات، وعلى دفعتين: لا تكفي زاوية واحدة */const a0=rnd(0,TAU),put_=(t,i)=>{const e=spawn(t),a=a0+i*2.4+rnd(-.3,.3),r=9.2+rnd(0,1.6);e.x=Math.sin(a)*r;e.z=Math.cos(a)*r;keep(e,8.3*AZ);e.hp*=first?1:1.25;e.max=e.hp;return e},h=Math.ceil(n*.6);
 N.forEach((k,i)=>i<h?put_(GINF[k].t,i):0);G.q=N.slice(h);G.qt=(4.2+2.3*dEase())*D().tm**.5;G.put=(k,i)=>put_(GINF[k].t,i+h);if(N.includes('virus'))for(let i=0;i<2;i++)put_(run.rng()*2|0,i*1.3+.7);
 if(G.w===G.W-1&&!first){const e=foes.find(e=>e.t===20||e.t===21)||foes[0];e.elite=1;e.hp*=1.9;e.max=e.hp}
 const H=[...new Set(N)].filter(k=>!SAVE.gs.seen.includes(k));if(H.length){SAVE.gs.seen.push(...H);save();tips(H.map(k=>GINF[k].h))}else if(!SAVE.gs.mk&&!G.w){SAVE.gs.mk=1;save();tips(['من فوقه علامة حمراء يقصد الطبق. ابدأ به.'])}
 if(G.w&&dEase()){const q=Math.min(G.max-G.hp,12*dEase());if(q>=1){G.hp+=q;num(0,2.8,0,'+'+Math.round(q),'h')}}
 G.w++;if(G.w>1)toast(G.w===G.W?'الموجة الأخيرة!':`الموجة ${G.w}`,1.2);if(G.w===2&&!GB)goodIn()};
const stepDish=dt=>{const G=goal;G.t+=dt;G.hit-=dt;if(G.hp<=0){dishEnd(false);return}if(G.hp<45&&!G.gd&&!GB){G.gd=1;goodIn(13)}if(G.q&&G.q.length){if((G.qt-=dt)<0||!foes.length){G.q.forEach(G.put);G.q=null;sfx('call',{v:.4,r:1.4})}}else if(!foes.length&&(G.nx-=dt)<0){if(G.w<G.W){G.nx=.9;dishWave()}else{dishEnd(true);return}}dishUI()};
const dishEnd=win=>{const G=goal,f=Math.round(G.hp),I_={};for(const k in run.ing||{}){const n=(run.ing[k]||0)-(G.i0[k]||0);if(n>0)I_[k]=n}run.dsh={win,f,ing:I_};SAVE.gs.dish++;if(win&&f>=80)SAVE.gs.fresh++;const n=run.gmiss;goalEnd(win,win?WIN_+' الطبق بأمان':'فسد الطبق…');run.gf=0;run.gmiss=n;GB=null;P.para=null};
const dishUI=()=>{const g=$('goal'),G=goal;g.hidden=!G||phase!=='wave';if(!G)return;const f=Math.ceil(G.hp),h=`<em>${f}</em><span>${G.w?`الموجة ${G.w} من ${G.W}`:'استعد'}</span>`;if(g.dataset.h!==h){g.dataset.h=h;$('gt').innerHTML=h;$('gb').style.setProperty('--f',f/100);g.classList.toggle('lo',f<35);g.classList.toggle('md',f>=35&&f<65)}};
/* بعد المعركة: الطبق أمامك، ماذا تفعل به؟ */
const dishEv=()=>{const r=run.dsh,n=Object.values(r.ing).reduce((a,b)=>a+b,0),add=m=>{for(const k in r.ing)run.ing[k]=(run.ing[k]||0)+r.ing[k]*m},L=IDS.filter(k=>!own.includes(k)),k=shuf(L)[0];
 if(!r.win)return{n:'طبق فاسد',im:'mg-bad',md:1,t:`وصلوا إليه قبلك. ${n?`رميته، ورميت معه ${n} من المكونات التي جمعتها هنا.`:'رميته، وغسلت يديك مرتين.'}`,o:[['أكمل طريقك',null,()=>{add(-1);return'رائحته ستتبعك إلى المحطة التالية.'}]]};
 const fresh=r.f>=60;return{n:r.f>=80?'طبق طازج':'أنقذت الطبق',im:'mg-win',md:1,t:fresh?`وصل إلى المائدة طازجًا: ${r.f}%. لقمة منه الآن، أم تحمله إلى المطعم؟`:`بقي منه ${r.f}%. يكفي لقمة، أو يكفي المطعم.`,
  o:[fresh&&k?[`كُل لقمة: ${F(k).n}`,null,()=>{eat(k);return`${F(k).me}. ولم يذق الوحش منها شيئًا.`}]:['كُل ما بقي منه',null,()=>{heal(40,true);return'دافئ، ومملّح بعرقك. +40 صحة.'}],['احمله إلى المطعم',null,()=>{add(fresh?2:1);coin(12);return n?`مكونات هذه المعركة ${fresh?'ثلاثة أضعاف':'ضعفان'}: +${n*(fresh?2:1)}، ومعها 12 فتاتًا.`:'أكله الزبائن قبل أن تضعه. +12 فتاتًا.'}]]}};
/* ---------- ملكة الجراثيم ---------- */
const queenIn=()=>{const e=spawn(26);e.mb='queen';e.rb=1.25;e.hp=BHP[Math.min(stage,LASTS)]*(.72+.10*stage)*D().hp*(HEAT(9)?1.35:1);e.max=e.hp;e.x=0;e.z=-2.6;e.a=0;e.s='walk';e.c=2.2;e.op=0;e.want=1;e.n=0;e.born=.5;P.x=0;P.z=4.4;B=null;boL=1;ui();filmMini(e)||cine(e,2.1,.62,'ملكة الجراثيم','في قدر نسيه أحدهم');tips(['اضربها والغطاء مفتوح. وحين تغلقه، ابتعد وانتظر.'])};
const queenAI=(e,ed,v,d)=>{if(miniTry(e)){e.s='walk';e.want=1;return}vMut(e);const p=P,tm=D().tm*(e.rg?.86:1),mad=e.hp<e.max*.5;e.kx=e.kz=0;e.x=0;e.z=-2.6;e.op=clamp(e.op+(e.want?2.6:-3.4)*ed,0,1);e.open=Math.max(0,(e.open||0)-ed);e.at_=Math.max(0,(e.at_||0)-ed);if(e.s!=='wind'&&e.s!=='act')e.a=turn(e.a,clamp(ang(e,p),-1.9,1.9),ed*2.4);
 if(d<1.75){const a=ang(e,p);p.x=e.x+Math.sin(a)*1.75;p.z=e.z+Math.cos(a)*1.75}
 if(e.s==='shut'){if(!e.b1&&e.c<3.0){e.b1=1;ripple(e.x,e.z,11,5.8,[.7,1.5,.1])}if(!e.b2&&e.c<1.7){e.b2=1;ripple(e.x,e.z,11,mad?7:6,[.7,1.5,.1]);if(mad)setZ(.6*tm,()=>ripple(0,-2.6,11,6,[.7,1.5,.1]))}if(e.c<=0){e.want=1;e.s='walk';e.n=0;e.c=3.1;shake=.4;sfx('breakP',{x:e.x});vx(e,'rage',{v:.8});fx.push({k:'lum',x:e.x,z:e.z,r:5,c:[2.4,2,1],t:.5,T:.5});vuln(e,3.3)}return}
 if(e.s==='walk'){if(e.open>0){e.c=Math.max(e.c,.4);return}if(e.op<.95){e.c=Math.max(e.c,.3);return}if(e.c<=0){if(e.n>=3){e.s='shut';e.c=3.8;e.want=0;e.b1=e.b2=0;sfx('lid',{x:e.x,r:.7});toast('أغلقت القدر! ابتعد',1.2);for(let i=0;i<(mad?3:2)&&foes.length<7;i++)qCall(e);return}
   const L=MB.queen.at.filter(a=>a!==e.last&&(a!=='sweep'||d<7)&&(a!=='call'||foes.length<5));e.at=e.last=L[Math.random()*L.length|0]||'spit';e.n++;windUp(e,{sweep:.95,spit:.6,call:.8}[e.at]);if(e.at==='call')sfx('call',{r:.7})}return}
 if(e.s==='wind'){const g=1-e.c/e.w;if(e.at==='sweep'){if(e.c>.45)e.a=turn(e.a,ang(e,p),ed*3);for(const o of[-.95,0,.95])mark('sector',e.x,e.z,e.a+o,[6.6,1,6.6],[.8,.03,.02],.55,g)}
  if(e.c<=0){e.s='act';e.c=.55;if(e.at==='sweep'){e.sw=0;e.at_=.55;sfx('swingBig',{r:.6,v:1.4})}
   if(e.at==='spit'){const n=mad?5:4;for(let i=0;i<n;i++)bomb(p.x+(i?rnd(-3.6,3.6):0),p.z+(i?rnd(-3.6,3.6):0),1.4,(.8+i*.16)*tm,10,{c:[.45,.95,.04],bc:[.5,.95,.08],fall:1,m:ME.ball,fs:.55,fc:[.35,.75,.02],fk:5,end:q=>gzone('slime',q.x,q.z,1.4,4.5)});sfx('spit',{x:e.x,r:.6,v:1.4})}
   if(e.at==='call')for(let i=0;i<2;i++)qCall(e)}return}
 if(e.s==='act'){if(e.at==='sweep'){const u=1-e.c/.55,a=e.a-1.5+u*3.0;if(!e.sw&&d<6.7&&Math.abs(turn(0,ang(e,p)-a,9))<.42&&p.dash<=0){e.sw=1;hurt(16);const q=ang(e,p);p.x+=Math.sin(q)*1.4;p.z+=Math.cos(q)*1.4}}if(e.c<=0){e.s='walk';e.c=(e.rg?.50:mad?.75:1.15)*(.5+tm*.5)}}};
const qCall=e=>{const L=['bact','mold','yeast','para','bact'],a=rnd(-1.6,1.6),o=spawn(GINF[L[Math.random()*(stage>1?5:3)|0]].t);o.x=e.x+Math.sin(a)*3;o.z=e.z+Math.cos(a)*3;o.hp*=.7;o.max=o.hp;o.gen=1;burst(o.x,.6,o.z,[.4,.9,.05],10,4);sfx('plop',{x:o.x,r:.7})};
const queenTake=(e,d,spell)=>{if(e.iv>stat.t)return 0;if(e.op<.5&&spell!=='feast'){if((e.gd||0)<stat.t){e.gd=stat.t+.35;num(e.x,2.8,e.z,'الغطاء يصدّ!','w');sfx('guard',{x:e.x,r:.6,v:.7})}return d*.10}if(e.open>0)d*=1.6;return d};
/* ---------- الرسم ---------- */
const drawGerm=e=>{if(GRDY!==1)return;const k=gkOf(e),M_=M['g_'+k],G_=GE_[k],w=e.s==='wind',wk=e.wk>0,s=e.born>0?clamp(1-e.born*1.7,.05,1):1,mv=w||wk||e.s==='cling'||e.s==='split'?0:1,sw_=Math.sin(e.hop)*mv,cw=Math.cos(e.hop)*mv,g=w?1-clamp(e.c/(e.w||.6),0,1):0,hit=e.hitA>0?e.hitA/.25:0,fl=e.flash>0?fk_(e,.62):0,t=time,act=e.s==='act',
 bs={mold:1.2,bact:1.08-.07*(e.gen||0),virus:1.02,shroom:1.16,yeast:1.12,para:1.0}[k],sc=s*bs*(e.elite?1.4:1)*(run.mod==='big'?1.25:1)*(e.s==='cling'?.82:1),sq=1+(k==='yeast'?.62*(e.sw||0)+.03*Math.sin(t*34)*(e.sw||0):0),wob=e.s==='split'?Math.sin(t*26)*.10:0,sq2=k==='yeast'&&wk?.6:1,
 roll=k==='virus'&&(act||w&&g>.3)?e.sp_||0:0,G=trs([e.x,Math.abs(cw)*.07+(e.born>0?e.born*3:0)+(e.y||0)+(e.s==='cling'?.15:0),e.z],[wk?-.30:w?-.18*g:act&&!roll?.55:hit*.3,e.a,sw_*.07+(wk?Math.sin(t*3)*.12:0)],[sc*sq*(1+wob+(e.s==='split'?.22:0)),sc*sq*sq2*(1-wob),sc*sq]);
 let R=G;if(roll){const y=.79;R=mul(G,mul(trs([0,y,0],[roll,0,0]),trs([0,-y,0])))}
 const up_=k==='mold'?w:k==='shroom'?w&&e.at==='puff':k==='para'?w||act||e.s==='cling':k==='yeast'?w:e.s==='split'||w,ar=up_?-1.5*Math.max(g,act||e.s==='cling'?1:0):hit?-1.1:sw_*.55,
 B_=pose(RBG[k]||RB2,R,[[0,sw_*.10,0],[ar+(e.s==='split'?-1.6:0),0,up_?-.35:-.05],[(up_?ar:hit?-1.1:-sw_*.55)+(e.s==='split'?-1.6:0),0,up_?.35:.05],[wk?-1.1:-sw_*.95,0,0,0,Math.max(0,-cw)*.08,0],[wk?-1.1:sw_*.95,0,0,0,Math.max(0,cw)*.08,0],[Math.sin(t*5+e.x)*.10,Math.sin(t*3.4+e.z)*.22,0]]);
 const hot=e.brn||e.burn>0?[.45,.40,.38]:k==='yeast'&&e.sw>0?[1,1-.35*e.sw,1-.45*e.sw]:WHT;put(M_,B_,{k:22,g:fl+(w&&k==='yeast'?.25*g*(.5+.5*Math.sin(t*30)):0),c:hot});
 if(G_){const bl=Math.sin(t*1.3+e.hop*.01+e.t*2)>.985?.12:wk?.45:k==='yeast'&&w?.25:1;for(const q of[-1,1])at('ball',B_[0],[G_[0]*q,G_[1],G_[2]],[.02,.10*q,0],[G_[3],G_[3]*bl,G_[3]*.62],wk?[.05,.02,.02]:[.26,.035,.015],7,{a:2,sh:0})}
 const H=(k==='para'?1.75:1.6)*sc*sq*sq2;
 if(wk)for(let i=0;i<3;i++){const a=t*5+i*2.1;sprite(e.x+Math.cos(a)*.5,H+.25+Math.sin(a*2)*.05,e.z+Math.sin(a)*.5,.17,[2.6,2.0,.4],.95)}
 if(e.s==='split'){glow(e.x,e.z,2.6,[2.2,1.8,.5],.6);sprite(e.x,.9,e.z,1.3,[2.2,1.8,.6],.35)}
 if(e.open_>stat.t||wk)mark('disc',e.x,e.z,0,[1.0*sc,1,1.0*sc],[.3,1.1,.3],.55);
 if(k==='shroom'&&w&&e.at==='puff')for(let i=0;i<4;i++){const u=(t*2+i/4)%1,a=i*1.57+t;gspr(6,e.x+Math.sin(a)*(.5+u*.4),.6+u*.4,e.z+Math.cos(a)*(.5+u*.4),.4*(1-u)+.15,.6*(1-u))}
 if(e.elite){mark('disc',e.x,e.z,0,[1.2,1,1.2],[.95,.6,.08],.8);sprite(e.x,H+.35,e.z,.5,[1.6,1.1,.3],.5+.2*Math.sin(t*6))}if(e.burn>0)sprite(e.x,1.2+Math.sin(t*20)*.05,e.z,.6,[2.2,.6,.08],.7);if(e.slow>0||e.frz>0)sprite(e.x,.6,e.z,.8,[.25,.8,1.0],.35)};
/* جندي محتلّ: فايروس على ظهره وعينان مشتعلتان */
const drawHost=e=>{if(GRDY!==1)return;const s=.62*(e.born>0?.5:1),b=trs([e.x-Math.sin(e.a)*.42,.62+Math.abs(Math.cos(e.hop))*.06,e.z-Math.cos(e.a)*.42],[-.25,e.a,Math.sin(time*4)*.12],[s,s,s]);put(M.g_virus,pose(RBG.virus,b,[0,[-1.6,.5,0],[-1.6,-.5,0],[-.5,0,0],[-.5,0,0],0]),{k:22});mark('disc',e.x,e.z,0,[1.1,1,1.1],[1.2,.35,.02],.8);const f=.36;for(const q of[-1,1])sprite(e.x+Math.sin(e.a)*f+Math.cos(e.a)*.15*q,.92,e.z+Math.cos(e.a)*f-Math.sin(e.a)*.15*q,.17,[3,1.1,.1],1);sprite(e.x,.9,e.z,1.1,[1.6,.45,.04],.28)};
const drawGood=g=>{if(GRDY!==1||!g)return;const s=(g.born>0?clamp(1-g.born*1.8,.05,1):1)*1.08,sit=g.s==='sit',fl=g.s==='floor',cw=Math.cos(g.hop),sw_=Math.sin(g.hop)*(fl||sit?0:1),hit=g.hitA>0?g.hitA/.3:0,t=time,G=trs([g.x,(fl?Math.abs(Math.sin(t*8))*.12:Math.abs(cw)*.05)-(sit?.16:0),g.z],[sit?-.35:hit*.2,g.a,sw_*.06],[s,s,s]),B_=pose(RBG.yog,G,[[0,sw_*.10,0],fl?[-2.4,0,-.4]:[sw_*.5,0,-.1],fl?[-2.4,0,.4]:hit?[-1.6,0,.1]:[-sw_*.5,0,.1],[sit?-1.4:-sw_*.9,0,0],[sit?-1.4:sw_*.9,0,0],[-.18-.22*Math.abs(sw_)+Math.sin(t*4)*.08,0,0]]);put(M.g_yog,B_,{k:22});const e=GE_.yog;for(const q of[-1,1])at('ball',B_[0],[e[0]*q,e[1],e[2]],[.02,.08*q,0],[e[3],e[3]*(sit||fl?.15:Math.sin(t*1.2)>.985?.12:1),e[3]*.6],[.16,.05,.02],7,{a:1,sh:0});mark('disc',g.x,g.z,0,[.85,1,.85],[.15,.9,.4],.7)};
const drawSpoil=()=>{const G=gdish(),t=time;
 if(G&&GRDY===1){const f=clamp(G.hp/G.max,0,1),k=G.hit>0?1+.05*Math.sin(t*50):1;drawDish(0,0,1.28*k,f,.35);mark('disc',0,0,0,[2.05,1,2.05],f>.35?[.35,1.0,.15]:[1.1,.15,.03],.35+(G.hit>0?.5:0));if(f>.4)for(let i=0;i<4;i++){const u=(t*.45+i/4)%1;sprite(Math.sin(i*2.4+t*.7)*.6,1.7+u*1.8,Math.cos(i*2.4+t*.7)*.45,.35+u*.55,[.6,.55,.5],.32*(1-u))}else for(let i=0;i<4;i++){const u=(t*.4+i/4)%1;sprite(Math.sin(i*2.4+t*.9)*.7,1.5+u*1.6,Math.cos(i*2.4+t)*.5,.4+u*.5,[.32,.42,.08],.5*(1-u),19)}}
 if(G)for(const e of foes)if(toDish(e)){const y=(e.t===20?2.75:2.35)+(e.y||0)+(e.elite?.5:0)+.12*Math.sin(t*7+e.x);at('cone',I,[e.x,y+.66,e.z],[Math.PI,t*2,0],[.46,.66,.46],[.95,.02,.01],0,{g:.10,sh:0})}
 for(const q of zones){const a=Math.min(1,q.t*1.5,(q.L-q.t)*3);
  if(q.k==='fuzz'){gdec(0,q.x,q.z,q.r*(1.25+.05*Math.sin(t*3+q.rot))*Math.min(1,(q.L-q.t)*2.5),a*(q.hp<2?.75:1),q.rot);for(let i=0;i<2;i++){const u=(t*.5+i*.5+q.rot)%1;sprite(q.x+Math.sin(i*3+q.rot)*q.r*.5,.2+u*.7,q.z+Math.cos(i*3+q.rot)*q.r*.5,.10*(1-u)+.03,[.4,.7,.08],.6*(1-u),19)}}
  if(q.k==='pois'){mark('disc',q.x,q.z,0,[q.r,1,q.r],[.9,.6,.03],.30*a);for(let i=0;i<(LITE?4:7);i++){const b=i*2.4+t*.35,r=q.r*(i?.62:0);gspr(6,q.x+Math.sin(b)*r,.55+Math.sin(t*1.7+i*2)*.14,q.z+Math.cos(b)*r,1.0+.15*Math.sin(t*2+i),.62*a)}}
  if(q.k==='slime')gdec(9,q.x,q.z,q.r*1.2,a,q.rot);if(q.k==='dough')gdec(8,q.x,q.z,q.r*1.15,a*.95,q.rot);
  if(q.k==='yog'){gdec(10,q.x,q.z,q.r*1.15,a,q.rot);glow(q.x,q.z,q.r*1.5,[.9,1.0,.8],.30*a)}}
 for(const f of fx){if(f.k==='gfx'){const u=1-f.t/f.T;gspr(f.i,f.x,f.y,f.z,f.r*(.45+.65*u),1-u*u)}
  if(f.k==='gshot'){const u=1-f.t/f.T,x=lerp(f.a.x,f.to.x,u),z=lerp(f.a.z,f.to.z,u),y=1+Math.sin(u*Math.PI)*.9;f.x=x;f.z=z;gspr(11,x,y,z,.42,1);for(let i=1;i<4;i++)sprite(lerp(f.a.x,f.to.x,Math.max(0,u-i*.07)),y-.05*i,lerp(f.a.z,f.to.z,Math.max(0,u-i*.07)),.24-.05*i,[1.1,1.05,.95],.7,19)}}
 drawGood(GB)};
/* تصل رمية اللبن عند انتهائها */
const gshotHit=f=>{const T=f.to;if(T.hp>0){strike(T,15+stage*4,{x:f.a.x,z:f.a.z},true,true,3);T.slow=1.6}fx.push({k:'gfx',i:11,x:T.x,z:T.z,y:1,r:.9,t:.3,T:.3});sfx('plop',{x:T.x,v:.6})};
