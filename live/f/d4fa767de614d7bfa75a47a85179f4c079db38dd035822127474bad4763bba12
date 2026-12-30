/* فُتات — إعلانات بمكافأة: «فرصة ثانية من القدر» و«ضاعف الغنيمة».
   اختيارية دائمًا، ولا تظهر وسط القتال، ومرتان في اليوم على الهاتف كله.
   المزوّد الحقيقي يأتي من التطبيق: FutatApp.adReady(مكان) ثم FutatApp.adShow(مكان) ثم يستدعي adDone(صح/خطأ).
   بدونه يعمل إعلان تجريبي قصير لا يتصل بأي جهة. */
const ADMAX=2,ADT=6;
const adDay=()=>{const o=lsG('futat.ad');return o&&o.d===today()?o:{d:today(),n:0}},adLeft=()=>Math.max(0,ADMAX-adDay().n),adUse=()=>{const o=adDay();o.n++;lsS('futat.ad',o)};
const adReal=()=>typeof window.FutatApp?.adShow==='function',adOK=k=>{if(adLeft()<1)return false;if(!adReal())return true;try{return !!FutatApp.adReady(k)}catch{return false}};
/* أول جولتين بلا أي عرض: اللاعب الجديد يتعلم أولًا */
const adNew=()=>!SAVE.ob.all&&SAVE.st.runs<3;
let AD=null;/* {k: rev|loot, busy, ok} */

/* ---------- تشغيل الإعلان: وعد بصح إن اكتمل ---------- */
const adPlay=k=>new Promise(done=>{
 if(adReal()){const on=AC?.state==='running';let q=v=>{q=()=>{};window.adDone=()=>{};if(on)AC.resume();done(!!v)};window.adDone=v=>q(v===true||v==='true'||v===1);if(on)AC.suspend();try{FutatApp.adShow(k)}catch{q(false)}return}
 const e=$('adx');let t=0,l=performance.now(),off=false;const end=v=>{if(off)return;off=true;clearInterval(iv);e.hidden=true;adPlay.x=null;done(v)};
 e.innerHTML=`<div class="adc"><button id="adq" aria-label="أغلق الإعلان بلا جائزة">✕</button><i class="ray"></i><img class="adi" src="ui/i-hero.webp" alt=""><h3>إعلان تجريبي</h3><p>هنا يظهر الإعلان الحقيقي بعد نشر اللعبة في المتجر.</p><div class="adr" role="timer"><b>${ADT}</b></div><small>جائزتك تصل حين يكتمل</small></div>`;e.hidden=false;
 const iv=setInterval(()=>{const n=performance.now();if(!document.hidden)t+=Math.min(.5,(n-l)/1000);l=n;const r=e.querySelector('.adr');r.style.setProperty('--p',Math.min(1,t/ADT));r.firstChild.textContent=Math.max(0,Math.ceil(ADT-t));if(t>=ADT)end(true)},100);
 adPlay.x=()=>end(false);$('adq').onclick=()=>{sfx('back');end(false)}});

/* ---------- فرصة ثانية ---------- */
const adCan=()=>!run.av&&(run.kind==='normal'||run.kind==='last')&&!lsn&&!adNew()&&stat.t>30&&adOK('rev');
const adFall=()=>{P.hp=0;P.inv=9;input.x=input.z=0;input.hit=false;cur='adv';dirty=true;document.body.classList.add('fell');adOpen('rev');sfx('steam');sfx('swell',{r:.6,v:.8});duck(.25,2.5);buzz(90)};
/* يُحسم بعد انتهاء اللحظة: إن سقط الوحش معك في اللحظة نفسها فالفوز لك */
const adStep=()=>{P.fall=0;if(mode==='play'&&cur==='play')adFall();else{P.hp=Math.max(1,P.hp);P.inv=1}};
const adEnd=()=>{cur='play';P.inv=0;P.hp=0;finish(false)};
const adRise=()=>{run.av=1;P.hp=P.max*.5;P.inv=3;P.gas=0;P.dc=Math.max(P.dc,1);shots=[];zones=[];go('play',true);
 for(const e of foes){e.frz=Math.max(e.frz||0,1.6);if(e.s==='cling')e.s='walk';const a=ang(P,e);e.x+=Math.sin(a)*2.2;e.z+=Math.cos(a)*2.2;keep(e,8.2*AZ)}if(B)B.frz=Math.max(B.frz||0,1.3);
 fx.push({k:'nova',x:P.x,z:P.z,t:.6,T:.6,r:5,c:[2.4,1.5,.35]});rays({x:P.x,z:P.z,y:1.1},[2.6,1.7,.5],1.5);shock(P.x,P.z,9,[2.6,1.6,.5],.7);vRune(0,0,2.6,[2.8,1.6,.4],1,P);vTwk(P.x,1,P.z,20,[2.8,1.8,.5],2,1.4);comet(P.x,.6,P.z,10,[2.8,1.3,.25],{v:7});lite_(P.x,1.6,P.z,[10,6,1.6],11,.9);
 num(P.x,2.7,P.z,'+'+Math.round(P.hp),'h');toast('انهض! القدر ما زال على النار',2.2);sfx('revive');sfx('fireB',{v:.7,w:.05});duck(.35,1);buzz(70)};

/* ---------- ضاعف الغنيمة: زر على شاشة النهاية ---------- */
const adGain=()=>Object.values(run.gl||{}).reduce((a,b)=>a+b,0);
const adEndUI=()=>{const b=$('adl'),on=!run.gl2&&adGain()>=3&&obOn('cafe')&&!adNew()&&adOK('loot');b.hidden=!on;if(on){const k=Object.entries(run.gl).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);b.innerHTML=`<span class="pl">${k.map((q,i)=>`<img class="p${i}" src="ui/x-${q}.webp" alt="">`).join('')}</span><u>×2</u><b><span class="fit">ضاعف الغنيمة</span></b>`;b.setAttribute('aria-label',`ضاعف الغنيمة: شاهد إعلانًا لتحصل على ${adGain()} مكوّنًا إضافيًا`);fitAll('s-end')}};
const adLoot=()=>{run.gl2=1;const n=adGain();for(const k in run.gl)CF.ing[k]=(CF.ing[k]||0)+run.gl[k];run.got+=n;save();$('adl').hidden=true;const s=[...$('note').querySelectorAll('strong')].find(e=>e.textContent.startsWith('عدت ومعك'));if(s)s.parentNode.innerHTML=`<strong>عدت ومعك ${run.got} مكوّنًا</strong><br>${nextStep()}`};

/* ---------- النافذة ---------- */
const ADTV='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4.5" fill="#3a1048"/><path d="M10 8.3v7.4l6-3.7z" fill="#ffd34a"/></svg>';
const adW=n=>n===2?'إعلانان':n===1?'إعلان واحد':'لا إعلانات';
const adDraw=()=>{const LS=wideNow(),e=$('ads'),k=AD.k,rv=k==='rev';if(LS){e.style.setProperty('--s',innerHeight/1010+'px');e.style.top=0}else{e.style.removeProperty('--s');e.style.top=''}const Q=(a,b)=>A_(...(LS?b:a));
 const G=Object.entries(run.gl||{}),W=G.length>4?4:G.length,sz=G.length>4?186:206,gp=G.length>4?18:22,H=G.length>4?2:1;
 const T=G.map(([q,n],i)=>{const r=i/4|0,c=i%4,m=r<H-1?4:G.length-r*4,x=(840-(m*sz+(m-1)*gp))/2+(m-1-c)*(sz+gp),y=(H>1?46:104)+r*(sz+14);return`<div class="a tl_" style="${A_(x,y,sz,sz)};--i:${i}"><img src="ui/x-${q}.webp" alt="${ING[q]}"><u data-n="${n}">${AD.ok?n*2:n}</u></div>`}).join('');
 $('ad').dataset.k=k;$('ad').classList.toggle('ok_',!!AD.ok);
 e.innerHTML=`<i class="a ray" style="${rv?Q([-88,-190,1200,1200],[-770,-100,1200,1200]):Q([-88,-60,1200,1200],[-88,-180,1200,1200])}"></i>`+(rv?
  `<i class="a gl_" style="${Q([152,286,720,560],[-560,250,720,560])}"></i><div class="a fm_" style="${Q([257,300,510,542],[-450,190,560,595])}"><img class="fl_" src="ui/fl-3.webp" alt=""><img class="md_" src="ui/x-medal.webp" alt=""><span class="hr_"><img src="ui/${AD.ok?'qi-4':'qi-0'}.webp" alt=""></span></div>
   <div class="a rbn" style="${Q([92,-2,840,389],[300,-8,700,324])}"><img src="ui/x-ribbon.webp" alt=""><b><span class="fit">${AD.ok?'انهض!':'فرصة ثانية من القدر'}</span></b></div>
   <p class="a adp" style="${Q([92,838,840,76],[230,308,840,92])}">${AD.msg||'لم تنته الطبخة بعد. عُد من مكانك نفسه.'}</p>
   <div class="a pn_" style="${Q([82,918,860,244],[220,410,860,250])}"><div><img src="ui/v-broth.webp" alt=""><b>نصف صحتك</b></div><div><img src="ui/i-beast.webp" class="r_" alt=""><b>${B?'الوحش كما تركته':'الأعداء كما هم'}</b></div><div><img src="ui/s-rain.webp" class="z_" alt=""><b>تعويذاتك معك</b></div></div>`:
  `<div class="a rbn" style="${Q([92,130,840,389],[232,-14,560,260])}"><img src="ui/x-ribbon.webp" alt=""><b><span class="fit">${AD.ok?'غنيمة مضاعفة!':'ضاعف الغنيمة'}</span></b></div>
   <p class="a adp" style="${Q([92,468,840,100],[92,234,840,64])}"><span>${AD.msg||(AD.ok?'وصلت كلها إلى رفّك في المائدة الكبرى.':`شاهد إعلانًا، وخذ <strong>${adGain()} مكوّنًا إضافيًا</strong>`)}</span></p>
   <div class="a pn_ lt_" style="${Q([82,590,860,H>1?484:420],[82,302,860,H>1?484:420])}">${T}</div>${AD.ok?'':`<i class="a x2_" style="${Q([806,452,150,150],[826,190,130,130])}">×2</i>`}`)
  +(AD.ok&&rv?'':`<button class="a adg" id="adg" style="${rv?Q([152,1182,720,166],[290,690,720,150]):Q([152,1112,720,170],[AD.ok?232:92,806,560,132])}">${AD.ok?'<span class="fit">ممتاز</span>':`<span class="fit">${ADTV}${rv?'شاهد إعلانًا وانهض':'شاهد إعلانًا'}</span>`}</button>`)
  +(AD.ok?'':`<button class="a adn" id="adn" style="${rv?Q([282,1360,460,108],[420,852,460,112]):Q([282,1294,460,118],[670,813,300,118])}"><span class="fit">${rv?'أنهِ الجولة':'لا، شكرًا'}</span></button><small class="a adf${LS?' ls':''}" style="${rv?Q([92,1482,840,84],[230,964,840,42]):Q([92,1424,840,46],[92,948,840,40])}">بقي لك اليوم ${adW(adLeft())}${rv?'، ومرة واحدة في الجولة. <br class="nl">جولة الفرصة الثانية لا تُحسب في الامتحانات.':'.'}</small>`);
 fitAll('ad')};
const adOpen=k=>{AD={k};$('ad').hidden=false;$('ad').setAttribute('aria-label',k==='rev'?'فرصة ثانية من القدر':'ضاعف الغنيمة');adDraw();$('ad').focus({preventScroll:true})};
const adShut=()=>{AD=null;$('ad').hidden=true;document.body.classList.remove('fell')};
const adBoom=()=>{if(calm.matches||opt.calm)return;for(const x of $('ad').querySelectorAll('.cf2'))x.remove();for(let i=0;i<16;i++){const c=document.createElement('i');c.className='cf2';c.style.cssText=`left:${50+rnd(-6,6)}%;--dx:${rnd(-46,46)}vw;--dy:${rnd(-30,60)}vh;background:${['#ffc93a','#ffe9a0','#ff7a2a','#b26bff','#ff5fae'][i%5]};animation-delay:${rnd(0,.15)}s`;$('ad').append(c)}};
const adNo=()=>{const k=AD.k;adShut();if(k==='rev')adEnd()};
const adGo=async()=>{if(!AD||AD.busy)return;const a=AD;a.busy=true;a.msg='';const ok=await adPlay(a.k);if(AD!==a)return;a.busy=false;
 if(!ok){a.msg='لم يكتمل الإعلان، فلم تصل الجائزة.';adDraw();return}
 adUse();a.ok=true;if(a.k==='loot'){adLoot();adDraw();adBoom();sfx('reward');sfx('win',{v:.6,w:.1});for(let i=0;i<Object.keys(run.gl).length;i++)sfx('pick',{w:.2+i*.09,v:.6});buzz(60);return}
 adDraw();adBoom();sfx('fireB',{v:.7});sfx('swell',{v:.7});setTimeout(()=>{if(AD!==a)return;adShut();adRise()},1000)};
$('ad').onclick=e=>{const b=e.target.closest('button');if(!b||!AD||AD.busy)return;if(b.id==='adg'){sfx('tap');AD.ok?adShut():adGo()}else if(b.id==='adn'){sfx('back');adNo()}};
$('adl').onclick=()=>{if(run.gl2||!adOK('loot'))return;sfx('swish');adOpen('loot')};
/* زر الرجوع: يغلق الإعلان أولًا، ثم العرض. لا ينهي الجولة بضغطة خاطئة */
window.adBack=()=>{if(!AD)return false;if(adPlay.x){adPlay.x();return true}if(!AD.busy&&AD.k==='loot'){sfx('back');adShut()}return true};
addEventListener('keydown',e=>{if(AD&&e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();adBack()}},true);
addEventListener('resize',()=>AD&&!AD.busy&&adDraw());
