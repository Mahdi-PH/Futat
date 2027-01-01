/* فُتات — المائدة الكبرى: الغاية من كل جولة. التذاكر الذهبية تفتح الكراسي، والطبخ يُجلس عليها من قاتلوك، وحين تمتلئ يأتي الوحش ليجلس */
SAVE.cafe??={ing:{},done:[],n:0,warm:0};SAVE.tr??=[];
const CF=SAVE.cafe;CF.t??=0;CF.base??=0;CF.mem??=[];CF.last??=0;/* الملاعق الزائدة عن مائدة تنتقل إلى التي بعدها */if(CF.t&&!CF.v2)CF.base=Math.min(CF.base,11*CF.t);CF.v2=1;if(CF.done.includes(13)&&!CF.t){CF.done=CF.done.filter(i=>i<13)}
const ING={bread:'خبز',olive:'زيتون',sugar:'سكر',steel:'معدن لامع',pepper:'فلفل',onion:'بصل',flour:'طحين',raisin:'زبيب',gem:'جوهرة زعيم'};
const DISH={fatta:['فتّة بالزيت',{bread:4,olive:1}],sweet:['خبز محلّى',{bread:3,sugar:1}],cookie:['كليجة',{bread:2,sugar:2}],shine:['مرق لامع',{steel:2,olive:2}],salad:['سلطة حارّة',{olive:3,pepper:1}],dolma:['دولمة',{onion:2,olive:2,pepper:1}],cake:['كعكة الزبيب',{flour:2,sugar:2,raisin:1}],feast:['طبق الزعيم',{gem:1,bread:3,pepper:2}]};
/* a ما يقوله على الباب، z ما يقوله بعد اللقمة الأولى، g هديته الدائمة، c صيحته حين يقاتل معك، t شكله */
const GUEST=[
 {i:'g0',t:0,n:'كسرة العجوز',d:'fatta',a:'أنا أول من طعنك. كنت خائفًا، لا غاضبًا.',z:'طعمه مثل البيت، قبل أن ينسانا البيت.',g:'تبدأ كل جولة ومعك 10 فتات',p:'coin',c:'هذه المرة أطعن معك!'},
 {i:'g1',t:1,n:'زيتونة الخجولة',d:'sweet',a:'آسفة على النوى. هل عندك شيء حلو؟',z:'كان يترك لي القطعة الأخيرة. دائمًا.',g:'صحتك القصوى +8',p:'hp',c:'إن سمحت… سأقصفه قليلًا.'},
 {i:'g2',t:2,n:'مكعّب المتقاعد',d:'cookie',a:'تركت القتال. ظهري لا يحتمل القفز.',z:'أعرف صاحب الدكان. سأكلّمه عنك.',g:'أسعار الدكان أقل بـ10%',p:'shop',c:'قفزة أخيرة، ثم أرتاح!'},
 {i:'g3',t:3,n:'ملعقة المرايا',d:'shine',a:'كل من نظر إليّ رأى نفسه. فمن يراني أنا؟',z:'خذ هذا الشوبك. كان له، وصار لك.',g:'سلاح جديد: الشوبك',p:'pin',c:'انظر إليّ يا وحش. ماذا ترى؟'},
 {i:'g4',t:4,n:'فلفولة',d:'salad',a:'أنا هادئة! من قال إني غاضبة؟!',z:'حسنًا. ربما كنت غاضبة قليلًا.',g:'سلاحك أقوى بـ6%',p:'dmg',c:'الآن أنا غاضبة فعلًا!'},
 {i:'g5',t:5,n:'البصلة الباكية',d:'dolma',a:'لا يقترب مني أحد إلا بكى.',z:'أول مرة أبكي من الفرح.',g:'الاستراحة تعيد 65% من صحتك',p:'rest',c:'سأبكيه هو هذه المرة!'},
 {i:'g6',t:6,n:'أم الخير',d:'cake',a:'كنت أداوي الجنود. فمن يداويني؟',z:'فيك شيء منه. لا أقصد المئزر.',g:'+6 صحة بعد كل ساحة',p:'heal',c:'اقترب يا بني، أداوِك.'},
 {i:'g7',t:7,n:'اللص التائب',d:'sweet',a:'لم أسرق لنفسي. عندي اثنا عشر أخًا.',z:'سأدلّك على مخابئنا كلها.',g:'مكونات أكثر بالخُمس من كل جولة',p:'ing',c:'سأسرق انتباهه!'},
 {i:'r_tea',t:10,mb:'tea',n:'الإبريق الهادئ',d:'cookie',a:'أغلي بسرعة، وأبرد وحدي.',z:'الشاي لا يُشرب وحيدًا. الآن فهمت.',g:'الوليمة تمتلئ أسرع',p:'feast',c:'شاي ساخن، على رأسه!'},
 {i:'r_cleaver',t:11,mb:'cleaver',n:'الساطور المتعب',d:'shine',a:'قطعت كل شيء، حتى أصدقائي.',z:'علّمني كيف أقطع الخبز، لا غيره.',g:'ضربة من كل 12 بضعفين',p:'crit',c:'قطعة أخيرة، من أجل صديق.'},
 {i:'r_ice',t:12,mb:'ice',n:'ملك الثلج المنفي',d:'feast',a:'مملكتي درج في ثلاجة. تكفيني.',z:'دفء! ولم أذُب. غريب.',g:'تعويذتك الأولى تبدأ من المستوى 2',p:'lv',c:'باسم مملكة الدرج!'},
 {i:'r_mitt',t:13,mb:'mitt',n:'قفاز الفرن',d:'feast',a:'لمست كل ما يحرق كي لا يحترق هو.',z:'كان يضع يده فيّ. اشتقت إلى يده.',g:'درع 20 في بداية كل مواجهة وحش',p:'arm',c:'يدي قبل يدك.'},
 {i:'r_sponge',t:14,mb:'sponge',n:'الإسفنجة',d:'feast',a:'أمتص حزن الجميع. امتلأت.',z:'اعصرني، وابدأ من جديد.',g:'فرصة ثانية على كل نار',p:'rev',c:'سأمتص غضبه كله.'},
 {i:'beast',n:'الوحش',d:'feast',a:'يقف عند الباب، ولا يجرؤ على الدخول.',z:'',g:'قبعة صاحب المائدة',p:'end'}];
const perk=k=>run.abs!==undefined&&GUEST[run.abs].p===k?false:CF.t>0||CF.done.some(i=>GUEST[i]&&GUEST[i].p===k);
/* ---------- التذاكر الذهبية: spoons مجموع ما رُبح، CF.sp ما صُرف، CF.op كراسٍ فُتحت على هذه المائدة ---------- */
const spoons=()=>(SAVE.tok||0)+SAVE.un.length+Math.max(0,SAVE.hwin+1)+SAVE.tr.length+(SAVE.twn||0)+xSpoons()+sealN();
const tix=()=>Math.max(0,spoons()-(CF.sp||0)),tPay=n=>{if(tix()<n)return false;CF.sp=(CF.sp||0)+n;CF.tv=2;save();return true};
/* نصف كل يوم من الوليمة، ونصف من القائمة. النصفان يلتصقان */
const tHalf=()=>{if(SAVE.hf){SAVE.hf=0;SAVE.tok++;return'½2|'}SAVE.hf=1;return'½1|'};
const chairs=()=>Math.min(13,2+(CF.op||0)),seated=()=>CF.done.filter(i=>i<13).length,freeCh=()=>Math.max(0,chairs()-seated());
const TRIALS=[['clean','بلا خدش','اهزم زعيمًا صغيرًا دون أن تُصاب مرة واحدة.'],['dry','صائم عن السحر','اهزم الوحش في أي عالم بسلاحك وحده، بلا تعويذة.'],['noble','قطعة واحدة','اهزم الوحش دون أن تقطع منه جزءًا.'],['swift','وجبة سريعة','من العالم الثالث: اهزم الوحش في أقل من 45 ثانية.'],['pot','لم تسقط قطرة','أنهِ «احمِ القدر» وفيه 80% أو أكثر.'],['thief','أمسك يدك','اقبض على لص الفتات خلال 12 ثانية.'],['edge','على حافة الصحن','اربح جولة ولم يبقَ لك إلا 20 صحة أو أقل.'],['host','ضيافة كاملة','اربح جولة دون أن تخسر هدف ساحة واحدة.']];
const gotSpoon=n=>{(run.sps??=[]).push(n);if(cur==='play'||cur==='map')toast('تذكرة ذهبية: '+n,2.4);sfx('reward')};
const trial=id=>{if(run?.av&&(mode==='play'||mode==='end'))return;/* جولة الفرصة الثانية لا تُحسب */const t=TRIALS.find(t=>t[0]===id),n=tbN();if(!t||tOf(id)>n)return;if(!SAVE.tr.includes(id)){SAVE.tr.push(id);xp(XPT.trial,'الامتحانات');save();gotSpoon(t[1])}if(n>3&&weekSet().some(q=>q[0]===id)&&!SAVE.tw.got.includes(id)){SAVE.tw.got.push(id);SAVE.twn++;xp(XPT.trial,'الامتحانات');save();gotSpoon(t[1]+' (هذا الأسبوع)')}};
const beastIn=()=>{run.bf={c:stat.casts,t:stat.t,n:Object.values(B.parts).filter(q=>q.hp>0).length,cut:0};run.gq=null;run.gi=0};
const beastOut=()=>{const f=run.bf;if(!f||run.kind==='duel'||run.kind==='last'||run.kind==='gold')return;if(stat.casts===f.c&&run.mod!=='onlyfork')trial('dry');if(f.n&&!f.cut)trial('noble');if(stage>=2&&stat.t-f.t<45)trial('swift');beastX(f,mode==='end'?stage:stage-1);run.bf=null};
/* ---------- المكونات ---------- */
const addIng=(n,k)=>{for(let i=0;i<n;i++){const q=k||['bread','olive','sugar','pepper','onion','flour','steel'][Math.random()*7|0];CF.ing[q]=(CF.ing[q]||0)+1}};
const bankIng=o=>{let n=0;const m=(1+.12*(run.heat||0))*(perk('ing')?1.2:1);for(const k in o||{}){const v=k==='gem'?o[k]:Math.ceil(1.1*Math.sqrt(o[k])*m);CF.ing[k]=(CF.ing[k]||0)+v;n+=v}return n};
const guests=()=>GUEST.map((_,i)=>i).filter(i=>i<13&&!CF.done.includes(i)).slice(0,3);
const needOf=i=>{const N=DISH[GUEST[i].d][1],m=(i>=8?2.4:i>=3?1.6:1)*(1+.4*tBon()),o={};for(const k in N)o[k]=k==='gem'?(i===13?5:i>=11?3:2):Math.ceil(N[k]*m);return o};
const canCook=i=>Object.entries(needOf(i)).every(([k,n])=>(CF.ing[k]||0)>=n);
const canServe=i=>i===13?!CF.last&&seated()>=13&&canCook(13):freeCh()>0&&canCook(i);
const full=()=>seated()>=13;
const anyServe=()=>full()?CF.last||canServe(13):guests().some(canServe)||!freeCh()&&tix()>0&&guests().some(canCook);
const swapFor=i=>{const N=needOf(i),miss=Object.keys(N).find(k=>(CF.ing[k]||0)<N[k]);if(!miss)return null;const c=miss==='gem'?8:3,s=Object.keys(ING).filter(k=>k!==miss&&k!=='gem').map(k=>[k,(CF.ing[k]||0)-(N[k]||0)]).sort((a,b)=>b[1]-a[1])[0];return{miss,c,from:s[0],ok:s[1]>=c}};
/* الخطوة القادمة في جملة: تظهر في القائمة ونهاية الجولة */
const nextStep=()=>{if(full())return CF.last?'العشاء الأخير على النار. الوحش ينتظر من يدعوه.':canServe(13)?'امتلأت المائدة. بقي طبق واحد، وكرسي واحد.':'امتلأت المائدة. اجمع ما يلزم للعشاء الأخير.';if(!freeCh())return tix()?'معك تذكرة ذهبية. افتح بها كرسيًا على المائدة.':'كل الكراسي مشغولة. اربح تذكرة ذهبية من التحديات.';const i=guests().find(canServe)??guests()[0],g=GUEST[i];if(canServe(i))return`${g.n} على الباب، والطبق كامل عندك.`;const N=needOf(i),k=Object.keys(N).find(k=>(CF.ing[k]||0)<N[k]);return`${g.n}: «أشتهي ${DISH[g.d][0]}». ينقصك ${N[k]-(CF.ing[k]||0)} ${ING[k]}.`};
/* ---------- الضيوف يقاتلون معك ---------- */
const joinN=()=>{const n=seated();return CF.t?3:n>=8?3:n>=5?2:n?1:0};
const pool=()=>(CF.t&&seated()<3?[...Array(13).keys()]:CF.done.filter(i=>i<13));
const callGuest=()=>{if(!B||run.kind==='duel')return;const last=run.kind==='last',L=pool();run.gq??=shuf(L.filter(i=>i!==run.abs),Math.random);if(!last&&(run.gi||0)>=joinN())return;const i=run.gq[(run.gi||0)%run.gq.length];if(i===undefined)return;run.gi=(run.gi||0)+1;const g=GUEST[i],a=rnd(0,TAU);allies.push({t:g.t,mb:g.mb,g:i,x:P.x+Math.cos(a)*2,z:P.z+Math.sin(a)*2,y:0,a:0,life:last?26:18,cd:0,m:1.3*(1+stage*.4),hop:0,s:'walk',c:0,w:.6,hitA:0,born:.55,flash:0,burn:0,slow:0,frz:0,ly:3,sz:.8,v:{},n:0});burst(P.x+Math.cos(a)*2,.6,P.z+Math.sin(a)*2,[1,.8,.3],18,5);toast(`${g.n}: ${g.c}`,2.6);sfx('ally');SAVE.cnt.joined=(SAVE.cnt.joined||0)+1};
/* كل ثالث ضربة لها طعم صاحبها */
const guestHit=(a,T)=>{if(a.g===undefined||++a.n%3)return;const t=a.t;if(t===4||t===10||t===13)T.burn=3;if(t===5||t===7)T.slow=2;if(t===12&&!(T.frz>0))T.frz=T===B?.5:1.4;if(t===6)heal(6);if(t===14)heal(4);if(t===2||t===11||t===0)strike(T,16*a.m,a,'ally');if(t===1||t===3)gain(5)};
/* ---------- الذكريات ---------- */
const MEM=[{at:-1,bg:'bg5',n:'قبل كل شيء',x:['على هذه المائدة كان يجلس أربعة عشر. الليلة لا يجلس أحد.','الوحش يأكل كل ما يُطبخ ولا يكتفي، والجنود يقاتلون لأن أحدًا لم يدعُهم إلى الطعام.','أعد الكراسي. أطعم من قاتلك. وحين تمتلئ المائدة، سيعرف الوحش أين يجلس.'],b:'إلى المطبخ'},
 {at:2,bg:'bg5',n:'رائحة الخبز',x:['قبل أن يكون وحشًا، كان يستيقظ قبل البيت كله.','يعجن في العتمة، ويترك الباب مواربًا كي توقظهم الرائحة.'],w:'كل ضيف تُجلسه ينضم إليك في مواجهات الوحش.'},
 {at:5,bg:'bg4',n:'الكرسي الرابع عشر',x:['كان يعدّ الكراسي كل ليلة: ثلاثة عشر لهم، وواحد له.','لم يجلس عليه يومًا. «بعد قليل»، كان يقول. دائمًا بعد قليل.'],w:'صار ينضم إليك ضيفان في كل مواجهة.'},
 {at:8,bg:'bg6',n:'أطباق باردة',x:['كبروا، وصار لكل واحد منهم موعد أهم من العشاء.','ظل يطبخ للعدد نفسه، حتى صار ما يُرمى أكثر مما يؤكل.'],w:'صار ينضم إليك ثلاثة ضيوف في كل مواجهة.'},
 {at:11,bg:'bgl',n:'أول لقمة غضب',x:['في ليلة لم يأتِ فيها أحد، جلس أخيرًا.','أكل طعام الثلاثة عشر، ثم الفتات، ثم الصمت. ولم يكتفِ.','منذ تلك الليلة وهو يأكل.'],w:'بقي ضيفان، ثم هو.'},
 {at:13,bg:'bg2',n:'الاسم داخل المئزر',x:['وجدت اسمه مطرّزًا داخل مئزرك. هو من تركه لك، في آخر يوم كان يذكر فيه من يكون.','لم يكن يريد من يقتله. كان يريد من يطبخ له.'],w:'انفتح العشاء الأخير.'},
 {at:14,bg:'bg6',n:'العشاء الأخير',x:['لم يسقط الوحش. تعب فقط.','سحبت له الكرسي الرابع عشر، فنظر إليه كأنه يراه لأول مرة. وقلت له ما لم يقله أحد: «اجلس. أنا أطبخ الليلة».','أكل ببطء. ثم غسل صحنه بنفسه، وعلّق مئزرًا ثانيًا بجانب مئزرك.'],w:'اكتملت المائدة. قبعة صاحب المائدة لك، وكل هدايا الضيوف باقية معك إلى الأبد.',b:'أطفئ الشموع'},
 {at:99,bg:'bgm',n:'أصغر الجالسين',x:['كلما هزمته، بقي منه شيء صغير لا يريد أن يقاتل.','كنت تطعمه بيدك، فيكبر قليلًا، وينظر إلى المائدة.','ذلك الصغير يتذكر ما نسيه الكبير: أن الطعام ألذ حين يُؤكل مع أحد.'],w:'جلس رفيقك إلى المائدة. هجمتكما المشتركة تمتلئ أسرع بالثلث.',b:'خذ وسادتك'},
 {tb:2,at:3,bg:'bg5',n:'أول كرسي فرغ',x:['لم يغضب منه أحد. قال إنه سيتأخر قليلًا فقط.','أبقوا صحنه دافئًا حتى الصباح.']},
 {tb:2,at:8,bg:'bg6',n:'رسالة تحت الصحن',x:['كل من رحل ترك ورقة صغيرة: «سأعود يوم العطلة».','جمع الطاهي الأوراق كلها، ولم يقرأها أمام أحد.']},
 {tb:2,at:13,bg:'bg4',n:'من بقي',x:['لم يرحلوا لأنهم نسوه.','رحلوا لأن أحدًا لم يطلب منهم البقاء. هذه المرة، اطلب.'],w:'انفتح العشاء الأخير.'},
 {tb:3,at:3,bg:'bgl',n:'يد أكبر من يده',x:['قبل أن يصير طاهيًا، كان يقف على كرسي صغير كي يرى ما في القدر.','وكانت يد عجوز تمسك بيده، وتحرك الملعقة.']},
 {tb:3,at:8,bg:'bg5',n:'الدرس الوحيد',x:['سألها عن سر الطبخة. قالت: أن تعرف من سيأكلها.','ولم تعلّمه شيئًا آخر.']},
 {tb:3,at:13,bg:'bg6',n:'ليلة الثلج',x:['رحلت في الشتاء، وبقي القدر على النار.','ظل يحرك الملعقة وحده، وينتظر يدًا فوق يده.'],w:'انفتح العشاء الأخير.'},
 {tb:4,at:0,bg:'bg2',n:'الباب',x:['لم يعد أحد يطرق الباب.','صار مفتوحًا.'],w:'كل أسبوع قانون جديد، وثمانية امتحانات تعطي تذاكرها من جديد.',b:'ادخل'}];
let mi=0,mret='cafe';
const memNew=()=>grown().length&&!CF.mem.includes(7)?7:MEM.findIndex((m,i)=>{const t=m.tb||1,n=tbN();return i>0&&m.at<14&&!CF.mem.includes(i)&&(t<n||t===n&&m.at<=seated())});
const memGo=(i,r='cafe')=>{mi=i;mret=r;if(!CF.mem.includes(i)){CF.mem.push(i);save()}go('mem',true)};
const memUI=()=>{const m=MEM[mi];$('s-mem').style.setProperty('--bg',`url(ui/${m.bg}.webp)`);$('memn').textContent=m.n;$('memx').innerHTML=m.x.map((t,i)=>`<p style="animation-delay:${.35+i*1.1}s">${t}</p>`).join('')+(m.w?`<p class="w" style="animation-delay:${.35+m.x.length*1.1}s">${m.w}</p>`:'');$('memb').textContent=m.b||'أكمل';$('memb').style.animationDelay=.5+m.x.length*.9+'s';sfx('salt',{v:.4,r:.8})};
$('memb').onclick=()=>{sfx('equip');go(mret,true)};
/* ---------- شاشة المائدة ---------- */
let csaid=null,cwhy=null,cpet=null,cop=0;/* cop: بطاقة فتح كرسي وإن بقي كرسي فارغ */
const SPN='<img class="tki" src="ui/tk2.webp" alt="">',HFN='<img class="tki" src="ui/tk-l.webp" alt="">';
/* مواضع مقصوصة من لوحة «المائدة الكبرى»: لكل ضيف كرسيه. [مركز الظهر س، ص، القطر] */
const SEAT=[[334,316,74],[680,316,74],[425,512,92],[605,512,92],[258,506,92],[767,506,92],[100,500,94],[938,498,94],[194,356,66],[830,354,66],[101,410,62],[925,410,62],[515,602,94]],SHX=[41,165,286,412,496,609,704,798,912],SHB=[[41,1270,126,94],[165,1272,118,98],[286,1269,116,101],[412,1260,75,113],[496,1260,110,103],[609,1263,95,105],[704,1257,94,122],[798,1275,108,87],[912,1270,67,93]],SHN=[100,220,340,448,551,653,752,851,943];
const face=i=>`ui/k-${i}${i<2?'b':''}.webp`;/* b: نسخة البطاقة الكبيرة، بيدها فلفلة */
const seatUI=()=>{let f=freeCh(),lk0=0;return GUEST.slice(0,13).map((g,i)=>{const on=CF.done.includes(i),[x,y,d]=SEAT[i],fr=!on&&f-->0;if(on&&i<2)return`<button class="a st0" data-g="${i}" aria-label="${g.n}" style="${i?A_(607,238,143,158):A_(250,237,157,160)}"><img src="ui/k-${i}.webp" alt=""></button>`;const nx=!on&&!fr&&!lk0++;return`<${on||!fr?'button':'span'} class="a st1 ${on?'on':fr?'fr':nx?'lk nx':'lk'}" ${on?`data-g="${i}"`:fr?'role="img"':'data-o'} aria-label="${on?g.n:fr?'كرسي فارغ':'كرسي مقفل. يُفتح بتذكرة ذهبية'}" style="${A_(x-d/2,y-d/2,d,d)}">${on?`<img src="${face(i)}" alt="">`:fr?'<img src="ui/k-plate.webp" alt="">':nx?'<img class="tki" src="ui/tk2.webp" alt="">':''}</${on||!fr?'button':'span'}>`}).join('')+`<i class="a eyes ${full()?'rd':''}" style="${A_(440,150,144,70)}"></i>`+(CF.t&&CF.end?`<img class="a" src="ui/p-hero.webp" alt="الوحش على كرسيه" style="${A_(428,212,170,156)}">`:'')+petSeatUI()};
const cafeUI=()=>{$('tbl').innerHTML=seatUI();const m=memNew(),nx=MEM.find((q,i)=>i>0&&(q.tb||1)===tbN()&&q.at<14&&q.at>seated()),lw=tLaw(),f=freeCh();
 $('cfl').innerHTML=tbN()<2?'أطعم من قاتلك، وأجلسه. حين تمتلئ الكراسي سيأتي الوحش، لا ليأكل، بل ليجلس.':`<strong>${tbN()>4?`${tName(4)} ${tbN()-3}`:tName(tbN())}</strong>${lw?`${tbN()>3?'قانون هذا الأسبوع، ':''}${LAW[lw][0]}: ${LAW[lw][1]}`:''}`;
 $('cfn').innerHTML=`<b>${CF.t&&CF.end?'اكتملت المائدة':`جلس ${seated()} من 13`}</b><span>${CF.t&&CF.end?`موائدك: ${CF.t}`:full()?'لم يبقَ إلا كرسيه':f?f===1?'كرسي ينتظر ضيفًا':f===2?'كرسيان ينتظران':f+' كراسٍ تنتظر':'لا كرسي فارغ'}${!full()&&nx&&nx.at<14?` · ذكرى عند الضيف ${nx.at}`:''}</span>`;
 const face_=(i,n)=>`<div class="pf"><div class="ring"><img src="${i===13?'ui/p-hero.webp':face(i)}" class="${i<2?'big b'+i:''}${i===13&&!(CF.t&&CF.end)?'dk':''}" alt=""></div><b><span class="fit">${n||GUEST[i].n}</span></b></div>`;
 const need=N=>`<div class="ing">${Object.entries(N).map(([k,v])=>`<div class="${(CF.ing[k]||0)>=v?'ok':''}"><img src="ui/k-plate.webp" alt=""><img src="ui/x-${k}.webp" alt="${ING[k]}"><u>${Math.min(v,CF.ing[k]||0)}/${v}</u></div>`).join('')}</div>`;
 const swapB=i=>{const w=swapFor(i);return`<button class="alt" data-w="${i}" ${w.ok?'':'disabled'}>${w.ok?`قايض ${w.c} ${ING[w.from]} بـ1 ${ING[w.miss]}`:`ينقصك ${ING[w.miss]}`}</button>`};
 const card=(i,bub,mid,btn,cl='',nm)=>`<div class="kc ${cl}">${face_(i,nm)}<div class="kb"><p class="bub">${bub}</p>${mid}</div><div class="kbt">${btn}</div></div>`,gift=g=>`<p class="gft">الهدية: ${g}</p>`;
 let h=cpet!==null&&SAVE.pets[cpet]?petCard(SAVE.pets[cpet]):'';const c=csaid?GUEST.indexOf(csaid):cwhy;
 if(c!==null&&c>=0)h+=card(c,`«${GUEST[c].z}»`,gift(GUEST[c].g),m>0?`<button class="go" data-m="${m}">ذكرى جديدة</button>`:`<button class="alt" data-x>أهلًا بك</button>`,'th');else if(m>0)h+=`<button class="go mm_" data-m="${m}">ذكرى جديدة</button>`;
 if(CF.t&&CF.end)h+=card(13,`المائدة التالية: «${tName(CF.t+1)}».`,`<p class="gft">${(l=>LAW[l][1])(tLaw(CF.t+1))}</p><p class="gft">${CF.t<=TBL.cap?`جائزة مائدتك: سلاح أقوى بـ5% و10 صحة. وتبقى هداياك وتذاكرك.`:CF.t-TBL.cap<TCOL.length?`جائزة مائدتك: لون «${TCN[CF.t-TBL.cap]}» لقبعة صاحب المائدة.`:'هداياك وتذاكرك باقية معك.'}</p>`,'<button class="go" data-new>افرش مائدة جديدة</button>','',' صاحب المائدة');
 else if(full())h+=card(13,CF.last?'الطبق جاهز. سيأتي بكل غضبه، وضيوفك الثلاثة عشر معك.':'يقف عند الباب، ولا يجرؤ على الدخول.',CF.last?'<div class="mid"><img class="dsh" src="ui/d-feast.webp" alt=""><div><h4>العشاء الأخير</h4></div></div>':`<div class="mid"><img class="dsh" src="ui/d-feast.webp" alt=""><div><h4>طبق لم يُطبخ له من قبل</h4>${need(needOf(13))}</div></div>`,CF.last?'<button class="go" data-last>ادعُ الوحش</button>':canServe(13)?'<button class="go" data-s="13">اطبخه</button>':swapB(13));
 else{if((!f||cop)&&chairs()<13)h+=openCard(f);
  h+=guests().map((i,j)=>{const g=GUEST[i],wt=j>=f;return card(i,`«${g.a}»`,`<div class="mid"><img class="dsh" src="ui/d-${g.d}.webp" alt=""><div><h4>${DISH[g.d][0]}</h4>${need(needOf(i))}</div></div>${gift(g.g)}`,wt&&canCook(i)?tix()?`<button class="alt tkA" data-o>${SPN} افتح له كرسيًا</button>`:'<button class="alt" disabled>لا كرسي بعد</button>':canServe(i)?`<button class="go" data-s="${i}">اطبخ وادعُ الضيف</button>`:swapB(i),wt?'wt':'')}).join('')}
 $('cfg').innerHTML=h;
 $('cfi').innerHTML=Object.keys(ING).map((k,i)=>{const n=CF.ing[k]||0,[x,y,w,q]=SHB[i];return`${n?'':`<img class="a no" src="ui/x-${k}.webp" alt="" style="${A_(x-4,y-1206,w,q)}">`}<b class="a" role="img" aria-label="${ING[k]} ${n}" style="${A_(SHN[i]-4-34,1392-1206-22,68,48)}">${n}</b>`}).join('');
 $('cfp').innerHTML=(CF.t?GUEST.slice(0,13).map((_,i)=>i):CF.done).map(i=>`<li><img src="${face(i)}" alt=""><span>${GUEST[i].g}</span></li>`).join('')||'<li class="em">كل ضيف يجلس يترك هدية لا تزول.</li>';
 tkUI();$('cfm').innerHTML=MEM.map((q,i)=>{if((q.tb||1)>tbN())return'';const o=CF.mem.includes(i);return`<button data-m="${i}" ${o?'':'disabled'} aria-label="${o?q.n:'ذكرى مقفلة'}">${o?q.n:'<i></i>'}</button>`}).join('');fitAll('s-cafe')};
$('tbl').onclick=e=>{const pb=e.target.closest('[data-p]');if(pb){csaid=cwhy=null;cpet=+pb.dataset.p;sfx('growl',{v:.5,r:1.8});cafeUI();$('cfg').firstElementChild.scrollIntoView({block:'center',behavior:'smooth'});return}cpet=null;if(e.target.closest('[data-o]')){csaid=cwhy=null;cop=1;sfx('tap');cafeUI();$('cfg').querySelector('.tkc_')?.scrollIntoView({block:'center',behavior:'smooth'});return}const b=e.target.closest('[data-g]');if(b){csaid=null;cwhy=+b.dataset.g;sfx('tap');cafeUI();$('cfg').firstElementChild.scrollIntoView({block:'center',behavior:'smooth'})}};
$('cfm').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled){sfx('tap');memGo(+b.dataset.m)}};
$('cfg').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if('o'in d){tOpen();return}if('m'in d){memGo(+d.m);return}if('x'in d){csaid=cwhy=cpet=null;sfx('tap');cafeUI();return}if('last'in d){wake();start({kind:'last',end:4});return}
 if('new'in d){CF.done=[];CF.end=0;CF.last=0;CF.op=0;CF.tv=2;CF.n++;save();sfx('equip');csaid=cwhy=null;cafeUI();return}
 if('s'in d){const i=+d.s;if(!canServe(i))return;for(const[k,n]of Object.entries(needOf(i)))CF.ing[k]-=n;if(i===13)CF.last=1;else{CF.done.push(i);csaid=GUEST[i];cwhy=null;CF.n++;bump('serve');xp(XPT.guest,'الضيوف');cop=0}save();sfx('reward');cafeUI();$('s-cafe').scrollTo({top:0,behavior:'smooth'});if(i<13){const e=$('tbl').querySelector(`[data-g="${i}"]`);e?.animate?.([{transform:'translateY(-70%) scale(.3)',opacity:0},{transform:'translateY(6%) scale(1.15)'},{transform:'none',opacity:1}],620)}}
 else if('w'in d){const w=swapFor(+d.w);if(w&&w.ok){CF.ing[w.from]-=w.c;CF.ing[w.miss]=(CF.ing[w.miss]||0)+1;save();sfx('pick');cafeUI()}}};
/* العشاء الأخير: عدّة كاملة وكل الضيوف */
const lastKit=()=>{stage=4;env=ENV[4];nodeK='beast';own=shuf(IDS,Math.random).slice(0,4);fed={};for(const k of shuf(IDS,Math.random).slice(0,3))fed[k]=1;P.max+=80;P.hp=P.max;P.edge=1.5;P.feast=100;for(const s of P.sp)s.lv=3;const n=shuf(SID.filter(k=>!P.sp.some(s=>s.id===k)),Math.random)[0];P.sp.push({id:n,lv:3,cd:0})};
const lastWin=()=>{CF.t++;CF.end=1;CF.last=0;save();setTimeout(()=>CF.t===1||!CF.mem.includes(6)?memGo(6):go('cafe',true),1500)};
/* ---------- تطوّر الرفيق بما تطعمه ---------- */
const PXP=[0,5,13,25,42],I2P={bread:'nut',olive:'lemon',sugar:'honey',steel:'nut',pepper:'chili',onion:'mint',flour:'coffee',raisin:'raisin',gem:'chili'};
const petLv=p=>{const x=p.xp||0;let l=1;while(l<5&&x>=PXP[l])l++;return l};
const feedPet=(p,k)=>{if(!(CF.ing[k]>0)||petLv(p)>=5)return null;const a=petLv(p);CF.ing[k]--;p.xp=(p.xp||0)+(k==='gem'?6:1);(p.ate??={})[k]=(p.ate[k]||0)+1;const m=petUp(p,a);save();return m};
const petUp=(p,a)=>{p.ate??={};const b=petLv(p);let m=null;if(b>a){m=`كبر! صار في المستوى ${b}.`;if(b===5)setTimeout(()=>{petMsg='له وسادة على المائدة الكبرى الآن!';sfx('reward');if(cur==='pets')petsUI()},3300);if(b===3||b===5){const L=Object.entries(p.ate).sort((x,y)=>y[1]-x[1]).map(q=>I2P[q[0]]),n=[...L,...IDS].find(q=>!p.parts.includes(q));if(n){p.parts.push(n);if(!p.sk)p.sk=n;else(p.sx??=[]).push(n);m=`نبت له ${FOODS[n].part}! صار ${PSK[n]} أيضًا.`}p.ate={}}}return m};
