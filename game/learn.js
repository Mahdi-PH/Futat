/* فُتات — بداية اللاعب الجديد: دروس قصيرة أثناء القتال، وأنظمة تنفتح واحدًا بعد آخر.
   SAVE.ob: all كل شيء مفتوح، on ما انفتح، n جولات انتهت، r/k كم فُتح بعد آخر جولة، les دروس تمت */
const obNew=()=>({all:0,on:[],n:0,r:-1,k:0,les:[]}),obInit=s=>window.noQ||s.st?.runs||s.cafe?.done?.length?{all:1,on:[],n:0,r:-1,k:0,les:[]}:obNew();
SAVE.ob??=obInit(SAVE);
/* ev: حدث يفتح النظام فورًا، l: وإلا فعند هذا المستوى من مستويات الطاهي */
const OBS={
 cafe:{n:'المائدة الكبرى',im:'k-0',l:2,t:'جمعت ما يكفي لضيفك الأول. أطعمه، فيجلس معك ويعطيك هدية دائمة.',b:'أرني المائدة'},
 pets:{n:'رفاقي',im:'p-hero',l:6,ev:()=>SAVE.pets.length>0,h:'أو حين تهزم وحش العالم الأخير',t:()=>SAVE.pets.length?'الوحش الذي هزمته صار رفيقك. اختره ليقاتل بجانبك.':'اهزم وحش العالم الأخير، فيصغر ويتبعك ويقاتل بجانبك.',b:'أرني رفيقي'},
 fire:{n:'نار المطبخ',im:'fl-2',l:3,ev:()=>FI.last!==null,h:'أو حين تهزم أول وحش',t:'وحش واحد كل يوم يرفع النار، فيقوى سلاحك وتزيد صحتك.',b:'أرني النار'},
 duel:{n:'التحديات',im:'spoon',l:4,ev:()=>spoons()>0,h:'أو حين تربح ملعقة ذهبية',t:'هنا تربح الملاعق الذهبية. كل ملعقة كرسي جديد على مائدتك.',b:'أرني التحديات'},
 spells:{n:'التعويذات',im:'s-ice',l:2,t:'بدّل تعويذاتك الثلاث قبل أي جولة. جرّب خلط اثنتين معًا.',b:'أرني التعويذات'},
 quest:{n:'المهام',im:'q-0',l:3,ev:()=>SAVE.un.length>0||qReady().length>0,h:'أو حين تنجز أول مهمة',t:'أهداف تتحقق وأنت تلعب، وجوائزها أسلحة وصحة وقبعات.',b:'أرني المهام'},
 gear:{n:'الأسلحة',im:'g-spoon',l:5,ev:()=>Object.keys(WPN).some(w=>w!=='fork'&&owned(w)),h:'أو حين تربح سلاحًا',t:'لكل سلاح إيقاع مختلف. بدّله هنا، ومعه قبعتك.',b:'أرني الأسلحة'},
 book:{n:'الوصفات',im:'x-pepper',l:4,ev:()=>SAVE.book.length+SAVE.mixes.length>0,h:'أو حين تكتشف أول خلطة',t:'كل خلطة تكتشفها تُدوَّن هنا، لتعيدها متى شئت.',b:'أرني الوصفات'},
 codex:{n:'الموسوعة',im:'qi-3',l:5,t:'اعرف خصومك: كيف يضربون، وأين نقطة ضعفهم.',b:'أرني الموسوعة'}};
const obOn=n=>SAVE.ob.all||!OBS[n]||SAVE.ob.on.includes(n);
const obNext=()=>{const o=SAVE.ob;if(o.all||!o.n)return null;if(o.r===o.n&&o.k>=(o.n<2?1:3))return null;const L=Object.keys(OBS).filter(k=>!o.on.includes(k)),q=k=>OBS[k].ev&&OBS[k].ev();return L.includes('cafe')?'cafe':L.find(q)||L.filter(k=>XL()>=OBS[k].l).sort((a,b)=>OBS[a].l-OBS[b].l)[0]||null};
const obOpen=k=>{const o=SAVE.ob;if(o.r!==o.n){o.r=o.n;o.k=0}o.k++;o.on.push(k);/* أول زيارة للمائدة تنتهي بضيف جالس، لا بصحن ناقص */if(k==='cafe'&&!CF.done.length){const N=needOf(0);for(const i in N)CF.ing[i]=Math.max(CF.ing[i]||0,N[i])}if(k==='fire'&&FI.last!==null)FI.chk=Math.max(FI.chk,dayN()-1);if(Object.keys(OBS).every(k=>o.on.includes(k)))o.all=1;save()};
const obAll=()=>{SAVE.ob={...SAVE.ob,all:1};lesEnd();save()};
/* لمسة على نظام مقفل: متى ينفتح؟ */
const obNo=n=>{const s=OBS[n],l=XL();sfx('no');bub(`<b>${s.n}</b>${l<s.l?`تنفتح لك عند المستوى ${s.l}${s.h?'، '+s.h:''}. أنت الآن في المستوى ${l}.`:'تنفتح لك في زيارتك القادمة لهذه القائمة.'}`)};
const bub=(h,t=2800)=>{const e=$('obt');e.innerHTML=h;e.hidden=false;e.classList.remove('in');void e.offsetWidth;e.classList.add('in');clearTimeout(bub.t);bub.t=setTimeout(()=>e.hidden=true,t)};
let obk=null;
const obMenu=()=>{for(const b of $('s-menu').querySelectorAll('[data-go]')){const l=!obOn(b.dataset.go);b.classList.toggle('lk_',l);if(l)b.dataset.l=OBS[b.dataset.go].l;if(l)b.setAttribute('aria-description','مقفل');else b.removeAttribute('aria-description')}
 if(!obk&&!$('obc').dataset.v){const k=obNext();if(k){obOpen(k);obk=k;$('obc').dataset.v=1;const s=OBS[k];$('obi').src=`ui/${s.im}.webp`;$('oct').textContent=s.n;$('ocx').textContent=typeof s.t==='function'?s.t():s.t;$('ocb').innerHTML=`<span class="fit">${s.b}</span>`;sfx('reward',{v:.7});obMenu();return}}
 $('obc').hidden=!obk;if(obk)$('fcard').hidden=true};
const obOut=n=>{obk=null;sfx('tap');$('obc').hidden=true;if(n)go(n);else menuUI()};
$('ocb').onclick=()=>obOut(obk);$('ocz').onclick=()=>obOut();
const firstRun=()=>!SAVE.ob.all&&!SAVE.ob.n&&!SAVE.cur;
/* ---------- دروس القتال: تظهر عند الحاجة، وتختفي حين تفعلها ---------- */
let lsn=null,lsT=0,lsGap=1,lsB=null,lsM=0;
const lesHas=k=>SAVE.ob.all||SAVE.ob.les.includes(k),lesDone=k=>{if(!lesHas(k)){SAVE.ob.les.push(k);save()}};
const partsUp=()=>B&&B.s==='walk'&&Object.values(B.parts).some(q=>q.hp>0);
const LS=[
 {k:'mv',t:'اسحب هنا لتتحرك',el:()=>$('stick'),on:()=>true,ok:()=>lsM>3.5},
 {k:'dash',t:'الأحمر ضربة قادمة. راوغ!',el:()=>$('dash'),on:()=>lesHas('hit')&&foes.some(e=>e.s==='wind'&&dist(P,e)<4.5)&&P.dc>0,ok:()=>P.dash>0,slow:2.4},
 {k:'hit',t:'اضغط «اضرب». يعرف هدفه وحده',el:()=>$('hit'),on:()=>near(P,5).length>0,b:()=>stat.dmg,ok:b=>stat.dmg>b+20},
 {k:'sp',t:'المضيئة تعويذة جاهزة. اضغطها',el:()=>$('sp').querySelector('button'),on:()=>lesHas('hit')&&near(P,8).length>0&&P.sp.some(s=>s.cd<=0),b:()=>stat.casts,ok:b=>stat.casts>b},
 {k:'feast',t:'امتلأت الوليمة. نادِ الشوكة العملاقة!',el:()=>$('feast'),on:()=>P.feast>=100&&targets().length>0,ok:()=>P.feast<50},
 {k:'cut',t:'اضرب ما أكله حتى يطير، فيخسر هجومه ويشفيك',on:partsUp,b:()=>run.bf?.cut||0,ok:b=>(run.bf?.cut||0)>b||!B,T:7}];
const lesEnd=()=>{lsn=null;$('les').hidden=true;document.querySelectorAll('.lsh').forEach(e=>e.classList.remove('lsh'))};
const lesPos=()=>{const e=$('les'),t=lsn&&lsn.el&&lsn.el();if(!lsn)return;const w=e.offsetWidth,h=e.offsetHeight;if(!t){e.classList.add('no');e.style.left=(W-w)/2+'px';e.style.top=H*(W>H?.2:.3)+'px';return}const r=t.getBoundingClientRect(),cx=r.left+r.width/2,x=clamp(cx-w/2,10,W-w-10);e.classList.remove('no');e.style.left=x+'px';e.style.top=Math.max(8,r.top-h-20)+'px';e.style.setProperty('--ax',clamp(cx-x,20,w-20)+'px')};
const lesShow=L=>{lsn=L;lsT=0;lsB=L.b?L.b():null;$('lst').textContent=L.t;$('lsx').hidden=L.k!=='mv';$('les').hidden=false;const t=L.el&&L.el();t&&t.classList.add('lsh');lesPos();sfx('ready',{v:.5})};
/* لا يأتي العدو قبل أن يعرف اللاعب كيف يتحرك */
const lesHold=()=>!lesHas('mv')&&lsn&&lsn.k==='mv'&&lsT<14;
const stepLes=dt=>{if(SAVE.ob.all||cur!=='play'||!['normal'].includes(run.kind)){if(lsn)lesEnd();return}if(!lesHas('mv')&&Math.hypot(P.mx||0,P.mz||0)>.1)lsM+=dt*4;
 if(lsn){lsT+=dt;if(lsn.slow&&lsT<lsn.slow*.3)slo=Math.max(slo,.05);if(lsT>.25&&lsn.ok(lsB)){lesDone(lsn.k);sfx('take',{v:.6});lesEnd();lsGap=.9}else if(lsT>(lsn.T||14)){lesDone(lsn.k);lesEnd();lsGap=1.5}return}
 if((lsGap-=dt)>0)return;const L=LS.find(l=>!lesHas(l.k)&&(l.k==='mv'||lesHas('mv'))&&l.on());if(L)lesShow(L)};
$('lsx').onclick=()=>{for(const l of LS)if(!lesHas(l.k))SAVE.ob.les.push(l.k);save();sfx('tap');lesEnd()};
addEventListener('resize',()=>setTimeout(()=>lsn&&lesPos(),60));
/* فائدة الملعقة بالاسم: من سيجلس، وماذا يعطيك */
const spoonFor=()=>{if(chairs()>=13)return'كراسيك كاملة. تنتقل ملعقته إلى المائدة التالية.';const g=GUEST[guests()[0]];return!g||g.p==='end'?'جائزته ملعقة ذهبية، وكرسي على المائدة.':CF.t>0?`ملعقته تفتح كرسي ${g.n}.`:`يفتح كرسي ${g.n}: ${g.g}`};
