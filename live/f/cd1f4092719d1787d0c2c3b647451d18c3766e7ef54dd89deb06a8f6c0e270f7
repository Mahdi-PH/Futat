/* فُتات — أجسام صلبة: لا أحد يدخل في أحد. تُستدعى مرة بعد كل حركة في الخطوة نفسها.
   كل جسم دائرة أو دائرتان (الوحوش أطول من أن تكفيها واحدة). m: ثقله، 0 يعني لا يتزحزح */
const HR=.52;/* نصف قطر البطل */
const POT_R=1.25,PLATE_R=2.1;/* القدر، وصحن الطبق */
/* أين يقف من يقصد القدر أو الطبق ليضربه */
const potGap=e=>(goal&&goal.k==='dish'?PLATE_R:POT_R)+frad(e)+.14;
/* الوحش: [بُعد مركز الدائرة إلى الأمام، نصف القطر] × حجمه */
const BCIR={big:[[.55,1.58],[-.85,1.28]],coon:[[.05,1.26],[-.60,.95]],crab:[[-.10,1.62]],dragon:[[.08,1.30],[-.80,.95]]};
const FRAD=[.50,.50,.80,.50,.50,.62,.55,.50],MRAD={tea:.95,cleaver:.85,ice:.95,mitt:.95,sponge:.95,cub:.60,queen:1.55},GRAD={20:.80,21:.55,22:.68,23:.74,24:.68,25:.42};
const frad=e=>e.mb?(MRAD[e.mb]||.95)*(e.mb==='queen'?1:e.sz||1):(e.t>=20?GRAD[e.t]||.6:FRAD[e.t]||.5)*(e.elite?1.12:1);
const FMASS=e=>e.mb==='queen'?1e6:e.mb?14:e.t===2?5:e.elite?3:1;
/* دوائر الوحش في أماكنها الآن */
const bcirc=b=>{const s=b.sc,sn=Math.sin(b.a),cs=Math.cos(b.a);return(b.bk?BCIR[b.bk]:BCIR.big).map(([o,r])=>[b.x+sn*o*s,b.z+cs*o*s,r*s])};
/* المسافة بين مركز o وسطح الهدف: يستعملها من يقترب ليضرب */
const gapTo=(o,t,r=.5)=>t===B?Math.min(...bcirc(t).map(c=>Math.hypot(o.x-c[0],o.z-c[1])-c[2]))-r:Math.hypot(o.x-t.x,o.z-t.z)-frad(t)-r;
/* أثناء اندفاع الخصم يحكم مرور الضربة أولًا: من يراوغ يعبر، ومن يُصاب يُدفع */
const ghostP=()=>P.dash>0||P.dw>0,strikeOn=e=>e===B?B.go&&(B.s==='rush'||B.s==='roll'||B.s==='steal'||B.s==='side'):e.s==='act'||e.s==='cling';
const bUp=b=>!b||b.hp<=0||b.hid>0||(b.y||0)>1.1||b.s==='flee'||b.s==='drop'&&b.y>.1;
/* يبعد e عن دائرة ثابتة. يعيد مقدار ما دُفع */
const outOf=(e,x,z,R,cap=9)=>{let dx=e.x-x,dz=e.z-z,d=Math.hypot(dx,dz);if(d>=R)return 0;if(d<.001){const a=e.a||0;dx=-Math.sin(a);dz=-Math.cos(a);d=1;e.x=x;e.z=z;const k=Math.min(R,cap);e.x+=dx*k;e.z+=dz*k;return k}const k=Math.min(R-d,cap);e.x+=dx/d*k;e.z+=dz/d*k;return k};
/* يتقاسم جسمان الدفع بحسب الثقل */
const part_=(a,b,R,ma,mb,cap)=>{const dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz);if(d>=R)return;const k=Math.min(R-d,cap),q=d>.001?1/d:0,ux=q?dx*q:Math.sin(a.hop||1),uz=q?dz*q:Math.cos(a.hop||1),w=mb/(ma+mb);a.x+=ux*k*w;a.z+=uz*k*w;b.x-=ux*k*(1-w);b.z-=uz*k*(1-w)};
const SF=[];/* أصدقاء الساحة: الرفيق والحلفاء والبكتيريا النافعة */
const solids=dt=>{if(mode!=='play')return;const p=P,cap=Math.max(.16,24*dt),G=goal,pot=G&&(G.k==='pot'||G.k==='cook')?POT_R:G&&G.k==='dish'?PLATE_R:0,b=bUp(B)?null:B,gh=ghostP();
 const F=[];for(const e of foes)if(e.hp>0&&!e.gone&&e.s!=='cling'&&!((e.y||0)>.7)&&!(e.born>.25))F.push(e);
 SF.length=0;if(pet&&!pet.duo&&!(pet.jump>0)&&!((pet.y||0)>.5)){pet.pr=.30+pet.sc*.95;SF.push(pet)}for(const a of allies){a.pr=a.mb?.6:.48;if(!(a.born>.25))SF.push(a)}if(GB&&!(GB.born>.2)){GB.pr=.5;SF.push(GB)}
 for(let it=0;it<3;it++){
  /* الخصوم بعضهم مع بعض */
  for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){const a=F[i],c=F[j];part_(a,c,frad(a)+frad(c),FMASS(a),FMASS(c),cap)}
  /* الأصدقاء خفاف: يُفسحون للجميع */
  for(let i=0;i<SF.length;i++){const s=SF[i];for(const e of F)part_(s,e,s.pr+frad(e)*.95,.6,FMASS(e)*2,cap);for(let j=i+1;j<SF.length;j++)part_(s,SF[j],s.pr+SF[j].pr,1,1,cap);if(p.dash<=0)part_(s,p,s.pr+HR,.25,40,cap)}
  /* البطل والخصوم: الجندي يُزاح، والثقيل يوقفك */
  for(const e of F){if(strikeOn(e)&&(gh||p.inv<=0))continue;if(gh&&!e.mb&&e.t!==2){part_(e,p,frad(e)+HR,.2,40,cap);continue}if(gh&&e.mb&&e.s==='wind')continue;part_(e,p,frad(e)+HR,FMASS(e),2.2,cap)}
  /* الوحش: لا يزحزحه أحد */
  if(b){const C=bcirc(b);for(const c of C){for(const e of F)outOf(e,c[0],c[1],c[2]+frad(e)*.9,cap);for(const s of SF)outOf(s,c[0],c[1],c[2]+s.pr*.9,cap)}
   if(!(strikeOn(b)&&(gh||p.inv<=0)))for(const c of C)outOf(p,c[0],c[1],c[2]+HR,cap*1.4)}
  /* القدر والطبق */
  if(pot){for(const e of F)outOf(e,0,0,pot+frad(e),cap);for(const s of SF)outOf(s,0,0,pot+s.pr,cap);outOf(p,0,0,pot+HR,cap*2)}
  keep(p,8.6*AZ);for(const e of F)keep(e,8.5*AZ);for(const s of SF)keep(s,8.6*AZ)}
 /* صديق محصور بين الوحش والحافة ينزلق جانبًا */
 if(b)for(const s of SF)if(Math.hypot(s.x,s.z)>8.0*AZ)for(let i=0;i<4;i++){let m=0;for(const c of bcirc(b))m=Math.max(m,c[2]+s.pr*.9-Math.hypot(s.x-c[0],s.z-c[1]));if(m<.05)break;const a=ang(b,s),q=(s.rs??=Math.sin(ang(s,{x:0,z:0})-a)>=0?1:-1),k=Math.min(m,.3);s.x+=Math.cos(a)*q*k;s.z-=Math.sin(a)*q*k;keep(s,8.6*AZ)}else s.rs=undefined;
 /* محصور بين الوحش والحافة: ينزلق جانبًا، والوحش يتراجع قليلًا فلا يعلق أحد */
 if(b&&!(strikeOn(b)&&(gh||p.inv<=0))&&Math.hypot(p.x,p.z)>8.35*AZ){let m=0;for(const c of bcirc(b))m=Math.max(m,c[2]+HR-Math.hypot(p.x-c[0],p.z-c[1]));if(m>.02){const a=ang(b,p),s=Math.sin(ang(p,{x:0,z:0})-a)>=0?1:-1,k=Math.min(m,cap);p.x+=Math.cos(a)*s*k;p.z-=Math.sin(a)*s*k;keep(p,8.6*AZ);if(!strikeOn(b)){b.x-=Math.sin(a)*k*.7;b.z-=Math.cos(a)*k*.7;keep(b,8.3*AZ)}}}
 if(window.dbgC){for(const e of F)mark('disc',e.x,e.z,0,[frad(e),1,frad(e)],[0,1,0],.9);if(b)for(const c of bcirc(b))mark('disc',c[0],c[1],0,[c[2],1,c[2]],[1,0,0],.7);for(const s of SF)mark('disc',s.x,s.z,0,[s.pr,1,s.pr],[0,.5,1],.9);mark('disc',p.x,p.z,0,[HR,1,HR],[1,1,0],.9);if(pot)mark('disc',0,0,0,[pot,1,pot],[1,0,1],.8)}};
