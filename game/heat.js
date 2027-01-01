/* فُتات — سلّم الحرارة، القبعات، وليمة اليوم ومهامها، حفظ الجولة */
for(const[k,v]of Object.entries({hsel:0,hwin:-1,hat:null,tok:0,dq:null,cur:null}))SAVE[k]??=v;
const HEAT=n=>(run.heat||0)>=n;
const HRULE=['لا جمر تحت القدر.','ضيف ثقيل إضافي في كل موجة.','التعويذات لا تعود إلا بعرقك: بضربات سلاحك.','الوحش يملّ تعويذاتك أسرع بكثير.','المائدة نفسها ضدك: أخطارها ضعفان.','جندي ذهبي في كل ساحة.','كل شفاء بالنصف.','صاحب الدكان في مزاج سيئ: أسعاره أعلى بالنصف.','أكل الوحش قبل أن يأتي: جزء إضافي كل مواجهة.','الزعماء الصغار كبروا: أقوى بالثلث.','في جوعه الأخير يأتي صغيره.'];
/* ---------- سلالم النار: كل نار لها درجاتها، ونصف جمراتها يفتح التي فوقها، وكلها تختمها ----------
   LAD أعلى جمرة في كل نار. hw آخر جمرة فزت فوقها في كل نار (-1 لم تفز بعد)، hs اختيارك الآن، dop نار كانت مفتوحة لك من قبل، sl ختم ربحته بتذكرته */
const LDK=['easy','mid','hard'],LAD={easy:4,mid:6,hard:10},LGO={easy:2,mid:3,hard:99},LDN={easy:'الهادئة',mid:'المتوسطة',hard:'العالية'};
const ldMig=()=>{if(SAVE.hw)return;const old=SAVE.st.runs>0,w=SAVE.st.wins?Math.max(0,SAVE.hwin):-1,o={};if(!old)opt.diff='easy';if(opt.diff!=='easy'||SAVE.hard)o.mid=1;if(opt.diff==='hard'||SAVE.hard)o.hard=1;SAVE.hw={easy:Math.min(4,w),mid:o.mid?Math.min(6,w):-1,hard:SAVE.hard?Math.min(10,w):-1};SAVE.hs={easy:0,mid:0,hard:0};SAVE.hs[opt.diff]=Math.max(0,Math.min(SAVE.hsel,SAVE.hw[opt.diff]+1,LAD[opt.diff]));SAVE.dop=o;SAVE.sl={}};ldMig();
const ldDone=d=>SAVE.hw[d]>=LAD[d],ldPrev=d=>LDK[LDK.indexOf(d)-1],ldNext=d=>LDK[LDK.indexOf(d)+1],dOpen=d=>d==='easy'||!!SAVE.dop[d]||SAVE.hw[ldPrev(d)]>=LGO[ldPrev(d)],ldLeft=d=>LAD[d]-SAVE.hw[d];
const ldFix=()=>{if(!dOpen(opt.diff))opt.diff=dOpen('mid')?'mid':'easy'};ldFix();
const hTop=(d=opt.diff)=>Math.min(LAD[d],SAVE.hw[d]+1),hSel=(d=opt.diff)=>Math.min(SAVE.hs[d]||0,hTop(d)),hSet=n=>{SAVE.hs[opt.diff]=clamp(n,0,hTop())};
/* ترتيب الدرجة بين كل الدرجات: 0 لأول الهادئة، و22 لآخر العالية */
const ldIx=(d,h)=>({easy:0,mid:5,hard:12})[d]+Math.min(LAD[d],h||0);
/* كم درجة بقيت حتى تنفتح النار التي فوقها */
const ldGate=d=>Math.max(0,LGO[d]-SAVE.hw[d]),nEmbG=n=>n===2?'جمرتين':nEmb(n);
const nDeg=n=>n===1?'درجة واحدة':n===2?'درجتان':n>10?n+' درجة':n+' درجات';
/* بعد الفوز: درجة جديدة، أو ختم النار كلها */
const ldWin=()=>{const d=run.diff,h=Math.min(LAD[d],run.heat||0);if(h<=SAVE.hw[d])return;SAVE.hw[d]=h;SAVE.hs[d]=Math.min(LAD[d],h+1);const seal=h>=LAD[d],n=ldNext(d);run.rg={d,h,seal,op:n&&h===LGO[d]&&!SAVE.dop[n]?n:0};xp(XPT.deg,'درجة جديدة');if(seal&&!SAVE.sl[d]){SAVE.sl[d]=1;gotSpoon('ختم النار '+LDN[d])}};
const sealN=()=>Object.keys(SAVE.sl).length;
/* ما يُقال عنها في شاشة النهاية */
const ldNote=win=>{if(run.kind!=='normal')return'';const d=run.diff,n=ldNext(d),l=ldLeft(d),r=run.rg;
 if(r&&r.seal)return`<strong>ختمت النار ${LDN[d]}!</strong><br>${n?`لم يبقَ فيها شيء لك. النار ${LDN[n]} خبرتها أكثر.`:'لا نار فوقها. أنت سيد هذا المطبخ.'}`;
 if(r&&r.op)return`<strong>انفتحت النار ${LDN[n]}!</strong><br>أقسى، وخبرتها أكثر. أو أكمل ${l===2?'درجتين':nDeg(l)} وتختم ${LDN[d]}.`;
 if(r)return`<strong>${r.h?nEmb(r.h):'بلا جمر'}: درجة مختومة، وبقيت ${nDeg(l)}</strong><br>التالية ${nEmb(SAVE.hw[d]+1)}: ${HRULE[SAVE.hw[d]+1]}`;
 const g=n&&!dOpen(n)?ldGate(d):0;return win?'':g&&g<3?`<strong>بقيت ${nDeg(g)} فقط</strong><br>وتنفتح لك النار ${LDN[n]}.`:!g&&l>0&&l<3?`<strong>بقيت ${nDeg(l)} فقط</strong><br>وتختم النار ${LDN[d]}.`:''};
/* ---------- القبعات ---------- */
const HATS={white:{n:'بيضاء',c:[1,1,1],h:'نظيفة، حتى الآن.',ok:()=>1},gold:{n:'ذهبية',c:[1.25,.78,.18],h:'فز على النار العالية.',ok:()=>done('hat')},ember:{n:'جمرية',c:[1.15,.22,.10],h:'فز فوق 3 جمرات.',ok:()=>SAVE.hwin>=3},plum:{n:'ملكية',c:[.55,.20,1.0],h:'اختم النار المتوسطة.',ok:()=>SAVE.hwin>=6},night:{n:'سوداء',c:[.10,.09,.13],h:'اختم النار العالية.',ok:()=>SAVE.hwin>=10},ice:{n:'ثلجية',c:[.35,.85,1.1],h:'اربح 5 تذاكر ذهبية.',ok:()=>spoons()>=5},olive:{n:'زيتونية',c:[.50,.72,.16],h:'اربح 10 تذاكر ذهبية.',ok:()=>spoons()>=10},rose:{n:'وردية',c:[1.1,.42,.62],h:'اربح 18 تذكرة ذهبية.',ok:()=>spoons()>=18},table:{n:'صاحب المائدة',c:[1.0,.52,.12],h:'أكمل المائدة الكبرى.',ok:()=>CF.t>0}};
const hatNow=()=>{const k=SAVE.hat||(done('hat')?'gold':'white');return HATS[k]&&HATS[k].ok()?k:'white'};
const hatSvg=c=>`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 34V23a8 8 0 1 1 3-14 8 8 0 0 1 14 0 8 8 0 1 1 3 14v11z" fill="rgb(${c.map(v=>Math.min(255,Math.sqrt(Math.min(1,v))*255)|0)})" stroke="#3a1408" stroke-width="2" stroke-linejoin="round"/><path d="M10 29h20" stroke="#3a1408" stroke-width="2"/></svg>`;
/* ---------- طلب اليوم الغريب ---------- */
const MODS={big:['يوم العمالقة','أكلوا جيدًا البارحة: أضخم وأصلب، وفتاتهم ضعفان.'],glass:['يوم الزجاج','الجميع هش: ضررك ضعفان، وضررهم أعلى بـ60%.'],fast:['يوم الاستعجال','احترق العشاء! كل شيء أسرع بالربع، أنت وهم.'],onlyfork:['يوم السلاح','نفدت البهارات: بلا تعويذات، وسلاحك أقوى بـ90%.'],rich:['يوم الكرم','الجيوب مثقوبة: فتاتهم ثلاثة أضعاف، ودكان في كل عالم.'],elite:['يوم الذهب','لبسوا أحسن ما عندهم: جندي ذهبي في كل ساحة.'],spell:['يوم السحر','الرف امتلأ بالبهارات: التعويذات أسرع مرتين، وسلاحك بنصف قوته.']};
const dayMod=()=>{const L=Object.keys(MODS);return L[rngOf(today()*7+3)()*L.length|0]};
const DQ=[['kills','اهزم 40 جنديًا',40],['goals','أكمل هدف الساحة 3 مرات',3],['pd','راوغ 5 مرات في آخر لحظة',5],['feast','أطلق الوليمة الكبرى 3 مرات',3],['casts','ألقِ 40 تعويذة',40],['parts','اقطع 4 أجزاء من الوحش',4],['serve','أجلس ضيفًا على المائدة',1],['beasts','اهزم الوحش في عالمين',2],['minis','اهزم زعيمًا صغيرًا',1],['mixes','اصنع 4 خلطات من تعويذتين',4]];
/* got ما اكتمل، وcl ما استلمته بيدك. ما نسيته من الأمس يصلك وحده */
const DQX=40,dqWon=(s,n,full)=>{addIng(4*n);xp(DQX*n,'مهام اليوم');if(full&&!s.full){const h=tHalf();s.full=1;if(mode!=='menu')(run.sps??=[]).push(h+'قائمة اليوم');else if(cur==='duel')setTimeout(()=>tPop(h),250)}};
const dqNow=()=>{const d=today(),o=SAVE.dq;if(o&&!o.cl)o.cl=[...o.got||[]];if(!o||o.d!==d){SAVE.dq={d,p:{},got:[],cl:[]};if(o){const n=o.got.filter(k=>!o.cl.includes(k)).length;if(n)dqWon(o,n,o.got.length===3)}}return{q:shuf(DQ,rngOf(d*3+1)).slice(0,3),s:SAVE.dq}};
const dqReady=()=>{const{s}=dqNow();return s.got.filter(k=>!s.cl.includes(k))};
const dqTake=k=>{const{s}=dqNow();if(!s.got.includes(k)||s.cl.includes(k))return false;s.cl.push(k);dqWon(s,1,s.cl.length===3);save();return true};
const bump=(k,n=1)=>{const{q,s}=dqNow();s.p[k]=(s.p[k]||0)+n;for(const x of q)if(x[0]===k&&s.p[k]>=x[2]&&!s.got.includes(k)){s.got.push(k);const w=obOn('duel');if(w)run.dqr=(run.dqr||0)+1;else dqTake(k);if(cur==='play'){toast(w?'اكتملت مهمة من قائمة اليوم. جائزتها تنتظرك':s.full?WIN_+' نصف تذكرة ذهبية لك':'مهمة من قائمة اليوم: +4 مكونات',2);sfx('reward',{v:.7})}}};
/* ---------- حفظ الجولة عند كل محطة ---------- */
const keepRun=()=>{if(run.kind!=='normal')return;const c=x=>JSON.parse(JSON.stringify(x)),p=P;SAVE.cur=c({stage,own,fed,stat,nodeK,P:{hp:p.hp,max:p.max,feast:p.feast,bd:p.bd,edge:p.edge,haste:p.haste,rev:p.rev,shield:p.shield,hc:p.hc},sp:p.sp.map(s=>[s.id,s.lv]),run:{coin:run.coin,map:run.map,goals:run.goals,row:run.row,path:run.path,mst:run.mst,rel:run.rel,ing:run.ing,lg:run.lg,gmiss:run.gmiss,sps:run.sps,heat:run.heat,diff:run.diff,wpn:run.wpn,cold:run.cold,abs:run.abs,x:run.x,law:run.law,mod:run.mod,qs:run.qs,frn:run.frn,evb:run.evb,msg:run.msg,xg:run.xg,xb:run.xb,xpd:run.xpd,av:run.av,bc:run.bc}});save()};
const restore=c=>{stage=c.stage;own=c.own;fed=c.fed;stat=c.stat;nodeK=c.nodeK;if(!c.run.x)run.x.ok=0;run.law=null;Object.assign(run,c.run);Object.assign(P,c.P);P.sp=c.sp.map(([id,lv])=>({id,lv,cd:0}));env=ENV[stage]};
const resume=()=>{const c=SAVE.cur;if(c){SAVE.st.runs--;start({cur:c})}};
