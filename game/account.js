/* فُتات — الحساب: اسم مستخدم ورمز، وتقدم يعيش خارج الهاتف.
   مكان الحفظ data/users/<لاعب>/ وهو خاص بصاحبه وحده. الرمز لا يُخزَّن، بل بصمته فقط (PBKDF2 مع ملح).
   القاعدة: لا يُكتب فوق تقدم أحدث أبدًا دون سؤال اللاعب، وتبقى نسخة سابقة دائمًا. */
const ACR={iter:120000,gap:15000,tries:5,lock:60000,max:200000,oldEvery:864e5,wait:9000,look:60000};
const lsG=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}},lsS=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const DEV=lsG('futat.dev')||(d=>{lsS('futat.dev',d);return d})(Math.random().toString(36).slice(2,10));
/* في نسخة أندرويد خادم خاص باللعبة (cloud.js). هناك يُفحص الرمز على الخادم، ويحمل الجهاز مفتاح دخول بدل الرمز. */
const CL=window.FCLOUD||null;
let ACC=lsG('futat.acc'),adb=null,auid=null,accSt=ACC?'conn':'out',accAt=0,accBusy=null,accPend=null,accT=0,accFrom=performance.now();
/* حفظ فارغ كما يبدأ به لاعب جديد */
const PRISTINE=/*PR*/{"load":["fire","ice","broth"],"st":{"runs":0,"wins":0,"best":0,"kills":0},"revenge":null,"seen":false,"pets":[],"pet":-1,"book":[],"mixes":[],"day":null,"streak":0,"lose":0,"hsel":0,"hwin":-1,"hat":null,"tok":0,"dq":null,"cur":null,"hw":{"easy":-1,"mid":-1,"hard":-1},"hs":{"easy":0,"mid":0,"hard":0},"dop":{},"sl":{},"evm":{},"evs":[],"wpn":"fork","un":[],"cnt":{"pd":0,"feast":0},"story":0,"sty":0,"cafe":{"ing":{},"done":[],"n":0,"warm":0,"t":0,"base":0,"mem":[],"last":0,"v2":1,"op":0,"sp":0,"tv":1},"tr":[],"fire":{"lv":0,"last":null,"chk":0,"streak":0,"gap":0,"lost":0,"lids":0,"cold":false,"wl":0,"gift":0,"best":0,"card":null},"twn":0,"tw":{"w":0,"got":[]},"ob":{"all":0,"on":[],"n":0,"r":-1,"k":0,"les":[]},"gs":{"seen":[],"dish":0,"fresh":0,"queen":0},"xp":{"t":0,"f":{"h":0,"s":0,"l":0,"w":0},"w":{},"s":{},"ll":1,"r":1,"no":0,"z":1,"hi":0,"k":2,"q":[]},"hf":0,"tkn":{"bc":null,"own":[],"tr":null,"gn":0,"see":0}}/*PR*/;
const hash_=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
/* الصوت ومواضع الأزرار وجودة الرسوم تخص الجهاز، فلا تنتقل */
const packSave=()=>{const{opt:_o,q:_q,...s}=SAVE;return JSON.stringify(s)};
/* بصمة التقدم الحقيقي: لا تتغير بما تفعله اللعبة وحدها عند الفتح (خفوت النار، والذبول، وتبديل اليوم) */
const coreOf=str=>{const{sty:_y,hw:_w,hs:_hs,dop:_dp,sl:_sl,ob:_o,fire:_f,dq:_d,tw:_t,newq:_n,seen:_s,cafe,xp:x_,hf,tkn,...s}=JSON.parse(str),{ing:_i,op,sp,tv,...c}=cafe||{},f=x_&&x_.f||{},p=['h','s','l','w'].map(k=>f[k]||0);/* الخبرة تتغير مع الجولات، وهي محسوبة. البطاقات وحدها قرار اللاعب *//* التذاكر: لا تُحسب إلا بعد أول صرف، فالترقية وحدها ليست تقدمًا */const tq=tv===2||hf||tkn&&(tkn.own.length||tkn.bc||tkn.gn)?[op,sp,hf,tkn]:0;return hash_(JSON.stringify(tq?[s,c,p,tq]:p.some(v=>v)?[s,c,p]:[s,c]))};
const sumOf=str=>{const s=JSON.parse(str),c=s.cafe||{};return{runs:s.st?.runs||0,wins:s.st?.wins||0,seats:(c.done||[]).length,lv:lvAt((s.xp?xpMig(s.xp):xpInit(s)).t||0),t:(c.t||0)+(c.end&&c.t?0:1),pets:(s.pets||[]).length}};
const fresh_=()=>!SAVE.st.runs&&!CF.done.length&&!SAVE.cur;
const refill=(o,...src)=>{for(const k of Object.keys(o))delete o[k];Object.assign(o,...src.map(x=>structuredClone(x||{})))};
/* يستبدل التقدم في مكانه دون إعادة تحميل، وتبقى نسخة مما كان على الهاتف */
const applySave=str=>{const s=JSON.parse(str);if(!s||!s.st||!s.cafe)throw Error('حفظ غير صالح');lsS('futat.bak',{at:Date.now(),save:packSave()});const keep=['opt','q','cafe','fire'];for(const k of Object.keys(SAVE))if(!keep.includes(k))delete SAVE[k];
 for(const src of[PRISTINE,s])for(const k in src)if(!keep.includes(k))SAVE[k]=structuredClone(src[k]);SAVE.st={...PRISTINE.st,...s.st};if(!s.ob)SAVE.ob=obInit(s);if(!s.xp)SAVE.xp=xpInit(s);else xpMig(SAVE.xp);refill(CF,PRISTINE.cafe,s.cafe);if(!s.cafe.tv)delete CF.tv;tMig();if(!s.hw)delete SAVE.hw;ldMig();ldFix();refill(FI,PRISTINE.fire,s.fire);SAVE.load=SAVE.load.filter(k=>SPELLS[k]).slice(0,3);revenge=SAVE.revenge;exp=0;tsl=null;dirty=true;save()};
/* ---------- الاسم والرمز ---------- */
const latin=s=>s.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776);
const nameOk=n=>/^[\p{L}\p{N}_ ]{3,16}$/u.test(n),nameNorm=n=>latin(n.normalize('NFKC')).replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/\s+/g,' ').trim(),pwNorm=p=>latin(p.normalize('NFKC').trim());
/* الرمز: حروف وأرقام معًا، 8 خانات أو أكثر. تعيد سبب الرفض أو نصًا فارغًا */
const pwBad=(p,n)=>p.length<8?'الرمز قصير. اجعله 8 خانات أو أكثر.':p.length>64?'الرمز طويل جدًا.':!/\p{L}/u.test(p)?'أضف حروفًا إلى الأرقام.':!/\d/.test(p)?'أضف رقمًا واحدًا على الأقل.':n&&p.toLowerCase().includes(n.toLowerCase())?'لا تضع اسمك داخل الرمز.':new Set(p.toLowerCase()).size<5?'رمز سهل التخمين. نوّع خاناته أكثر.':'';
const hex=b=>[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join(''),enc_=s=>new TextEncoder().encode(s);
const nameKey=async n=>'u-'+hex(await crypto.subtle.digest('SHA-256',enc_(nameNorm(n).toLowerCase()))).slice(0,24);
const pinHash=async(p,salt)=>hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc_('futat:'+salt),iterations:ACR.iter},await crypto.subtle.importKey('raw',enc_(p),'PBKDF2',false,['deriveBits']),256));
const newSalt=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
/* ---------- الاتصال ---------- */
const accDoc=k=>adb.doc(`data/users/${auid}/${k}`);
const accOpen=async()=>{if(CL){auid='c';return true}if(adb&&auid)return true;try{if(!window.claude?.use||!crypto?.subtle)return false;const[d,u]=await tmo(Promise.all([claude.use('db'),claude.use('user')]),25000),id=d&&u?await u.id():null;if(!id)return false;adb=d;auid=id;return true}catch{return false}};
/* قراءة مؤكدة من الخادم، لا من نسخة قديمة */
const accRead=async k=>{if(CL){const d=await tmo(CL('get',{p_token:ACC.tk}),20000);if(!d.ok&&d.e!=='out')throw Error('off');return d.ok?d:null}const s=await tmo(accDoc(k).get(),20000);if(!s.exists&&s.metadata?.fromCache)throw Error('off');return s.exists?s.data():null};
const accWrite=async(k,o,keep)=>{if(!CL)return tmo(accDoc(k).set(o),20000);const d=await tmo(CL('put',{p_token:ACC.tk,p_save:o.save,p_rev:o.rev,p_dev:o.dev,p_keep:!!keep}),20000);if(!d.ok)throw Error('off')};
/* غُيّر الرمز من جهاز آخر، فانتهى دخول هذا الجهاز: يبقى التقدم على الهاتف */
let accEnd=false;const accGone=()=>{clearTimeout(accT);ACC=null;accPend=null;accSt='out';lsS('futat.acc',null);av='in';aout=false;accEnd=true;amsg=AERR.out;accDraw()};
const accKeep=(o={})=>{Object.assign(ACC,o);lsS('futat.acc',ACC)};
const accSet=(st,quiet)=>{accSt=st;if(!quiet)accDraw()};
const accMark=(rev,str)=>{accKeep({rev,hf:hash_(str),hc:coreOf(str)});accAt=Date.now()};
/* قفل بسيط: عملية واحدة في كل مرة */
const tmo=(p,ms)=>Promise.race([p,new Promise((_,x)=>setTimeout(()=>x(Error('off')),ms))]);
const accLock=f=>{const p=(accBusy||Promise.resolve()).catch(()=>{}).then(f);accBusy=p;const c=()=>{if(accBusy===p)accBusy=null};p.then(c,c);return p};
const atRest=()=>mode!=='play'&&mode!=='choose'&&['menu','splash','acc','load'].includes(cur);
/* المزامنة: اقرأ، قارن، ثم اكتب إن تغيّر شيء */
const accSync=()=>accLock(async()=>{if(!ACC)return;
 if(!await accOpen()){accSet('off');return}
 if(ACC.uid&&ACC.uid!==auid){accSet('lost');return}
 try{const d=await accRead(ACC.key);if(!ACC)return;if(!d){CL?accGone():accSet('lost');return}
  if(d.rev!==ACC.rev){const mine=d.dev===DEV&&d.rev===ACC.rev+1&&hash_(d.save)===ACC.tf;/* كتابتي وصلت ولم يصل ردّها */
   if(mine)accMark(d.rev,d.save);else if(coreOf(packSave())===ACC.hc||fresh_()){if(!atRest()){accPend=null;accSet('newer');return}applySave(d.save);accMark(d.rev,d.save);accSet('ok');if(cur==='menu')menuUI();return}
   else{accPend=d;accSet('ask');if(cur==='menu')go('acc');return}}
  accPend=null;const s=packSave(),h=hash_(s);if(h===ACC.hf){accAt=Date.now();accSet('ok');return}
  if(s.length>ACR.max){accSet('off');return}
  accKeep({tf:h});const now=Date.now(),old=!d.old||now-d.old.at>ACR.oldEvery?{save:d.save,at:now}:d.old,rev=d.rev+1;await accWrite(ACC.key,{...d,save:s,rev,at:now,dev:DEV,old});if(ACC){accMark(rev,s);accSet('ok')}}
 catch{if(ACC)accSet('off')}});
/* تُستدعى مع كل حفظ: تنتظر لحظة هادئة، ولا تعمل أثناء القتال */
const accPoke=now=>{if(!ACC||accSt==='ask')return;clearTimeout(accT);accT=setTimeout(()=>{if(cur==='play'&&!document.hidden)return accPoke();accSync()},now?0:Math.max(1500,ACR.gap-(Date.now()-accAt)))};
document.addEventListener('visibilitychange',()=>{if(ACC&&accSt!=='ask')accPoke(true)});
window.poke_=accPoke;
/* عند الفتح: لا تُطفأ النار على هاتف قديم قبل أن نعرف تقدم الحساب */
const accHold=()=>ACC&&accSt==='conn'&&performance.now()-accFrom<ACR.wait;
/* ---------- إنشاء، دخول، خروج ---------- */
const accNew=(n,p)=>accLock(async()=>{if(!await accOpen())return'off';n=nameNorm(n);try{if(CL){const s=packSave(),r=await tmo(CL('new',{p_key:n.toLowerCase(),p_name:n,p_pin:p,p_save:s,p_dev:DEV}),20000);if(!r.ok)return r.e;ACC={key:'c',n:r.n,uid:auid,tk:r.tk};accMark(1,s);accSt='ok';if(r.save!==s)accPoke(true);return''}
 const key=await nameKey(n);const o=await accRead(key);if(o){if(o.dev!==DEV||o.rev!==1||await pinHash(p,o.salt)!==o.h)return'taken';/* أُنشئ قبل قليل ولم يصل ردّه */ACC={key,n:o.n,uid:auid,rev:1,hf:'',hc:''};accKeep();accSt='ok';return''}const salt=newSalt(),s=packSave(),now=Date.now();
 await accWrite(key,{n,salt,h:await pinHash(p,salt),save:s,rev:1,at:now,dev:DEV});ACC={key,n,uid:auid};accMark(1,s);accSt='ok';return''}catch{return'off'}});
const accIn=(n,p)=>accLock(async()=>{const L=!CL&&lsG('futat.try')||{n:0,at:0};if(L.n>=ACR.tries&&Date.now()-L.at<ACR.lock)return'lock';if(!await accOpen())return'off';
 try{const key=CL?'c':await nameKey(n),d=CL?await tmo(CL('in',{p_key:nameNorm(n).toLowerCase(),p_pin:p}),20000):await accRead(key);if(!d)return'none';if(CL&&!d.ok)return d.e;if(!CL&&await pinHash(p,d.salt)!==d.h){lsS('futat.try',{n:(L.n>=ACR.tries?0:L.n)+1,at:Date.now()});return'pin'}lsS('futat.try',null);
  ACC={key,n:d.n,uid:auid,rev:-1,hf:'',hc:'',...(CL&&{tk:d.tk})};
  if(fresh_()||coreOf(packSave())===coreOf(d.save)){applySave(d.save);accMark(d.rev,d.save);accSt='ok';return''}
  accKeep();accPend=d;accSt='ask';return'ask'}catch{return'off'}});
/* اختيار اللاعب بين تقدمين: الآخر يبقى نسخةً سابقة */
const accPick=cloud=>accLock(async()=>{const d=accPend;if(!d||!ACC)return'';
 if(cloud){applySave(d.save);accMark(d.rev,d.save);accPend=null;accSt='ok';return''}
 try{const f=await accRead(ACC.key);if(!f){if(CL){accGone();return'out'}return'off'}if(f.rev!==d.rev){accPend=f;return'again'}const s=packSave(),now=Date.now();await accWrite(ACC.key,{...f,save:s,rev:f.rev+1,at:now,dev:DEV,old:{save:f.save,at:now}},true);accMark(f.rev+1,s);accPend=null;accSt='ok';return''}catch{return'off'}});
const accPin=p=>accLock(async()=>{if(!await accOpen())return'off';try{if(CL){const r=await tmo(CL('pin',{p_token:ACC.tk,p_pin:p}),20000);if(r.e==='out')accGone();return r.ok?'':r.e}const d=await accRead(ACC.key);if(!d)return'off';const salt=newSalt();await accWrite(ACC.key,{...d,salt,h:await pinHash(p,salt)});return''}catch{return'off'}});
const accOut=()=>{if(CL&&ACC?.tk)CL('out',{p_token:ACC.tk}).catch(()=>{});clearTimeout(accT);ACC=null;accPend=null;accSt='out';lsS('futat.acc',null);applySave(JSON.stringify(PRISTINE))};
/* ---------- الشاشة ---------- */
const PINW='الرمز 8 خانات أو أكثر: حروف وأرقام معًا.';
let av='new',amsg='',abusy=false,aout=false;
const AERR={off:'لا يوجد اتصال بالحسابات الآن. تقدمك محفوظ على هاتفك.',taken:'هذا الاسم محجوز لصاحبه. اختر غيره.',none:'لا حساب بهذا الاسم. راجع الكتابة.',pin:'الرمز غير صحيح.',lock:CL?'محاولات كثيرة. انتظر قليلًا ثم جرّب.':'محاولات كثيرة. انتظر دقيقة.',weak:'رمز سهل التخمين. نوّع خاناته أكثر.',name:'الاسم من 3 إلى 16 حرفًا، بلا رموز.',out:'انتهى الدخول. ادخل بالاسم والرمز من جديد.',again:'تغيّر الحساب من جهاز آخر. راجع الأرقام ثم اختر.'};
const agoW=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'الآن':m===1?'قبل دقيقة':m===2?'قبل دقيقتين':m<11?`قبل ${m} دقائق`:m<60?`قبل ${m} دقيقة`:m<120?'قبل ساعة':m<1440?`قبل ${Math.floor(m/60)} ساعات`:'قبل أكثر من يوم'};
const ASTAT={conn:'نتصل بحسابك…',ok:'',off:'لا اتصال الآن. تقدمك على هاتفك، ونحفظه حين يعود.',newer:'في حسابك تقدم أحدث. ننقله حين تعود إلى القائمة.',lost:'لا نجد حسابك بهذا الدخول إلى Claude. تقدمك على هاتفك.',ask:'اختر التقدم الذي تكمل به.'};
const accCard=(o,t,k)=>`<button class="acd" data-pk="${k}"><b>${t}</b><span>المستوى ${o.lv}، ${o.t>1?`المائدة ${o.t}، `:''}${o.seats} من 13 كرسيًا</span><span>${o.wins} فوز من ${o.runs} جولة</span></button>`;
const accUI=()=>{const on=!!ACC,v=!on?av:accSt==='ask'?'ask':av==='pin'?'pin':'me',f=v==='new'||v==='in'||v==='pin';
 $('acn').innerHTML='<span class="fit"></span>';$('acn').firstChild.textContent=on?ACC.n:'ضيف';$('acts').hidden=on;for(const b of $('acts').children){b.classList.toggle('on',b.dataset.av===av);b.setAttribute('aria-pressed',b.dataset.av===av)}
 $('acf').hidden=!f;$('acu').parentNode.hidden=v==='pin';$('acp').autocomplete=v==='in'?'current-password':'new-password';$('acpl').textContent=v==='pin'?'الرمز الجديد':'الرمز';
 $('aci').hidden=f;if(v==='me'){const s=sumOf(packSave());$('aci').innerHTML=`<div class="acm"><p><b>${s.lv}</b>المستوى</p><p><b>${s.seats}</b>الكراسي</p><p><b>${s.wins}</b>الفوز</p><p><b>${s.pets}</b>الرفاق</p></div><p class="acs ${accSt}">${accSt==='ok'?`محفوظ في حسابك، ${agoW(accAt)}`:ASTAT[accSt]||''}</p>`}
 if(v==='ask')$('aci').innerHTML=`<p class="acs">وجدنا تقدمين. بأيهما تكمل؟</p><div class="ack">${accCard(sumOf(accPend.save),'تقدم الحساب','c')}${accCard(sumOf(packSave()),'تقدم هذا الهاتف','p')}</div>`;
 $('ace').textContent=abusy?'لحظة…':amsg;$('acg').disabled=abusy;$('acg').innerHTML=`<span class="fit">${v==='new'?'أنشئ حسابي':v==='in'?'ادخل':v==='pin'?'احفظ الرمز':v==='ask'?'أقرر لاحقًا':aout?'ابقَ في حسابك':'احفظ الآن'}</span>`;
 $('ac1').hidden=v!=='me'&&v!=='pin'||aout;$('ac1').textContent=v==='pin'?'رجوع':'غيّر الرمز';$('ac2').hidden=!on||v==='pin';$('ac2').textContent=aout?'نعم، اخرج':'خروج';$('ac2').classList.toggle('cen',v==='ask'||aout);$('ac1').classList.toggle('cen',v==='pin');
 $('act').innerHTML=(aout?accSt==='ok'?['تقدمك محفوظ في حسابك.','يبدأ هذا الهاتف من جديد، وترجع بالاسم والرمز.']:['انتبه: آخر تقدمك لم يصل إلى حسابك.','إن خرجت الآن فقد تخسره.']:v==='new'?[CL?'ينتقل تقدمك إلى الحساب، والاسم لك وحدك.':'ينتقل تقدمك الحالي إلى الحساب كما هو.',PINW]:v==='in'?[CL?'يعمل على أي هاتف فيه اللعبة.':'يعمل على أي جهاز تفتح فيه اللعبة بدخولك إلى Claude.','نسيت الرمز؟ غيّره من جهاز ما زلت داخلًا فيه.']:v==='pin'?[PINW,CL?'أجهزتك الأخرى تدخل من جديد بالرمز الجديد.':'تدخل به من أجهزتك الأخرى.']:v==='ask'?['الذي لا تختاره تبقى منه نسخة احتياطية.']:['يُحفظ تقدمك وحده بعد كل ساحة.','الصوت وأماكن الأزرار تبقى خاصة بكل جهاز.']).map(t=>`<p>${t}</p>`).join('');fitAll('s-acc')};
const accChip=()=>{const b=$('accb');b.className=ACC?accSt:'out';b.setAttribute('aria-label',ACC?`حسابك: ${ACC.n}`:'أنشئ حسابًا أو ادخل');$('accn').textContent=ACC?ACC.n:'حسابي'};
let accHeld=false;const accDraw=()=>{accChip();if(cur==='acc'&&!abusy)accUI();if(accHeld&&!accHold()){accHeld=false;if(cur==='menu')menuUI()}};
const accFire=()=>{if(accHold()){if(!accHeld){accHeld=true;setTimeout(accDraw,ACR.wait+50)}return}fireOpen()};
const accDo=async p=>{abusy=true;amsg='';accUI();let r;try{r=await p}catch{r='off'}abusy=false;amsg=AERR[r]||'';if(r&&r!=='ask')sfx('no');accChip();if(cur==='acc')accUI();return r};
const accForm=()=>{const n=nameNorm($('acu').value),p=pwNorm($('acp').value);if(av!=='pin'&&!nameOk(n))return[n,p,'الاسم من 3 إلى 16 حرفًا، بلا رموز.'];if(av==='in')return[n,p,p.length<4?'اكتب رمزك كاملًا.':''];return[n,p,pwBad(p,av==='pin'?ACC?.n:n)]};
const accBlur=()=>{document.activeElement?.blur?.();$('acp').value='';$('acp').type='password';$('acy').setAttribute('aria-pressed',false)};
$('acg').onclick=async()=>{if(abusy)return;if(ACC&&av!=='pin'){if(aout){aout=false;sfx('tap');accUI();return}if(accSt==='ask'){goBack();return}await accDo(accSync().then(()=>accSt==='ok'||accSt==='ask'?'':'off'));return}
 const[n,p,e]=accForm();if(e){amsg=e;sfx('no');accUI();return}const v=av,r=await accDo(v==='new'?accNew(n,p):v==='in'?accIn(n,p):accPin(p));if(!r||r==='ask'){accBlur();sfx('reward');if(v==='pin'){av='me';amsg='تغيّر الرمز.'}else{av='me';if(!r)amsg=v==='new'?'صار لك حساب.':'أهلًا بعودتك.'}accUI()}};
$('acf').onsubmit=e=>{e.preventDefault();$('acg').click()};
$('acts').onclick=e=>{const b=e.target.closest('button');if(!b||abusy)return;av=b.dataset.av;amsg='';sfx('tap');accUI();accHint()};
$('acy').onclick=()=>{const i=$('acp'),s=i.type==='password';i.type=s?'text':'password';$('acy').setAttribute('aria-pressed',s)};
$('ac1').onclick=()=>{sfx('tap');amsg='';if(av==='pin'){av='me';accBlur()}else{av='pin';$('acp').value=''}accUI()};
$('ac2').onclick=async()=>{if(abusy)return;sfx('tap');amsg='';if(!aout){if(accSt!=='ask')await accDo(accSync().then(()=>''));if(!ACC)return;aout=true;amsg='';accUI();return}aout=false;await accLock(async()=>accOut());av='in';amsg='خرجت من حسابك.';accChip();accUI()};
$('aci').onclick=async e=>{const b=e.target.closest('[data-pk]');if(!b||abusy)return;sfx('tap');const r=await accDo(accPick(b.dataset.pk==='c'));if(!r){av='me';amsg='أكمل من حيث وقفت.';sfx('reward');accUI()}};
/* حساب واحد على هذا الدخول؟ اكتب اسمه عنه */
const accHint=async()=>{if(CL||ACC||av!=='in'||$('acu').value||!await accOpen())return;try{const q=await adb.collection(`data/users/${auid}`).limit(5).get();if(q.docs.length===1&&!$('acu').value&&av==='in'&&!ACC)$('acu').value=q.docs[0].data().n||''}catch{}};
const accShow=()=>{amsg=accEnd?AERR.out:'';accEnd=false;aout=false;if(!ACC&&av!=='new'&&av!=='in')av='new';if(ACC&&av!=='pin')av='me';accBlur();accUI();if(ACC&&accSt!=='ask')accPoke(true)};
accChip();if(ACC)setTimeout(accSync,300);
