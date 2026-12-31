/* فُتات — عمق القتال: خلط التعويذات، الوليمة الكبرى، المراوغة المثالية، أخطار الساحة */
const MIX=[
 {id:'flame',a:'storm',b:'fire',n:'دوامة اللهب',t:'كرة نار تمر في الإعصار فتشعله: ضرر مضاعف وحرق'},
 {id:'shatter',a:'ice',b:'bolt',n:'التحطيم',t:'البرق على عدو متجمد يحطّم الجليد ويصيب من حوله'},
 {id:'scald',a:'ice',b:'fire',n:'انفجار البخار',t:'النار على عدو متجمد تفجّر سحابة بخار حارقة'},
 {id:'hot',a:'knives',b:'fire',n:'السكاكين المحمّاة',t:'ألقِ النار والسكاكين حولك فتشتعل وتزيد ضررها'},
 {id:'volt',a:'lid',b:'bolt',n:'القدر المكهرب',t:'ألقِ البرق والغطاء عليك فيصعق كل من يقترب'}];
const mixed=(id,x,z)=>{const m=MIX.find(m=>m.id===id);if(P.mt&&P.mt[id]>stat.t)return;(P.mt??={})[id]=stat.t+1.2;num(x,3,z,m.n+'!','c');gain(6);bump('mixes');if(!SAVE.mixes.includes(id)){SAVE.mixes.push(id);save();toast('خلطة من يدك: '+m.n,2)}};
/* يُستدعى قبل كل ضربة تعويذة: t الهدف، id التعويذة */
const react=(t,id,m=1)=>{if(!(t.frz>0))return;
 if(id==='bolt'){t.frz=0;mixed('shatter',t.x,t.z);fx.push({k:'nova',x:t.x,z:t.z,t:.35,T:.35,r:2.4,c:[.6,1.6,2],ice:true});sfx('die2',{x:t.x,r:.8,v:1.3});area(t.x,t.z,2.4,22*m,'mix')}
 if(id==='fire'){t.frz=0;mixed('scald',t.x,t.z);upX('sc',25,'c7');fx.push({k:'nova',x:t.x,z:t.z,t:.45,T:.45,r:3,c:[1.5,1.6,1.7]});for(let i=0;i<8;i++)fx.push({k:'puff',x:t.x+rnd(-1,1),z:t.z+rnd(-1,1),t:.7,T:.7});sfx('steam',{x:t.x,v:1.3});area(t.x,t.z,3,17*m,'mix')}};
/* ---------- الوليمة الكبرى ---------- */
const gain=n=>{n*=1+.03*xf('w',3);if(perk('feast'))n*=1.15;if(P.feast<100){P.feast=Math.min(100,P.feast+n);if(P.feast>=100){sfx('reward',{v:.8});toast('الوليمة استوت!',1.2)}}};
const feast=()=>{if(mode!=='play'||cur!=='play')return;if(P.feast<100){sfx('no');return}P.feast=0;SAVE.cnt.feast++;bump('feast');P.inv=Math.max(P.inv,1.6);P.cast=.6;const L=near(P,14),t=L.includes(B)?B:L[0]||{x:P.x+Math.sin(P.a)*3,z:P.z+Math.cos(P.a)*3};fx.push({k:'fork',x:t.x,z:t.z,t:.75,T:.75,to:t});sfx('whistle',{v:2,r:.6});sfx('call',{v:.4,r:.6});duck(.2,1.6);P.slowT=Math.max(P.slowT,.75)};
const feastHit=f=>{const x=f.x,z=f.z;shake=1;stop=.12;buzz(120);ink([1,.88,.55]);lines(f,.6,.6);dim_(.50,.9);flash([1.7,1.2,.4],.24,.35);swv(x,1,z,11,.050,.8);swv(x,1,z,6,.034,.6,.12);lite_(x,2,z,[12,8,2.4],13,.8);comet(x,.8,z,10,VGL,{v:9});vPow(x,1.4,z,2.6,[2.9,1.5,.12],.3);slam_(x,z,4.6);sfx('stomp');sfx('boom');sfx('guard',{r:.6});for(const t of near({x,z},5.2)){strike(t,t===B?190:95,{x,z},'feast',false,11);if(t!==B)t.frz=Math.max(t.frz,1)}if(solid()&&near({x,z},5.2).includes(B)){if(B.s!=='up'&&B.s!=='flip'){B.s='stun';B.t=2.2;B.go=false}}heal(12);xp(XPT.feast,'الوليمة');burst(x,.4,z,[.95,.9,.8],40,9);for(const r of[3,5.4])fx.push({k:'nova',x,z,t:.55,T:.55,r,c:[2.4,1.7,.5]});fx.push({k:'stuck',x,z,t:1.3,T:1.3})};
/* ---------- المراوغة المثالية ---------- */
const perfect=()=>{if(P.dw<=0)return false;P.dw=0;P.slowT=Math.max(P.slowT,.9);P.pw=2.5;P.dcd=0;P.dc=Math.min(2,P.dc+1);SAVE.cnt.pd++;bump('pd');upX('pd',12,'b1');gain(12);bond(9);if((run.xpd=(run.xpd||0)+1)<=XPT.pdMax)xp(XPT.pd,'المراوغة');if(xf('s',3))heal(xf('s',3));num(P.x,3,P.z,'في وقتها!','c');jPerfect();PUN=Math.max(PUN,.018);shock(P.x,P.z,4.2,[.5,1.2,2.8],.45);sfx('salt',{v:.35,r:1.8});sfx('ready',{v:1.5});return true};
/* ---------- أخطار الساحة ---------- */
let hz_=0;
const hazards=(dt,ed)=>{if(run.kind==='duel'||nodeK==='germ')return;if((hz_-=ed)>0)return;if(B&&!['walk','stun'].includes(B.s)||foes.some(e=>e.mb&&e.s!=='walk')){hz_=.4;return}/* لا خطران كبيران معًا */const tm=D().tm;hz_=rnd(7,11)*(HEAT(4)?.5:1);
 if(stage===0){const q={x:P.x+rnd(-3,3),z:P.z+rnd(-3,3)};keep(q,8*AZ);zones.push({k:'tea',...q,r:2.1,t:1.5*tm,T:1.5*tm})}
 if(stage===1){const a=rnd(0,Math.PI);zones.push({k:'chop',x:P.x*.6,z:P.z*.6,a,r:1,t:1.5*tm,T:1.5*tm})}
 if(stage===2)for(let i=0;i<4;i++){const q={x:P.x+(i?rnd(-5,5):0),z:P.z+(i?rnd(-5,5):0)};keep(q,8.3*AZ);const T=(1.1+i*.22)*tm;zones.push({k:'icicle',...q,r:1.25,t:T,T})}
 if(stage===3){const v=Math.random()<.5,o=rnd(-1,1);for(let i=-1;i<2;i++){const c=(v?P.x:P.z)*.7+i*4.2+o;beamL(v?c:-9*AZ,v?-9*AZ:c,v?0:Math.PI/2,18*AZ,.8,(1.3+Math.abs(i)*.35)*tm,13,{c:[1,.32,.02],sf:'fireB',end:q=>{for(let j=0;j<6;j++)zones.push({k:'fireZ',x:q.x+Math.sin(q.a)*(j*4.6+1),z:q.z+Math.cos(q.a)*(j*4.6+1),r:.9,t:1.3})}})}}
 if(stage===4){const a=rnd(0,TAU);for(let i=0;i<4;i++)bomb(P.x+(i?rnd(-4.5,4.5):0),P.z+(i?rnd(-4.5,4.5):0),1.5,(1.1+i*.2)*tm,10,{c:[.25,.6,1],bc:[.7,.9,1],fall:1,m:ME.ball,fs:.7,fc:[.7,.85,1],fk:5,sf:'plop',end:q=>zones.push({k:'gas',x:q.x,z:q.z,r:1.3,t:1.6})})}};
const inChop=(q,o,w)=>{const dx=o.x-q.x,dz=o.z-q.z;return Math.abs(dx*Math.cos(q.a)-dz*Math.sin(q.a))<w};
const hazHit=q=>{
 if(q.k==='tea'){sfx('plop',{x:q.x,v:1.5,r:.7});sfx('steam',{x:q.x,v:.7});burst(q.x,.3,q.z,[.6,.25,.06],22,5);for(let i=0;i<7;i++)fx.push({k:'puff',x:q.x+rnd(-1.2,1.2),z:q.z+rnd(-1.2,1.2),t:.9,T:.9});if(dist(q,P)<q.r)hurt(13);area(q.x,q.z,q.r,30,true);fx.push({k:'spill',x:q.x,z:q.z,t:2.5,T:2.5,r:q.r})}
 if(q.k==='chop'){shake=.6;for(const i of[-5,0,5])crack(q.x+Math.sin(q.a)*i,q.z+Math.cos(q.a)*i,1.8,3.5);sfx('slam',{v:1.2,r:.8});sfx('knives',{v:.8,r:.7});for(let i=-8;i<9;i+=2)burst(q.x+Math.sin(q.a)*i,.2,q.z+Math.cos(q.a)*i,[.7,.45,.2],4,3);if(inChop(q,P,.95))hurt(16);for(const t of targets())if(inChop(q,t,t===B?1.6*B.sc:.95))strike(t,45,q,true);fx.push({k:'blade',x:q.x,z:q.z,a:q.a,t:.7,T:.7})}
 if(q.k==='icicle'){sfx('hit2',{x:q.x,r:.7,v:1.2});burst(q.x,.4,q.z,[.6,.9,1],9,4);if(dist(q,P)<q.r)hurt(11);area(q.x,q.z,q.r,18,true,t=>{t.slow=2});fx.push({k:'spike',x:q.x,z:q.z,t:.8,T:.8})}};
/* ---------- الرسم ---------- */
const ICE_=[.30,.82,.95];
const drawDepth=()=>{drawMoves();for(const q of zones){const g=1-q.t/q.T,c=[1.0,.16,.01];
  if(q.k==='tea'){mark('disc',q.x,q.z,0,[q.r,1,q.r],c,.7,g);const y=5.2-g*1.4;at(M.tea,I,[q.x+1.7,y,q.z-.8],[0,0,1.0+g*.9],[.30,.30,.30],[.75,.85,.88],5);if(g>.75)for(let i=0;i<14;i++){const u=i/14;sprite(lerp(q.x+.4,q.x,u),lerp(y+1.6,.2,u),q.z-1.2*(1-u),.34,[.9,.32,.05],.7*(g-.75)*4,19)}}
  if(q.k==='chop'){mark('box',q.x,q.z,q.a,[1.9,.01,28],c,.75,g);const y=6+(1-g)*5;blade(q.x,y,q.z,q.a)}
  if(q.k==='icicle'){mark('disc',q.x,q.z,0,[q.r,1,q.r],c,.7,g);const y=1+Math.max(0,1-g*g)*11;at('gem',I,[q.x,y+2.4,q.z],[Math.PI,q.x,0],[.95,2.6,.95],ICE_,5,{g:.1})}}
 for(const f of fx){const u=1-f.t/f.T;
  if(f.k==='blade')blade(f.x,-.6+Math.max(0,u-.6)*18,f.z,f.a);
  if(f.k==='spike')at('gem',I,[f.x,2.0-u*.4,f.z],[Math.PI,f.x,0],[.95*(1-u*.5),2.6*(1-u*.5),.95*(1-u*.5)],ICE_,5,{g:.1});
  if(f.k==='spill')mark('disc',f.x,f.z,f.x,[f.r,1,f.r],[.30,.08,.012],Math.min(1,f.t)*.9,0,20);
  if(f.k==='fork'||f.k==='stuck'){const y=f.k==='fork'?lerp(26,7.4,u**3):7.4+Math.max(0,u-.7)*50,s=6.2;if(f.k==='fork')mark('disc',f.x,f.z,0,[5.2,1,5.2],[.95,.65,.08],.8,u);put(M.fork,mul(trs([f.x,y,f.z],[Math.PI/2,.35,0]),trs(Z,Z,[s,s,s])),{s:[s,s,s]});if(f.k==='fork')for(let i=0;i<9;i++)sprite(f.x+Math.sin(i*2.4+time*9)*1.6,y-6+i*1.3,f.z+Math.cos(i*2.4+time*9)*1.6,.7,[2.4,1.6,.4],.6)}}
 if(P.arm>0&&P.volt)for(let i=0;i<2;i++){const a=rnd(0,TAU);zig({x:P.x,z:P.z},{x:P.x+Math.sin(a)*2.2,z:P.z+Math.cos(a)*2.2},1,.4,.16,[2,2,.8])}
 if(P.pw>0)sprite(P.x+Math.sin(P.a)*1.2,1.2,P.z+Math.cos(P.a)*1.2,.6,[2.4,1.8,.6],.5+.3*Math.sin(time*20))};
const blade=(x,y,z,a)=>{const s=[1.15,1.15,1.15];put(M.knife,mul(trs([x,y,z],[0,a+Math.PI/2,0]),mul(trs([5.2,1.5,0],[0,0,1.57]),trs(Z,Z,s))),{s})};
