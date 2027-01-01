/* فُتات — التعويذات: بياناتها، إلقاؤها، تأثيراتها المرئية */
const SPELLS={
 fire:{n:'كرة الفلفل',ty:'هجوم',cd:4.5,c:[1,.36,.12],d:'فلفلة غاضبة تطير، تنفجر، وتحرق كل من حولها.'},
 bolt:{n:'صاعقة الليمون',ty:'هجوم',cd:6,c:[1,.86,.2],d:'عصرة واحدة، وبرق يقفز بين أقرب خمسة.'},
 rain:{n:'مطر الزيتون',ty:'هجوم',cd:11,c:[.62,.78,.2],d:'ثماني زيتونات عملاقة، وثمانية رؤوس تحتها.'},
 beam:{n:'شعاع الزعفران',ty:'هجوم',cd:11,c:[1,.62,.1],d:'خيط ذهبي يخترق صفًا كاملًا، ولا يترك أقربهم.'},
 ice:{n:'موجة النعناع',ty:'تحكم',cd:9,c:[.35,.9,.85],d:'نَفَس بارد يجمّد الجنود ثانيتين، ويُسكت الوحش لحظة.'},
 storm:{n:'إعصار البهارات',ty:'تحكم',cd:10,c:[.92,.5,.24],d:'دوامة تسحبهم إلى الهاون، ثم تطحنهم.'},
 salt:{n:'ساعة الملح',ty:'تحكم',cd:16,c:[.78,.8,1],d:'اقلب الساعة: يبطؤ الجميع إلا أنت، أربع ثوانٍ ونصفًا.'},
 lid:{n:'غطاء القدر',ty:'دفاع',cd:12,c:[.95,.6,.32],d:'اختبئ تحت الغطاء: يمتص 45 ضررًا لسبع ثوانٍ.'},
 broth:{n:'مرق الشفاء',ty:'دفاع',cd:22,c:[.45,.85,.35],get d(){return`وصفة الجدات: ${hN(30)} من صحتك خلال ثلاث ثوانٍ.`}},
 steam:{n:'خطوة البخار',ty:'دفاع',cd:6,c:[.8,.88,.95],d:'تتبخر وتظهر أمامك، ويلسع البخار من بقي خلفك.'},
 knives:{n:'سكاكين دوّارة',ty:'استدعاء',cd:12,c:[.75,.82,.92],d:'أربع سكاكين تحرسك، وتدور حولك ست ثوانٍ.'},
 ally:{n:'حليف العجين',ty:'استدعاء',cd:18,c:[.98,.74,.42],d:'اعجن صديقًا: يقاتل معك 14 ثانية.'}};
const SID=Object.keys(SPELLS);
SAVE.load=SAVE.load.filter(k=>SPELLS[k]).slice(0,3);while(SAVE.load.length<3)SAVE.load.push(SID.find(k=>!SAVE.load.includes(k)));
const fx=[],allies=[];
const cdOf=s=>SPELLS[s.id].cd*(has('coffee')?.8:1)*(P.haste||1)*(1-.12*(s.lv-1))*(1-.04*xf('l',1));
const cast=(i,dir)=>{const s=P.sp&&P.sp[i];if(mode!=='play'||!s)return;if(s.stl){sfx('no');num(P.x,2.8,P.z,'معه! اضرب ذيله','w');return}if(s.cd>0){sfx('no');return}
 let T=near(P,11)[0];const id=s.id,ml=mS(id),m5=ml>4,m=(1+.3*(s.lv-1))*(own.some(k=>FOODS[k].up===id)?1.35:1)*mDmg(ml);
 if(dir){P.a=dir.a;const q=near(P,12).map(t=>[Math.abs(turn(0,ang(P,t)-dir.a,9)),t]).filter(q=>q[0]<.6).sort((a,b)=>a[0]-b[0])[0];T=q&&q[1]}else if(T&&!['broth','lid','steam','salt'].includes(id))P.a=ang(P,T);const RD=dir?1+dir.r*8:0;
 const sn=Math.sin(P.a),cs=Math.cos(P.a);s.cd=cdOf(s);P.cast=.38;vCast(id);stat.casts++;bump('casts');if(!tally().sp.includes(id))tally().sp.push(id);if(id==='fire')warm(TBL.fire);if(rel('sponge'))heal(3);const cell=$('sp').children[i];if(cell){cell.animate?.([{transform:'scale(.86)'},{transform:'scale(1)'}],220)}
 if(id==='fire'){if(P.orb>0&&!P.ohot){P.ohot=1;mixed('hot',P.x,P.z)}fx.push({k:'ball',x:P.x+sn,z:P.z+cs,a:P.a,t:1.4,m,nh:!!dir});if(m5)for(const o of[-.38,.38])fx.push({k:'ball',x:P.x+Math.sin(P.a+o),z:P.z+Math.cos(P.a+o),a:P.a+o,t:1.1,m:m*.45,nh:1,sm:1});sfx('fire')}
 if(id==='bolt'){let from=P,used=new Set;for(let j=0;j<(m5?7:5);j++){const t=!j&&dir?T:near(from,j?5.5:10).find(q=>!used.has(q));if(!t)break;used.add(t);react(t,'bolt',m);fx.push({k:'arcT',a:{x:from.x,z:from.z},b:{x:t.x,z:t.z},t:.3});zones.push({k:'arc',x:t.x,z:t.z,r:1,t:.25});strike(t,(t===B?38:20)*m,P,'bolt');from=t}if(P.arm>0){P.volt=1;mixed('volt',P.x,P.z)}if(!used.size)zones.push({k:'arc',x:P.x+sn*3,z:P.z+cs*3,r:1,t:.25});shake=Math.max(shake,.2);sfx('bolt');duck(.6,.5)}
 if(id==='rain'){for(let j=0;j<(m5?11:8);j++)fx.push({k:'olive',d:j*.17,t:.6,m,q:dir&&{x:P.x+sn*RD,z:P.z+cs*RD}});sfx('whistle')}
 if(id==='beam'){P.beam=m5?2:1.4;P.bm=m;P.bt=0;P.bl=!!dir;sfx('beam')}
 if(id==='ice'){const R=m5?5.8:4.6;fx.push({k:'nova',x:P.x,z:P.z,t:.55,T:.55,r:R,c:[.25,1.5,1.7],ice:true});area(P.x,P.z,R,12*m,'ice',t=>{if(t===B&&(B.taste.ice||0)>=1)return;t.frz=Math.max(t.frz,(t===B?.9:t.mb?.8:2*Math.min(m,1.3)+(m5?.7:0)))});sfx('ice')}
 if(id==='storm'){fx.push({k:'storm',x:P.x+sn*(RD||2),z:P.z+cs*(RD||2),a:P.a,t:m5?7:5,T5:m5?7:5,tk:0,m});sfx('storm')}
 if(id==='salt'){P.slowT=(m5?6:4.5)*Math.min(m,1.5);sfx('salt');duck(.3,1)}
 if(id==='lid'){P.volt=0;P.arm=Math.max(P.arm||0,45*m);P.armT=7;P.xlid=m5?1:0;sfx('lid')}
 if(id==='broth'){P.regen=3;P.rg=(m5?40:30)*m/3;sfx('broth')}
 if(id==='steam'){fx.push({k:'nova',x:P.x,z:P.z,t:.4,T:.4,r:2.6,c:[1.3,1.4,1.5]});area(P.x,P.z,2.6,18*m,'steam');let dx=dir?sn:P.mx,dz=dir?cs:P.mz;const l=Math.hypot(dx,dz);if(l<.1){dx=sn;dz=cs}else{dx/=l;dz/=l}for(let j=0;j<10;j++)fx.push({k:'puff',x:P.x+rnd(-.7,.7),z:P.z+rnd(-.7,.7),t:.6,T:.6});P.x+=dx*5;P.z+=dz*5;keep(P,8.6*AZ);P.inv=Math.max(P.inv,.8);if(m5){fx.push({k:'nova',x:P.x,z:P.z,t:.4,T:.4,r:2.6,c:[1.3,1.4,1.5]});area(P.x,P.z,2.6,18*m,'steam')}sfx('steam')}
 if(id==='knives'){P.orb=6;P.ohot=0;P.om=m;P.on=m5?6:4;P.oh=new Map;sfx('knives')}
 if(id==='ally'){for(let j=0;j<(m5?2:1);j++)allies.push({t:0,x:P.x+sn*(RD*.6||1.5)+cs*j*1.4,z:P.z+cs*(RD*.6||1.5)-sn*j*1.4,a:P.a,life:14,cd:0,m,hop:0,s:'walk',c:0,hitA:0,born:.4,flash:0,burn:0,slow:0,frz:0});burst(P.x+sn*1.5,.5,P.z+cs*1.5,[.98,.8,.5],14,4);sfx('ally')}
 if(T&&['ice','storm'].includes(id)===false&&id!=='steam')shake=Math.max(shake,.08);xCast(s)};
const stepSpells=dt=>{const p=P;for(const s of p.sp){const q=dt*coldK()*(HEAT(2)?.14:.32)*(run.mod==='spell'?2.6:1);if(s.cd>0&&s.cd<=q)sfx('ready');s.cd-=q}
 if(opt.auto&&phase!=='choose')p.sp.forEach((s,i)=>{if(s.cd<=-.4&&(s.id==='broth'?p.hp<p.max*.6:s.id==='lid'?near(p,5).length:s.id==='steam'?false:near(p,s.id==='ice'?4:7).length))cast(i)});
 if((p.armT-=dt)<=0)p.arm=0;if(p.arm<=0)p.volt=0;if(p.volt&&(p.vk=(p.vk||0)-dt)<=0){p.vk=.6;const L=near(p,2.6);for(const t of L)strike(t,9,p,'lid',true);if(L.length)sfx('bolt',{v:.25,r:1.8})}if(p.regen>0){p.regen-=dt;p.hn=(p.hn||0)+heal(p.rg*dt,true);if(p.hn>=10){p.hn-=10;num(p.x,2.6,p.z,'+10','h')}}
 if(p.beam>0){p.beam-=dt;const T=near(p,11)[0];if(T&&!p.bl)p.a=turn(p.a,ang(p,T),dt*4);if((p.bt-=dt)<=0){p.bt=.13;const sn=Math.sin(p.a),cs=Math.cos(p.a);for(const t of targets()){const dx=t.x-p.x,dz=t.z-p.z,u=dx*sn+dz*cs,w=Math.abs(dx*cs-dz*sn);if(u>0&&u<11&&w<(t===B?1.5*B.sc:.95))strike(t,7.5*p.bm,p,'beam',true)}}}
 if(p.orb>0){p.orb-=dt;const on=p.on||4;for(let j=0;j<on;j++){const a=p.orb*4.6+j*TAU/on,q={x:p.x+Math.sin(a)*2.3,z:p.z+Math.cos(a)*2.3};for(const t of near(q,.85)){if((p.oh.get(t)||0)<stat.t){p.oh.set(t,stat.t+.4);{strike(t,8.5*p.om*(p.ohot?1.7:1),p,'knives');if(p.ohot)t.burn=3}}}}}
 for(const f of fx){
  if(f.k==='olive'){if(f.d>0){f.d-=dt;if(f.d<=0){const L=near(p,12),t=L[Math.random()*Math.min(4,L.length)|0];const q=f.q?{x:f.q.x+rnd(-1.8,1.8),z:f.q.z+rnd(-1.8,1.8)}:t?{x:t.x+rnd(-.5,.5),z:t.z+rnd(-.5,.5)}:{x:p.x+rnd(-4,4),z:p.z+rnd(-4,4)};keep(q,8.8*AZ);f.x=q.x;f.z=q.z}continue}if(f.x===undefined){f.d=.01;continue}}
  f.t-=dt;
  if(f.k==='ball'){const T=near(f,6)[0];if(T)f.a=turn(f.a,ang(f,T),dt*(f.nh?1.4:5));f.x+=Math.sin(f.a)*11*dt;f.z+=Math.cos(f.a)*11*dt;for(const s of fx)if(s.k==='storm'&&!s.hot&&dist(s,f)<2.6){s.hot=1;s.t=Math.max(s.t,3.5);mixed('flame',s.x,s.z);sfx('fireB',{x:s.x,v:1.2})}if(near(f,.75)[0]||f.t<=0||Math.hypot(f.x,f.z)>9.8*AZ){f.t=0;f.k='done';for(const t of near(f,2.7))react(t,'fire',f.m);area(f.x,f.z,f.sm?1.9:2.7,26*f.m,'fire',t=>t.burn=3);vBoom(f.x,f.z,f.sm?1.7:2.7);fx.push({k:'lum',x:f.x,z:f.z,r:6,c:[2.6,.9,.15],t:.4,T:.4});shake=Math.max(shake,.3);sfx('boom',{x:f.x});duck(.55,.5);buzz(30)}}
  if(f.k==='storm'&&f.hot)for(let i=0;i<2;i++){const a=rnd(0,TAU),r=rnd(.3,2.4);flame(f.x+Math.sin(a)*r,rnd(.2,3),f.z+Math.cos(a)*r,1.2,.5)}
  if(f.k==='gshot'&&f.t<=0)gshotHit(f);
  if(f.k==='fork'&&f.t<=0){if(f.to&&f.to.hp>0){f.x=f.to.x;f.z=f.to.z}feastHit(f)}
  if(f.k==='olive'&&f.t<=0){area(f.x,f.z,1.5,16*f.m,'rain');burst(f.x,.4,f.z,[.45,.6,.15],4,4);vx_({k:24,x:f.x,y:.08,z:f.z,l:1.5,s:.5,s1:1.25,e:5,c:[.42,.55,.10],a:.85,rot:rnd(0,TAU),fd:4});vDrops(f.x,.5,f.z,8,[.62,.85,.16],5.5);vWave(f.x,f.z,1.9,[1.0,1.5,.25],.35,.8);vStar(f.x,.7,f.z,.8,[1.4,1.8,.5],.13);shake=Math.max(shake,.12);sfx('plop',{x:f.x});sfx('whistle',{x:f.x,v:.6})}
  if(f.k==='storm'){const T=near(f,8)[0];if(T){f.a=turn(f.a,ang(f,T),dt*3);if(dist(f,T)>.5){f.x+=Math.sin(f.a)*2.2*dt;f.z+=Math.cos(f.a)*2.2*dt}}for(const e of foes){const d=dist(f,e);if(d<4&&d>.4){const a=ang(e,f);e.x+=Math.sin(a)*(e.t===2?1.6:3.4)*dt;e.z+=Math.cos(a)*(e.t===2?1.6:3.4)*dt}}if((f.tk-=dt)<=0){f.tk=.4;area(f.x,f.z,f.hot?2.8:2.1,(f.hot?14:6.5)*f.m,'storm',t=>{if(f.hot)t.burn=3})}}}
 for(let i=fx.length;i--;)if(fx[i].t<=0)fx.splice(i,1);
 for(const a of allies){a.life-=dt;a.born-=dt;a.cd-=dt;a.hitA-=dt;const T=near(a,20)[0];if(T){const r=T===B?1.9*B.sc+.6:1.5,d=dist(a,T);a.a=turn(a.a,ang(a,T),dt*7);if(d>r&&gapTo(a,T)>.45){a.x+=Math.sin(a.a)*4.2*dt;a.z+=Math.cos(a.a)*4.2*dt;a.hop+=dt*11}else if(a.cd<=0){a.cd=.75;a.hitA=.25;strike(T,11*a.m,a,'ally');guestHit(a,T)}}else if(dist(a,p)>2.4){a.a=ang(a,p);a.x+=Math.sin(a.a)*4*dt;a.z+=Math.cos(a.a)*4*dt;a.hop+=dt*10}if(a.life<=0)burst(a.x,.6,a.z,[.98,.8,.5],16,5)}
 for(let i=allies.length;i--;)if(allies[i].life<=0)allies.splice(i,1)};

/* ---------- رسم التأثيرات ---------- */
const zig=(a,b,y0,y1,w,c)=>{let px=a.x,pz=a.z,py=y0;for(let i=1;i<=7;i++){const u=i/7,j=i<7?.45:0,nx=lerp(a.x,b.x,u)+rnd(-j,j),nz=lerp(a.z,b.z,u)+rnd(-j,j),ny=lerp(y0,y1,u)+rnd(-j,j)*.6;for(let q=0;q<4;q++)sprite(lerp(px,nx,q/4),lerp(py,ny,q/4),lerp(pz,nz,q/4),w,c,.85);px=nx;pz=nz;py=ny}};
const drawFx=()=>{const p=P,t=time;drawDepth();drawCold();
 for(const f of fx){
  if(f.k==='ball'){at('ball',I,[f.x,.95,f.z],[t*7,t*5,0],[.42,.42,.42],WHT,6,{sh:0});sprite(f.x,.95,f.z,1.15,[2.2,.6,.08],.8,19);sprite(f.x,.95,f.z,.7,[2.4,1.5,.4],.7)}
  if(f.k==='nova'&&f.ice){const u=1-f.t/f.T,r=f.r*(1-(1-u)**3);for(let i=0;i<9;i++){const a=i/9*TAU+f.r;at('gem',I,[f.x+Math.sin(a)*r,-.1,f.z+Math.cos(a)*r],[.45*Math.cos(a),0,-.45*Math.sin(a)],[.42,1.5*(1-u*u),.42],[.22,.80,.92],5,{g:.2})}}
  if(f.k==='olive'&&f.d<=0&&f.x!==undefined){const u=clamp(f.t/.6,0,1),y=.4+u*11;mark('disc',f.x,f.z,0,[1.4,1,1.4],[.08,.28,.75],.55,1-u);at('ball',I,[f.x,y,f.z],[u*9,0,u*7],[.52,.62,.52],[.20,.30,.035],0,{gl:[.9,0]});at('ball',I,[f.x+Math.sin(u*9)*.2,y+.45,f.z+.12],Z,[.18,.16,.18],[.72,.09,.04],0,{gl:[.9,0],sh:0});}
  if(f.k==='puff')sprite(f.x,.6+(1-f.t/f.T)*2,f.z,.6+(1-f.t/f.T),[.9,.95,1],.55*f.t/f.T,19);
  if(f.k==='storm'){const k=Math.min(1,f.t*2,Math.max(0,(f.T5||5)-f.t)*3+.2);mark('disc',f.x,f.z,0,[2.1*k,1,2.1*k],[.08,.28,.75],.45);for(let i=0;i<13;i++){const u=i/13,a=t*(9-u*4)+i*2.4,r=(.25+u*1.75)*k,x=f.x+Math.sin(a)*r,z=f.z+Math.cos(a)*r,y=.15+u*3.4;at(M.chip,I,[x,y,z],[a,i,a],[.26,.26,.26],[[.8,.25,.05],[.85,.55,.1],[.25,.4,.08]][i%9/3|0],2)}}}
 if(p.orb>0){const on=p.on||4;for(let j=0;j<on;j++){const a=p.orb*4.6+j*TAU/on,x=p.x+Math.sin(a)*2.3,z=p.z+Math.cos(a)*2.3;put(M.knife,mul(trs([x,.9,z],[0,a+Math.PI/2,0]),mul(trs(Z,[0,0,-1.57]),trs([.05,-.9,0],Z,[.19,.19,.19]))),{s:[.19,.19,.19]});}}
 if(p.arm>0){for(let j=0;j<3;j++){const a=-t*2.2+j*TAU/3,x=p.x+Math.sin(a)*1.25,z=p.z+Math.cos(a)*1.25;at(M.lid,I,[x,1.0,z],[1.45,a,0],[1.25,1.25,1.25],[.95,.50,.22],0,{gl:[.8,1]})}mark('disc',p.x,p.z,0,[1.35,1,1.35],[.95,.45,.1],.55)}
 if(p.cast>0)sprite(p.x+Math.sin(p.a+.5)*.8,1.6,p.z+Math.cos(p.a+.5)*.8,.9*p.cast/.38,[1.8,1.3,.6],.7);
 for(const a of allies){a.ant?drawAnt(a):foeDraw(a);mark('disc',a.x,a.z,0,[.85,1,.85],[.08,.3,.85],.75)}
 for(const e of[...foes,...(B?[B]:[])])if(e.frz>0){const s=e===B?1.9*B.sc:e.t===2?1:.75;/* بلورات الأمام قصيرة كي يبقى جسمه ظاهرًا */for(let i=0;i<7;i++){const a=i*TAU/7+e.x,lo=e===B||e.mb?lerp(.72,.26,clamp(Math.cos(a)*.9+.45,0,1)):1;at('gem',I,[e.x+Math.sin(a)*s,-.05,e.z+Math.cos(a)*s],[.35*Math.cos(a),0,-.35*Math.sin(a)],[.45*s*(.55+.45*lo),(1.0+i%3*.35)*s*lo,.45*s*(.55+.45*lo)],[.30,.82,.95],5,{g:.15})}sprite(e.x,.9*s,e.z,1.3*s,[.2,.7,.9],.35)}
 for(const o of loot){if(o.c){at(M.chip,I,[o.x,.45+Math.sin(t*4+o.x)*.1,o.z],[t,t*2,0],[.34,.34,.34],[1.25,.95,.55],2);sprite(o.x,.5,o.z,.8,[1.4,.9,.2],.5);continue}const y=.45+Math.sin(t*4+o.x)*.12;at(M.straw,I,[o.x,y-.25,o.z],[0,t*2,0],[.17,.17,.17],WHT);sprite(o.x,y,o.z,.8,[1.2,.25,.25],.45);mark('disc',o.x,o.z,0,[.5,1,.5],[.2,.8,.2],.6)}};
