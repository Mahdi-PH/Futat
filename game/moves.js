/* فُتات — المناطق والهجمات العامة: موجات أرضية، قنابل، خطوط. يستعملها الوحش والزعماء الصغار والأخطار */
const LASTS=4;/* رقم العالم الأخير */
const inLine=(q,o,w)=>{const dx=o.x-q.x,dz=o.z-q.z,u=dx*Math.sin(q.a)+dz*Math.cos(q.a);return u>-w&&u<q.L+w&&Math.abs(dx*Math.cos(q.a)-dz*Math.sin(q.a))<w};
/* أقل زمن تحذير يكفي للخروج مشيًا من نصف قطر r: رد الفعل ثم المسافة */
const fairT=r=>.34+r/5.8+(stage===2?.17:0);/* الجليد يؤخر الانطلاق */
const ripple=(x,z,d=12,v=6.5,c=[1.4,.55,.10],R=10*AZ)=>zones.push({k:'ring',x,z,r:.8,v,d,c,t:(R-.8)/v});
const bomb=(x,z,r,t,d,o={})=>{const q={x,z};keep(q,8.6*AZ);t=Math.max(t,fairT(r));zones.push({k:'bomb',x:q.x,z:q.z,r,t,T:t,d,c:[.85,.03,.02],...o})};
const beamL=(x,z,a,L,w,t,d,o={})=>{t=Math.max(t,fairT(w+.2));zones.push({k:'line',x,z,a,L,w,t,T:t,d,c:[.85,.03,.02],...o})};
/* عند انتهاء العدّ */
const ZH={
 bomb:q=>{if(dist(q,P)<q.r)hurt(q.d);burst(q.x,.4,q.z,q.bc||[.9,.6,.3],q.r>1.6?16:9,5);sfx(q.sf||'plop',{x:q.x,v:.8});if(q.r>1.6){shake=Math.max(shake,.25);slam_(q.x,q.z,q.r)}else if(!LITE||Math.random()<.5)crack(q.x,q.z,q.r*.9,2.5);{const c=(q.bc||[.9,.6,.3]).map(v=>v*1.8+.15);vWave(q.x,q.z,q.r*1.35,c,.38,.9);vStar(q.x,.6,q.z,q.r*.8,c,.13);vSpark(q.x,.4,q.z,7,c,8,{up:.9})}if(q.end)q.end(q)},
 line:q=>{if(inLine(q,P,q.w))hurt(q.d);shake=Math.max(shake,.25);for(let i=0;i<7;i++){const u=i/6*q.L;burst(q.x+Math.sin(q.a)*u,.3,q.z+Math.cos(q.a)*u,q.bc||[.9,.6,.3],3,3)}sfx(q.sf||'slam',{x:q.x,v:.8});if(q.end)q.end(q)}};
const stepZones=(dt,ed)=>{P.gas=Math.max(0,(P.gas||0)-dt);P.chill=Math.max(0,(P.chill||0)-dt);for(const q of zones){HSR=q;
  if(q.k==='ring'){q.r+=q.v*ed;q.t-=ed-dt;if(Math.abs(dist(q,P)-q.r)<.5&&P.dash<=0)hurt(q.d)}
  if(q.k==='gas'){q.t-=0;if(dist(q,P)<q.r){P.gas=.4;if((q.tk=(q.tk||0)-dt)<=0){q.tk=1;hurt(5)}}}
  if(q.k==='fireZ'){if(dist(q,P)<q.r&&!rel('mitt'))hurt(8);if(Math.random()<(LITE?.18:.32))vFire(q.x,.1,q.z,1,{r:q.r*.8,s:.33,s1:.22,up:1.8,v:.3,l:.5})}}};
const drawMoves=()=>{for(const q of zones){
  if(q.k==='ring'){glow(q.x,q.z,q.r*1.35,q.c,.28);mark('disc',q.x,q.z,0,[q.r+.25,1,q.r+.25],q.c,.95);vq(21,q.x,.1,q.z,q.r+.35,q.c.map(v=>v*1.25+.1),1,{u:clamp(1-1.6/q.r,.0,1)});const n=LITE?5:9;for(let i=0;i<n;i++){const a=i/n*TAU+q.r*1.7+i*i,h=rnd(.4,1.1);vq(3,q.x+Math.sin(a)*q.r,h*.55,q.z+Math.cos(a)*q.r,h*.62,q.c.map(v=>v*1.3+.05),.8,{sd:i*.13,as:1.5,u:.15})}}
  if(q.k==='bomb'){const g=1-q.t/q.T;mark('disc',q.x,q.z,0,[q.r,1,q.r],q.c,.7,g);if(q.fall){const y=.4+(1-g*g)*10;at(q.m||M.chip,I,[q.x,y,q.z],[g*7,g*5,0],[q.fs||1.3,q.fs||1.3,q.fs||1.3],q.fc||WHT,q.fk??2)}}
  if(q.k==='line')mark('box',q.x+Math.sin(q.a)*q.L/2,q.z+Math.cos(q.a)*q.L/2,q.a,[q.w*2,.01,q.L],q.c,.65,1-q.t/q.T);
  if(q.k==='gas'){mark('disc',q.x,q.z,q.x,[q.r,1,q.r],[.35,.55,.12],.5*Math.min(1,q.t),0,20);for(let i=0;i<(LITE?3:6);i++){const a=i*1.3+time;sprite(q.x+Math.sin(a)*q.r*.6,.6+Math.sin(time*2+i)*.2,q.z+Math.cos(a*1.3)*q.r*.6,.8,[.5,.75,.2],.28*Math.min(1,q.t),19)}}
  if(q.k==='fireZ')mark('disc',q.x,q.z,q.x,[q.r,1,q.r],[1.1,.28,.03],.75*Math.min(1,q.t*2),0,20)}};

/* ---------- الإحساس بالضربة: شقوق، غبار، أثر السلاح، ضوء، لقطات ---------- */
const DEC=[];const crack=(x,z,r,t=5)=>{if(DEC.length>=(LITE?5:9))DEC.shift();DEC.push({x,z,r,t,T:t,a:rnd(0,TAU),s:rnd(.05,.95)})};
const dust=(x,z,r,c=[.62,.50,.40],n=LITE?7:12)=>fx.push({k:'dust',x,z,r,c,n,t:.6,T:.6});
/* وقع ثقيل: شق وغبار ووميض على الأرض */
const slam_=(x,z,r,c)=>{jSlam(x,z,r);crack(x,z,r);dust(x,z,r*.9,c);fx.push({k:'lum',x,z,r:r*2.2,c:[1.6,1.0,.4],t:.22,T:.22});vWave(x,z,r*1.5,[1.7,1.15,.55],.42,.75);vSpark(x,.3,z,Math.min(12,4+r*2.4),[2.2,1.3,.45],5+r*2,{up:.9})};
let slo=0;/* بطء سينمائي بالثواني */
const cine=(o,T,k,title,sub)=>{if(calm.matches&&!title)return;CIN={t:T,T,k,o};if(title){const e=$('cin');$('cint').textContent=title;$('cins').textContent=sub||'';e.classList.remove('on');void e.offsetWidth;e.classList.add('on');$('hud').classList.add('cn');clearTimeout(cine.t);cine.t=setTimeout(()=>{$('hud').classList.remove('cn');e.classList.remove('on')},T*1000)}};
const WCOL={fork:[.35,.75,2.6],spoon:[2.6,1.5,.2],sticks:[2.8,.45,.15],pan:[.9,.6,2.4],pin:[2.6,1.2,.25]};
const drawFeel=dt=>{vTick(dt);vStep(dt);vLive();for(let i=DEC.length;i--;){const d=DEC[i];d.t-=dt;if(d.t<=0){DEC.splice(i,1);continue}flat.push({m:ME.disc,B:[trs([d.x,.045+i*.0012,d.z],[0,d.a,0],[d.r,1,d.r])],s:[d.r,1,d.r],c:stage===2?[.05,.22,.38]:stage===3?[.9,.20,.02]:[.05,.022,.012],a:d.s,k:29,g:Math.min(1,d.t*.7)*(stage===3?.8:.9)})}
 for(const f of fx){const u=1-f.t/f.T;
  if(f.k==='dust'&&!f.v_){f.v_=1;const n=vN(f.n*.8),q=Math.min(1.5,f.r*.55),c=f.c.map(v=>v*1.15);for(let i=0;i<n;i++){const a=i/n*TAU+f.x,r=f.r*.5;vx_({k:4,x:f.x+Math.sin(a)*r,y:.2,z:f.z+Math.cos(a)*r,vx:Math.sin(a)*f.r*2.6,vy:rnd(.3,1.2),vz:Math.cos(a)*f.r*2.6,dr:4,l:rnd(.5,.85),s:.38*q,s1:1.0*q,c,a:.55,rot:rnd(0,TAU),vr:rnd(-1,1)})}}
  if(f.k==='shock'||f.k==='rays'||f.k==='pf')drawFilmFx(f);if(f.k==='lum')glow(f.x,f.z,f.r*(.6+.4*u),f.c,1-u);
  if(f.k==='slash')glow(P.x+Math.sin(f.a)*.9,P.z+Math.cos(f.a)*.9,f.R*1.3,f.c,.22*(1-u));
  if(f.k==='ball')glow(f.x,f.z,3.6,[2.6,.85,.12],.75);if(f.k==='nova')glow(f.x,f.z,f.r*1.9,f.c,.55*(1-u));if(f.k==='storm')glow(f.x,f.z,4.2,f.hot?[2.4,.7,.1]:[.9,.45,.12],f.hot?.7:.35);
  if(f.k==='spark')glow(f.x,f.z,f.big?3:1.9,[2.2,1.5,.6],.55*(1-u));
  if(f.k==='glint'){const k=Math.sin(u*Math.PI);sprite(f.x,f.y,f.z,.95*k,[2.8,1.2,.5],.9);for(let i=-4;i<5;i++){const w=.26*(1-Math.abs(i)/5)*k;sprite(f.x+i*.22*k,f.y,f.z,w,[3,2.2,1.4],.9);sprite(f.x,f.y+i*.22*k,f.z,w,[3,2.2,1.4],.9)}}}
 for(const q of zones){if(q.k==='arc')glow(q.x,q.z,q.r*3,[2.0,1.7,.6],.7);if(q.k==='fireZ'||q.hot)glow(q.x,q.z,q.r*2.4,[2.2,.6,.06],.55+.12*Math.sin(time*11+q.x))}
 if(P.beam>0)for(let i=0;i<5;i++)glow(P.x+Math.sin(P.a)*(1.5+i*2.2),P.z+Math.cos(P.a)*(1.5+i*2.2),2.4,[2.3,1.3,.25],.5);
 /* أثر المراوغة: ظلال زرقاء خلفك */
 if((P.tr=(P.tr||0)-dt)>0&&tier>4){(P.gh??=[]).push([P.x,P.z]);if(P.gh.length>9)P.gh.shift();P.gh.forEach(([x,z],i)=>{const k=(i+1)/P.gh.length*Math.min(1,P.tr*4);sprite(x,1.25,z,.62*k,[.45,1.5,3.0],.55*k,19);sprite(x,.65,z,.60*k,[.25,.95,2.8],.50*k,19)});glow(P.x,P.z,2.2,[.4,.9,1.9],.5)}else P.gh=null;
 if(B&&solid()){if(B.ph>1)glow(B.x,B.z,4.4*B.sc,B.ph>2?[1.9,.42,.05]:[1.1,.15,.75],.40+.10*Math.sin(time*5));if(!B.go&&B.s==='fire'){const g=1-B.t/B.tt,mx=B.x+Math.sin(B.a)*1.7*B.sc,mz=B.z+Math.cos(B.a)*1.7*B.sc;for(let i=0;i<(LITE?5:10);i++){const u=(time*2.2+i*.31)%1,a=i*2.4,r=(1-u)*2.3;sprite(mx+Math.sin(a)*r,1.7*B.sc+Math.cos(a*1.3)*r*.6,mz+Math.cos(a)*r,.24*u+.05,[2.6,.9,.12],u)}sprite(mx,1.75*B.sc,mz,.5+g*.9,[2.6,.8,.08],.75);glow(mx,mz,3+g*2,[2.4,.7,.08],g*.8)}}};
