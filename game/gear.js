/* فُتات — الأسلحة والمهام والقصة */
for(const[k,v]of Object.entries({wpn:'fork',un:[],cnt:{pd:0,feast:0},story:0}))SAVE[k]??=v;
const WPN={
 fork:{n:'الشوكة',i:'fork',t:'أول ما أمسكت به، وآخر ما تتركه. كل ثالث ضربة أوسع وأقوى.',d:11,D:17,cd:.32,R:2.4,RB:2.8,kb:4,KB:9,an:.22,every:3},
 spoon:{n:'الملعقة',i:'w_spoon',t:'لا تستعجل، ولا تعتذر. كل ضربة تدفع بعيدًا وتقطع هجوم الجنود.',d:25,D:36,cd:.60,R:2.7,RB:3.2,kb:8,KB:14,an:.34,every:3},
 sticks:{n:'عودا الطعام',i:'w_sticks',t:'أسرع من العين. ضربة من كل سبع حرجة، ويملآن الوليمة أسرع.',d:6.5,D:11,cd:.175,R:2.2,RB:2.4,kb:2,KB:4,an:.15,every:4,crit:.14,fst:1.5},
 pan:{n:'المقلاة',i:'w_pan',t:'درع وجرس في آن. تخفف الضرر الأمامي بالثلث، وترد القذائف إلى أصحابها.',d:14,D:21,cd:.42,R:2.4,RB:2.7,kb:6,KB:11,an:.26,every:3,guard:.66},
 pin:{n:'الشوبك',i:'w_pin',t:'كان له يومًا. كل ثاني ضربة يدور بك دورة كاملة، ويصيب كل من حولك.',d:13,D:23,cd:.40,R:2.3,RB:3.3,kb:5,KB:10,an:.30,every:2,round:1}};
const W_=()=>WPN[run.wpn||SAVE.wpn]||WPN.fork;
/* ---------- المهام ---------- */
const QUESTS=[
 {id:'spoon',n:'جامع الفتات',t:'اهزم 60 جنديًا',x:100,max:60,v:()=>SAVE.st.kills,r:'تفتح الملعقة',i:'w_spoon'},
 {id:'sticks',n:'طاهٍ مبتكر',t:'اكتشف خلطتين من خلطات التعويذات',x:120,max:2,v:()=>SAVE.mixes.length,r:'تفتح عودي الطعام',i:'w_sticks'},
 {id:'pan',n:'صديق الأنياب',t:'روّض أول وحش',x:150,max:1,v:()=>SAVE.pets.length,r:'تفتح المقلاة',i:'w_pan'},
 {id:'coin',n:'ذوّاق',t:'اكتشف 5 وصفات',x:150,max:5,v:()=>SAVE.book.length,r:'تبدأ كل جولة ومعك 15 فتاتًا',i:'coin'},
 {id:'hp',n:'قدم على البلاط الساخن',t:'نفّذ 15 مراوغة مثالية',x:180,max:15,v:()=>SAVE.cnt.pd,r:'صحتك القصوى +10 دائمًا',i:'dash'},
 {id:'feast',n:'صاحب الوليمة',t:'أطلق الوليمة الكبرى 12 مرة',x:200,max:12,v:()=>SAVE.cnt.feast,r:'تبدأ ونصف الوليمة ممتلئ',i:'fork'},
 {id:'shop',n:'وجه مألوف',t:'فز بثلاث جولات',x:300,max:3,v:()=>SAVE.st.wins,r:'أسعار الدكان أقل بالخُمس',i:'rest'},
 {id:'hat',n:'رئيس الطهاة',t:'فز على النار العالية',x:500,max:1,v:()=>SAVE.hard||0,r:'قبعة ذهبية',i:'hero'}];
const done=id=>SAVE.un.includes(id),needs={spoon:'spoon',sticks:'sticks',pan:'pan'},owned=w=>w==='fork'||(w==='pin'?perk('pin'):done(needs[w]));
/* المهمة المكتملة تنتظر أن تستلمها بيدك: SAVE.un ما استلمته، وxp.q ما أُعلن أنه اكتمل */
const qRdy=q=>!done(q.id)&&q.v()>=q.max,qReady=()=>QUESTS.filter(qRdy);
const checkQ=()=>{const X=SAVE.xp.q??=[],n=qReady().filter(q=>!X.includes(q.id));for(const q of n)X.push(q.id);if(n.length)save();return n};
const qTake=id=>{const q=QUESTS.find(q=>q.id===id);if(!q||!qRdy(q))return false;SAVE.un.push(id);xp(q.x,'المهام');save();return true};
/* ---------- القصة: سطر بعد كل جولة ---------- */
const STORY=['وجدت شوكة أكبر مني تحت المائدة. قررت أنها لي.','الوحش لم يولد جائعًا. الجنود يهمسون باسمه حين يظنون أنني لا أسمع.','كان في هذا البيت طاهٍ واحد يطبخ للجميع، ولا يأكل.','على حافة الصحن نقش صغير: «اترك شيئًا لمن بعدك».','الوحش يعرف طعم يدي. كيف؟','وجدت مئزرًا قديمًا في درج الثلاجة. مقاسه مقاسي.','قال لي مكعّب السكر قبل أن ينكسر: كان طاهيًا مثلك.','كل ما لم يأكله الطاهي صار فتاتًا. وكل فتات تعلّم أن يغضب.','الوحش لا يطاردني ليأكلني. يطاردني لأنني أطبخ.','جلسنا الليلة على حافة الصحن، أنا وهو. لم يتكلم أحد.','سألته: ماذا كنت تطبخ؟ أشار إلى قلبه، ثم إلى المائدة الفارغة.','أظن أنني عرفت ما ينقصه. ليس طعامًا. كرسي.'];
const storyLine=()=>{const s=STORY[Math.min(SAVE.story,STORY.length-1)],n=Math.min(SAVE.story+1,STORY.length);if(SAVE.story<STORY.length){SAVE.story++;save()}return{s,n}};
/* ---------- الشاشات ---------- */
let wsl='fork';
/* مواضع مقصوصة من لوحة «الأسلحة»: السلاح ثم لوحة اسمه */
const WPOS={fork:[793,176,110,226,767,141],spoon:[640,174,105,230,600,139],sticks:[473,173,100,228,442,135],pan:[281,173,139,213,283,131],pin:[115,174,125,233,108,139]},HPOS={white:[84,1095,155,133],gold:[260,1093,155,133],ember:[427,1084,166,142],plum:[601,1087,164,141],night:[776,1090,160,137],ice:[128,1270,172,143],olive:[325,1268,171,144],rose:[525,1268,169,144],table:[723,1268,171,143]};
const A_=(x,y,w,h)=>`--x:${x};--y:${y};--w:${w};--h:${h}`;
let hsl=null;
const gearUI=()=>{const w=WPN[wsl],q=QUESTS.find(q=>q.id===needs[wsl]),own_=owned(wsl);
 $('wg').innerHTML=Object.keys(WPN).map(k=>{const[x,y,W,H,px,pw]=WPOS[k],o=owned(k),s=wsl===k;return`<button class="a wp ${o?'':'lk'} ${s?'on':''}" data-k="${k}" aria-pressed="${s}" aria-label="${WPN[k].n}${o?'':'، مقفل'}" style="${A_(px-6,166,pw+12,296)}"><img src="ui/g-${k==='fork'?'fork0':k}.webp" alt="" style="left:${(x-px+6)/(pw+12)*100}%;top:${(y-166)/296*100}%;width:${W/(pw+12)*100}%;height:${H/296*100}%"><b><span class="fit">${WPN[k].n}</span></b>${o?'':'<i class="lki"></i>'}${SAVE.wpn===k?'<i class="cki"></i>':''}</button>`}).join('');
 const im=$('wh'),src=`ui/g-${wsl}.webp`;if(!im.src.endsWith(src)){im.src=src;im.animate?.([{transform:'scale(.7) rotate(-14deg)',opacity:.2},{transform:'scale(1.06)'},{transform:'none',opacity:1}],320)}im.classList.toggle('lk',!own_);
 {const m=mBar(SAVE.xp.w,wsl);$('wd').innerHTML=mSeeW?`<h3>إتقان ${w.n}</h3><p>${mTxt(m.l,W5[wsl])} يرتفع كلما ضربت به.</p>`:`<h3>${w.n}</h3><p>${w.t}</p>`;const e=$('wm');e.hidden=!own_;e.classList.toggle('on',!!mSeeW);e.classList.toggle('gd_',m.l>9);im.classList.toggle('gd_',m.l>9);e.style.setProperty('--p',m.p+'%');e.setAttribute('aria-label',`إتقان ${w.n}: ${m.l} من 10`);e.innerHTML=`<span class="fit">الإتقان ${m.l}</span>`}$('wb').innerHTML=[['القوة',w.d/25,719],['السرعة',.175/w.cd,785],['المدى',w.RB/3.3,851]].map(([n,v,y])=>`<div class="a sb" role="img" aria-label="${n} ${v*100|0}%" style="${A_(504,y-1,364,31)}"><i style="width:${Math.min(1,v)*100|0}%"></i></div>`).join('');
 $('wgo').disabled=!own_||SAVE.wpn===wsl;$('wgo').innerHTML=`<span class="fit">${!own_?q?`${q.t} (${Math.min(q.v(),q.max)} من ${q.max})`:'مع ملعقة المرايا. أجلسها إلى المائدة':SAVE.wpn===wsl?'في يدك':'خذها'}</span>`;
 const hn=hatNow(),hs=hsl||hn;$('hg').innerHTML=Object.entries(HATS).filter(([k])=>HPOS[k]).map(([k,h])=>`<button class="a ht_ ${h.ok()?'':'lk'} ${hs===k?'on':''}" data-h="${k}" aria-pressed="${hs===k}" aria-label="${h.n}${h.ok()?'':'، مقفلة'}" style="${A_(...HPOS[k])}"><img src="ui/h-${k}.webp" alt="" ${k==='table'&&tcN()?`style="filter:hue-rotate(${THUE[tcN()]}deg)"`:''}>${h.ok()?'':'<i class="lki"></i>'}${hn===k?'<i class="cki"></i>':''}</button>`).join('');const H=HATS[hs];$('hd').textContent=`${H.n}: ${H.ok()?hs===hn?hs==='table'&&tcMax()?`لون ${TCN[tcN()]}. اضغطها لتبدّله.`:'تليق بك.':'':H.h}`;fitAll('s-gear')};
$('wm').onclick=()=>{mSeeW^=1;sfx('tap');gearUI()};
$('wgo').onclick=()=>{SAVE.wpn=wsl;save();sfx('equip');gearUI()};
$('wg').onclick=e=>{const b=e.target.closest('button');if(b){wsl=b.dataset.k;sfx('tap');gearUI()}};
$('hg').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=hsl=b.dataset.h;if(HATS[k].ok()){if(k==='table'&&hatNow()===k&&tcMax())SAVE.tc=(tcN()+1)%(tcMax()+1);SAVE.hat=k;save();sfx('equip')}else sfx('no');gearUI()};
/* نص لا يخرج عن لوحته: يصغر حتى يدخل */
const fitAll=id=>{for(const e of $(id).querySelectorAll('.fit')){e.style.fontSize='';const p=e.parentNode,m=p.clientWidth*(+p.dataset.fw||.84),w=e.scrollWidth;if(w>m&&m>0)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*m/w+'px'}};
/* كل مهمة: صورة التذكرة، اسم قصير لها، ثم أيقونة الهدية واسمها القصير */
const QX={spoon:['جامع الفتات','g-spoon','الملعقة'],sticks:['طاهٍ مبتكر','g-sticks','عودا الطعام'],pan:['صديق الأنياب','g-pan','المقلاة'],coin:['ذوّاق','q-crumb','+15 فتاتًا'],hp:['البلاط الساخن','s-broth','+10 صحة'],feast:['صاحب الوليمة','feast','نصف وليمة'],shop:['وجه مألوف','qi-6','خصم الخُمس'],hat:['رئيس الطهاة','h-gold','قبعة ذهبية']};
const QXP=[762,535,309,82],SPX=[131,239,349,458,567,677,786,895];let qsl=null;
const questUI=()=>{const n=QUESTS.filter(q=>done(q.id)).length;qsl??=(qReady()[0]||QUESTS.find(q=>!done(q.id))||QUESTS[7]).id;const pc=q=>done(q.id)?1:Math.min(1,q.v()/q.max);
 $('qzg').innerHTML=QUESTS.map((q,i)=>{const o=done(q.id),s=q.id===qsl;const rd=qRdy(q);return`<button class="a tk ${s?'on':''} ${rd?'rdy':''}" data-k="${q.id}" aria-pressed="${s}" aria-label="${q.n}، ${o?'مكتملة':rd?'جاهزة للاستلام':`${Math.min(q.v(),q.max)} من ${q.max}`}" style="${A_(QXP[i%4],i>3?480:198,198,238)}"><b data-fw=".95"><span class="fit">${QX[q.id][0]}</span></b><i><u style="width:${pc(q)*100}%"></u></i>${o?'<img src="ui/q-seal.webp" alt="">':rd?'<em>استلم</em>':''}</button>`}).join('');
 const i=QUESTS.findIndex(q=>q.id===qsl),q=QUESTS[i],o=done(q.id),im=$('qzi'),src=`ui/qi-${i}.webp`;if(!im.src.endsWith(src)){im.src=src;im.animate?.([{transform:'scale(.7)',opacity:.2},{transform:'scale(1.05)'},{transform:'none',opacity:1}],280)}
 $('qzt').innerHTML=`<span class="fit">${q.n}</span>`;$('qzd').innerHTML=`<p data-fw="1"><span class="fit">${q.t}.</span></p><p class="rw_" data-fw="1"><span class="fit">${q.r}.</span></p>`;$('qzb').innerHTML=`<i style="width:${pc(q)*100}%"></i><b>${o?'استلمت الجائزة':`${Math.min(q.v(),q.max)} من ${q.max}`}</b>`;$('qzc').hidden=!qRdy(q);
 tkUI();$('qzr').innerHTML=`<img class="a rwi ${o?'':'wt_'}" src="ui/${QX[q.id][1]}.webp" alt="" style="${A_(580,1060,146,96)}"><img class="a rwi ${o?'':'wt_'}" src="ui/tk2.webp" alt="" style="${A_(302,1056,146,102)}"><img class="a rwi ${o?'':'wt_'}" src="ui/x-star.webp" alt="" style="${A_(462,1064,104,88)}"><b class="a rwx" style="${A_(448,1154,132,50)}"><span dir="ltr">+${q.x}</span></b><b class="a rwn" style="${A_(556,1154,192,50)}"><span class="fit">${QX[q.id][2]}</span></b><b class="a rwn" style="${A_(280,1154,192,50)}"><span class="fit">تذكرة ذهبية</span></b>`;
 $('qzs').innerHTML=SPX.slice(8-n).map(x=>`<img class="a" src="ui/tkv.webp" alt="" style="${A_(x-43,1306,86,132)}">`).join('');$('qn').textContent=n===8?'ثماني تذاكر. لم يبقَ في المطبخ من لا يعرف اسمك.':qReady().length?qReady().length>1?`${qReady().length>2?qReady().length+' جوائز تنتظرك':'جائزتان تنتظرانك'}. اضغط المهمة المكتملة، ثم «استلم الجائزة».`:'جائزة تنتظرك. اضغط «استلم الجائزة».':`استلمت ${n} من 8. كل تذكرة تفتح كرسيًا على المائدة الكبرى.`;fitAll('s-quest')};
$('qzg').onclick=e=>{const b=e.target.closest('button');if(b){qsl=b.dataset.k;sfx('tap');questUI()}};
/* الاستلام: الجوائز تقفز، والخبرة تُحسب، ثم ينتقل الاختيار إلى الجائزة التالية */
$('qzc').onclick=()=>{const id=qsl;if(!qTake(id))return;sfx('reward');sfx('equip');sfx('shing',{w:.12});buzz(40);questUI();const m=!calm.matches;
 if(m){$('qzr').querySelectorAll('.rwi').forEach((e,i)=>e.animate([{transform:'none'},{transform:'translateY(-46%) scale(1.75) rotate(-8deg)',filter:'brightness(1.7)',offset:.35},{transform:'translateY(-30%) scale(1.45)',offset:.65},{transform:'none'}],{duration:900,delay:i*110,easing:'cubic-bezier(.2,1.2,.4,1)'}));$('qzg').querySelector('.on img')?.animate([{transform:'scale(3.2) rotate(-30deg)',opacity:0},{transform:'scale(.85)',opacity:1,offset:.7},{transform:'none'}],{duration:420,easing:'ease-in'});$('qzs').firstElementChild?.animate([{transform:'translateY(-120%) scale(1.5)',opacity:0,filter:'brightness(2)'},{transform:'translateY(6%)',opacity:1,offset:.75},{transform:'none'}],{duration:700,delay:260,fill:'backwards'});
  for(let i=0;i<18;i++){const c=document.createElement('i');c.className='cf2 qcf';c.style.cssText=`--dx:${rnd(-44,44)}vw;--dy:${rnd(-34,40)}vh;background:${['#ffc93a','#ffe9a0','#ff7a2a','#b26bff','#7ee06a'][i%5]};animation-delay:${rnd(0,.15)}s`;$('s-quest').append(c);setTimeout(()=>c.remove(),1800)}}
 clearTimeout(questUI.t);questUI.t=setTimeout(()=>{const n=qReady()[0];if(cur==='quest'&&n&&qsl===id){qsl=n.id;sfx('tap',{v:.6});questUI()}},1500)};
