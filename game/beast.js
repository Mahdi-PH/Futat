/* فُتات — الوحش: ثلاث مراحل، يعتاد طعم التعويذات المكررة ثم يقلّدها */
const BHP=[2000,3500,5200,6800,8600],BSC=[.8,.90,1.0,1.10,1.2];
const TN={fire:'كرة الفلفل',bolt:'الصاعقة',rain:'مطر الزيتون',beam:'الشعاع',ice:'موجة النعناع',storm:'الإعصار',knives:'السكاكين',ally:'الحليف',steam:'البخار',lid:'الغطاء'};
/* تذوّق: كل تعويذة تتكرر يقل أثرها حتى الثلث، وتزول العادة بالتوقف عنها */
const taste=(b,id,d)=>{const q=b.taste[id]||0,e=d*(1-.65*Math.min(1,q));b.taste[id]=Math.min(1.25,q+e/(b.max*.065)*(HEAT(3)?1.8:1));if(q<1&&b.taste[id]>=1){b.taste[id]=1.25;if(!b.learn.includes(id)){b.learn.push(id);if(b.learn.length>3)b.learn.shift();toast(`ملّ من ${TN[id]}. غيّر الطبق!`,2);sfx('gulp',{x:b.x});ui()}}return e};
const stale=id=>B&&B.taste&&(B.taste[id]||0)>=.8;
const phaseUp=b=>{jRoar(b,1.3);lite_(b.x,2,b.z,[9,2.4,5],13,.9);b.ph++;b.s='up';b.go=false;b.t=b.up=1.7;b.frz=b.burn=b.slow=0;b.y=0;b.roar=1.6;b.sc*=1.06;shots=[];zones=zones.filter(q=>q.k==='honey');shake=.7;stop=.1;(b.ph>2&&filmRage(b))||cine(b,1.5,.74);setZ(1.9,callGuest);toast(b.bk?BKN[b.bk].up[b.ph-2]:b.ph===2?'الآن غضب':'جوعه الأخير',2);b.go=false;giveBack(b);vx(b,b.ph>2?'rage':'roar');sfx('riser',{v:.5,r:1.6});sfx('boom',{w:.1,v:.7});duck(.25,1.6);buzz(110);coin(6);P.feast=Math.min(100,P.feast+20);burst(b.x,1.6,b.z,[.7,.1,.5],34,8);
 if(HEAT(10)&&b.ph===3){const e=spawn(0,b);miniMake(e,'cub')}ui()};
const copyCat=b=>{const id=b.learn[Math.random()*b.learn.length|0],tm=D().tm,a=ang(b,P);num(b.x,3.4*b.sc,b.z,'يقلّد '+TN[id]+'!','c');sfx('call',{x:b.x,r:.8});
 if(id==='fire'||id==='steam')for(const o of[-.3,0,.3])shots.push({x:b.x,z:b.z,a:a+o,v:6.5,t:2.6,d:12,c:[1,.4,.1],big:1,fire:1});
 else if(id==='bolt'||id==='lid')for(let i=0;i<5;i++)bomb(P.x+(i?rnd(-3.5,3.5):0),P.z+(i?rnd(-3.5,3.5):0),1.3,(.8+i*.18)*tm,13,{c:[.9,.7,.05],bc:[1,.9,.3],sf:'bolt'});
 else if(id==='rain')for(let i=0;i<9;i++)bomb(P.x+rnd(-5,5),P.z+rnd(-5,5),1.25,(.8+i*.13)*tm,11,{c:[.35,.55,.08],bc:[.45,.6,.15],fall:1,m:ME.ball,fs:.5,fc:[.20,.30,.035],fk:0});
 else if(id==='beam')for(let i=-1;i<2;i++)beamL(b.x,b.z,a+i*.5,14,.7,(.9+Math.abs(i)*.35)*tm,14,{c:[1,.5,.05],bc:[1,.6,.1],sf:'beam'});
 else if(id==='ice'){bomb(b.x,b.z,5,1.05*tm,9,{c:[.15,.7,.8],bc:[.5,.9,1],sf:'ice',end:q=>{if(dist(q,P)<q.r)P.chill=2.2}})}
 else if(id==='storm'){P.pull=2.2;P.px=b;for(let i=0;i<3;i++)bomb(b.x,b.z,2.6,(1.2+i*.5)*tm,12,{c:[.8,.4,.1],sf:'storm'})}
 else if(id==='knives')b.orb=5;
 else for(let i=0;i<2;i++){const e=spawn(0,b);e.max=e.hp}};
const pickAtk=(b,d,FR)=>{if(b.bk)return bkPick(b,d,FR);const o=[],ph=b.ph;if(d<3.9*b.sc)o.push('bite','bite');if(bHas('chili')&&d<FR)o.push('fire','fire');if(bHas('mint'))o.push('ice');if(bHas('coffee')&&d>3)o.push('rush','rush');if(bHas('lemon'))o.push('bolt');if(bHas('raisin')&&foes.length<2)o.push('call');if(o.length<2)o.push('hop');
 if(ph>1){o.push('wave','claw');if(d>4)o.push('hop')}if(ph>2)o.push('spit','wave');if(b.learn.length&&stat.t>(b.cpT||0)){o.push('copy','copy');if(Math.random()<.45)return'copy'}const f=o.filter(k=>k!==b.lastA);return(f.length?f:o)[Math.random()*(f.length||o.length)|0]};
/* زمن الخروج من كل ضربة بحسب مكان اللاعب الآن. تثبت الضربة اتجاهها قبل هذا الزمن */
const RW=1.5;/* نصف عرض الانقضاض × الحجم */
const bNeed=(b,s,FR)=>{const d=dist(b,P),sc=b.sc;return s==='bite'?fairT(1.75*sc):s==='fire'?fairT(Math.min(d,FR)*.52):s==='claw'?fairT(Math.min(d,4.4*sc)*.55):s==='rush'?fairT(RW*sc+.2):.5};
/* بدء ضربة جديدة */
const atkGo=(b,d,FR,st,tm)=>{const sc=b.sc;b.s=b.lastA=rgPick(b)||pickAtk(b,d,FR);if(RGS[b.s])toast(RGN[b.s],1.3);b.go=false;b.rb=0;b.da=undefined;b.nt=1;if(b.s==='copyS'){if(stat.t<b.cpS){b.s='walk';b.t=.5;return}b.cpS=stat.t+3;b.s='copy';b.us=1}else b.us=0;b.miss=mix('coffee','raisin')&&Math.random()<.35?rnd(.8,1.4)*(Math.random()<.5?-1:1):0;b.t=b.tt=({bite:.6,fire:.8,ice:.75,rush:.75,bolt:.6,call:.8,hop:.65,wave:.8,claw:.55,spit:.7,copy:.7,...BKT,...RGS}[b.s]-st*.012)*tm*(b.ph>2?.86:1);b.lk=b.s==='maw'?fairT(3.7*sc-Math.min(d,3.7*sc))+.12:RGS[b.s]?.3:BKT[b.s]?bkNeed(b,b.s):bNeed(b,b.s,FR);b.t=b.tt=Math.max(b.tt,b.lk+(['fire','claw','rush','roll','steal','side','slam'].includes(b.s)?.26:0));if(b.s==='hop'||b.s==='wave'){b.tx=b.s==='hop'?P.x:lerp(b.x,P.x,.5);b.tz=b.s==='hop'?P.z:lerp(b.z,P.z,.5)}fx.push({k:'glint',x:b.x+Math.sin(b.a)*1.5*b.sc,y:2.5*b.sc,z:b.z+Math.cos(b.a)*1.5*b.sc,t:.32,T:.32});b.s==='call'&&sfx('call',{x:b.x});vx(b,'atk',{v:b.ph>2?1.12:1,r:b.ph>2?.94:1});rgWind(b)};
const BIGZ=()=>zones.some(q=>q.T&&q.t>0&&q.t<.55);
const think=dt=>{const b=B;if(b.bk)bkTick(b);const d=dist(b,P),st=Math.min(stage,LASTS),tm=D().tm,sc=b.sc;b.flash-=dt;b.roar-=dt;b.mv=0;b.grow=Math.min(1,b.grow+dt*1.3);b.up=Math.max(0,(b.up||0)-dt);for(const k in b.taste)b.taste[k]=Math.max(0,b.taste[k]-dt*.045);
 if(b.s==='drop'){b.t-=dt;b.y=Math.max(0,b.y-dt*17);if(b.y===0&&!b.ld){b.ld=1;slam_(b.x,b.z,4.2*b.sc);shake=.8;sfx('stomp');burst(b.x,.2,b.z,[.95,.93,.9],26,7)}if(b.y===0&&b.t<=0){b.s='walk';b.t=1.6;b.roar=1.1;shake=.6;sfx('stomp');vx(b,'roar',{w:.12});sfx('imp');duck(.25,1.8);buzz(90);crack(b.x,b.z,3*b.sc)}return}
 if(b.s==='flee'){b.t-=dt;if(b.t<1.08){if(b.ps){b.ps=null;shock(b.x,b.z,7,[2.4,1.6,.7],.5);dust(b.x,b.z,3*b.sc);sfx('dash',{x:b.x,r:.6})}b.y+=dt*16}if(b.t<=0){const nb=tameBk(b.bk);B=null;stage++;coin(20);bump('beasts');beastFell();beastOut();heal(30+(has('honey')?15:0),true);reward();if(nb)toast(`تبعك ${petName(nb)} الصغير!`,2.6)}return}
 if(b.burn>0){b.burn-=dt;b.hp-=dt*5}b.slow-=dt;
 if(b.hp<=0){if(stage<(run.end??LASTS)&&run.kind!=='duel'){b.s='flee';b.t=1.5;b.ps='stun';b.hid=0;slo=.75;filmFell(b,1.55)||cine(b,1.5,.66);fx.push({k:'lum',x:b.x,z:b.z,r:9,c:[2.6,1.8,.7],t:.7,T:.7});burst(b.x,1.5*b.sc,b.z,[1,.7,.2],34,8);P.slowT=0;shots=[];foes=[];zones=[];toast(WIN_+' '+(b.bk?BKN[b.bk].win:'هرب الوحش'),2);vx(b,'end');duck(.3,1)}else{slo=1.1;b.ps='stun';b.hid=0;b.poof=.32;slam_(b.x,b.z,5);burst(b.x,1.5,b.z,[.5,.25,.6],50,9);burst(b.x,2,b.z,[1,.75,.2],40,11);shake=1;sfx('boom');sfx('imp',{v:1.1});vx(b,'end',{w:.12});duck(.1,2);finish(true)}return}
 if(b.ph<3&&b.hp<b.max*(b.ph===1?.66:.33)&&b.s!=='up'){b.hp=b.max*(b.ph===1?.66:.33);phaseUp(b);return}
 if(b.s==='up'){b.t-=dt;b.a=turn(b.a,ang(b,P),dt*3);if(b.t<=0){b.s='walk';b.t=.7;ripple(b.x,b.z,12*(b.ph>2?1.1:1),6.2);if(b.ph>2)setZ(.45,()=>ripple(b.x,b.z,12,6.2));slam_(b.x,b.z,3.4*b.sc);sfx('stomp',{x:b.x});shake=.5}return}
 if(b.orb>0){b.orb-=dt;for(let j=0;j<3;j++){const a=b.orb*3+j*TAU/3,q={x:b.x+Math.sin(a)*3.4*sc,z:b.z+Math.cos(a)*3.4*sc};if(dist(q,P)<.85)hurt(10)}}
 if(b.frz>0){b.frz-=dt;return}
 vMut(b);b.t-=dt;b.open-=dt;
 const sp=(b.slow>0?.65:1)*(bHas('honey')?.8:1)*[1,1.10,1.32][b.ph-1],tr=(bHas('nut')?1.4:2.6)*dt,to=ang(b,P)+(b.miss||0),FR=mix('chili','lemon')?7.6:6;
 if(b.s==='walk')rgDash(b,dt,d,to);if(b.s==='walk'&&b.ds>0)b.a=turn(b.a,to,tr);else if(b.s==='walk'){if(b.bk){if(b.roar<=0||b.stl)bkMove(b,dt,d,sp,to,sc);else b.a=turn(b.a,to,tr)}else b.a=turn(b.a,to,tr);if(!b.bk&&d>2.6*sc&&b.roar<=0){b.mv=1;b.x+=Math.sin(b.a)*2.5*sp*dt;b.z+=Math.cos(b.a)*2.5*sp*dt;const o=b.walk/Math.PI|0;b.walk+=dt*7*sp;if((b.walk/Math.PI|0)!==o)sfx('pad4',{x:b.x,r:1.15-st*.07})}
  if(bHas('honey')&&(b.pool-=dt)<0){b.pool=1.3;zones.push({k:'honey',x:b.x-Math.sin(b.a)*1.5,z:b.z-Math.cos(b.a)*1.5,r:1.3,t:5,hot:mix('honey','chili')})}
  if(b.t<=0&&BIGZ()&&(b.bw=(b.bw||0)+1)<5)b.t=.22;else if(b.t<=0){b.bw=0;atkGo(b,d,FR,st,tm)}}
 else if(RGS[b.s])rgStep(b,dt,d,to,tm,sc,st);
 else if(!b.go&&b.fk&&rgFeint(b,d,FR,st,tm)){}
 else if(b.bk&&BKS[b.s])bkStep(b,dt,d,to,tm,sc,st);
 else if(b.s==='stun'){if(b.t<=0){b.s='walk';b.t=.8}}
 else if(!b.go){if(!['bite','hop','wave'].includes(b.s))b.a=turn(b.a,to,tr*(b.s==='rush'?1.3:1.1)*(b.t>b.lk?1:0));
  const sx=Math.sin(b.a),cz=Math.cos(b.a),g=1-b.t/b.tt,R=[.8,.03,.02];if(b.s==='bite')mark('disc',b.x+sx*2.4*sc,b.z+cz*2.4*sc,0,[1.7*sc,1,1.7*sc],R,.6,g);if(b.s==='fire')mark('sector',b.x,b.z,b.a,[FR,1,FR],[.95,.16,.01],.6,g);if(b.s==='claw')mark('sector',b.x,b.z,b.a,[4.4*sc,1,4.4*sc],R,.65,g);if(b.s==='rush')mark('box',b.x+sx*8,b.z+cz*8,b.a,[RW*2*sc,.01,16],R,.6,g);if(b.s==='hop'||b.s==='wave')mark('disc',b.tx,b.tz,0,[2,1,2],b.s==='wave'?[1,.45,.05]:R,.6,g);if(b.s==='copy')sprite(b.x,3.2*sc,b.z,1.4+Math.sin(time*20)*.2,[1.8,.6,1.8],.6);
  if(b.t<=0){b.go=true;const s=b.s;if(s==='bite'){b.t=.45;if(Math.hypot(b.x+sx*2.4*sc-P.x,b.z+cz*2.4*sc-P.z)<1.75*sc)hurt(17);slam_(b.x+sx*2.4*sc,b.z+cz*2.4*sc,1.7*sc);sfx('chomp',{x:b.x})}
   if(s==='claw'){b.t=.4;b.cn=(b.cn||0)+1;const q=ang(b,P);if(d<4.4*sc&&Math.cos(q-b.a)>.85)hurt(13);for(let i=0;i<7;i++){const a=b.a+(i/6-.5)*1.0;burst(b.x+Math.sin(a)*3.6*sc,.5,b.z+Math.cos(a)*3.6*sc,[.9,.8,.9],2,3)}sfx('swingBig',{x:b.x,r:.6,v:1.6});if(b.cn<(b.ph>2?3:2)){b.go=false;b.lk=bNeed(b,'claw',FR);b.t=b.tt=Math.max(.42*tm,b.lk+.14);return}b.cn=0}
   if(s==='hop'||s==='wave')b.t=.5;if(s==='fire'){sfx('fireB',{x:b.x});b.t=1;b.open=1.5}if(s==='rush'){b.t=1.6;sfx('charge',{x:b.x})}
   if(s==='spit'){b.t=1.2;for(let i=0;i<6;i++)bomb(P.x+(P.mx||0)*i*.8+rnd(-1.5,1.5),P.z+(P.mz||0)*i*.8+rnd(-1.5,1.5),1.35,(.75+i*.2)*tm,12,{fall:1});sfx('gulp',{x:b.x,r:.8})}
   if(s==='copy'){b.t=.9;if(b.us&&b.stl)bkUse(b);else if(b.learn.length){b.cpT=stat.t+7;copyCat(b)}}
   if(s==='ice'){b.t=.6;const n=9+st;for(let i=0;i<n;i++)shots.push({x:b.x,z:b.z,a:i/n*TAU+b.a+.2,v:4.6,t:3.4,d:10,c:FOODS.mint.c});if(b.ph>2)setZ(.45,()=>{for(let i=0;i<n;i++)shots.push({x:b.x,z:b.z,a:(i+.5)/n*TAU+b.a+.2,v:4.6,t:3.4,d:10,c:FOODS.mint.c})});sfx('iceB',{x:b.x})}
   if(s==='bolt'){b.t=.7;for(let i=0;i<3+Math.min(3,st);i++){const q={x:i?P.x+rnd(-4,4):P.x,z:i?P.z+rnd(-4,4):P.z};keep(q,8.5*AZ);zones.push({k:'bolt',...q,r:mix('lemon','mint')?1.8:1.35,t:.95*tm,T:.95*tm})}}
   if(s==='call'){b.t=1.4;for(let i=0;i<2;i++){const e=spawn(i&&st>1?WK[Math.random()*WK.length|0]:0,b);if(mix('raisin','honey'))e.slow=99;if(mix('nut','raisin'))e.hp*=1.9;e.max=e.hp;e.boom=mix('chili','raisin')}}}}
 else{if(b.s==='fire'){b.a=turn(b.a,to,dt*.6);const q=ang(b,P);if(d<FR&&Math.cos(q-b.a)>.87)hurt(12);for(let i=0;i<2;i++){const a=b.a+rnd(-.5,.5),r=rnd(1.5,FR-.5);bits.push({x:b.x+Math.sin(a)*r,y:.8,z:b.z+Math.cos(a)*r,vx:Math.sin(a)*4,vy:2,vz:Math.cos(a)*4,c:[1,.5,.1],l:.35,s:.4,g:1})}}
  if(b.s==='rush'){const rv=mix('coffee','honey')?9:13.5;b.x+=Math.sin(b.a)*rv*dt;b.z+=Math.cos(b.a)*rv*dt;b.walk+=dt*20;if(d<RW*sc)hurt(18);if(keep(b,8.2*AZ)){b.s='stun';b.t=mix('nut','coffee')?3.6:2;shake=.6;slam_(b.x,b.z,3*sc);toast('داخ!',.8);sfx('stomp',{x:b.x});sfx('dizzy',{x:b.x,w:.15});vx(b,'hurt',{w:.1});buzz(60);return}}
  if(b.s==='hop'||b.s==='wave'){const k=Math.min(1,dt*9);b.x+=(b.tx-b.x)*k;b.z+=(b.tz-b.z)*k;b.y=Math.sin(clamp(b.t/.5,0,1)*Math.PI)*(b.s==='wave'?4:2.5);if(b.t<=0){b.y=0;shake=.4;slam_(b.x,b.z,2.6*sc);sfx('stomp',{x:b.x,v:.7,r:1.2});if(dist(b,P)<2)hurt(14);if(b.s==='wave'){ripple(b.x,b.z);if(b.ph>2)setZ(.5,()=>ripple(b.x,b.z))}}}
  if(b.t<=0){b.s='walk';b.miss=0;const chain=Math.random()<(b.ph>2?.5:b.ph>1?.36:.13)+D().ch;b.t=rgChain(b,chain?.42:(1.4-st*.09)*(.5+tm*.5)*(mix('coffee','lemon')?.72:1)*[1,.88,.66][b.ph-1])}}
 if(d<1.75*sc&&b.s!=='stun'&&b.y<1&&!(b.go&&BKT[b.s]&&b.s!=='plate'&&b.s!=='bub')&&!rgHid(b)){const a=ang(b,P);P.x=b.x+Math.sin(a)*1.75*sc;P.z=b.z+Math.cos(a)*1.75*sc}keep(b,8.3*AZ)};
/* أفعال مؤجلة بزمن اللعب */
let LATER=[];const setZ=(t,f)=>LATER.push({t,f});const stepLater=dt=>{for(const l of LATER)l.t-=dt;const r=LATER.filter(l=>l.t<=0);LATER=LATER.filter(l=>l.t>0);for(const l of r)if(mode==='play')l.f()};
