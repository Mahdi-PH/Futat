/* فُتات — غضب الثلث الأخير: خداع، تبديل ضربة، اندفاع جانبي، ضربات متلاحقة، وحركة خاصة لكل وحش */
const RGS={maw:1.35,smk:.55,boil:.80},RGN={maw:'شهيّته مفتوحة!',smk:'أين اختفى؟',boil:'يغلي!'},RGM=1.25;
const rageOn=()=>B&&B.ph>2&&B.hp>0||foes.some(e=>e.mb&&e.rg);
/* قوته النسبية: ضربته أعلى بالربع، وجلده أصلب قليلًا بعد الثلث */
const rgK=()=>rageOn()?RGM-.02*Math.min(stage,4):1;
/* ---------- الوحوش الثلاثة ---------- */
const rgPick=b=>{if(b.ph<3)return null;if(stat.t>(b.uT??=stat.t+.1)){b.uT=stat.t+rnd(13,17);return b.bk==='coon'?(b.stl?null:'smk'):b.bk==='crab'?'boil':b.bk==='dragon'?null:'maw'}return null};
/* عند بدء كل ضربة: قد تكون خدعة، وقد يؤخرها ليكسر توقّعك */
const rgWind=b=>{b.fk=0;if(b.ph<3||RGS[b.s])return;const r=Math.random();if(r<.26&&!b.fkL){b.fk=b.tt*rnd(.38,.55);b.fkL=1}else{b.fkL=0;if(r<.55){const q=rnd(.10,.34);b.t+=q;b.tt+=q}}};
/* الخدعة: يوقف الضربة ويبدأ غيرها، والتحذير الجديد كامل وعادل */
const rgFeint=(b,d,FR,st,tm)=>{if(!b.fk||b.tt-b.t<b.fk)return false;b.fk=0;num(b.x,3.3*b.sc,b.z,'خدعة!','c');sfx('swish',{x:b.x,r:.8});dust(b.x,b.z,1.8*b.sc,[.8,.3,.12],7);const old=b.lastA;b.fkL=1;atkGo(b,d,FR,st,tm);if(b.s===old)b.t+=.1;return true};
/* اندفاع جانبي خاطف بين الضربات */
const rgDash=(b,dt,d,to)=>{if(b.ph<3)return;if(b.ds>0){b.ds-=dt;const v=(b.bk==='crab'?15:17)*Math.min(1,b.ds*9+.3);b.x+=Math.sin(b.dsa)*v*dt;b.z+=Math.cos(b.dsa)*v*dt;b.walk+=dt*22;b.mv=1;(b.gh??=[]).push([b.x,b.z,.28]);return}
 if((b.dsT=(b.dsT??1)-dt)<=0&&d>2.2*b.sc){b.dsT=rnd(1.3,2.6);b.ds=.24;const far=d>7;b.dsa=to+(far?rnd(-.35,.35):(Math.random()<.5?-1:1)*rnd(1.1,1.9));if(Math.hypot(b.x+Math.sin(b.dsa)*3,b.z+Math.cos(b.dsa)*3)>7.8*AZ)b.dsa=to;sfx('dash',{x:b.x,r:.62,v:1.3});dust(b.x,b.z,1.6*b.sc,undefined,8)}};
/* بعد الضربة: قد يلحقها بأخرى فورًا */
const rgChain=(b,q)=>b.ph>2&&(b.cc=(b.cc||0)+1)<3&&Math.random()<.46+D().ch*.6?.20:(b.cc=0,q);
const rgHid=b=>b&&b.hid>0;
const rgStep=(b,dt,d,to,tm,sc,st)=>{const s=b.s,g=1-b.t/b.tt,R=[.95,.10,.02],end=t=>{b.s='walk';b.go=false;b.ps=null;b.t=t;b.hid=0};
 if(s==='maw'){if(!b.go){b.a=turn(b.a,to,dt*3);b.roar=.2;const r=3.7*sc;if(b.t>b.lk){P.pull=.12;P.px=b}mark('disc',b.x,b.z,0,[r,1,r],R,.62,g);for(let i=0;i<(LITE?5:12);i++){const u=(time*1.3+i*.37)%1,a=i*2.4+time,q=(1-u)*7;sprite(b.x+Math.sin(a)*q,.5+u*1.1*sc,b.z+Math.cos(a)*q,.14+.12*u,[2.4,.9,.35],u)}
   if(b.t<=0){b.go=true;b.t=1.5;if(d<r)hurt(19);slam_(b.x,b.z,4*sc);shock(b.x,b.z,9,[2.6,.5,.12]);PUN=.03;shake=.7;stop=.04;sfx('chomp',{x:b.x,r:.75,v:1.4});sfx('imp',{x:b.x,v:.8});vx(b,'rage',{v:.7});sfx('boom',{v:.7});ripple(b.x,b.z,12,6.6);setZ(.55,()=>B===b&&ripple(b.x,b.z,12,6.6));for(let i=0;i<7;i++)bomb(P.x+(P.mx||0)*i*.5+(i?rnd(-3.6,3.6):0),P.z+(P.mz||0)*i*.5+(i?rnd(-3.6,3.6):0),1.3,(.95+i*.17)*tm,12,{fall:1});b.open=1.5}return}
  if(b.t<=0)end(1.1);return}
 if(s==='smk'){/* يختفي في الدخان ويعود من حيث لا تنظر، ثلاث مرات ثم يتعب */
  if(!b.go){b.ps='call';if(b.t<=0){b.go=true;b.n3=0;b.hid=.62;b.sub=0;puff_(b);sfx('dash',{x:b.x,r:.5});sfx('steam',{x:b.x,v:.6})}return}
  if(b.hid>0){b.hid-=dt;if(b.hid<=0){const a=b.n3===0?P.a+Math.PI+rnd(-.6,.6):rnd(0,TAU),q={x:P.x+Math.sin(a)*3.0*sc,z:P.z+Math.cos(a)*3.0*sc};keep(q,8*AZ);b.x=q.x;b.z=q.z;b.a=ang(b,P);puff_(b);sfx('swish',{x:b.x});vx(b,'gr',{v:.7});b.sub=1;b.ps='claw';b.cn=b.n3;b.tt=b.t=Math.max(.56,fairT(1.7*sc))*Math.min(1.15,tm)}return}
  if(b.sub===1){if(b.t>.34)b.a=turn(b.a,to,dt*3);mark('sector',b.x,b.z,b.a,[3.9*sc,1,3.9*sc],R,.65,g);if(b.t<=0){b.sub=2;b.t=.30;b.pg=1;const q=ang(b,P);if(d<3.9*sc&&Math.cos(q-b.a)>.85)hurt(14);for(let i=0;i<7;i++){const a=b.a+(i/6-.5);burst(b.x+Math.sin(a)*3.2*sc,.5,b.z+Math.cos(a)*3.2*sc,[.8,.8,1],2,3)}sfx('swingBig',{x:b.x,r:.7,v:1.5})}return}
  b.pg=0;if(b.t<=0){if(++b.n3<3){b.hid=.50;b.sub=0;puff_(b);sfx('dash',{x:b.x,r:.55})}else{b.ps=null;b.hid=0;bkStun(b,1.9,'تعب! اضربه')}}return}
 if(s==='boil'){/* ضربات كماشة تلاحقك خطوة بخطوة ثم فقاعات */
  b.ps='slam';if(!b.go){b.a=turn(b.a,to,dt*4);for(let i=0;i<3;i++)sprite(b.x+rnd(-1,1)*sc,(1.8+rnd(0,1.4))*sc,b.z+rnd(-.8,.8)*sc,rnd(.3,.7),[.7,.6,.55],.35,19);if(b.t<=0){b.go=true;b.t=3.0;b.n3=0;b.nx=0;sfx('steam',{x:b.x,v:1.2})}return}
  b.a=turn(b.a,to,dt*5);b.x+=Math.sin(to)*2.2*dt*(d>3.4*sc?1:0);b.z+=Math.cos(to)*2.2*dt*(d>3.4*sc?1:0);b.walk+=dt*9;b.pg=(b.nx-.12)<b.t&&b.n3>0;if((b.nx-=dt)<=0&&b.n3<5){b.nx=.46*Math.min(1.2,tm);b.n3++;const l=b.n3%2?.45:0;bomb(P.x+(P.mx||0)*l*3,P.z+(P.mz||0)*l*3,1.65,.60*Math.min(1.15,tm),14,{c:[1,.25,.03],bc:[1,.5,.12],end:q=>{slam_(q.x,q.z,2.2,[.8,.4,.2]);shake=Math.max(shake,.3);sfx('slam',{x:q.x,r:.9,v:.8});zones.push({k:'fireZ',x:q.x,z:q.z,r:1.0,t:1.6})}})}
  if(b.t<=0){b.ps=null;b.pg=0;for(let i=0;i<10;i++)shots.push({x:b.x,z:b.z,a:i/10*TAU,v:3.2,t:4.6,d:8,c:[.5,.8,1],bub:1,w:rnd(0,6)});sfx('plop',{x:b.x});end(1.3);b.open=1.2}}};
const puff_=b=>{dust(b.x,b.z,2.4*b.sc,[.42,.38,.55],LITE?10:18);for(let i=0;i<(LITE?5:10);i++)fx.push({k:'pf',x:b.x+rnd(-1,1)*b.sc,y:rnd(.4,2.6)*b.sc,z:b.z+rnd(-.8,.8)*b.sc,r:rnd(.9,1.7)*b.sc,t:rnd(.45,.8),T:.8});burst(b.x,1.4,b.z,[.45,.42,.6],10,5)};
/* ---------- الزعماء الصغار ---------- */
const miniRage=e=>{e.rg=1;e.iv=stat.t+.9;e.s='walk';e.c=.5;e.y=0;e.open=0;e.kx=e.kz=0;num(e.x,3.2,e.z,'ثار!','c');slam_(e.x,e.z,3);shots=[];const pair=foes.filter(o=>o.mb===e.mb&&o.rg).length>1;if(pair||!filmRage(e)){vx(e,'rage');shake=.6;shock(e.x,e.z,8,[2.6,.5,.1])}ripple(e.x,e.z,11,6,[1.6,.35,.08]);buzz(80);ui()};
const miniTry=e=>{if(!e.rg&&e.mb!=='cub'&&e.hp>0&&e.hp<e.max/3&&!(e.mb==='ice'&&!e.cut)){miniRage(e);return true}return false};
/* خدعة أو اندفاع أو ضربة ملحقة */
const mrWind=(e,p,ed)=>{if(!e.rg)return false;if(e.fk&&e.w-e.c>e.fk){e.fk=0;const L=MB[e.mb].at.filter(a=>a!==e.at);e.at=e.last=L[Math.random()*L.length|0];windUp(e,.7);e.tx=p.x;e.tz=p.z;e.n=0;num(e.x,3,e.z,'خدعة!','c');sfx('swing',{x:e.x,r:.7});return true}return false};
const mrNew=e=>{if(!e.rg)return;e.fk=0;const r=Math.random();if(r<.28&&!e.fkL){e.fk=e.w*rnd(.4,.6);e.fkL=1}else{e.fkL=0;if(r<.5){const q=rnd(.08,.28);e.c+=q;e.w+=q}}};
const mrWalk=(e,ed,p,d)=>{if(!e.rg||e.open>0)return;if((e.dsT=(e.dsT??.6)-ed)<=0&&d>2.4){e.dsT=rnd(1.2,2.2);const a=ang(e,p)+(d>6?rnd(-.3,.3):(Math.random()<.5?-1:1)*rnd(1,1.7));e.kx=Math.sin(a)*17;e.kz=Math.cos(a)*17;(e.gh??=[]).length=0;sfx('dash',{x:e.x,r:.8});dust(e.x,e.z,1.3,undefined,6)}};
/* ---------- رسم الغضب ---------- */
const drawRage=dt=>{const A=(x,y,z,s,k)=>{if(LITE&&k%2)return;const u=(time*1.3+k*.37)%1,a=k*2.4+time*.6;sprite(x+Math.sin(a)*s*1.1,y+(.2+u*2.4)*s,z+Math.cos(a)*s*.9,(.42-.26*u)*s,[2.8,.75-.45*u,.06],.6*(1-u),k%3?18:19)};
 for(const e of foes)if(e.mb&&e.rg&&e.hp>0){glow(e.x,e.z,3.6,[2.4,.38,.05],.55+.12*Math.sin(time*9));for(let k=0;k<7;k++)A(e.x,0,e.z,1.15,k)}
 if(B&&B.ph>2&&solid()&&!rgHid(B)){glow(B.x,B.z,5.4*B.sc,[2.3,.34,.05],.40+.12*Math.sin(time*7));for(let k=0;k<8;k++)A(B.x,0,B.z,1.7*B.sc,k)}
 if(B&&B.gh){for(const q of B.gh){q[2]-=dt;for(let i=0;i<3;i++)sprite(q[0],(.6+i*.8)*B.sc,q[1],1.05*B.sc,B.bk==='crab'||B.bk==='dragon'?[2.0,.5,.08]:B.bk==='coon'?[.5,.55,1.8]:[1.3,.25,1.5],Math.max(0,q[2])*.9,19)}B.gh=B.gh.filter(q=>q[2]>0)}};
