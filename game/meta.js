/* فُتات — أسباب العودة: الرفاق المروّضون، كتاب الوصفات، وليمة اليوم، رمز الوحش */
for(const[k,v]of Object.entries({pets:[],pet:-1,book:[],mixes:[],day:null,streak:0,lose:0}))SAVE[k]??=v;
const PNAME={chili:'جمرة',mint:'ثلجة',nut:'قشرة',coffee:'زوبعة',lemon:'رعدة',raisin:'عتمة',honey:'شهد'};
const PSK={chili:'ينفث كرة نار',mint:'يجمّد من حوله',nut:'يمنحك درعًا من 15',coffee:'ينقضّ على أبعد عدو',lemon:'يضرب ثلاثة أعداء بالبرق',raisin:'يفجّر زبيبة',honey:'يشفيك 8 نقاط'};
const petName=p=>(p.bk?BKN[p.bk].pet:PNAME[p.sk]||'نهم')+(p.n>1?' '+p.n:'');
const tame=(parts,x={})=>{const sk=parts[0]||null,n=x.bk?1:SAVE.pets.filter(p=>p.sk===sk&&!p.bk).length+1,p={parts:[...parts],sk,n,...x};if(SAVE.pets.length>=12){const i=SAVE.pets.findIndex((q,i)=>i!==SAVE.pet&&petLv(q)<5);SAVE.pets.splice(i<0?(SAVE.pet===0?1:0):i,1)}SAVE.pets.push(p);SAVE.pet=SAVE.pets.length-1;save();return p};
let pet=null;
const newPet=()=>{const p=SAVE.pets[SAVE.pet];pet=p&&run.kind!=='duel'?{x:-1.6,y:0,z:4,a:Math.PI,sc:.40+.055*(petLv(p)-1),pw:(1+.22*(petLv(p)-1))*(1+.08*xf('w',1)),sks:[p.sk,...(p.sx||[])],si:0,s:'walk',go:false,flash:0,walk:0,mv:0,roar:.8,v:{},far:1,bk:p.bk,parts:p.parts,sk:p.sk,lv:petLv(p),tr:trOf(p),cd:2,sd:4,show:k=>p.parts.includes(k)?1:0}:null};
const stepPet=dt=>{const b=pet,p=P;if(!b)return;if(b.duo){stepDuo(dt);return}if(targets().length)bond(dt*1.0);if(b.tr==='loyal'&&p.hp<p.max*.3&&(b.ly_=(b.ly_||0)-dt)<=0){b.ly_=40;heal(20);num(b.x,2.4,b.z,'لا تسقط!','h');sfx('heal',{x:b.x})}b.cd-=dt;b.sd-=dt;b.roar-=dt;b.t=(b.t||0)-dt;b.mv=0;if(b.s==='bite'&&b.t<=0){b.s='walk';b.go=false}
 const T=near(b,9)[0],far=dist(b,p)>6.5,to=T&&!far?T:p,r=to===p?2.1:to===B?1.75*B.sc+.7:1.3,d=dist(b,to);b.a=turn(b.a,ang(b,to),dt*7);
 if(b.jump>0){b.jump-=dt;b.x+=Math.sin(b.a)*15*dt;b.z+=Math.cos(b.a)*15*dt;b.walk+=dt*20;b.mv=1;for(const t of near(b,1.2))if(!b.hit.has(t)){b.hit.add(t);strike(t,26*b.pw,b,true,false,8)}}
 else if(d>r&&(to===p||gapTo(b,to)>.5)){const v=(to===p?Math.min(7,2+d*1.6):4.4)*dt;b.x+=Math.sin(b.a)*v;b.z+=Math.cos(b.a)*v;b.walk+=dt*11;b.mv=1}
 else if(T&&!far&&b.cd<=0){b.cd=b.tr==='fierce'?1.1:1.5;b.s='bite';bond(2.1);b.go=true;b.t=.3;strike(T,15*b.pw*(b.tr==='glutton'?1.25:1),b,true,false,4);sfx('chomp',{x:b.x,v:.45,r:1.6})}
 keep(b,8.6*AZ);
 if(b.sd<=0&&(T||(b.sk==='honey'&&p.hp<p.max))){const k=b.sks[b.si++%b.sks.length];b.sd=(9-(b.pw-1)*3.4)*(b.tr==='calm'?.75:1);b.roar=.5;sfx('growl',{x:b.x,r:1.7,v:.7});
  if(k==='chili')fx.push({k:'ball',x:b.x,z:b.z,a:ang(b,T),t:1.4,m:.8*b.pw});
  if(k==='mint'){fx.push({k:'nova',x:b.x,z:b.z,t:.5,T:.5,r:3.2,c:[.25,1.5,1.7],ice:true});sfx('ice',{x:b.x,v:.6});area(b.x,b.z,3.2,10*b.pw,true,t=>t.frz=Math.max(t.frz,t===B?.6:1.4))}
  if(k==='nut'){p.arm=Math.min(60,p.arm+15);p.armT=6;sfx('guard',{v:.7})}
  if(k==='coffee'){b.a=ang(b,near(b,20).pop());b.jump=.45;b.hit=new Set;sfx('dash',{x:b.x})}
  if(k==='lemon'){for(const t of near(b,8).slice(0,3)){fx.push({k:'arcT',a:{x:b.x,z:b.z},b:{x:t.x,z:t.z},t:.25});strike(t,20*b.pw,b,true)}sfx('bolt',{x:b.x,v:.6,r:1.3})}
  if(k==='raisin')zones.push({k:'blast',x:T.x,z:T.z,r:2.4,t:.5});
  if(k==='honey')heal(8*b.pw);if(xf('w',4))heal(5)}};

/* ---------- الوصفات ---------- */
const RECIPES=[
 {a:'chili',b:'mint',n:'الجلد المتشقق',t:'جلده يتشقق، فيؤلمه كل شيء أكثر بـ35%',g:1},
 {a:'nut',b:'coffee',n:'الاصطدام الثقيل',t:'يدوخ ضعف المدة عند الحافة',g:1},
 {a:'nut',b:'mint',n:'الصدفة الهشّة',t:'صدفته تصدّ نصف ما كانت تصدّه',g:1},
 {a:'coffee',b:'honey',n:'الأقدام اللزجة',t:'انقضاضه أبطأ بالثلث',g:1},
 {a:'raisin',b:'honey',n:'الجنود العالقون',t:'جنوده يصلون، لكن أقدامهم لا تصل',g:1},
 {a:'chili',b:'raisin',n:'الزبيب المحمّص',t:'من يستدعيهم ينفجرون عند موتهم ويؤذونه',g:1},
 {a:'coffee',b:'raisin',n:'السهر الطويل',t:'لم ينم منذ أيام: ثلث هجماته تخطئ طريقها',g:1},
 {a:'honey',b:'chili',n:'الكراميل المغلي',t:'بركه تشتعل وتؤذي الجميع، حتى جنوده',g:0},
 {a:'lemon',b:'mint',n:'العاصفة',t:'صواعقه أوسع',g:0},
 {a:'chili',b:'lemon',n:'الشطّة',t:'نَفَسه الناري يصل أبعد',g:0},
 {a:'coffee',b:'lemon',n:'الرجفة',t:'يداه ترتجفان، فلا يرتاح بين هجماته',g:0},
 {a:'nut',b:'raisin',n:'المكسّرات المشكّلة',t:'من يستدعيهم بدروع: صحتهم أعلى',g:0}];
const discover=()=>{for(const r of RECIPES){const id=r.a+r.b;if(mix(r.a,r.b)&&!SAVE.book.includes(id)){SAVE.book.push(id);save();setTimeout(()=>{toast('دوّنتها: '+r.n,2.2);sfx('reward',{v:.7})},1700)}}};

/* ---------- وليمة اليوم ---------- */
const rngOf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const today=()=>{const d=new Date;return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
const shuf=(a,r=run.rng)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let run={kind:'normal',rng:Math.random,load:null,diff:null};
const dayRun=()=>{const r=rngOf(today());return{kind:'daily',rng:r,mod:dayMod(),end:2,load:shuf(Object.keys(SPELLS),r).slice(0,3),diff:'mid'}};
const dayDone=win=>{const t=today(),d=SAVE.day&&SAVE.day.d===t?SAVE.day:{d:t,best:0,n:0};if(win&&!d.best){(run.sps??=[]).push(tHalf()+'وليمة اليوم');}d.n++;if(win)d.best=d.best?Math.min(d.best,stat.t):stat.t;SAVE.day=d};

/* ---------- رمز الوحش ---------- */
const LET={chili:'C',mint:'M',nut:'N',coffee:'K',lemon:'L',raisin:'R',honey:'H'},CH='ABDEFGHJKLMNPQRSTUVWXYZ';
/* حرف النوع قبل الرقم: W راكون، S سلطعون، D تنين. الرموز القديمة بلا حرف تبقى صالحة */const BKL={coon:'W',crab:'S',dragon:'D'};
const code=(parts,lv=2,bk)=>{const s=Object.keys(LET).filter(k=>parts.includes(k)).map(k=>LET[k]).join('')+(BKL[bk]||'')+lv;let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%CH.length;return'FT-'+s+CH[h]};
const decode=t=>{const m=/^FT-?([CMNKLRH]*)([WSD]?)([1-3])([A-Z])$/.exec(t.trim().toUpperCase().replace(/\s/g,''));if(!m)return null;const parts=[...m[1]].map(c=>Object.keys(LET).find(k=>LET[k]===c)),q={parts:[...new Set(parts)],lv:+m[3],bk:{W:'coon',S:'crab',D:'dragon'}[m[2]]||null};return code(q.parts,q.lv,q.bk).slice(-1)===m[4]?q:null};
