/* فُتات — أنواع الجنود والزعماء الصغار: الأرقام، المناعات، الذكاء، التذكارات */
/* hp الصحة، c لون الشظايا، w زمن التحذير، r مدى البدء، s الصوت، sp السرعة، turn سرعة الالتفات */
const FT=[
 {n:'كسرة',hp:32,coin:1,w:.55,r:1.9,s:0,c:[.88,.64,.34],ing:'bread'},{n:'زيتونة',hp:38,coin:2,w:.7,r:8,s:1,c:[.5,.62,.2],ing:'olive'},{n:'مكعّب السكر',hp:105,coin:4,w:.95,r:2.4,s:2,c:[.96,.95,.93],ing:'sugar'},
 {n:'الملعقة العاكسة',hp:62,coin:3,w:.7,r:2.1,s:2,c:[.8,.82,.88],sp:2.1,turn:2.1,ing:'steel'},{n:'الفلفل الغاضب',hp:46,coin:3,w:.62,r:3.3,s:1,c:[.9,.2,.08],sp:2.7,ing:'pepper'},{n:'البصلة',hp:96,coin:3,w:.55,r:1.9,s:1,c:[.85,.75,.9],sp:2.0,ing:'onion'},{n:'الطبّاخة',hp:58,coin:4,w:.8,r:9,s:0,c:[.95,.9,.82],sp:2.6,ing:'flour'},{n:'لص الفتات',hp:150,coin:0,w:.5,r:0,s:0,c:[.4,.25,.12],sp:5.1,ing:'raisin'}];
const MB={tea:{t:10,n:'الإبريق الغاضب',at:['pour','steam','spout'],c:[.8,.85,1]},cleaver:{t:11,n:'الساطور',at:['chop','spin','jump'],c:[.8,.82,.88]},ice:{t:12,n:'ملك الثلج',at:['fan','slide','spikes'],c:[.6,.9,1]},mitt:{t:13,n:'قفاز الفرن',at:['punch','slam','clap'],c:[.85,.15,.1]},sponge:{t:14,n:'الإسفنجة',at:['bubbles','roll','jump'],c:[.95,.85,.3]},cub:{t:15,n:'صغير الوحش',at:['jump','slide'],c:[.5,.25,.6]}},MBS=['tea','cleaver','ice','mitt','sponge'];
for(const k in MB)FT[MB[k].t]={n:MB[k].n,hp:100,coin:25,w:.8,r:9,s:2,c:MB[k].c,sp:2.2,turn:3.4,ing:'gem'};
const WK=[0,1,3,4,5,6];/* من قد يستدعيه الوحش */
/* ---------- التذكارات: مكافأة كل زعيم صغير ---------- */
const REL={tea:{n:'بخار الإبريق',t:'كلما راوغت، لسع البخار من حولك.'},cleaver:{n:'حدّ الساطور',t:'كل خامس ضربة بسلاحك تساوي ضربتين ونصفًا.'},ice:{n:'قلب الجليد',t:'من يؤذيك يتجمد لحظة، هو ومن حوله.'},mitt:{n:'قفاز الفرن',t:'ضرر أقل بـ15%، ونار الأرض لا تؤذيك.'},sponge:{n:'رغوة سحرية',get t(){return`كل تعويذة تلقيها تعيد إليك ${hN(3)} من صحتك.`}}};
const rel=k=>(run.rel||[]).includes(k);
/* ---------- من يظهر في كل عالم ---------- */
const CREW=[[0,0,0,1],[0,0,1,4,3],[0,1,2,5,6],[0,4,4,3,2,6],[0,1,3,5,6,2]];
const pickFoe=()=>{const L=CREW[Math.min(stage,LASTS)];return L[run.rng()*L.length|0]};
const miniMake=(e,k)=>{const m=MB[k];e.t=m.t;e.mb=k;e.rb=k==='cub'?.6:.95;e.hp=BHP[Math.min(stage,LASTS)]*(k==='cub'?.10:.36)*D().hp*(HEAT(9)&&k!=='cub'?1.35:1);e.max=e.hp;e.s='walk';e.c=1.4;e.ab=0;e.sz=1;return e};
/* ---------- ما يحدث حين يُصاب: يعيد الضرر بعد المناعات ---------- */
const foeTake=(e,d,from,spell)=>{if(e.mb&&e.iv>stat.t)return 0;if(e.mb==='queen')return queenTake(e,d,spell);if(e.t>=20)return germTake(e,d,spell);const f=from?Math.cos(ang(e,from)-e.a):-1;
 if(e.t===3&&f>.15&&!(e.frz>0)&&spell!=='feast'){num(e.x,2.3,e.z,spell?'عكسها!':'صدّ','w');sfx('guard',{x:e.x,r:1.3,v:.7});if((spell==='fire'||spell==='bolt'||spell==='beam')&&stat.t>(e.rf||0)){e.rf=stat.t+.9;shots.push({x:e.x,z:e.z,a:ang(e,P),v:6.5,t:2.4,d:11,c:[1,.5,.12],fire:1})}return d*(spell?.08:.4)}
 if(e.t===4){if(spell==='fire'||spell==='haz'&&stage===3){const h=Math.min(e.max-e.hp,24);e.hp+=h;e.rage=4;e.burn=0;num(e.x,2.3,e.z,'لذيذ! +'+Math.round(h),'h');return 0}if(spell==='ice'){num(e.x,2.6,e.z,'يكره البرد!','c');return d*2.2}}
 if(e.t===5){if(e.iv>stat.t)return 0;const L=e.max/3,floor=(e.ly-1)*L;if(e.hp-d<=floor&&e.ly>1){d=e.hp-floor;e.ly--;e.iv=stat.t+.45;zones.push({k:'gas',x:e.x,z:e.z,r:1.7,t:2.6});burst(e.x,.9,e.z,[.9,.8,.95],14,5);sfx('die1',{x:e.x,r:1.2});num(e.x,2.3,e.z,'قشرة!','a')}}
 if(e.mb){if(e.mb==='sponge'&&spell&&!(e.open>0)&&spell!=='feast'){if((e.at_=e.at_||0)<stat.t){e.at_=stat.t+.25;e.ab++}num(e.x,3,e.z,'امتصّها','w');return d*.22}if(e.open>0)d*=e.mb==='sponge'?2:1.6}
 return d};
const foeDies=e=>{const F=FT[e.t];if(e.t>=20&&!e.mb)germDies(e);if(e.vr)virusOut(e);(run.ing??={})[F.ing]=(run.ing[F.ing]||0)+(e.elite?2:1);if(e.t===4)zones.push({k:'fireZ',x:e.x,z:e.z,r:1.4,t:2.6});if(e.mb&&e.mb!=='cub'){shake=.7;stop=.1;sfx('boom');sfx('imp');vx(e,'end',{w:.05});sfx('reward',{w:.5});bump('minis');for(const o of foes)if(o!==e)o.hp=0;shots=[]}};
/* ---------- الذكاء ---------- */
const go2=(e,q,v,w=1)=>{const a=ang(e,q);e.x+=Math.sin(a)*v*w*(FT[e.t].sp||2.35);e.z+=Math.cos(a)*v*w*(FT[e.t].sp||2.35)};
const windUp=(e,t)=>{e.s='wind';e.c=e.w=Math.max(t*D().tm,e.mb?.62:.55);fv(e,1.1)};
const foeAI=(e,ed,v,d)=>{const p=P,F=FT[e.t];if(e.mb==='queen'){queenAI(e,ed,v,d);return}if(e.t>=20){germAI(e,ed,v,d);return}if(e.mb){miniAI(e,ed,v,d);return}
 if(e.t===7){/* لص الفتات: يهرب ويتوقف ليسخر */ if((e.tz=(e.tz??3)-ed)<0){e.tz=rnd(3.2,4.6);e.s='taunt';e.c=1.15;sfx('coon_lol',{x:e.x,r:1.9,v:.5})}if(e.s==='taunt'){if(e.c<=0)e.s='walk';return}
  const a=ang(p,e),r=Math.hypot(e.x,e.z)/AZ,ca=Math.atan2(-e.x,-e.z);let q=a;if(r>6.2)q=turn(a,ca+(Math.sin(e.hop*.1+e.x)>0?1.25:-1.25),2.4);const s=(d<4.5?1:.6)*F.sp*v;e.x+=Math.sin(q)*s;e.z+=Math.cos(q)*s;e.a=q;return}
 if(e.t===6){/* الطبّاخة: تعالج الأكثر تضررًا وتبتعد */ if(e.s==='walk'){if(d<4.6)go2(e,{x:e.x*2-p.x,z:e.z*2-p.z},v);else if(d>7.5)go2(e,p,v,.7);if(e.c<=0){e.hl=foes.filter(o=>o!==e&&o.hp<o.max*.92).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0]||null;windUp(e,.9)}}
  else{if(e.hl&&e.hl.hp>0){const o=e.hl;for(let i=0;i<4;i++){const u=(time*2+i/4)%1;sprite(lerp(e.x,o.x,u),1.1+Math.sin(u*3.1)*.6,lerp(e.z,o.z,u),.35,[.5,1.8,.5],.7)}}if(e.c<=0){if(e.hl&&e.hl.hp>0){const h=e.hl.max*(e.hl.mb?.05:.38);e.hl.hp=Math.min(e.hl.max,e.hl.hp+h);num(e.hl.x,2.4,e.hl.z,'+'+Math.round(h),'h');sfx('heal',{x:e.x})}else{shots.push({x:e.x,z:e.z,a:ang(e,p),v:5,t:2.6,d:8,c:[.95,.8,.5]});sfx('spit',{x:e.x})}e.hitA=.25;e.s='walk';e.c=2.4}}return}
 if(e.s==='walk'){const rg=e.rage>0?1.45:1,ly=e.t===5?1+.32*(3-e.ly):1;e.rage=(e.rage||0)-ed;go2(e,p,v,d<(e.t===4?2.4:1.3)?0:rg*ly);if(e.c<=0&&d<F.r)windUp(e,F.w)}
 else if(e.s==='wind'){const g=1-e.c/e.w,sx=Math.sin(e.a),cz=Math.cos(e.a),R=[.8,.03,.02];
  if(e.t===4)mark('sector',e.x,e.z,e.a,[3.7,1,3.7],[.95,.2,.01],.6,g);else mark('disc',e.x+sx*1.25,e.z+cz*1.25,0,[1.25,1,1.25],R,.6,g);
  if(e.c<=0){e.hitA=.25;const near_=Math.hypot(e.x+sx*1.25-p.x,e.z+cz*1.25-p.z)<1.35;if(e.t===4){sfx('fireB',{x:e.x,r:1.5,v:.6});for(let i=0;i<9;i++){const a=e.a+rnd(-.45,.45),r=rnd(.8,3.4);flame(e.x+Math.sin(a)*r,.8,e.z+Math.cos(a)*r,1,.4)}if(d<3.8&&Math.cos(ang(e,p)-e.a)>.85)hurt(10)}else{sfx('stab',{x:e.x,r:e.t===3?.7:1});if(near_){hurt(e.t===3?13:10);if(e.t===3){const a=ang(e,p);p.x+=Math.sin(a)*1.6;p.z+=Math.cos(a)*1.6}}}e.s='walk';e.c=e.t===5?1.1:1.7}}};
/* الزعماء الصغار: هجمة من قائمته، ثم لحظة ضعف بعد الهجمة الكبيرة */
const vuln=(e,t)=>{e.open=t;num(e.x,3.2,e.z,'الآن!','c')};
const miniAI=(e,ed,v,d)=>{if(miniTry(e))return;vMut(e);const p=P,tm=D().tm*(e.rg?.84:1),sz=e.sz||1;mrWalk(e,ed,p,d);e.open=Math.max(0,(e.open||0)-ed);if(e.mb==='sponge'&&e.ab>=7&&e.s!=='wring'){e.s='wring';e.c=.9;toast('امتلأت! ابتعد، ستنعصر',1.2)}
 if(e.mb==='ice'&&!e.cut&&e.hp<e.max*.5){e.cut=1;e.sz=.72;e.max=e.hp=e.hp*.62;const o={...e,x:e.x+1.5,z:e.z,v:{},kx:0,kz:0,c:1.2};foes.push(o);burst(e.x,1.2,e.z,[.6,.9,1],30,7);sfx('die2',{x:e.x,r:.7});toast('انشقّ نصفين!',1.4);return}
 if(e.s==='walk'){if(e.open>0){e.c=Math.max(e.c,.3);return}go2(e,p,v,d>2.6?1:0);if(e.c<=0){const L=MB[e.mb].at.filter(a=>a!==e.last);e.at=e.last=L[Math.random()*L.length|0];windUp(e,{pour:.6,steam:.9,spout:.55,chop:.6,spin:.75,jump:.75,fan:.6,slide:.7,spikes:.55,punch:.6,slam:.75,clap:.65,bubbles:.6,roll:.7}[e.at]*(e.rg?.86:1));e.tx=p.x;e.tz=p.z;e.n=0;mrNew(e)}return}
 if(e.s==='wring'){e.a+=ed*14;if(e.c<=0){e.ab=0;ripple(e.x,e.z,12,6,[.5,.8,1.3]);for(let i=0;i<10;i++)shots.push({x:e.x,z:e.z,a:i/10*TAU,v:3.6,t:3.4,d:9,c:[.6,.85,1]});sfx('stomp',{x:e.x});e.s='walk';e.c=.6;vuln(e,4)}return}
 if(e.s==='wind'){if(mrWind(e,p,ed))return;const g=1-e.c/e.w,R=[.8,.03,.02],A=e.at;if(['spin','slide','roll','punch'].includes(A)){if(e.c>.46)e.a=turn(e.a,ang(e,p),ed*5);const L=A==='punch'?4.5:15;mark('box',e.x+Math.sin(e.a)*L/2,e.z+Math.cos(e.a)*L/2,e.a,[2.5*sz,.01,L],R,.6,g)}if(A==='jump'||A==='slam')mark('disc',e.tx,e.tz,0,[2.2,1,2.2],R,.6,g);if(A==='clap')mark('sector',e.x,e.z,e.a,[4.6,1,4.6],R,.6,g);
  if(e.c<=0){e.hitA=.3;e.s='act';e.c=.5;const a=ang(e,p);
   if(A==='pour'){for(let i=0;i<5;i++)bomb(p.x+(i?rnd(-3.4,3.4):0),p.z+(i?rnd(-3.4,3.4):0),1.35,(.75+i*.15)*tm,10,{c:[.7,.28,.03],bc:[.6,.25,.06],end:q=>zones.push({k:'fireZ',x:q.x,z:q.z,r:1.2,t:2})});sfx('swell',{x:e.x})}
   if(A==='steam'){ripple(e.x,e.z,11,5.6,[1.3,1.3,1.4]);setZ(.55*tm,()=>ripple(e.x,e.z,11,5.6,[1.3,1.3,1.4]));sfx('steam',{x:e.x,v:1.4});e.c=1.1;setZ(1.0,()=>vuln(e,2.4))}
   if(A==='spout'||A==='fan'){const n=A==='fan'?11:7,w=A==='fan'?TAU:1.7;for(let i=0;i<n;i++)shots.push({x:e.x,z:e.z,a:a+(i/(A==='fan'?n:n-1)-.5)*w,v:5,t:2.8,d:9,c:A==='fan'?FOODS.mint.c:[.8,.4,.1]});sfx(A==='fan'?'iceB':'spit',{x:e.x})}
   if(A==='chop'){for(let i=0;i<3;i++)setZ(i*.42*tm+.01,()=>beamL(e.x,e.z,ang(e,P)+(i-1)*.12,12,.75,.55*tm,14));e.c=2.1*tm;setZ(1.9*tm,()=>vuln(e,2.4))}
   if(A==='spikes')for(let i=0;i<6;i++)bomb(e.x+Math.sin(a)*(1.6+i*1.45),e.z+Math.cos(a)*(1.6+i*1.45),1.15,(.45+i*.12)*tm,11,{c:[.15,.7,.85],bc:[.6,.9,1],sf:'hit2'});
   if(A==='bubbles'){for(let i=0;i<9;i++)shots.push({x:e.x,z:e.z,a:a+(i-4)*.33,v:3.1+i%3*.5,t:4,d:9,c:[.6,.85,1]});sfx('plop',{x:e.x})}
   if(A==='clap'){if(d<4.8&&Math.cos(a-e.a)>.8)hurt(15);ripple(e.x,e.z,10,7);sfx('slam',{x:e.x});shake=.3}
   if(['spin','slide','roll'].includes(A)){e.c=.85;sfx('charge',{x:e.x})}if(A==='punch'){e.c=.32;sfx('dash',{x:e.x,r:.7})}if(A==='jump'||A==='slam'){e.c=.5}}return}
 /* تنفيذ الحركة */ const A=e.at;if(['spin','slide','roll','punch'].includes(A)){const k=A==='punch'?13:12;e.x+=Math.sin(e.a)*k*ed;e.z+=Math.cos(e.a)*k*ed;if(A!=='punch')e.sp_=(e.sp_||0)+ed*18;if(d<1.25*sz+.2)hurt(13);if(keep(e,8.3*AZ)&&A!=='punch'&&!e.bn){e.bn=1;shake=.3;sfx('stomp',{x:e.x,v:.6});if(A==='roll'||A==='slide')e.a+=Math.PI*.8}}
 if(A==='jump'||A==='slam'){const k=Math.min(1,ed*9);e.x+=(e.tx-e.x)*k;e.z+=(e.tz-e.z)*k;e.y=Math.sin(clamp(e.c/.5,0,1)*Math.PI)*3}
 if(e.c<=0){e.y=0;e.bn=0;if(A==='jump'||A==='slam'){shake=.35;slam_(e.x,e.z,2.4);sfx('stomp',{x:e.x});if(dist(e,p)<2.3)hurt(14);ripple(e.x,e.z,10,6);if(A==='slam')for(let i=0;i<3;i++){const q=i*TAU/3+e.a;zones.push({k:'fireZ',x:e.x+Math.sin(q)*2.4,z:e.z+Math.cos(q)*2.4,r:1.3,t:3.5})}}
  if(A==='punch'&&++e.n<3){e.s='wind';e.c=e.w=Math.max(.5,.42*tm);return}if(A==='punch'||A==='roll'||A==='slam')vuln(e,1.8);e.s='walk';e.c=(e.mb==='cub'?1.6:1.15)*(.5+tm*.5)*(e.rg?.62:1);if(e.rg&&(e.cm=(e.cm||0)+1)<3&&Math.random()<.45&&!(e.open>0))e.c=.14;else e.cm=0}};
/* ---------- نهاية معركة الزعيم الصغير: تذكار ---------- */
const relicEv=k=>({n:REL[k].n,i:'r_'+k,t:REL[k].t,o:[['علّقه على مئزرك',null,()=>{(run.rel??=[]).push(k);ui();return'معك حتى نهاية الجولة. لا تدعه يرى وجهه الآن.'}]]});
