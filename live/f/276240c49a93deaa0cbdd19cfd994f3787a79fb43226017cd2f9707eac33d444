/* فُتات — التذاكر الذهبية: عداد الرصيد، فتح الكراسي، شباك التذاكر، ليلة الوحش الذهبي، والزينة.
   كل الأسعار والجوائز في TKT. الرصيد = مجموع ما رُبح (spoons) ناقص ما صُرف (CF.sp) */
const TKT={seat:1,pick:1,gold:2,deco:3,need:5,hp:1.35,gems:4,ing:12};
SAVE.hf??=0;SAVE.tkn??={bc:null,own:[],tr:null,gn:0,see:0};
/* ترقية مرة واحدة: كل ملعقة فتحت كرسيًا تُحسب مصروفة، والباقي يصير تذاكر */
const tMig=()=>{/* لونان استُبدلا */const T=SAVE.tkn,m={x_rain:'x_mint',t_rain:'t_snow'};T.own=T.own.map(k=>m[k]||k);T.tr=m[T.tr]||T.tr;SAVE.hat=m[SAVE.hat]||SAVE.hat;if(CF.tv)return;const e=spoons(),x=Math.min(11,Math.max(0,e-(CF.base||0)));CF.op=Math.min(11,Math.max(x,seated()-2));CF.sp=Math.min(e,(CF.base||0)+x);CF.tv=1};
tMig();
const tixOn=()=>CF.t>0||seated()>=TKT.need,tN=n=>n===1?'تذكرة واحدة':n===2?'تذكرتان':n<11?`${n} تذاكر`:`${n} تذكرة`;
/* ---------- العداد في كل شاشة ---------- */
const tkUI=()=>{const n=tix();for(const e of document.querySelectorAll('.tkn')){e.innerHTML=`<img src="ui/tk2.webp" alt=""><b>${n}</b>${SAVE.hf?'<i>½</i>':''}`;e.setAttribute('aria-label',`معك ${n?tN(n):'صفر تذاكر'}${SAVE.hf?' ونصف':''}. شباك التذاكر`)}
 $('s-menu').querySelector('.tkn').hidden=!obOn('cafe');const b=$('tkb'),o=tixOn();b.classList.toggle('lk',!o);b.innerHTML=o?`${SPN}<span>شباك التذاكر</span>${SAVE.tkn.see?'':'<em>جديد</em>'}`:`<img src="ui/lock.webp" alt=""><span>شباك التذاكر ينفتح بعد ${TKT.need} ضيوف</span>`};
const tixNo=()=>{const t=`شباك التذاكر ينفتح حين يجلس ${TKT.need} ضيوف. جلس ${seated()}.`;if(cur==='menu'){go('cafe');return}sfx('no',{v:.6});tPopT(t)};
document.addEventListener('click',e=>{if(!e.target.closest('[data-tk]'))return;wake();if(tixOn())sfx('tap');go('tix')});
/* ما تفعله التذكرة الآن */
const tUse=()=>chairs()<13?'كل تذكرة تفتح كرسيًا على المائدة الكبرى.':'كراسيك كاملة، فاحفظ تذاكرك للمائدة التالية.';
/* سطر شاشة النهاية */
const tLine=n=>{const h=n.startsWith('½1|'),j=n.startsWith('½2|'),w=h||j?n.slice(3):n;return`<div><div class="sq sp_"><img class="tki" src="ui/${h?'tk-l':'tk'}.webp" alt=""></div><p><strong>${h?`نصف تذكرة: ${w}`:j?'التصق النصفان: تذكرة ذهبية':`تذكرة ذهبية: ${w}`}</strong><br>${h?'نصف آخر، وتصير تذكرة كاملة.':chairs()<13?'تفتح بها كرسيًا على المائدة الكبرى.':'كراسيك كاملة. احفظها للمائدة التالية.'}</p></div>`};
/* ---------- لافتة صغيرة: نصف، أو نصفان يلتصقان ---------- */
const tPopS=(h,t)=>{const e=$('tkp');e.innerHTML=h;e.hidden=false;e.classList.remove('in');void e.offsetWidth;e.classList.add('in');clearTimeout(tPopS.t);tPopS.t=setTimeout(()=>e.hidden=true,t)};
const tPopT=t=>tPopS(`<p>${t}</p>`,2600);
const tPop=h=>{const j=h.startsWith('½2');tPopS(`<div class="jn ${j?'jj':''}"><img class="l_" src="ui/tk-l.webp" alt="">${j?'<img class="r_" src="ui/tk-r.webp" alt=""><img class="f_" src="ui/tk.webp" alt="">':''}</div><p><strong>${j?'التصق النصفان: تذكرة ذهبية!':'نصف تذكرة ذهبية'}</strong>${j?'':'<br>نصف آخر، وتصير كاملة.'}</p>`,j?3000:2400);if(j){sfx('swish',{w:.2});sfx('lid',{w:.55});sfx('shing',{w:.62});sfx('reward',{w:.7})}else sfx('take')};
/* ---------- فتح كرسي ---------- */
const openCard=f=>{const n=tix(),L=GUEST.map((_,i)=>i).filter(i=>i<13&&!CF.done.includes(i)),g=GUEST[L[f]??L[0]];
 return n?`<div class="kc sp1 tkc_"><div class="pf"><div class="ring"><img src="ui/tk.webp" alt=""></div></div><div class="kb"><h4>كرسي جديد بتذكرة</h4><p class="gft">معك ${tN(n)}. هذا كرسي ${g.n}، وهديته: ${g.g}.</p></div><div class="kbt"><button class="go" data-o>افتح الكرسي <img class="tki" src="ui/tk2.webp" alt="بتذكرة واحدة"></button></div></div>`
 :`<div class="kc sp1 tkc_"><div class="pf"><div class="ring"><img src="ui/${SAVE.hf?'tk-l':'tk-u'}.webp" alt=""></div></div><div class="kb"><h4>${SAVE.hf?'معك نصف تذكرة':'لا تذاكر معك'}</h4><p class="gft">${SAVE.hf?'وليمة اليوم أو قائمته تعطيك النصف الآخر، والتذكرة تفتح كرسيًا.':'كل تذكرة ذهبية تفتح كرسيًا هنا. تربحها من التحديات والمهام.'}</p></div><div class="kbt"><button class="go" data-go="duel">اربح تذكرة</button></div></div>`};
const rc_=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width}};
/* التذكرة تطير، تنقضم، ثم يضيء الكرسي */
const tFly=(a,b,done)=>{const m=document.createElement('div');m.className='tfl';m.innerHTML='<img src="ui/tk.webp" alt="">';document.body.append(m);const W=Math.min(150,innerWidth*.3),p=(q,s,r)=>`translate(${q.x-W/2}px,${q.y-W*.4}px) scale(${s}) rotate(${r}deg)`,mid={x:(a.x+b.x)/2+(b.x>a.x?-1:1)*30,y:Math.min(a.y,b.y)-innerHeight*.05+40};m.style.width=W+'px';sfx('swish',{r:1.1});
 const A=m.animate([{transform:p(a,.35,-20),opacity:.4},{transform:p(mid,1.25,8),opacity:1,offset:.45},{transform:p(b,1.05,-6),offset:.86},{transform:p(b,.86,4)}],{duration:820,easing:'cubic-bezier(.4,0,.3,1)',fill:'forwards'});
 A.onfinish=()=>{sfx('chomp',{r:1.15});sfx('lid',{w:.08});sfx('reward',{w:.16});buzz(45);m.remove();const k=(src,dx,r,w)=>{const e=document.createElement('div');e.className='tfl';e.style.width=w+'px';e.innerHTML=`<img src="ui/${src}.webp" alt="">`;document.body.append(e);const t=(x,y,s,q)=>`translate(${b.x-w/2+x}px,${b.y-w/2+y}px) scale(${s}) rotate(${q}deg)`;e.animate([{transform:t(dx*.2,0,1,0),opacity:1},{transform:t(dx,-26,1,r*.5),opacity:1,offset:.35},{transform:t(dx*1.7,90,.7,r),opacity:0}],{duration:760,easing:'ease-out',fill:'forwards'}).onfinish=()=>e.remove()};
  k('tk-l',-W*.32,-50,W*.48);k('tk-r',W*.32,46,W*.58);for(let i=0;i<14;i++)k(['cr1','cr2','cr5'][i%3],rnd(-90,90),rnd(-300,300),rnd(9,20));done()}};
const tOpen=()=>{if(tOpen.b||chairs()>=13)return;if(tix()<TKT.seat){sfx('no');go('duel');return}
 const S=$('s-cafe'),fin=()=>{const f=freeCh();cafeUI();const L=$('tbl').querySelectorAll('.st1.fr'),e=L[f-1]||L[0];e?.animate?.([{transform:'scale(.2)',filter:'brightness(3)'},{transform:'scale(1.35)',filter:'brightness(1.8)',offset:.45},{transform:'none',filter:'none'}],{duration:620,easing:'cubic-bezier(.2,1.4,.4,1)'});tOpen.b=0};
 tPay(TKT.seat);CF.op=(CF.op||0)+1;save();cop=0;if(calm.matches){sfx('reward');fin();return}
 tOpen.b=1;S.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>{if(cur!=='cafe'){tOpen.b=0;return}const a=S.querySelector('.tkn'),b=$('tbl').querySelector('.nx');tkUI();a&&b?tFly(rc_(a),rc_(b),()=>cur==='cafe'?fin():tOpen.b=0):fin()},S.scrollTop>20?430:60)};
/* ---------- الزينة: شكل فقط ---------- */
const TRL={t_gold:{n:'أثر الذهب',c:[3,1.85,.25],h:'#ffc93a'},t_rose:{n:'أثر الورد',c:[2.9,.5,1.5],h:'#ff5fae'},t_mint:{n:'أثر النعناع',c:[.35,2.4,1.0],h:'#4fe08a'},t_snow:{n:'أثر الثلج',c:[1.5,2.4,3.0],h:'#8fe6ff'}};
const HTX={x_berry:{n:'قبعة التوت',c:[.95,.10,.42]},x_sea:{n:'قبعة البحر',c:[.10,.78,.82]},x_sun:{n:'قبعة الغروب',c:[1.25,.42,.06]},x_mint:{n:'قبعة النعناع',c:[.10,.95,.42]}};
for(const[k,h]of Object.entries(HTX))HATS[k]={...h,h:'من شباك التذاكر.',ok:()=>SAVE.tkn.own.includes(k)};
const trOn=()=>SAVE.tkn.tr&&TRL[SAVE.tkn.tr]?TRL[SAVE.tkn.tr].c:null;
/* ---------- ليلة الوحش الذهبي ---------- */
const goldKit=()=>{lastKit();fed={};for(const k of shuf(IDS,Math.random).slice(0,4))fed[k]=1;run.gk=SAVE.tkn.gk||null};
const goldSkin=i=>{for(;i<list.length;i++){const d=list[i],c=d.c;d.c=[c[0]*1.75,c[1]*1.55,c[2]*.42]}};
const goldEnd=win=>{if(!win)return;run.gwin=1;SAVE.tkn.gn=0;SAVE.tkn.gk=null;addIng(TKT.gems,'gem');addIng(TKT.ing)};
const goldLine=()=>`<div><div class="sq" style="background-image:url(ui/x-gem.webp);background-size:auto 86%"></div><p><strong>${TKT.gems} جواهر زعماء، و${TKT.ing} مكوّنًا</strong><br>جائزة ليلة الوحش الذهبي، على رفّك الآن.</p></div>`;
const goldGo=async()=>{const T=SAVE.tkn;if(!T.gn){if(!tPay(TKT.gold))return false;T.gn=1;T.gk=[null,'coon','crab'][Math.random()*3|0];save()}
 if(goldGo.b)return true;if(T.gk&&BRDY===0||!vOk()){goldGo.b=1;$('txb').disabled=true;$('txb').innerHTML='<span class="fit">لحظة…</span>';HURRY=1;try{await Promise.race([Promise.all([T.gk&&BRDY===0?bruteLoad():0,vOk()?0:warm3(LITE,KDS)]),new Promise(f=>setTimeout(f,12000))])}catch{}HURRY=0;goldGo.b=0;$('txb').disabled=false;if(cur!=='tix')return true}
 fade();start({kind:'gold',end:4});return true};
const sameRun=()=>run.kind==='daily'?dayRun():run.kind==='duel'?{kind:'duel',foe:run.foe}:run.kind==='last'?{kind:'last',end:4}:run.kind==='gold'?{kind:'gold',end:4}:{};
/* ---------- شاشة الشباك ---------- */
let tsel_='seat',tmsg='',TP=null;
const BPK={big:['الوحش الجائع','i-beast'],coon:['الراكون اللص','i-coon'],crab:['السلطعون الغاضب','i-crab']};
const TCD=[['seat',530,625],['pick',100,625],['gold',530,923],['deco',100,923]];
const tInfo=()=>{const T=SAVE.tkn,b=T.bc&&BPK[T.bc],c=chairs(),G=GUEST.map((_,i)=>i).filter(i=>i<13&&!CF.done.includes(i)),g=GUEST[G[freeCh()]];return{
 seat:{n:'كرسي على المائدة',im:'tk-ch',p:c<13?TKT.seat:'مكتملة',b:c<13?'إلى المائدة':'المائدة مكتملة',off:c>=13,d:c<13?`<strong>يفتح كرسيًا لضيف جديد.</strong> بقي ${13-c===1?'كرسي واحد':13-c===2?'كرسيان':13-c<11?13-c+' كراسٍ':13-c+' كرسيًا'}${g?`، والتالي ${g.n}`:''}.`:'كل الكراسي مفتوحة. احفظ تذاكرك للمائدة التالية.'},
 pick:{n:'اختر وحشك',im:b?b[1]:'i-coon',r:1,p:b?'جاهز':TKT.pick,b:b?'بدّل الوحش':'اختر الوحش',d:b?`<strong>${b[0]} ينتظرك</strong> في جولتك الجديدة القادمة، في عوالمها كلها.`:'<strong>أنت تختار من يواجهك</strong> في جولتك القادمة، في عوالمها كلها.'},
 gold:{n:'ليلة الوحش الذهبي',im:'i-beast',r:1,g:1,p:T.gn?'مفتوحة':TKT.gold,b:T.gn?'أكمل الليلة':'ادخل الليلة',d:`<strong>وحش ذهبي أصلب من كل من عرفت.</strong> جائزته ${TKT.gems} جواهر زعماء، وتعيدها مجانًا حتى تهزمه.`},
 deco:{n:'زينة نادرة',im:'h-gold',p:TKT.deco,b:'افتح الخزانة',d:'<strong>قبعات وآثار سلاح</strong> لا توجد في مكان آخر. للشكل فقط، ولا تزيد قوتك.'}}};
const tCan=k=>{const T=SAVE.tkn;return k==='deco'||k==='seat'||k==='pick'&&T.bc||k==='gold'&&T.gn||tix()>=TKT[k]};
const tixUI=()=>{const I=tInfo(),s=I[tsel_];if(!SAVE.tkn.see){SAVE.tkn.see=1;save()}tkUI();
 $('txg').innerHTML=TCD.map(([k,x,y])=>{const q=I[k];return`<button class="a tcd ${k===tsel_?'on':''}" data-c="${k}" aria-pressed="${k===tsel_}" aria-label="${q.n}، ${typeof q.p==='number'?tN(q.p):q.p}" style="${A_(x,y,395,285)}"><span class="a md ${q.r?'r_':''}" style="${A_(k==='seat'||k==='gold'?118:119,14,160,160)}"><img class="${q.g?'gld':''}" src="ui/${q.im}.webp" alt=""></span><b class="a" style="${A_(38,164,322,56)}"><span class="fit">${q.n}</span></b><u class="a" style="${A_(100,218,198,54)}">${typeof q.p==='number'?`<s>${q.p}</s><img src="ui/tk2.webp" alt="">`:`<span class="fit">${q.p}</span>`}</u></button>`}).join('');
 const can=tCan(tsel_);$('txb').disabled=!!s.off;$('txb').innerHTML=`<span class="fit">${can?s.b:'اربح تذاكر'}</span>`;$('txd').innerHTML=`<p>${tmsg||(can?s.d:`${s.d} <strong>${tix()?'تذكرة واحدة لا تكفي':'لا تذاكر معك'}.</strong>`)}</p>`;fitAll('s-tix')};
$('txg').onclick=e=>{const b=e.target.closest('button');if(b){tsel_=b.dataset.c;tmsg='';sfx('tap');tixUI()}};
$('txb').onclick=()=>{wake();const k=tsel_;if(!tCan(k)){sfx('tap');go('duel');return}
 if(k==='seat'){sfx('tap');go('cafe');if(chairs()<13){cop=1;cafeUI();setTimeout(()=>$('cfg').querySelector('.tkc_')?.scrollIntoView({block:'center',behavior:'smooth'}),120)}return}
 if(k==='gold'){sfx('equip');goldGo();return}sfx('swell',{v:.6});tpOpen(k)};
/* ---------- نافذة الاختيار: وحوش أو زينة ---------- */
const DCL=()=>[...Object.keys(HTX),...Object.keys(TRL)];
const dNam=k=>(HTX[k]||TRL[k]).n,dOn=k=>HTX[k]?hatNow()===k:SAVE.tkn.tr===k;
const dPic=k=>HTX[k]?`<span class="hx"><img src="ui/${{x_berry:'h-rose',x_sea:'h-ice',x_sun:'h-gold',x_mint:'h-olive'}[k]}.webp" class="${k}" alt=""></span>`:`<span class="tx" style="--h:${TRL[k].h}"><i></i><img src="ui/g-fork.webp" alt=""></span>`;
const tpDraw=()=>{const LS=wideNow(),e=$('tps'),k=TP.k,pk=k==='pick',T=SAVE.tkn;if(LS){e.style.setProperty('--s',innerHeight/1010+'px');e.style.top=0}else{e.style.removeProperty('--s');e.style.top=''}const Q=(a,b)=>A_(...(LS?b:a)),x=TP.x,own=!pk&&T.own.includes(x);
 const tl=(id,n,pic,X,Y,W,H,o)=>`<button class="a tl_ tpt ${x===id?'on':''}" data-x="${id}" aria-pressed="${x===id}" aria-label="${n}${o?'، لديك':''}" style="${A_(X,Y,W,H)};--i:0">${pic}<b><span class="fit">${n}</span></b>${o===2?'<img class="ck_" src="ui/q-ck.webp" alt="">':o?'':''}</button>`;
 const G=pk?Object.entries(BPK).map(([id,[n,im]],i)=>tl(id,n,`<img class="fc_" src="ui/${im}.webp" alt="">`,[572,308,44][i],46,244,296,T.bc===id?2:0)).join(''):DCL().map((id,i)=>tl(id,dNam(id),dPic(id),[634,438,242,46][i%4],i>3?270:44,180,196,T.own.includes(id)?dOn(id)?2:1:0)).join('');
 const lb=pk?T.bc?T.bc===x?'هذا اختيارك':'بدّل إليه':'اختره':own?dOn(x)?'إزالة':'البسها':'خذها',cost=pk?T.bc?0:TKT.pick:own?0:TKT.deco,no=tix()<cost;
 const tx=pk?x==='big'?'الوحش الذي بدأ كل شيء. يأكل ما تطعمه، وتقطعه منه.':x==='coon'?`يخطف تعويذاتك. ${SAVE.pets.some(p=>p.bk==='coon')?'رفيقك مثله ينتظره.':'اهزمه في جولة ليصير صغيره رفيقك.'}`:`درعه صلب، وبطنه لا. ${SAVE.pets.some(p=>p.bk==='crab')?'رفيقك مثله ينتظره.':'اهزمه في جولة ليصير صغيره رفيقك.'}`:HTX[x]?'قبعة نادرة تلبسها في القتال. تبدّلها هنا أو من شاشة الأسلحة.':'لون نادر لأثر سلاحك في الهواء، مع كل سلاح.';
 e.innerHTML=`<i class="a ray" style="${Q([-88,-60,1200,1200],[-88,-180,1200,1200])}"></i><div class="a rbn" style="${Q([92,110,840,389],[232,-14,560,260])}"><img src="ui/x-ribbon.webp" alt=""><b><span class="fit">${pk?'اختر وحشك':'خزانة الزينة'}</span></b></div>
  <p class="a adp ${LS?'sm_':''}" style="${Q([192,456,640,112],[62,232,900,66])}"><span>${tx}</span></p><div class="a pn_ lt_" style="${Q([82,574,860,pk?420:530],[82,302,860,pk?420:500])}">${G}</div>
  <button class="a adg" id="tpg" ${pk&&T.bc===x?'disabled':''} style="${Q([152,pk?1030:1130,720,166],[92,814,560,130])}"><span class="fit">${no?'اربح تذاكر':lb}${cost&&!no?` <i class="cs_">${cost}<img src="ui/tk2.webp" alt="تذكرة"></i>`:''}</span></button><button class="a adn" id="tpn" style="${Q([282,pk?1212:1310,460,112],[670,820,300,116])}"><span class="fit">رجوع</span></button>
  <small class="a adf ls" style="${Q([92,pk?1340:1436,840,46],[92,956,840,40])}">${no?`يحتاج ${tN(cost)}، ومعك ${tix()?tN(tix()):'صفر'}.`:SAVE.cur&&pk?'يبدأ بعد جولتك المحفوظة.':`معك ${tix()?tN(tix()):'صفر تذاكر'}.`}</small>`;fitAll('tp')};
const tpOpen=k=>{TP={k,x:k==='pick'?SAVE.tkn.bc||'coon':DCL().find(d=>!SAVE.tkn.own.includes(d))||'x_berry'};$('tp').hidden=false;$('tp').setAttribute('aria-label',k==='pick'?'اختر وحشك':'خزانة الزينة');tpDraw();$('tp').focus({preventScroll:true})};
const tpShut=()=>{TP=null;$('tp').hidden=true;if(cur==='tix')tixUI()};
const tpCf=()=>{if(calm.matches||opt.calm)return;for(let i=0;i<14;i++){const c=document.createElement('i');c.className='cf2';c.style.cssText=`left:${50+rnd(-6,6)}%;--dx:${rnd(-46,46)}vw;--dy:${rnd(-30,60)}vh;background:${['#ffc93a','#ffe9a0','#ff7a2a','#b26bff','#ff5fae'][i%5]};animation-delay:${rnd(0,.15)}s`;$('tp').append(c);setTimeout(()=>c.remove(),1900)}};
$('tp').onclick=e=>{const b=e.target.closest('button');if(!b||!TP||b.disabled)return;const T=SAVE.tkn,x=TP.x;if(b.dataset.x){TP.x=b.dataset.x;sfx('tap');if(TP.k==='pick')sfx({big:'growl',coon:'squeak',crab:'lid'}[TP.x],{v:.5});tpDraw();return}
 if(b.id==='tpn'){sfx('back');tpShut();return}if(b.id!=='tpg')return;
 if(TP.k==='pick'){if(!T.bc&&!tPay(TKT.pick)){sfx('tap');tpShut();go('duel');return}T.bc=x;save();sfx('reward');sfx('equip');buzz(45);tmsg=`<strong>${BPK[x][0]} سمع اسمه.</strong> ينتظرك في جولتك الجديدة القادمة.`;tpShut();return}
 if(!T.own.includes(x)){if(!tPay(TKT.deco)){sfx('tap');tpShut();go('duel');return}T.own.push(x);sfx('reward');sfx('shing',{w:.1});buzz(50);tpCf();if(HTX[x])SAVE.hat=x;else T.tr=x}else if(HTX[x])SAVE.hat=dOn(x)?null:x;else T.tr=dOn(x)?null:x;save();sfx('equip');tkUI();tpDraw()};
window.tpBack=()=>{if(!TP)return false;sfx('back');tpShut();return true};
addEventListener('keydown',e=>{if(e.code!=='Escape')return;if(TP){e.preventDefault();e.stopImmediatePropagation();tpBack()}else if(cur==='tix'){e.stopImmediatePropagation();goBack()}},true);
addEventListener('resize',()=>TP&&tpDraw());
