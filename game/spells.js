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
 broth:{n:'مرق الشفاء',ty:'دفاع',cd:22,c:[.45,.85,.35],d:'وصفة الجدات: 30 من صحتك خلال ثلاث ثوانٍ.'},
 steam:{n:'خطوة البخار',ty:'دفاع',cd:6,c:[.8,.88,.95],d:'تتبخر وتظهر أمامك، ويلسع البخار من بقي خلفك.'},
 knives:{n:'سكاكين دوّارة',ty:'استدعاء',cd:12,c:[.75,.82,.92],d:'أربع سكاكين تحرسك، وتدور حولك ست ثوانٍ.'},
 ally:{n:'حليف العجين',ty:'استدعاء',cd:18,c:[.98,.74,.42],d:'اعجن صديقًا: يقاتل معك 14 ثانية.'}};
const SID=Object.keys(SPELLS);
SAVE.load=SAVE.load.filter(k=>SPELLS[k]).slice(0,3);while(SAVE.load.length<3)SAVE.load.push(SID.find(k=>!SAVE.load.includes(k)));
const fx=[],allies=[];
const cdOf=s=>SPELLS[s.id].cd*(has('coffee')?.8:1)*(P.haste||1)*(1-.12*(s.lv-1));
const cast=(i,dir)=>{const s=P.sp&&P.sp[i];if(mode!=='play'||!s)return;if(s.stl){sfx('no');num(P.x,2.8,P.z,'معه! اضرب ذيله','w');return}if(s.cd>0){sfx('no');return}
 let T=near(P,11)[0];const id=s.id,m=(1+.3*(s.lv-1))*(own.some(k=>FOODS[k].up===id)?1.35:1);
 if(dir){P.a=dir.a;const q=near(P,12).map(t=>[Math.abs(turn(0,ang(P,t)-dir.a,9)),t]).filter(q=>q[0]<.6).sort((a,b)=>a[0]-b[0])[0];T=q&&q[1]}else if(T&&!['broth','lid','steam','salt'].includes(id))P.a=ang(P,T);const RD=dir?1+dir.r*8:0;
 const sn=Math.sin(P.a),cs=Math.cos(P.a);s.cd=cdOf(s);P.cast=.38;stat.casts++;bump('casts');if(!tally().sp.includes(id))tally().sp.push(id);if(id==='fire')warm(TBL.fire);if(rel('sponge'))heal(3);const cell=$('sp').children[i];if(cell){cell.animate?.([{transform:'scale(.86)'},{transform:'scale(1)'}],220)}
 if(id==='fire'){if(P.orb>0&&!P.ohot){P.ohot=1;mixed('hot',P.x,P.z)}fx.push({k:'ball',x:P.x+sn,z:P.z+cs,a:P.a,t:1.4,m,nh:!!dir});sfx('fire')}
 if(id==='bolt'){let from=P,used=new Set;for(let j=0;j<5;j++){const t=!j&&dir?T:near(from,j?5.5:10).find(q=>!used.has(q));if(!t)break;used.add(t);react(t,'bolt',m);fx.push({k:'arcT',a:{x:from.x,z:from.z},b:{x:t.x,z:t.z},t:.3});zones.push({k:'arc',x:t.x,z:t.z,r:1,t:.25});strike(t,(t===B?38:20)*m,P,'bolt');from=t}if(P.arm>0){P.volt=1;mixed('volt',P.x,P.z)}if(!used.size)zones.push({k:'arc',x:P.x+sn*3,z:P.z+cs*3,r:1,t:.25});shake=Math.max(shake,.2);sfx('bolt');duck(.6,.5)}
 if(id==='rain'){for(let j=0;j<8;j++)fx.push({k:'olive',d:j*.17,t:.6,m,q:dir&&{x:P.x+sn*RD,z:P.z+cs*RD}});sfx('whistle')}
 if(id==='beam'){P.beam=1.4;P.bm=m;P.bt=0;P.bl=!!dir;sfx('beam')}
 if(id==='ice'){fx.push({k:'nova',x:P.x,z:P.z,t:.55,T:.55,r:4.6,c:[.25,1.5,1.7],ice:true});area(P.x,P.z,4.6,12*m,'ice',t=>{if(t===B&&(B.taste.ice||0)>=1)return;t.frz=Math.max(t.frz,(t===B?.9:t.mb?.8:2*Math.min(m,1.3)))});sfx('ice')}
 if(id==='storm'){fx.push({k:'storm',x:P.x+sn*(RD||2),z:P.z+cs*(RD||2),a:P.a,t:5,tk:0,m});sfx('storm')}
 if(id==='salt'){P.slowT=4.5*Math.min(m,1.5);sfx('salt');duck(.3,1)}
 if(id==='lid'){P.volt=0;P.arm=45*m;P.armT=7;sfx('lid')}
 if(id==='broth'){P.regen=3;P.rg=30*m/3;sfx('broth')}
 if(id==='steam'){fx.push({k:'nova',x:P.x,z:P.z,t:.4,T:.4,r:2.6,c:[1.3,1.4,1.5]});area(P.x,P.z,2.6,18*m,'steam');let dx=dir?sn:P.mx,dz=dir?cs:P.mz;const l=Math.hypot(dx,dz);if(l<.1){dx=sn;dz=cs}else{dx/=l;dz/=l}for(let j=0;j<10;j++)fx.push({k:'puff',x:P.x+rnd(-.7,.7),z:P.z+rnd(-.7,.7),t:.6,T:.6});P.x+=dx*5;P.z+=dz*5;keep(P,8.6*AZ);P.inv=Math.max(P.inv,.8);sfx('steam')}
 if(id==='knives'){P.orb=6;P.ohot=0;P.om=m;P.oh=new Map;sfx('knives')}
 if(id==='ally'){allies.push({t:0,x:P.x+sn*(RD*.6||1.5),z:P.z+cs*(RD*.6||1.5),a:P.a,life:14,cd:0,m,hop:0,s:'walk',c:0,hitA:0,born:.4,flash:0,burn:0,slow:0,frz:0});burst(P.x+sn*1.5,.5,P.z+cs*1.5,[.98,.8,.5],14,4);sfx('ally')}
 if(T&&['ice','storm'].includes(id)===false&&id!=='steam')shake=Math.max(shake,.08)};
const stepSpells=dt=>{const p=P;for(const s of p.sp){const q=dt*coldK()*(HEAT(2)?.14:.32)*(run.mod==='spell'?2.6:1);if(s.cd>0&&s.cd<=q)sfx('ready');s.cd-=q}
 if(opt.auto&&phase!=='choose')p.sp.forEach((s,i)=>{if(s.cd<=-.4&&(s.id==='broth'?p.hp<p.max*.6:s.id==='lid'?near(p,5).length:s.id==='steam'?false:near(p,s.id==='ice'?4:7).length))cast(i)});
 if((p.armT-=dt)<=0)p.arm=0;if(p.arm<=0)p.volt=0;if(p.volt&&(p.vk=(p.vk||0)-dt)<=0){p.vk=.6;const L=near(p,2.6);for(const t of L)strike(t,9,p,'lid',true);if(L.length)sfx('bolt',{v:.25,r:1.8})}if(p.regen>0){p.regen-=dt;heal(p.rg*dt,true);p.hn=(p.hn||0)+p.rg*dt;if(p.hn>=10){p.hn-=10;num(p.x,2.6,p.z,'+10','h')}}
 if(p.beam>0){p.beam-=dt;const T=near(p,11)[0];if(T&&!p.bl)p.a=turn(p.a,ang(p,T),dt*4);if((p.bt-=dt)<=0){p.bt=.13;const sn=Math.sin(p.a),cs=Math.cos(p.a);for(const t of targets()){const dx=t.x-p.x,dz=t.z-p.z,u=dx*sn+dz*cs,w=Math.abs(dx*cs-dz*sn);if(u>0&&u<11&&w<(t===B?1.5*B.sc:.95))strike(t,7.5*p.bm,p,'beam',true)}}}
 if(p.orb>0){p.orb-=dt;for(let j=0;j<4;j++){const a=p.orb*4.6+j*TAU/4,q={x:p.x+Math.sin(a)*2.3,z:p.z+Math.cos(a)*2.3};for(const t of near(q,.85)){if((p.oh.get(t)||0)<stat.t){p.oh.set(t,stat.t+.4);{strike(t,8.5*p.om*(p.ohot?1.7:1),p,'knives');if(p.ohot)t.burn=3}}}}}
 for(const f of fx){
  if(f.k==='olive'){if(f.d>0){f.d-=dt;if(f.d<=0){const L=near(p,12),t=L[Math.random()*Math.min(4,L.length)|0];const q=f.q?{x:f.q.x+rnd(-1.8,1.8),z:f.q.z+rnd(-1.8,1.8)}:t?{x:t.x+rnd(-.5,.5),z:t.z+rnd(-.5,.5)}:{x:p.x+rnd(-4,4),z:p.z+rnd(-4,4)};keep(q,8.8*AZ);f.x=q.x;f.z=q.z}continue}if(f.x===undefined){f.d=.01;continue}}
  f.t-=dt;
  if(f.k==='ball'){const T=near(f,6)[0];if(T)f.a=turn(f.a,ang(f,T),dt*(f.nh?1.4:5));f.x+=Math.sin(f.a)*11*dt;f.z+=Math.cos(f.a)*11*dt;if(Math.random()<.6)flame(f.x,.9,f.z,.5,.3);for(const s of fx)if(s.k==='storm'&&!s.hot&&dist(s,f)<2.6){s.hot=1;s.t=Math.max(s.t,3.5);mixed('flame',s.x,s.z);sfx('fireB',{x:s.x,v:1.2})}if(near(f,.75)[0]||f.t<=0||Math.hypot(f.x,f.z)>9.8*AZ){f.t=0;f.k='done';for(const t of near(f,2.7))react(t,'fire',f.m);area(f.x,f.z,2.7,26*f.m,'fire',t=>t.burn=3);for(let i=0;i<22;i++)flame(f.x+rnd(-1,1),.6+rnd(0,1),f.z+rnd(-1,1),3.5,.6);fx.push({k:'nova',x:f.x,z:f.z,t:.35,T:.35,r:2.7,c:[2.4,.8,.1]});shake=Math.max(shake,.3);sfx('boom',{x:f.x});duck(.55,.5);buzz(30)}}
  if(f.k==='storm'&&f.hot)for(let i=0;i<2;i++){const a=rnd(0,TAU),r=rnd(.3,2.4);flame(f.x+Math.sin(a)*r,rnd(.2,3),f.z+Math.cos(a)*r,1.2,.5)}
  if(f.k==='gshot'&&f.t<=0)gshotHit(f);
  if(f.k==='fork'&&f.t<=0){if(f.to&&f.to.hp>0){f.x=f.to.x;f.z=f.to.z}feastHit(f)}
  if(f.k==='olive'&&f.t<=0){area(f.x,f.z,1.5,16*f.m,'rain');burst(f.x,.4,f.z,[.45,.6,.15],8,4);shake=Math.max(shake,.12);sfx('plop',{x:f.x});sfx('whistle',{x:f.x,v:.6})}
  if(f.k==='storm'){const T=near(f,8)[0];if(T){f.a=turn(f.a,ang(f,T),dt*3);if(dist(f,T)>.5){f.x+=Math.sin(f.a)*2.2*dt;f.z+=Math.cos(f.a)*2.2*dt}}for(const e of foes){const d=dist(f,e);if(d<4&&d>.4){const a=ang(e,f);e.x+=Math.sin(a)*(e.t===2?1.6:3.4)*dt;e.z+=Math.cos(a)*(e.t===2?1.6:3.4)*dt}}if((f.tk-=dt)<=0){f.tk=.4;area(f.x,f.z,f.hot?2.8:2.1,(f.hot?14:6.5)*f.m,'storm',t=>{if(f.hot)t.burn=3})}}}
 for(let i=fx.length;i--;)if(fx[i].t<=0)fx.splice(i,1);
 for(const a of allies){a.life-=dt;a.born-=dt;a.cd-=dt;a.hitA-=dt;const T=near(a,20)[0];if(T){const r=T===B?1.9*B.sc+.6:1.5,d=dist(a,T);a.a=turn(a.a,ang(a,T),dt*7);if(d>r){a.x+=Math.sin(a.a)*4.2*dt;a.z+=Math.cos(a.a)*4.2*dt;a.hop+=dt*11}else if(a.cd<=0){a.cd=.75;a.hitA=.25;strike(T,11*a.m,a,'ally');guestHit(a,T)}}else if(dist(a,p)>2.4){a.a=ang(a,p);a.x+=Math.sin(a.a)*4*dt;a.z+=Math.cos(a.a)*4*dt;a.hop+=dt*10}if(a.life<=0)burst(a.x,.6,a.z,[.98,.8,.5],16,5)}
 for(let i=allies.length;i--;)if(allies[i].life<=0)allies.splice(i,1)};

/* ---------- رسم التأثيرات ---------- */
const zig=(a,b,y0,y1,w,c)=>{let px=a.x,pz=a.z,py=y0;for(let i=1;i<=7;i++){const u=i/7,j=i<7?.45:0,nx=lerp(a.x,b.x,u)+rnd(-j,j),nz=lerp(a.z,b.z,u)+rnd(-j,j),ny=lerp(y0,y1,u)+rnd(-j,j)*.6;for(let q=0;q<4;q++)sprite(lerp(px,nx,q/4),lerp(py,ny,q/4),lerp(pz,nz,q/4),w,c,.85);px=nx;pz=nz;py=ny}};
const drawFx=()=>{const p=P,t=time;drawDepth();drawCold();
 for(const f of fx){
  if(f.k==='ball'){at('ball',I,[f.x,.95,f.z],[t*7,t*5,0],[.42,.42,.42],WHT,6,{sh:0});sprite(f.x,.95,f.z,1.15,[2.2,.6,.08],.8,19);sprite(f.x,.95,f.z,.7,[2.4,1.5,.4],.7)}
  if(f.k==='nova'){const u=1-f.t/f.T,r=f.r*(1-(1-u)**3);mark('disc',f.x,f.z,0,[r,1,r],f.c.map(v=>v*.5),.9*(1-u),1);for(let i=0;i<(f.ice?14:10);i++){const a=i/(f.ice?14:10)*TAU+f.r;if(f.ice)at('gem',I,[f.x+Math.sin(a)*r,-.1,f.z+Math.cos(a)*r],[.45*Math.cos(a),0,-.45*Math.sin(a)],[.42,1.5*(1-u*u),.42],[.22,.80,.92],5,{g:.2});sprite(f.x+Math.sin(a)*r,.5,f.z+Math.cos(a)*r,.7,f.c,.5*(1-u))}}
  if(f.k==='olive'&&f.d<=0&&f.x!==undefined){const u=clamp(f.t/.6,0,1),y=.4+u*11;mark('disc',f.x,f.z,0,[1.4,1,1.4],[.08,.28,.75],.55,1-u);at('ball',I,[f.x,y,f.z],[u*9,0,u*7],[.52,.62,.52],[.20,.30,.035],0,{gl:[.9,0]});at('ball',I,[f.x+Math.sin(u*9)*.2,y+.45,f.z+.12],Z,[.18,.16,.18],[.72,.09,.04],0,{gl:[.9,0],sh:0});sprite(f.x,y+.9,f.z,.7,[.6,.8,.2],.4)}
  if(f.k==='arcT')zig(f.a,f.b,1.1,1.1,.3,[2.6,2.1,.6]);
  if(f.k==='spark'){const u=1-f.t/f.T;sprite(f.x,1.0,f.z,(f.big?1.5:.95)*(.5+u*.7),[2.6,2.0,1.1],(1-u)*.95);for(let i=0;i<4;i++){const a=i*1.571+f.x*3,r=.3+u*(f.big?1.5:.95);sprite(f.x+Math.cos(a)*r,1+Math.sin(a)*r,f.z+.2,.20,[2.6,1.8,.7],1-u)}}
  if(f.k==='puff')sprite(f.x,.6+(1-f.t/f.T)*2,f.z,.6+(1-f.t/f.T),[.9,.95,1],.55*f.t/f.T,19);
  if(f.k==='storm'){const k=Math.min(1,f.t*2,(5-f.t)*3+.2);mark('disc',f.x,f.z,0,[2.1*k,1,2.1*k],[.08,.28,.75],.45);for(let i=0;i<34;i++){const u=i/34,a=t*(9-u*4)+i*2.4,r=(.25+u*1.75)*k,x=f.x+Math.sin(a)*r,z=f.z+Math.cos(a)*r,y=.15+u*3.4;if(i%3===0)at(M.chip,I,[x,y,z],[a,i,a],[.26,.26,.26],[[.8,.25,.05],[.85,.55,.1],[.25,.4,.08]][i%9/3|0],2);else sprite(x,y,z,.34+u*.35,[[1,.42,.10],[.85,.6,.2],[.6,.28,.12]][i%3],.42,19)}}}
 if(p.beam>0){const sn=Math.sin(p.a),cs=Math.cos(p.a),k=Math.min(1,p.beam*5,(1.4-p.beam)*8);for(let i=0;i<30;i++){const u=1+i*.36,w=Math.sin(i*1.3-t*30)*.10;sprite(p.x+sn*u+cs*w,1.05,p.z+cs*u-sn*w,.62*k,[2.0,.75,.06],.55,19);if(i%2)sprite(p.x+sn*u,1.05,p.z+cs*u,.34*k,[2.6,2.0,.9],.9)}for(let i=0;i<3;i++){const u=rnd(1,11);sprite(p.x+sn*u+rnd(-.5,.5),1+rnd(-.4,.9),p.z+cs*u+rnd(-.5,.5),.14,[2.6,1.6,.3],1)}}
 if(p.orb>0){for(let j=0;j<4;j++){const a=p.orb*4.6+j*TAU/4,x=p.x+Math.sin(a)*2.3,z=p.z+Math.cos(a)*2.3;put(M.knife,mul(trs([x,.9,z],[0,a+Math.PI/2,0]),mul(trs(Z,[0,0,-1.57]),trs([.05,-.9,0],Z,[.19,.19,.19]))),{s:[.19,.19,.19]});for(let q=1;q<5;q++)sprite(p.x+Math.sin(a+q*.15)*2.3,.9,p.z+Math.cos(a+q*.15)*2.3,(p.ohot?.6:.34)-q*.05,p.ohot?[2.4,.7,.08]:[.7,.9,1.3],.4-q*.07)}}
 if(p.arm>0){for(let j=0;j<3;j++){const a=-t*2.2+j*TAU/3,x=p.x+Math.sin(a)*1.25,z=p.z+Math.cos(a)*1.25;at(M.lid,I,[x,1.0,z],[1.45,a,0],[1.25,1.25,1.25],[.95,.50,.22],0,{gl:[.8,1]})}mark('disc',p.x,p.z,0,[1.35,1,1.35],[.95,.45,.1],.55)}
 if(p.regen>0)for(let i=0;i<8;i++){const u=(t*.9+i/8)%1,a=i*2.4;sprite(p.x+Math.sin(a+t)*.8,u*2.6,p.z+Math.cos(a+t)*.8,.26*(1-u)+.08,[.5,1.9,.35],.8*(1-u))}
 if(p.cast>0)sprite(p.x+Math.sin(p.a+.5)*.8,1.6,p.z+Math.cos(p.a+.5)*.8,.9*p.cast/.38,[1.8,1.3,.6],.7);
 for(const a of allies){a.ant?drawAnt(a):foeDraw(a);mark('disc',a.x,a.z,0,[.85,1,.85],[.08,.3,.85],.75)}
 for(const e of[...foes,...(B?[B]:[])])if(e.frz>0){const s=e===B?1.9*B.sc:e.t===2?1:.75;for(let i=0;i<7;i++){const a=i*TAU/7+e.x;at('gem',I,[e.x+Math.sin(a)*s,-.05,e.z+Math.cos(a)*s],[.35*Math.cos(a),0,-.35*Math.sin(a)],[.45*s,(1.0+i%3*.35)*s,.45*s],[.30,.82,.95],5,{g:.15})}sprite(e.x,.9*s,e.z,1.3*s,[.2,.7,.9],.35)}
 for(const o of loot){if(o.c){at(M.chip,I,[o.x,.45+Math.sin(t*4+o.x)*.1,o.z],[t,t*2,0],[.34,.34,.34],[1.25,.95,.55],2);sprite(o.x,.5,o.z,.8,[1.4,.9,.2],.5);continue}const y=.45+Math.sin(t*4+o.x)*.12;at(M.straw,I,[o.x,y-.25,o.z],[0,t*2,0],[.17,.17,.17],WHT);sprite(o.x,y,o.z,.8,[1.2,.25,.25],.45);mark('disc',o.x,o.z,0,[.5,1,.5],[.2,.8,.2],.6)}};
