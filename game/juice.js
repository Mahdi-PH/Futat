/* فُتات — الإخراج السينمائي داخل القتال: ارتداد الكاميرا، موجات تثني الهواء، أضواء حيّة، ذوبان، أطياف، ولقطات بطيئة */
/* أخف درجات الرسم فقط: ما فوقها يحصل على كل شيء بعدد أقل */
const LQ=()=>tier>4;
/* «مؤثرات هادئة» من الإعدادات، أو تقليل الحركة من الهاتف */
const kOk=()=>!calm.matches&&!opt.calm;
/* ---------- الكاميرا ---------- */
const KCK={x:0,z:0,r:0,vx:0,vz:0,vr:0};
const kick=(a,v)=>{if(!kOk())return;KCK.vx=clamp(KCK.vx+Math.sin(a)*v,-9,9);KCK.vz=clamp(KCK.vz+Math.cos(a)*v,-9,9);KCK.vr=clamp(KCK.vr-Math.sin(a)*v*.018,-.16,.16)};
const kickTick=dt=>{for(let n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;n--;)for(const k of['x','z','r']){const v='v'+k;KCK[v]+=(-420*KCK[k]-26*KCK[v])*h;KCK[k]+=KCK[v]*h}};
/* ---------- مؤثرات الشاشة ---------- */
const SWV=[],HZV=[],HZQ=[],LTS=[],LTQ=[],JQ=[];let FLS=null,VIG=null,IKF=null,SLN=null,SAT=1,flT=-9;
/* موجة تثني الصورة حول نقطة */
const swv=(x,y,z,R,amp=.022,T=.5,dl=0)=>{if(SWV.length>7)SWV.shift();if(amp<.025){if(time-swT<.9&&time>=swT)return;swT=time}/* التموّج الصغير لا يتكرر كل ضربة */if(opt.calm)amp*=.25;SWV.push({x,y,z,R,amp,l:T,T,dl})};
const haze=(x,y,z,r,amp=.0035,T=1,o)=>{if(HZV.length<8)HZV.push({x,y,z,r,amp,l:T,T,o})};
const hzq=(x,y,z,r,amp)=>HZQ.push([x,y,z,r,amp]);
const lite_=(x,y,z,c,r=7,T=.4,o,dl=0)=>{if(LTS.length<14)LTS.push({x,y,z,c,r,l:T,T,o,dl:Math.max(dl,IKF&&IKF.t>0?IKF.t:0)})};
const ltq=(x,y,z,c,r)=>LTQ.push([x,y,z,c,r]);
/* وميض لوني خفيف. لا يتكرر بسرعة حفاظًا على العين */
const flash=(c,a=.16,T=.22)=>{if(!kOk()||time-flT<.42&&!(FLS&&a>FLS.a*1.4))return;flT=time;FLS={c,a:Math.min(.20,a*.55),t:T,T}};
const vig=(c,a=.45,T=.6)=>{if(!VIG||a>VIG.a*(VIG.t/VIG.T))VIG={c,a,t:T,T}};
/* يعتم المشهد لحظة كي يلمع التأثير وحده */
let swT=-9;let DMQ=null;const dim_=(a,T=.5)=>{if(kOk()&&(!DMQ||a>DMV))DMQ={a:Math.min(.68,a*(stage===0||stage===2?1.3:1)),t:T,T}};
/* لقطة حبر: إطاران بلونين عند الضربة الفاصلة */
const ink=(c=[1,.93,.78],T=.075)=>{if(kOk()&&!(IKF&&IKF.nx>time))IKF={c,t:T,T,nx:time+1.2}};
const lines=(o,s=.55,T=.45)=>{if(kOk())SLN={o,s,t:T,T,sd:rnd(0,50)}};
const later=(t,f)=>JQ.push([t,f]);
const pjw=(x,y,z)=>VP[3]*x+VP[7]*y+VP[11]*z+VP[15];
const sw4=new Float32Array(16),hz3=new Float32Array(12);
PFX=P_=>{const on=mode!=='menu';let n=0,m=0;if(on){const mx=LQ()?2:LITE?3:4;for(let i=SWV.length;i--&&n<mx;){const w=SWV[i];if(w.dl>0||pjw(w.x,w.y,w.z)<1)continue;const u=1-w.l/w.T,r=w.R*(1-(1-u)**2.6),p=pr3(w.x,w.y,w.z),q=pr3(w.x+RT[0]*r,w.y+RT[1]*r,w.z+RT[2]*r);sw4.set([p[0]/W,1-p[1]/H,Math.hypot(q[0]-p[0],q[1]-p[1])/H,w.amp*(FILM&&!FILM.live?.45:1)*(1-u)**1.4*Math.min(1,u*9)],n*4);n++}
  if(!LQ()){const L=[...HZQ,...HZV.map(h=>[h.x+(h.o?h.o.x:0),h.y,h.z+(h.o?h.o.z:0),h.r,h.amp*Math.min(1,(1-h.l/h.T)*6)*Math.min(1,h.l/h.T*2)])].sort((a,b)=>b[4]*b[3]-a[4]*a[3]).slice(0,3);for(const h of L){if(pjw(h[0],h[1],h[2])<1)continue;const p=pr3(h[0],h[1],h[2]),q=pr3(h[0]+RT[0]*h[3],h[1]+RT[1]*h[3],h[2]+RT[2]*h[3]);hz3.set([p[0]/W,1-p[1]/H,Math.hypot(q[0]-p[0],q[1]-p[1])/H,h[4]],m*4);m++}}}HZQ.length=0;
 for(let i=0;i<4;i++)gl.uniform4f(P_['w'+i],sw4[i*4],sw4[i*4+1],sw4[i*4+2],i<n?sw4[i*4+3]:0);for(let i=0;i<3;i++)gl.uniform4f(P_['h'+i],hz3[i*4],hz3[i*4+1],hz3[i*4+2],i<m?hz3[i*4+3]:0);
 const f=on&&FLS&&!INKN?FLS.a*(FLS.t/FLS.T)**1.5:0;gl.uniform4f(P_.fl,...(f?FLS.c:Z),f);let v=on&&VIG?[...VIG.c,VIG.a*Math.min(1,VIG.t/VIG.T*1.6)]:[0,0,0,0];
 if(on&&mode==='play'){const b=P.slowT>0?Math.min(1,P.slowT*2.5)*.42:0;if(b>v[3])v=[.05,.10,.42,b];const r=MD.r*(.16+.07*Math.sin(time*5));if(r>v[3])v=[.55,.05,.01,r]}
 gl.uniform4f(P_.vc,...v);gl.uniform4f(P_.ik,...(on&&IKF&&IKF.t>0?[...IKF.c,.55]:[0,0,0,0]));
 if(on&&SLN&&SLN.t>0){const o=SLN.o,p=pr3(o.x,1.2,o.z);gl.uniform4f(P_.sl,p[0]/W,1-p[1]/H,SLN.s*Math.min(1,SLN.t/SLN.T*1.7),SLN.sd+(time*14|0))}else gl.uniform4f(P_.sl,0,0,0,0);
 gl.uniform1f(P_.it,FILM&&!FILM.live?.42:[-.56,.42,-.50,.33,.46][Math.min(stage,4)]);gl.uniform1f(P_.sat,on?SAT:1)};
/* ---------- الشخصيات: وميض وانضغاط وذوبان وأطياف ---------- */
const fk_=(e,k)=>k*(.30+.70*Math.min(1,e.flash/.07));
const vOk=()=>DSRD[LITE?1:0].size>0;
const sqM=(o,t,A)=>{const k=Math.exp(-t*10)*Math.cos(t*30)*A,sy=1-k,sx=1+k*.62;return new Float32Array([sx,0,0,0,0,sy,0,0,0,0,sx,0,o.x*(1-sx),0,o.z*(1-sx),1])};
const wobble=(o,A)=>{if(o.flash>(o.fl0||0)+.015)o.sqT=time;o.fl0=Math.max(0,o.flash||0);const t=time-(o.sqT??-9);return t>=0&&t<.34&&kOk()?sqM(o,t,A):null};
const DCO={fire:[2.8,.75,.08],hot:[2.8,.75,.08],ice:[.5,1.7,2.6],bolt:[2.7,1.9,.4],beam:[2.8,1.4,.15],storm:[2.5,1.0,.25],salt:[1.2,1.4,2.6]};
const dFoe=e=>{if(e.s==='wind'&&e.ws!==1&&!(e.born>0)){e.ws=1;if(!e.tp)vStar(e.x,e.mb?3:2.05,e.z,e.mb?1.5:.95,[2.8,.55,.18],.22,.6)}else if(e.s!=='wind')e.ws=0;
 if(e.born>0&&mode==='play'){if(!e.bv){e.bv=1;const c=e.mb?[2.6,.5,.15]:e.t>=20?[1.2,2.0,.35]:e.elite?[2.7,1.6,.25]:[2.4,.85,.35];vx_({k:20,x:e.x,y:.1,z:e.z,l:.62,s:.5,s1:e.elite?1.7:1.25,c,wp:3.2,fd:3,vr:2.4});for(let i=0,n=vN(7);i<n;i++){const a=i/n*TAU;vx_({k:1,x:e.x+Math.sin(a)*.9,y:.1,z:e.z+Math.cos(a)*.9,vx:0,vy:rnd(3,6.5),vz:0,l:rnd(.3,.55),s:.055,s1:.015,c,st:.12})}lite_(e.x,1,e.z,c.map(v=>v*1.3),3.6,.5)}
  if(vOk(1022)&&!e.op)MODV={f:1000,dc:[2.8,1.2,.35,clamp(e.born*1.9,0,.95)]}}
 else MODM=wobble(e,e.mb?.13:.30);foeDraw(e);MODV=MODM=null};
/* ---------- موت الوحش: يخرّ مكانه، يتوهج من شقوقه، ثم يذوب جمرًا ورمادًا، ويطير نوره إليك خبرةً ---------- */
const DIE={a:.40,d:1.55},DIC={big:[2.8,1.0,.16],coon:[.45,1.35,2.9],crab:[2.9,.55,.10],dragon:[3.0,.78,.06]},DIM={big:[.34,.20,.46],coon:[.34,.38,.52],crab:[.46,.24,.20],dragon:[.42,.24,.18]};
const dieGo=b=>{if(b.dy!==undefined)return;b.dy=0;b.dq=0;b.dn=0;b.flash=0;b.roar=0;b.go=false;const c=DIC[b.bk||'big'],s=b.sc;vStar(b.x,1.6*s,b.z,3.6*s,c,.3);vRune(b.x,b.z,2.7*s,c,2.0);lite_(b.x,1.7*s,b.z,c.map(v=>v*3.4),9,1.9);sfx('swell',{x:b.x,r:.7,v:.8})};
/* نقطة على جسم الوحش: من أسفله إلى أعلاه */
const diePt=(b,h)=>{const s=b.sc,a=rnd(0,TAU),r=Math.sqrt(Math.random())*1.55*(1-h*.35),f=Math.cos(a)*r*1.25-.15,l=Math.sin(a)*r,sn=Math.sin(b.a),cs=Math.cos(b.a);return[b.x+(sn*f+cs*l)*s,(.25+h*2.4)*s+(b.y||0),b.z+(cs*f-sn*l)*s]};
const dieTick=(b,dt)=>{const c=DIC[b.bk||'big'],m=DIM[b.bk||'big'],s=b.sc;b.dy+=dt;b.y=Math.max(0,(b.y||0)-dt*16);const u=clamp((b.dy-DIE.a)/DIE.d,0,1);
 if(u>0&&u<1&&(b.dq-=dt)<=0){b.dq=LQ()?.09:LITE?.05:.03;const n=LQ()?1:2;
  for(let i=0;i<n;i++){/* رماد وجمر يتقشر عن جسمه */const p=diePt(b,Math.random()),w=rnd(.5,1.5);vx_({k:0,x:p[0],y:p[1],z:p[2],vx:rnd(-w,w),vy:rnd(.5,1.8),vz:rnd(-w,w),dr:1.1,l:rnd(.5,1.0),s:rnd(.05,.11),s1:.015,c});}
  {const p=diePt(b,rnd(0,.6));vx_({k:4,x:p[0],y:p[1],z:p[2],vx:rnd(-.5,.5),vy:rnd(.3,.9),vz:rnd(-.5,.5),dr:1.6,l:rnd(.7,1.1),s:.4*s,s1:1.15*s,c:m,a:.34*(1-u*.5),rot:rnd(0,TAU),vr:rnd(-.6,.6)})}
  /* نوره يطير إلى البطل */if(u>.12&&P.hp>0){const p=diePt(b,rnd(.2,.8)),l=rnd(.55,.8),g=9;vx_({k:0,x:p[0],y:p[1],z:p[2],vx:(P.x-p[0])/l,vy:(1.2-p[1])/l+g*l/2,vz:(P.z-p[2])/l,g,dr:0,l,s:.20,s1:.10,c:VGL,st:.06,pr:1});if(++b.dn%4===0){const x=P;later(l,()=>{vTwk(x.x,1.1,x.z,2,VGL,.35,.4);sfx('spark',{v:.16,r:1.1+b.dn*.012})})}}}
 if(u>=1&&!b.df){b.df=1;/* آخر جمرة */vWave(b.x,b.z,4.6*s,c,.65);vStar(b.x,.9*s,b.z,2.2*s,c,.34);vTwk(b.x,.8*s,b.z,14,c,1.9*s,1.4);vAsh(b.x,b.z,2.1*s,3.4,c);swv(b.x,.9*s,b.z,7,.018,.6);lite_(b.x,1.2,b.z,c.map(v=>v*2.6),8,.5);sfx('shing',{x:b.x,v:.6,r:.8});sfx('swish',{x:b.x,r:.6,v:.7})}
 return u};
const dBst=(b,dt)=>{MODM=wobble(b,.055);if(b.dy!==undefined){const u=dieTick(b,dt),q=clamp(b.dy/.45,0,1),e=q*q*(3-2*q),k=1-.13*e,j=(1-u)*.035*Math.min(1,b.dy*4),t=trs([b.x+Math.sin(time*61)*j,0,b.z+Math.cos(time*53)*j],Z,vOk(1000)?[1+.05*e,k,1+.05*e]:[1-u,k*(1-u),1-u]);if(u>=1){MODM=null;return}MODM=mul(t,trs([-b.x,0,-b.z],Z));if(vOk(1000))MODV={f:1000,dc:[...DIC[b.bk||'big'],(run.kind==='gold'?2:0)+(u>0?lerp(.10,.24,Math.min(1,u*12))+.68*u:.02+.05*e)]}}else if(run.kind==='gold'&&vOk())MODV={f:1000,dc:[1,1,1,2]};const gi=list.length;drawBeast(b,dt);if(run.kind==='gold'&&!vOk())goldSkin(gi);MODV=MODM=null};
const DY=[];
/* الخصم يطير مع الضربة ويذوب إلى جمر */
const corpse=e=>{if(DY.length>7)DY.shift();const a=ang(P,e),k=e.mb?1.2:e.t===2||e.elite?2.4:4.6;DY.push({e:{...e,s:'walk',c:0,w:1,hitA:0,flash:0,frz:0,burn:0,born:0,rg:0,hp:1,at:undefined,open:0},a,vx:Math.sin(a)*k,vz:Math.cos(a)*k,vy:e.mb?.3:3.6,h:0,l:e.mb?1.25:.58,T:e.mb?1.25:.58,c:DCO[e.lsp]||[2.8,.95,.15]})};
const dyTick=dt=>{for(let i=DY.length;i--;){const d=DY[i];d.l-=dt;if(d.l<=0){DY.splice(i,1);continue}const q=Math.exp(-3*dt);d.vx*=q;d.vz*=q;d.vy-=13*dt;d.h=Math.max(0,d.h+d.vy*dt);d.e.x+=d.vx*dt;d.e.z+=d.vz*dt;if(Math.random()<dt*(LQ()?14:LITE?24:34))vx_({k:0,x:d.e.x+rnd(-.5,.5),y:d.h+rnd(.2,1.6),z:d.e.z+rnd(-.5,.5),vx:rnd(-.6,.6),vy:rnd(1,2.8),vz:rnd(-.6,.6),dr:.8,l:rnd(.4,.9),s:rnd(.05,.11),s1:.01,c:d.c})}};
const dyDraw=()=>{if(!vOk(1022))return;for(const d of DY){const u=1-d.l/d.T,f0=flat.length,s0=spr.length,t=Math.min(1,u*1.5)*(d.e.mb?.35:1.05),e=d.e,ca=Math.cos(d.a),sa=Math.sin(d.a);
  MODV={f:1000,dc:[...d.c,clamp(u*1.15-.06,0,1)]};MODM=mul(trs([e.x,d.h+.25*t,e.z],[0,d.a,0]),mul(trs(Z,[t,0,0]),trs(Z,[0,-d.a,0])));MODM=mul(MODM,trs([-e.x,0,-e.z]));foeDraw(e);MODV=MODM=null;flat.length=f0;spr.length=s0}};
/* أطياف المراوغة */
const GHS=[];let ghT=0;
const ghTick=dt=>{for(let i=GHS.length;i--;)if((GHS[i].l-=dt)<=0)GHS.splice(i,1);if(LQ()||mode!=='play')return;if(P.dash>0&&(ghT-=dt)<=0){ghT=.045;if(GHS.length<(tier>2?3:5))GHS.push({p:{...P,v:{...P.v},show:1,inv:0,dw:0},l:.34,T:.34,c:P.pf>0?[2.6,1.7,.35]:[.12,.55,2.9]})}if(!(P.dash>0))ghT=0;if(P.pf>0)P.pf-=dt};
const ghDraw=()=>{if(!GHS.length||!vOk(2022))return;for(const g of GHS){const f0=flat.length,s0=spr.length,k=g.l/g.T;MODV={f:2000,dc:[...g.c,k*.9]};drawHero(g.p,0);MODV=null;spr.length=s0;for(let i=flat.length;i-->f0;)if(flat[i].k<2000)flat.splice(i,1)}};
/* ---------- كل إطار ---------- */
const jTick=dt=>{for(let i=JQ.length;i--;)if((JQ[i][0]-=dt)<=0)JQ.splice(i,1)[0][1]();
 for(const L of[SWV,HZV,LTS])for(let i=L.length;i--;){const o=L[i];if(o.dl>0){o.dl-=dt;continue}if((o.l-=dt)<=0)L.splice(i,1)}
 for(const o of[FLS,VIG,SLN])if(o)o.t-=Math.max(dt,.004);if(FLS&&FLS.t<=0)FLS=null;if(VIG&&VIG.t<=0)VIG=null;if(SLN&&SLN.t<=0)SLN=null;if(IKF)IKF.t-=1/60;
 {const d=DMQ?DMQ.a*Math.min(1,DMQ.t/DMQ.T*1.8):0;DMV+=(d-DMV)*(1-Math.exp(-(d>DMV?40:9)*dt));if(DMQ&&(DMQ.t-=dt)<=0)DMQ=null}SAT+=((P.slowT>0?.55:1)-SAT)*(1-Math.exp(-7*dt));dyTick(dt);ghTick(dt);
 /* التجمّد ينكسر حين ينتهي */for(const e of[...foes,...(B?[B]:[])]){const f=e.frz>0;if(e.fzv&&!f&&e.hp>0){const s=e===B?1.8:1;vShard(e.x,.8*s,e.z,e===B?12:7,[.7,1.4,1.8],6,.13*s);vTwk(e.x,.7,e.z,5,[.8,1.7,2.4],.9);lite_(e.x,1,e.z,[1.2,3,4.2],4,.25)}e.fzv=f}};
/* أقوى ضوءين يصلان إلى المظلل */
const litePick=()=>{for(const f of fx){if(f.k==='ball')ltq(f.x,1.3,f.z,[3.4,1.0,.15],6);if(f.k==='storm')ltq(f.x,1.8,f.z,f.hot?[3.4,1.0,.15]:[1.4,.65,.2],6)}if(P.beam>0)ltq(P.x+Math.sin(P.a)*3.4,1.6,P.z+Math.cos(P.a)*3.4,[2.8,1.15,.10],8);if(P.ohot&&P.orb>0)ltq(P.x,1.4,P.z,[4,1.4,.3],5);
 for(const q of zones)if(q.k==='fireZ')ltq(q.x,.9,q.z,[1.7+.35*Math.sin(time*13+q.x),.5,.08],q.r*2.4);
 const L=LTQ.splice(0);for(const o of LTS){if(o.dl>0)continue;const k=(o.l/o.T)**1.4*.46;L.push([o.x+(o.o?o.o.x:0),o.y,o.z+(o.o?o.o.z:0),o.c.map(v=>v*k),o.r])}
 L.sort((a,b)=>Math.max(...b[3])*b[4]-Math.max(...a[3])*a[4]);[LPA,LPB].forEach((T,i)=>{const o=L[i];if(o){T[0][0]=o[0];T[0][1]=o[1];T[0][2]=o[2];T[0][3]=o[4];T[1]=o[3]}else T[0][3]=0})};
const jOff=()=>{SWV.length=HZV.length=HZQ.length=LTS.length=LTQ.length=JQ.length=DY.length=GHS.length=0;FLS=VIG=IKF=SLN=DMQ=null;DMV=0;SAT=1;ROLL=0;LPA[0][3]=LPB[0][3]=0;VX.length=0;INKN=false};

/* ---------- لحظات القتال ---------- */
/* قذائف تجرّ خلفها نارًا ودخانًا */
const comet=(x,y,z,n,c,{v=7,em='fire',s=.16,l=.95}={})=>{for(let i=vN(n);i--;){const a=rnd(0,TAU),w=v*rnd(.55,1.15);vx_({k:em==='ice'?7:0,x,y,z,vx:Math.sin(a)*w,vy:rnd(5,9.5),vz:Math.cos(a)*w,g:15,dr:.4,l:l*rnd(.7,1.1),s:s*rnd(.8,1.3),s1:s*.4,c,st:em==='ice'?.05:0,emt:LQ()?.08:LITE?.05:.034,em:o=>{em==='fire'?vx_({k:3,x:o.x,y:o.y,z:o.z,vx:0,vy:.6,vz:0,l:.32,s:.24,s1:.08,c:[2.6,.85,.11],rot:rnd(-1,1),as:1.1}):vx_({k:em==='ice'?9:0,x:o.x,y:o.y,z:o.z,vx:0,vy:.2,vz:0,l:.35,s:.11,s1:.02,c});if(em==='fire'&&Math.random()<.4)vx_({k:4,x:o.x,y:o.y,z:o.z,vx:0,vy:.7,vz:0,l:.6,s:.16,s1:.5,c:[.17,.10,.10],a:.38,rot:rnd(0,6)})}})}};
/* ضربة البطل */
const jHit=(a,big,cr,hB)=>{kick(a,big?3.4:cr?2.6:1.25);const x=P.x+Math.sin(a)*1.7,z=P.z+Math.cos(a)*1.7,c=wCol();lite_(x,1.2,z,c.map(v=>v*1.5+.6),big?6:4,big?.26:.15);if(big||cr){if(big)swv(x,1,z,3.6,.016,.34);PC_[0]=clamp(pr3(x,1,z)[0]/W,.2,.8);PC_[1]=clamp(1-pr3(x,1,z)[1]/H,.2,.8)}};
const jKill=e=>{const mb=e.mb,c=FT[e.t].c;corpse(e);if(mb)ink([1,.86,.55]);const last=phase==='wave'&&!goal&&waves<=0&&!foes.some(o=>o!==e&&o.hp>0)&&nodeK!=='queen',dc=DY[DY.length-1].c;lite_(e.x,1.2,e.z,dc.map(v=>v*1.6),mb?9:5,mb?.7:.32);kick(ang(P,e),mb?4:1.4);
 if(mb){slo=Math.max(slo,.85);stop=.08;lines(e,.6,.7);dim_(.28,1.1);swv(e.x,1.4,e.z,9,.042,.8);swv(e.x,1.4,e.z,5,.03,.6,.12);vWave(e.x,e.z,7,[2.7,1.5,.35],.7);vPow(e.x,1.5,e.z,2.2,[2.9,.95,.08],.3);comet(e.x,1.3,e.z,9,VGL,{v:8});vTwk(e.x,1.2,e.z,18,VGL,2.6,1.6);if(kOk()&&!FILM)CIN={t:1.35,T:1.35,k:.58,o:{x:e.x,z:e.z}};return}
 if(last){slo=Math.max(slo,.50);lines(e,.50,.55);dim_(.34,.6);swv(e.x,1,e.z,5.5,.026,.55);vWave(e.x,e.z,4.2,dc,.55);PUN=Math.max(PUN,.018);comet(e.x,.9,e.z,4,dc,{v:6});if(kOk()&&!FILM)CIN={t:.95,T:.95,k:.66,o:{x:e.x,z:e.z}}}
 else if(e.elite){slo=Math.max(slo,.22);swv(e.x,1,e.z,4.4,.022,.45);comet(e.x,.9,e.z,5,VGL,{v:6});vTwk(e.x,1,e.z,8,VGL,1.4)}};
/* سقوط جزء من الوحش */
const jPart=k=>{B.flash=0;dim_(.40,.6);const c=FOODS[k].c.map(v=>v*2.2+.25),y=2.1*B.sc,x=B.x,z=B.z;slo=Math.max(slo,.30);ink([1,.90,.70],.06);lines(B,.5,.5);swv(x,y,z,7,.036,.6);lite_(x,y,z,c.map(v=>v*2),9,.5);vStar(x,y,z,3.2,c,.26);vPow(x,y,z,1.7,c,.26);comet(x,y,z,8,c,{v:8,em:'fire'});vSpark(x,y,z,18,c,13,{up:1});kick(ang(P,B),4.5);PUN=Math.max(PUN,.024)};
/* المراوغة في اللحظة الأخيرة */
const jPerfect=()=>{P.pf=.5;dim_(.40,.7);vig([.05,.18,.70],.62,.75);swv(P.x,1.1,P.z,6,.034,.6);lines(P,.34,.38);vRune(0,0,2.1,[.5,1.3,2.8],.6,P);vTwk(P.x,1,P.z,12,[.7,1.5,2.8],1.5);lite_(P.x,1.4,P.z,[1.2,2.8,6],6,.45);if(GHS.length<6&&!LQ())for(let i=0;i<3;i++){const g={...P,v:{...P.v},show:1,inv:0,dw:0};g.x-=P.dx*i*.75;g.z-=P.dz*i*.75;GHS.push({p:g,l:.55-.08*i,T:.55,c:[.15,.6,3.0]})}};
/* البطل يتألم */
const jHurt=()=>{kick(rnd(0,TAU),4.2);vig([.62,.02,.02],.32,.42);swv(P.x,1.1,P.z,3.2,.022,.36);lite_(P.x,1.4,P.z,[5,.6,.3],5,.25);vStar(P.x,1.2,P.z,1.3,[2.8,.5,.25],.16);vSpark(P.x,1.1,P.z,8,[2.7,.45,.2],8)};
/* ثقل الأرض عند سقوط الكبار */
const jSlam=(x,z,r)=>{if(r<2.3)return;if(r>=3)swv(x,.3,z,r*2.1,Math.min(.040,.008*r),.42+.03*r);lite_(x,1,z,[3.4,1.9,.7],r*2,.25);const n=vN(Math.min(11,4+r*1.6));for(let i=0;i<n;i++){const a=i/n*TAU+rnd(-.2,.2),d=r*rnd(.45,.85);vx_({k:4,x:x+Math.sin(a)*d,y:.2,z:z+Math.cos(a)*d,vx:Math.sin(a)*r*1.4,vy:rnd(1.2,2.8),vz:Math.cos(a)*r*1.4,dr:2.8,l:rnd(.6,1.1),s:.30+r*.05,s1:.75+r*.20,c:stage===2?[1.0,1.2,1.35]:stage===3?[.36,.20,.15]:[.78,.62,.48],a:.42,rot:rnd(0,6),vr:rnd(-.8,.8)})}};
/* زئير: ثلاث حلقات هواء من الفم وهالة لهاث */
const jRoar=(b,v=1)=>{const s=b.sc||1,x=b.x+Math.sin(b.a||0)*1.4*s,z=b.z+Math.cos(b.a||0)*1.4*s,y=1.8*s;for(let i=0;i<2;i++)swv(x,y,z,(5+i*3.6)*s,.024*v,.62,i*.2);haze(x,y,z,2.6*s,.006*v,1.1);for(let i=0;i<3;i++)later(i*.13,()=>vx_({k:5,x,y,z,l:.42,s:.4*s,s1:(2.2+i*.5)*s,c:[1.1,.9,.75],a:.35,e:2,f:.6}))};

/* التعويذات: لحظة الإلقاء */
const LCO={fire:[7,2.2,.3],bolt:[6,3.6,.7],rain:[2.4,3.6,.8],beam:[7,3.4,.6],ice:[1.6,5,7],storm:[5,2.4,.9],salt:[2.4,2.8,6],lid:[5,2.6,1],broth:[1.4,5,1.2],steam:[4,4.6,5],knives:[2.6,3.4,6],ally:[5,3.6,1.8]};
const jCast=id=>{const c=spc(id),x=P.x,z=P.z,sn=Math.sin(P.a),cs=Math.cos(P.a);lite_(x+sn*.8,1.5,z+cs*.8,LCO[id],6.5,.42);vig(c.map(v=>v*.22),.24,.45);kick(P.a+Math.PI,id==='beam'||id==='fire'?2.6:1.4);
 if(id==='fire'){vFire(x+sn*1.1,1.0,z+cs*1.1,6,{r:.2,s:.35,s1:.7,l:.32,up:1.2,v:3});vSpark(x+sn,1.1,z+cs,10,VHT,10,{a:P.a,sp:.55})}
 if(id==='bolt'){dim_(.30,.5);vZap([x,1.7,z],[x+rnd(-1,1),9,z-3],.4,undefined,.2,2)}
 if(id==='rain'){vig([.16,.30,.05],.45,1.4);for(let i=0;i<vN(8);i++){const a=rnd(0,TAU);vx_({k:1,x:x+Math.sin(a)*.7,y:.4,z:z+Math.cos(a)*.7,vx:0,vy:rnd(12,19),vz:0,l:.5,s:.07,s1:.02,c,st:.10})}}
 if(id==='beam'){dim_(.42,1.5);for(let i=0,n=vN(14);i<n;i++){const a=i/n*TAU;vx_({k:1,x:x+sn*.9+Math.sin(a)*1.9,y:1.05+Math.cos(a*2)*.9,z:z+cs*.9+Math.cos(a)*1.9,vx:-Math.sin(a)*9,vy:-Math.cos(a*2)*4,vz:-Math.cos(a)*9,l:.20,s:.06,s1:.02,c:VGL,st:.09})}}
 if(id==='salt'){dim_(.30,.6);swv(x,1,z,11,.030,.95);swv(x,1,z,7,.022,.8,.14);vx_({k:27,x:0,y:.1,z:0,o:P,l:1.5,s:2.6,s1:3.6,e:3,c:[1.0,1.35,2.8],fd:2.4,pr:1})}
 if(id==='lid')vx_({k:14,x:0,y:1.05,z:0,o:P,l:.5,s:.7,s1:2.0,e:3,c:[2.7,1.25,.35],a:1,f:1.2,pr:1});
 if(id==='broth')for(let i=0,n=vN(18);i<n;i++)later(i*.035,()=>{const a=i*.7;vx_({k:1,o:P,x:Math.sin(a)*(1.15-i*.03),y:.1+i*.10,z:Math.cos(a)*(1.15-i*.03),vx:Math.cos(a)*4.5,vy:2.2,vz:-Math.sin(a)*4.5,l:.38,s:.075,s1:.02,c,st:.12})});
 if(id==='steam'){swv(x,1,z,4.5,.032,.5);const gx=x,gz=z;if(!LQ())GHS.push({p:{...P,v:{...P.v},show:1,inv:0,dw:0},l:.6,T:.6,c:[1.4,1.8,2.2]});later(.01,()=>{swv(P.x,1,P.z,3.4,.026,.45);lite_(P.x,1.3,P.z,LCO.steam,6,.35);const dx=P.x-gx,dz=P.z-gz;for(let i=0;i<vN(12);i++)vx_({k:1,x:gx+rnd(-.5,.5),y:rnd(.3,1.8),z:gz+rnd(-.5,.5),vx:dx*4.5,vy:0,vz:dz*4.5,dr:1.5,l:.26,s:.06,s1:.01,c:[1.5,1.9,2.3],st:.10});vSmoke(P.x,.4,P.z,7,[1.5,1.7,1.85],{r:.5,s:.4,s1:1.2,l:.7,a:.5})})}
 if(id==='knives')for(let j=0;j<4;j++)later(j*.06,()=>{const a=j*TAU/4;vStar(P.x+Math.sin(a)*2.3,1,P.z+Math.cos(a)*2.3,1.1,[1.4,1.9,2.8],.18)})};
/* الانفجار: وميض، ثم كرة نار، ثم دخان يضيئه الجمر، وقذائف تجرّ ذيولًا */
const jBoom=(x,z,r)=>{swv(x,1,z,r*2.5,.040,.55);haze(x,1.4,z,r*1.5,.0065,1.5);lite_(x,1.5,z,[12,3.6,.45],r*3.2,.55);lite_(x,1.0,z,[3,.8,.15],r*2.2,1.5);if(r>3.4){dim_(.36,.5);flash([1.7,.6,.12],.16,.18)}kick(ang(P,{x,z}),3.6);PUN=Math.max(PUN,.014);comet(x,.8,z,6,VHT,{v:7.5});vx_({k:0,x,y:1,z,l:.14,s:r*1.1,s1:r*1.5,c:[3,2.3,1.3],fd:1.5,pr:1});for(let i=0;i<3;i++)later(.10+i*.09,()=>vFire(x+rnd(-1,1),.5,z+rnd(-1,1),3,{r:.8,s:.55,s1:.9,up:3.2,v:1.4}))};
const jIce=(x,z,r)=>{swv(x,.6,z,r*2,.036,.6);lite_(x,1.4,z,[2,6.5,9],r*2.6,.6);dim_(.18,.6);vig([.30,.72,.95],.30,.8);comet(x,.8,z,6,[.8,1.7,2.3],{v:7,em:'ice',s:.14});for(let i=0;i<vN(16);i++)later(rnd(0,.8),()=>{const a=rnd(0,TAU),d=r*Math.sqrt(Math.random());vx_({k:9,x:x+Math.sin(a)*d,y:rnd(2.2,3.4),z:z+Math.cos(a)*d,vx:rnd(-.4,.4),vy:-1.3,vz:rnd(-.4,.4),l:1.3,s:.13,s1:.06,c:[.9,1.6,2.2]})})};
/* البرق يترك شحنة تزحف على الأرض */
const jZap=(x,z)=>{swv(x,.8,z,2.6,.016,.3);lite_(x,1.6,z,[6,4,.8],5,.24);for(let i=0;i<vN(3);i++)later(.10+i*.11,()=>{const a=rnd(0,TAU),d=rnd(.9,1.7);vx_({k:6,x,y:.14,z,d:[Math.sin(a)*d,0,Math.cos(a)*d],l:.12,s:.16,c:[2.7,1.6,.25],fd:1.3})})};
/* ثبات الدرع: يومض عند الصد */
const jGuard=()=>{P.gf=.3;swv(P.x,1.1,P.z,2.6,.018,.3);vSpark(P.x,1.2,P.z,9,[2.7,1.5,.5],8);lite_(P.x,1.4,P.z,[5,2.6,.8],5,.22)};
const jLive=dt=>{P.gf=Math.max(0,(P.gf||0)-dt);if(P.arm>0)vq(14,P.x,1.05,P.z,1.62+.03*Math.sin(time*4),[2.4,.85,.14],.22+P.gf*2.4,{rot:0,u:(time*.35)%1});
 if(P.beam>0){const sn=Math.sin(P.a),cs=Math.cos(P.a);hzq(P.x+sn*4,1.2,P.z+cs*4,3.2,.0030);if(Math.random()<dt*9)vAsh(P.x+sn*rnd(2,10),P.z+cs*rnd(2,10),.55,1.8);if(kOk())shake=Math.max(shake,.10)}
 for(const f of fx){if(f.k==='ball')hzq(f.x,1,f.z,1.5,.0050);if(f.k==='storm')hzq(f.x,1.6,f.z,2.6,f.hot?.0065:.0035)}
 for(const q of zones)if(q.k==='fireZ')hzq(q.x,.9,q.z,q.r*1.3,.0030);if(stage===3)hzq(cx,1.5,cz-9,9,.0016);
 if(P.slowT>0)vq(27,P.x,.1,P.z,3.6,[.45,.62,1.5],.40*Math.min(1,P.slowT*2),{u:.5})};
const jDraw=()=>{INKN=!!(IKF&&IKF.t>0&&mode!=='menu');dyDraw();ghDraw();litePick()};
