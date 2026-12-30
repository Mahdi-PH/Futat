/* فُتات — سلسلة الموائد: لكل مائدة اسم وقانون و8 امتحانات و3 ذكريات. أرقام التوازن في TBL */
const TBL={cap:5,need:11,coldUp:11,coldFar:17,coldR:5,hit:12,fire:20,k50:.75,k100:.60};
const TNAME=['','المائدة الكبرى','مائدة الغائبين','مائدة الشتاء','المائدة المفتوحة'];
const LAW={away:['الكرسي الغائب','كل جولة يغيب ضيف، وتغيب معه هديته.'],cold:['البرد','يشتد ما دمت لا تضرب، فتبطؤ تعويذاتك. القتال القريب يدفئك.'],...MODS};
/* المائدة الحالية: بعد العشاء الأخير تبقى المائدة المكتملة حتى تفرش غيرها */
const tbN=()=>CF.end&&CF.t?CF.t:CF.t+1,tName=n=>TNAME[Math.min(4,n)],tBon=()=>Math.min(TBL.cap,CF.t);
/* الأسبوع يبدأ يوم السبت، والقرعة نفسها للجميع */
const weekN=()=>Math.floor((dayN()-2)/7),WLAW=['away','cold','big','rich','fast','elite','glass'];
const weekLaw=(w=weekN())=>shuf(WLAW,rngOf(Math.floor(w/WLAW.length)*131+7))[((w%WLAW.length)+WLAW.length)%WLAW.length];
const tLaw=(n=tbN())=>n<2?null:n===2?'away':n===3?'cold':weekLaw();
const T2=[['b1','وقع خطوات','راوغ 12 مرة في آخر لحظة، في جولة واحدة.','qi-4'],['b2','طبق لشخصين','اضرب مع رفيقك 15 مرة في جولة واحدة.','p-hero'],['b3','بلا بقايا','اقطع كل أجزاء وحش عليه 3 أجزاء أو أكثر.','v-cut'],['b4','جيب مغلق','اربح جولة دون أن تشتري شيئًا من الدكان.','qi-6'],['b5','طعم واحد','اربح جولة بتعويذة واحدة فقط من تعويذاتك.','s-salt'],['b6','باب موارب','أكمل 5 أهداف ساحة في جولة واحدة.','v-eat'],['b7','قبل أن يبرد','اهزم وحش العالم الخامس في أقل من 60 ثانية.','v-broth'],['b8','عدت من أجلك','اربح الجولة التي تلي خسارة.','qi-0']];
const T3=[['c1','أنفاس بيضاء','جمّد 60 عدوًا في جولة واحدة.','s-ice'],['c2','لا ترتجف','في البرد: اهزم زعيمًا صغيرًا قبل أن يبلغ بردك 50.','qi-7'],['c3','نار قريبة','أصب وحشًا واحدًا بسلاحك 60 مرة في المواجهة.','fl-2'],['c4','معطف ثقيل','اربح جولة فوق 5 جمرات أو أكثر.','v-apron'],['c5','بلا قيلولة','اربح جولة دون أن تدخل الاستراحة.','x-steel'],['c6','يد غريبة','اربح جولة بسلاح غير الشوكة.','g-spoon'],['c7','ذوبان','اصنع خلطة «انفجار البخار» 25 مرة في جولة.','s-steam'],['c8','وصفة المعلّم','اهزم وحش العالم الخامس وعليه 4 أجزاء أو أكثر.','qi-3']];
const TSET=[null,TRIALS.slice(),T2,T3];TRIALS.push(...T2,...T3);const tOf=id=>TSET.findIndex(L=>L&&L.some(t=>t[0]===id));
/* امتحانات الأسبوع في المائدة المفتوحة: 8 من 24، ولا يُسحب ما يمنعه قانون الأسبوع */
SAVE.twn??=0;SAVE.tw??={w:0,got:[]};
const weekSet=()=>{const w=weekN(),l=weekLaw();if(SAVE.tw.w!==w)SAVE.tw={w,got:[]};return shuf(TRIALS.filter(t=>t[0]!=='c2'||l==='cold'),rngOf(w*97+5)).slice(0,8)};
const exSet=n=>n>3?weekSet():TSET[n],exOk=(id,n)=>n>3?SAVE.tw.got.includes(id):SAVE.tr.includes(id);
/* ---------- العدّادات داخل الجولة ---------- */
const tally=()=>run.x??={pd:0,duo:0,buy:0,sp:[],gl:0,fz:0,sc:0,rest:0},inR=()=>run.kind==='normal'||run.kind==='daily';
const upX=(k,n,id)=>{if(inR()&&++tally()[k]>=n)trial(id)};
const lawIn=o=>{run.law=run.kind==='normal'?tLaw():null;run.x={pd:0,duo:0,buy:0,sp:[],gl:0,fz:0,sc:0,rest:0,ok:1};run.abs=undefined;if(!run.law||o.cur)return;if(MODS[run.law])run.mod=run.law;
 if(run.law==='away'){const L=pool().filter(i=>i!==3);if(L.length){run.abs=L[Math.random()*L.length|0];say_(`${GUEST[run.abs].n} لم يأتِ الليلة`)}}else say_(run.law==='cold'?'برد الليلة: اضرب لتدفأ':LAW[run.law][0])};
const winX=()=>{const x=tally();if(run.kind!=='normal')return;if(SAVE.lose>0)trial('b8');if((run.heat||0)>=5)trial('c4');if((run.wpn||'fork')!=='fork')trial('c6');if(!x.ok)return;if(!x.buy)trial('b4');if(!x.rest)trial('c5');if(x.sp.length===1&&run.mod!=='onlyfork')trial('b5')};
/* f: حال الوحش لحظة دخوله، st: عالمه */
const beastX=(f,st)=>{if(f.n>=3&&f.cut>=f.n)trial('b3');if((f.h||0)>=60)trial('c3');if(run.kind==='normal'&&st===4){if(stat.t-f.t<60)trial('b7');if(f.n>=4)trial('c8')}};
/* ---------- مقياس البرد ---------- */
const coldK=()=>run.law!=='cold'?1:P.cold>=100?TBL.k100:P.cold>=50?TBL.k50:1,warm=n=>{if(run.law==='cold')P.cold=Math.max(0,(P.cold||0)-n)};
const stepCold=dt=>{if(run.law!=='cold')return;if(targets().length){const a=P.cold||0;P.cold=Math.min(100,a+(near(P,TBL.coldR).length?TBL.coldUp:TBL.coldFar)*dt);if(a<50&&P.cold>=50)toast('أصابعك تتجمد. اقترب واضرب',1.8)}P.cmx=Math.max(P.cmx||0,P.cold||0)};
const coldUI=()=>{const on=run.law==='cold',v=on?P.cold||0:0;$('cring').hidden=!on;if(on)$('cring').style.setProperty('--c',(v/100).toFixed(2));$('frost').style.opacity=v<50?0:Math.min(1,.45+(v-50)/90)};
/* ---------- لون قبعة صاحب المائدة: لون جديد لكل مائدة بعد الخامسة ---------- */
const TCOL=[[1.0,.52,.12],[.12,.78,.42],[.20,.45,1.15],[1.05,.20,.55],[.62,.30,1.1],[.15,.85,.90]],TCN=['النار','النعناع','الليل','التوت','الخزامى','البحر'],THUE=[0,105,195,300,245,150],tcMax=()=>Math.min(TCOL.length-1,Math.max(0,CF.t-TBL.cap)),tcN=()=>Math.min(SAVE.tc||0,tcMax());
Object.defineProperty(HATS.table,'c',{get:()=>TCOL[tcN()]});
