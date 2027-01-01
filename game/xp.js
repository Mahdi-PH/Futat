/* فُتات — دفتر الطاهي: خبرة ومستوى، بطاقات نكهات، وإتقان للسلاح والتعويذة. كل أرقام التوازن هنا.
   SAVE.xp: t مجموع الخبرة، f بطاقات كل نكهة، w/s إتقان السلاح/التعويذة، ll آخر مستوى أُعلن، r آخر مستوى أُخذت جائزته، no لا تسأل عنه الآن، z قرعة البطاقات */
const XPT={base:150,grow:.08,/* كل مستوى يحتاج 8% أكثر من الذي قبله */max:50,cards:40,kill:2,elite:8,mini:30,part:12,beast:40,arena:12,pd:3,pdMax:12,feast:5,goal:15,dish:25,trial:60,guest:70,win:120,run:30,/* خبرة أول درجة في النار الهادئة نصف، ثم +5 نقاط مئوية ثابتة مع كل درجة حتى آخر العالية */g0:.50,gs:.05,deg:80,fire:.02,pet:220,spoon:5};
const XCUM=[0,0];for(let l=1;l<XPT.max;l++)XCUM.push(XCUM[l]+Math.round(XPT.base*(1+XPT.grow)**(l-1)/5)*5);
const lvAt=t=>{let l=1;while(l<XPT.max&&t>=XCUM[l+1])l++;return l},MCUM=[0,60,150,280,450,660,920,1230,1600,2050],mlOf=x=>{let l=1;while(l<10&&(x||0)>=MCUM[l])l++;return l};
/* من الجدول السابق إلى هذا: يبقى مستواك، ومقدار ما قطعته منه */
const xpMig=x=>{if(!x||x.k===2)return x;const O=[0,0];for(let l=1;l<XPT.max;l++)O.push(O[l]+Math.round((60+22*l**1.25)/10)*10);let l=1;while(l<XPT.max&&x.t>=O[l+1])l++;x.t=l>=XPT.max?XCUM[l]:Math.min(XCUM[l+1]-1,Math.round((XCUM[l]+(x.t-O[l])/(O[l+1]-O[l])*(XCUM[l+1]-XCUM[l]))*100)/100);x.k=2;x.q??=[];return x};
/* تقدمك القديم لا يضيع: يتحول إلى خبرة مرة واحدة */
const xpNew=()=>({t:0,f:{h:0,s:0,l:0,w:0},w:{},s:{},ll:1,r:1,no:0,z:1,hi:0,k:2,q:[]});
const xpInit=s=>{const q=s.st||{},c=s.cafe||{},x=xpNew();if(!q.runs)return x;const t=(q.kills||0)*2+(q.wins||0)*300+(s.tr||[]).length*60+(s.un||[]).length*80+((c.done||[]).length+(c.t||0)*13)*70+q.runs*40;x.t=Math.min(XCUM[15],Math.round(t));x.ll=x.r=lvAt(x.t);x.hi=x.ll>1?1:0;x.z=1+(q.runs*37+(q.kills||0))%997;const m=Math.min(280,q.runs*18);x.w[s.wpn||'fork']=m;for(const k of s.load||[])x.s[k]=m>>1;return x};
SAVE.xp??=xpInit(SAVE);xpMig(SAVE.xp);
const XL=()=>lvAt(SAVE.xp.t),xCards=()=>Object.values(SAVE.xp.f).reduce((a,b)=>a+b,0),picks=()=>Math.max(0,Math.min(XPT.cards,XL()-1)-xCards());
/* تذكرة ذهبية كل خمسة مستويات */
const xSpoons=()=>XL()/XPT.spoon|0;
const RANK=['متدرّب','طبّاخ','شيف','كبير الطهاة','أسطورة المائدة'],rankOf=l=>Math.min(4,l/10|0);
/* ---------- النكهات: كل نكهة 10 بطاقات في 5 خانات، والخامسة والعاشرة قدرة خاصة ---------- */
const FM=[2,2,1,4,1],FO=[0,2,4,5,9],FLK=['h','s','l','w'];
const FLV={
 h:{n:'حار',w:'ضرر ونار',c:'#ff6a3c',N:[['يد ثقيلة','v-edge',v=>`سلاحك أقوى بـ${3*v}%`],['نار عنيدة','fl-2',v=>`الحرق أقوى بـ${30*v}%`],['شرارة','q-lit',()=>'كل رابع ضربة تشعل من تصيبه'],['يحب الغضب','i-beast',v=>`+${2*v}% ضرر على الوحش الغاضب`],['نار تنتقل','fl-3',()=>'من يسقط محترقًا ينفجر فيمن حوله']]},
 s:{n:'مالح',w:'دفاع وصحة',c:'#6db4ff',N:[['جسم صلب','s-broth',v=>`صحتك القصوى +${5*v}`],['رشّة تحميك','x-steel',v=>`يصلك ضرر أقل بـ${3*v}%`],['قشرة ملح','s-lid',()=>'تبدأ كل ساحة بدرع 12'],['راوغ وتنفّس','t-mint',v=>`المراوغة في وقتها تشفيك ${v}`],['آخر من يسقط','lid',()=>'درع 30 حين تقل صحتك عن الربع، مرة في الساحة']]},
 l:{n:'حامض',w:'سرعة وتعويذات',c:'#ffd83c',N:[['قدم خفيفة','qi-4',v=>`حركتك أسرع بـ${3*v}%`],['عصرة سريعة','s-salt',v=>`تعويذاتك تعود أبكر بـ${4*v}%`],['رشفة ثانية','q-1',()=>'تعويذة من كل سبع تعود فورًا تقريبًا'],['راوغ أكثر','t-lemon',v=>`المراوغة تعود أبكر بـ${4*v}%`],['لسعة حامض','s-bolt',()=>'كل تعويذة تلسع أقرب عدو ببرق']]},
 w:{n:'حلو',w:'شفاء ورفيق',c:'#ffa63c',N:[['لقمة طيبة','v-broth',v=>`كل شفاء أكبر بـ${8*v}%`],['رفيق مدلّل','qi-2',v=>`رفيقك أقوى بـ${8*v}%`],['حلوى النصر','t-honey',()=>'كل 10 تهزمهم يشفونك 5'],['وليمة أقرب','qi-5',v=>`الوليمة تمتلئ أسرع بـ${3*v}%`],['قلبان','p-hero',()=>'قدرة رفيقك تشفيك 5، وإن كنت وحدك +6 بعد كل ساحة']]}};
const fvAt=(k,i,n=SAVE.xp.f[k])=>clamp(n-FO[i],0,FM[i]),fNode=n=>{let i=0;while(i<4&&n>=FO[i+1])i++;return i};
/* قوة خانة داخل القتال. نزال الأصدقاء عادل: بلا بطاقات */
const xf=(k,i)=>run.kind==='duel'?0:fvAt(k,i);
/* ثلاث من أربع: النكهة الغائبة تدور، فلا تغيب مرتين متتاليتين، ولا تتبدل بإعادة الفتح */
const xOffer=()=>{const X=SAVE.xp,n=xCards(),ex=shuf(FLK,rngOf(X.z*131+(n>>2)))[n&3],ok=FLK.filter(k=>X.f[k]<10),L=ok.length>3?ok.filter(k=>k!==ex):ok;return L};
const xTake=k=>{const X=SAVE.xp;if(!picks()||X.f[k]>=10)return null;const i=fNode(X.f[k]);X.f[k]++;if(k==='s'&&i===0&&mode!=='menu'&&mode!=='end'&&P.hp>0&&run.kind!=='duel'){P.max+=5;P.hp+=5}save();return i};

/* ---------- كسب الخبرة ---------- */
const xpDeg=(d,h)=>XPT.g0+XPT.gs*ldIx(LAD[d]?d:'mid',h),xpUpP=(d,h)=>Math.round((xpDeg(d,h)/XPT.g0-1)*100);
const xpMul=()=>mode==='menu'?1:xpDeg(run.diff,run.heat)*(1+XPT.fire*FI.lv)*(run.kind==='duel'?.3:1);
let xHud=0,xAdd=0;
const xp=(n,why)=>{const X=SAVE.xp;if(X.t>=XCUM[XPT.max])return 0;n*=xpMul();X.t=Math.min(XCUM[XPT.max],Math.round((X.t+n)*100)/100);if(mode!=='menu'){run.xg=(run.xg||0)+n;(run.xb??={})[why]=(run.xb[why]||0)+n;xAdd+=n;xHud=1.1}else{xChip(n);xSoon()}
 if(XL()>X.ll&&mode==='play'&&cur==='play')xpUp();return n};
/* جوائز المستويات: تذكرة كل خمسة، وصندوق مكونات بعد الثاني والأربعين */
const xpPay=()=>{const X=SAVE.xp,l=XL(),o={sp:0,ing:0};for(let i=X.r+1;i<=l;i++){if(i%XPT.spoon===0){o.sp++;if(mode!=='menu')(run.sps??=[]).push('المستوى '+i)}if(i>XPT.cards+1){o.ing+=12;addIng(12);addIng(1,'gem')}}X.r=Math.max(X.r,l);return o};
/* الصعود أثناء القتال: لا يوقف اللعب */
const xpUp=()=>{const X=SAVE.xp,l=XL();X.ll=l;const o=xpPay();save();heal(10,true);const e=$('lvb');e.querySelector('u').textContent=l;e.querySelector('b').textContent=rankOf(l)>rankOf(l-1)?RANK[rankOf(l)]+'!':'ارتقيت!';e.querySelector('p').textContent=o.sp?'ربحت تذكرة ذهبية':picks()?picks()>1?`${picks()} بطاقات تنتظرك`:'بطاقة نكهة تنتظرك':'';e.hidden=false;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(xpUp.t);xpUp.t=setTimeout(()=>{e.hidden=true},2700);
 sfx('braam',{v:.5,r:1.35});sfx('win',{v:.75,r:1.12});sfx('shing',{v:.8,w:.12});duck(.45,1.1);buzz(60);xGlow()};
const xGlow=()=>{const c=VGL;vRune(0,0,2.6,c,1.3,P);vWave(P.x,P.z,5.5,c,.7);vWave(P.x,P.z,3.4,[2.9,2.2,.9],.5);vStar(P.x,1.6,P.z,2.8,[2.9,2.0,.6],.32);vTwk(P.x,.6,P.z,22,c,1.8,1.4);for(let i=0;i<12;i++){const a=i/12*TAU;vx_({k:1,x:P.x+Math.sin(a)*1.3,y:.2,z:P.z+Math.cos(a)*1.3,vx:0,vy:7+i%3,vz:0,dr:1.6,l:.8,s:.07,s1:.012,c,st:.09,dl:i*.02})}lite_(P.x,2,P.z,[9,6,1.6],11,.9);for(const t of near(P,4.5))if(t!==B&&!t.mb){const a=ang(P,t);t.kx=(t.kx||0)+Math.sin(a)*9;t.kz=(t.kz||0)+Math.cos(a)*9}};

/* ---------- الإتقان: مستوى لكل سلاح وتعويذة، يرتفع بالاستعمال ---------- */
const mW=k=>mlOf(SAVE.xp.w[k]),mS=k=>mlOf(SAVE.xp.s[k]);
const mGain=(o,k,n,name,five)=>{if(mode==='menu'||run.kind==='duel')return;const a=mlOf(o[k]);if(a>=10)return;o[k]=Math.round(((o[k]||0)+n)*100)/100;const b=mlOf(o[k]);if(b>a){save();toast(b===5?`${name}: ${five}`:b===10?`${name} صار ذهبيًا!`:`إتقان ${name}: ${b}`,b===5?2.8:1.8);sfx(b%5?'ready':'reward',{v:.9});if(b%5===0)xGlow()}};
/* ما يتغير عند الإتقان 5 */
const W5={fork:'كل ثالث ضربة ترسل موجة',spoon:'الضربة القوية تهز الأرض حولها',sticks:'الضربة الحرجة تتبعها ثانية',pan:'الضربة القوية تدوّخ الجنود',pin:'الدورة تسحب من حولك إليك'},
 S5={fire:'ثلاث كرات بدل واحدة',bolt:'البرق يقفز بين سبعة',rain:'إحدى عشرة زيتونة',beam:'الشعاع يدوم ثانيتين',ice:'موجة أوسع وتجميد أطول',storm:'الإعصار يدوم سبع ثوانٍ',salt:'البطء يدوم ست ثوانٍ',lid:'ينفجر الغطاء حين ينتهي',broth:'يعيد 40 بدل 30',steam:'البخار يلسع حيث تصل أيضًا',knives:'ست سكاكين بدل أربع',ally:'حليفان بدل واحد'};
const mDmg=l=>1+.01*(l-1),GOLD_W=[3.0,1.9,.28],wCol=()=>trOn()||(mW(P.wpn||'fork')>9?GOLD_W:WCOL[P.wpn]||WCOL.fork);
const GOLD_S=[2.9,1.7,.22],spc=k=>mS(k)>9?GOLD_S:SPC_[k];
/* ---------- داخل القتال ---------- */
const wMul=()=>mDmg(mW(P.wpn||'fork'))*(1+.03*xf('h',0)),burnK=()=>1+.3*xf('h',1),rageK=()=>B&&B.ph>1?1+.02*xf('h',3):1,takeK=()=>1-.03*xf('s',1);
const armUp=n=>{P.arm=Math.max(P.arm||0,n);P.armT=Math.max(P.armT||0,60)};
const xArena=()=>{P.xl=0;if(xf('s',2))armUp(12)};
/* بعد أن تُصاب */
const xHurt=()=>{if(!P.xl&&P.hp>0&&P.hp<P.max*.25&&xf('s',4)){P.xl=1;armUp(30);num(P.x,3,P.z,'آخر من يسقط!','a');sfx('lid');vRune(0,0,2,[1.3,1.7,2.6],.8,P)}};
/* قبل الضربة: الشوبك المتقن يسحب من حوله */
const xPre=big=>{if(!big||P.wpn!=='pin'||mW('pin')<5)return;for(const e of foes){const d=dist(P,e);if(d>2.6&&d<5.4&&!e.mb&&e.hp>0){const a=ang(e,P),k=Math.min(d-2.1,2.2);e.x+=Math.sin(a)*k;e.z+=Math.cos(a)*k;vSpark(e.x,.4,e.z,3,GOLD_W,5)}}};
const XW=[];/* موجات الشوكة */
const xSwing=(big,cr,L,h)=>{const w=P.wpn||'fork',W=W_(),m=mW(w);
 if(L.length){mGain(SAVE.xp.w,w,W.cd,W.n,W5[w]);P.xh=(P.xh||0)+1;if(xf('h',2)&&P.xh%4===0){for(const t of L)t.burn=Math.max(t.burn||0,3);const t=L[0];vFire(t.x,.6,t.z,8,{r:.6});sfx('fire',{x:t.x,v:.4,r:1.5})}}
 if(m<5)return;const c=wCol();
 if(w==='fork'&&big){XW.push({x:P.x+Math.sin(P.a)*1.6,z:P.z+Math.cos(P.a)*1.6,a:P.a,t:.42,d:h*.6,hit:new Set(L),c,n:0});sfx('swish',{v:.7,r:1.2})}
 if(w==='spoon'&&big){const x=P.x+Math.sin(P.a)*1.8,z=P.z+Math.cos(P.a)*1.8;crack(x,z,2.4,2.5);vWave(x,z,4.2,c,.5);vSmoke(x,.2,z,6,[.9,.8,.6],{r:1.4,s:.4,s1:1,v:3,a:.4});for(const t of near({x,z},3.4))if(!L.includes(t))strike(t,h*.5,{x,z},false,true,9);sfx('slam',{v:.6,r:.9})}
 if(w==='sticks'&&cr&&L[0]){const t=L[0];setZ(.11,()=>{if(t.hp>0){strike(t,h*.6,P,false,true,3);vHit(t.x,t===B?1.35:.95,t.z,c,{a:ang(P,t),big:1})}})}
 if(w==='pan'&&big)for(const t of L)if(t!==B&&!t.mb){t.s='walk';t.c=Math.max(t.c,1.5);t.slow=Math.max(t.slow||0,1.5);t.dz=1.5;vStar(t.x,2.1,t.z,.8,[2.6,2.0,.6],.35);vTwk(t.x,1.9,t.z,5,VGL,.5,1.2)}};
/* بعد كل تعويذة: تعيد معامل الإتقان، وتطبق نكهة الحامض */
const xCast=s=>{const p=P,T=near(p,13)[0];if(T)mGain(SAVE.xp.s,s.id,SPELLS[s.id].cd*.25,SPELLS[s.id].n,S5[s.id]);if(xf('l',2)&&Math.random()<.143){s.cd=Math.min(s.cd,.6);num(p.x,3.1,p.z,'رشفة ثانية!','c');sfx('ready')}
 if(xf('l',4)&&T)setZ(.12,()=>{const t=T.hp>0?T:near(p,13)[0];if(!t)return;fx.push({k:'arcT',a:{x:p.x,z:p.z},b:{x:t.x,z:t.z},t:.22});strike(t,14*(1+stage*.15),p,true,true);sfx('bolt',{x:t.x,v:.35,r:1.6})})};
/* كل من يسقط */
const xKill=e=>{xp(e.mb==='queen'?XPT.mini*2:e.mb&&e.mb!=='cub'?XPT.mini:e.elite?XPT.elite:XPT.kill,'القتال');
 if(e.burn>0&&xf('h',4)&&!e.xb_){const x=e.x,z=e.z;setZ(.05,()=>{vBoom(x,z,2);for(const t of near({x,z},2.4)){strike(t,20*(1+stage*.2),{x,z},true,true,4);if(t!==B&&!t.mb)t.xb_=1}sfx('blast',{x,v:.6,r:1.2})})}
 if(xf('w',2)&&(P.xk=(P.xk||0)+1)%10===0){heal(5);vTwk(P.x,.8,P.z,8,[2.6,1.4,.3],.8)}};
/* تعويذة أتقنتها تمامًا: غبار ذهبي معها أينما ذهبت */
let xgT=0;const xGild=dt=>{if((xgT-=dt)>0)return;xgT=.06;const g=(x,y,z,r=.4)=>vTwk(x,y,z,1,VGL,r,.7);for(const f of fx){if(f.k==='ball'&&mS('fire')>9)g(f.x,.95,f.z);if(f.k==='storm'&&mS('storm')>9)g(f.x,1.2,f.z,1.8);if(f.k==='olive'&&f.d<=0&&f.x!==undefined&&mS('rain')>9)g(f.x,.6,f.z,.9)}if(P.orb>0&&mS('knives')>9)g(P.x,.9,P.z,2.4);if(P.beam>0&&mS('beam')>9)g(P.x+Math.sin(P.a)*rnd(1,9),1.1,P.z+Math.cos(P.a)*rnd(1,9));if(P.arm>0&&mS('lid')>9)g(P.x,.9,P.z,1.4);for(const a of allies)if(a.g===undefined&&mS('ally')>9)g(a.x,.9,a.z,.5)};
const xpStep=dt=>{if(XW.length)for(let i=XW.length;i--;){const f=XW[i];f.t-=dt;const v=17*dt,sn=Math.sin(f.a),cs=Math.cos(f.a);f.x+=sn*v;f.z+=cs*v;for(const t of near(f,1.5))if(!f.hit.has(t)){f.hit.add(t);strike(t,f.d,f,false,true,5);vHit(t.x,t===B?1.35:.95,t.z,f.c,{a:f.a})}
  if((f.n-=dt)<=0){f.n=.03;const px=cs*1.25,pz=-sn*1.25;for(const s of[-1,1])vx_({k:8,x:f.x+px*s*.95-sn*.5,y:.7,z:f.z+pz*s*.95-cs*.5,d:[px*s*1.15-sn*.55,0,pz*s*1.15-cs*.55],l:.16,s:.30,s1:.05,c:f.c,f:1.3,fd:3,pr:1});vSpark(f.x,.3,f.z,2,f.c,5,{a:f.a+Math.PI,sp:.9})}if(f.t<=0)XW.splice(i,1)}
 xGild(dt);
 /* غطاء متقن ينفجر حين ينتهي */
 if(P.xlid&&!(P.arm>0)){P.xlid=0;area(P.x,P.z,3.4,26,'lid',t=>{if(t!==B&&!t.mb){const a=ang(P,t);t.kx=Math.sin(a)*11;t.kz=Math.cos(a)*11}});vWave(P.x,P.z,4.6,spc('lid'),.5);vPow(P.x,1.1,P.z,1.6,[2.8,1.3,.3],.22);vSpark(P.x,.8,P.z,14,spc('lid'),10);sfx('guard',{r:.7});sfx('blast',{v:.6});shake=Math.max(shake,.2)}};
/* الرفيق يأخذ حصته في نهاية الجولة ويكبر معك */
const xpPet=()=>{const p=SAVE.pets[SAVE.pet];if(!p||petLv(p)>=5||run.kind==='duel')return;p.sh=(p.sh||0)+(run.xg||0);const n=p.sh/XPT.pet|0;if(!n)return;p.sh-=n*XPT.pet;const a=petLv(p);p.xp=(p.xp||0)+n;const m=petUp(p,a);run.xpet=petLv(p)>a?`<strong>${petName(p)} كبر معك</strong><br>${m||''}`:`<strong>${petName(p)} أخذ حصته</strong><br>اقترب من مستواه التالي.`};
/* كل جولة تنتهي بشيء، حتى الخسارة. وأول جولة توصلك إلى المستوى الثاني */
const xpRun=win=>{if(run.kind==='duel'){xp(XPT.run,'الجولة');return}if(stat.t>20)xp(XPT.run,'الجولة');if(win)xp(XPT.win*(run.kind==='daily'?.6:1),'الفوز');const X=SAVE.xp;if(SAVE.ob.n===1&&!SAVE.ob.all&&X.t<XCUM[2]&&stat.t>5){const n=XCUM[2]-X.t;X.t=XCUM[2];run.xg=(run.xg||0)+n;(run.xb??={})['أول جولة']=n}xpPet()};

/* ---------- الواجهة ---------- */
const xFrac=(t=SAVE.xp.t)=>{const l=lvAt(t);return l>=XPT.max?1:(t-XCUM[l])/(XCUM[l+1]-XCUM[l])};
/* شريط صغير تحت الصحة */
let xhT=-1,xhL=0;const xpHud=dt=>{const t=SAVE.xp.t;if(t!==xhT){xhT=t;const l=XL();$('xpb').firstElementChild.style.transform=`scaleX(${xFrac().toFixed(3)})`;if(l!==xhL){xhL=l;$('xpl').textContent=l}if(xAdd>=2){const e=$('xpa');e.textContent='+'+Math.round(xAdd);e.classList.add('on')}}if(xHud>0&&(xHud-=dt)<=0){xAdd=0;$('xpa').classList.remove('on')}};
const xChip=n=>{const e=$('xpt');e.innerHTML=`<img src="ui/x-star.webp" alt=""><b dir="ltr">+${Math.round(n)}</b>`;e.hidden=false;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(xChip.t);xChip.t=setTimeout(()=>e.hidden=true,1900)};
const lvlUI=()=>{const l=XL(),n=picks(),e=$('lvlb');e.innerHTML=`<img src="ui/xb-${rankOf(l)}.webp" alt=""><b>${l}</b><span><s>المستوى ${l}</s><i><u style="width:${xFrac()*100}%"></u></i></span>${n?`<em>${n}</em>`:''}`;e.setAttribute('aria-label',`دفتر الطاهي: المستوى ${l}، ${RANK[rankOf(l)]}${n?`، ${n} بطاقات لم تخترها`:''}`)};
/* ---------- شاشة الدفتر ---------- */
const XBX=[252,430,605.5,782],XBY=[702.5,791,878,967,1057];let xRst=0;
const xbkUI=()=>{const X=SAVE.xp,l=XL(),n=picks(),r=rankOf(l),mx=l>=XPT.max;
 $('xbm').innerHTML=`<img class="a" src="ui/xb-${r}.webp" alt="" style="${(w=>A_(512-w/2,242-w*[1.105,1.116,1.234,1.216,1.303][r]/2,w,0))([186,192,184,184,188][r])};height:auto">`;$('xbl').textContent=l;
 $('xbb').innerHTML=`<i style="width:${xFrac()*100}%"></i><b><span class="fit">${RANK[r]} · ${mx?'المستوى الأخير':`<span dir="ltr">${Math.floor(X.t-XCUM[l])} / ${XCUM[l+1]-XCUM[l]}</span>`}</span></b>`;
 $('xbs').innerHTML=FLK.map((k,b)=>FLV[k].N.map((q,i)=>{const v=fvAt(k,i),m=FM[i],s=m===1,on=v>=m,nx=!on&&fNode(X.f[k])===i;return`<button class="a xs_ ${on?'on':v?'pt':''} ${s?'sp':''} ${nx&&n?'nx':''}" data-f="${k}" data-i="${i}" aria-label="${FLV[k].n}: ${q[0]}، ${v} من ${m}" style="${A_(XBX[b]-46,XBY[i]-46,92,92)};--p:${v/m*100}%;--c:${FLV[k].c}"><img src="ui/${q[1]}.webp" alt=""></button>`}).join('')).join('');
 const ns=(l/XPT.spoon|0)*XPT.spoon+XPT.spoon,nr=r<4?(r+1)*10:0;$('xbt').innerHTML=mx?'<p>بلغت القمة. النار نار، والأسطورة أنت.</p>':`<p data-fw="1"><span class="fit">المستوى ${ns}: تذكرة ذهبية${nr===ns?`، ولقب «${RANK[r+1]}»`:nr?` · ${nr}: لقب «${RANK[r+1]}»`:ns>41?' · وصندوق مكونات':''}</span></p>`;
 const c=xCards();$('xbg').disabled=!n&&!c;$('xbg').innerHTML=`<span class="fit">${n?n===1?'اختر بطاقتك':`اختر بطاقاتك (${n})`:!c?'ارتقِ لتفتح أول بطاقة':xRst?'متأكد؟ اضغط ثانية':'أعد توزيع البطاقات'}</span>`;$('xbg').classList.toggle('q',!n);fitAll('s-xbk')};
$('xbg').onclick=()=>{if(picks()){sfx('tap');xoOpen([{t:'pick'}],()=>cur==='xbk'&&xbkUI());return}if(!xRst){xRst=1;sfx('no',{v:.5});xbkUI();clearTimeout(xbkUI.t);xbkUI.t=setTimeout(()=>{xRst=0;if(cur==='xbk')xbkUI()},2800);return}xRst=0;if(SAVE.cur){sfx('no');bub('جولتك المحفوظة تلعب ببطاقاتك الآن. أكملها أولًا');xbkUI();return}for(const k of FLK)SAVE.xp.f[k]=0;SAVE.xp.z=1+(SAVE.xp.z*7+13)%9973;save();sfx('swish');sfx('shing',{w:.1});xbkUI()};
$('xbs').onclick=e=>{const b=e.target.closest('button');if(!b)return;sfx('tap');xoOpen([{t:'info',k:b.dataset.f,i:+b.dataset.i}])};
/* ---------- لوحة الاحتفال والاختيار ---------- */
let XO=null,xsel=null;
const xoOpen=(L,end)=>{if(!L.length){end&&end();return}XO={L,i:0,end};$('xo').hidden=false;xoDraw()};
const xoNext=()=>{if(!XO)return;const s=XO.L[XO.i];if(s.t==='pick'&&picks()>0&&!s.stop){xoDraw(1);return}if(++XO.i>=XO.L.length){const f=XO.end;XO=null;$('xo').hidden=true;f&&f();return}xoDraw()};
const crd=(k,x,y,w,cl='',nm=FLV[k].n,at='')=>`<button class="a xcd ${cl}" ${at} style="${A_(x,y,w,w*1.645)}"><img src="ui/xc-${k}.webp" alt=""><b><span class="fit">${nm}</span></b></button>`,pips=k=>`<i class="pp">${Array.from({length:10},(_,i)=>`<u class="${i<SAVE.xp.f[k]?'on':''} ${i===4||i===9?'st':''}"></u>`).join('')}</i>`;
const xoDraw=again=>{const s=XO.L[XO.i],l=XL(),e=$('xos');xsel=null;$('xo').dataset.t=s.t;$('xo').classList.toggle('ag',!!again);const LS=wideNow();/* الوضع الأفقي: ترتيب جانبي بمقياس أكبر */if(LS){e.style.setProperty('--s',innerHeight/1010+'px');e.style.top=0}else{e.style.removeProperty('--s');e.style.top=''}const Q=(a,b)=>A_(...(LS?b:a));
 const rays='<i class="a ray" style="--x:-88;--y:-300;--w:1200;--h:1200"></i>';
 if(s.t==='pick'){const L=xOffer(),n=picks();
  e.innerHTML=`${rays}<div class="a md_x" style="${Q([340,10,344,365],[-250,280,360,382])}"><img src="ui/x-medal.webp" alt=""><b>${l}</b></div><div class="a rbn" style="${Q([222,292,580,269],[262,-6,500,232])}"><img src="ui/x-ribbon.webp" alt=""><b><span class="fit">${s.up&&!again?'ارتقيت!':'بطاقة نكهة'}</span></b></div><p class="a xsb" style="${Q([80,548,864,96],[60,212,904,64])}">${s.sp&&!again?'<strong>ومعها تذكرة ذهبية تفتح كرسيًا</strong>':n>1?`اختر واحدة. بقي لك ${n}`:'اختر واحدة، وتبقى معك دائمًا'}</p>${L.map((k,j)=>crd(k,(LS?[[392],[260,524],[132,392,652]]:[[352],[212,532],[88,381,674]])[L.length-1][L.length-1-j],LS?296:656,LS?240:L.length<2?320:262,'pk_ d'+j,FLV[k].n,`data-k="${k}" aria-label="${FLV[k].n}: ${FLV[k].w}"`)).join('')}<div class="a xin" id="xin" style="${Q([92,1140,840,196],[92,706,840,170])}"></div><button class="a xgo" id="xok" disabled style="${Q([222,1352,580,122],[262,884,500,112])}"><span class="fit">اختر نكهة</span></button><button class="a xlt" id="xlt" style="${Q([362,1478,300,56],[1000,900,300,80])}">لاحقًا</button>`;
  $('xin').innerHTML=L.map(k=>`<div style="--c:${FLV[k].c}"><b>${FLV[k].n}</b><span>${FLV[k].w}</span></div>`).join('');$('xin').className='a xin tri n'+L.length;sfx(again?'swish':'shing',{v:.7})}
 else if(s.t==='info'){const q=FLV[s.k].N[s.i],v=fvAt(s.k,s.i),m=FM[s.i],T=v?q[2](v):q[2](1);
  e.innerHTML=`${rays}${LS?crd(s.k,20,150,420,'big',q[0]):crd(s.k,322,250,380,'big',q[0])}<div class="a xin one" style="${Q([112,900,800,276],[490,250,700,300])};--c:${FLV[s.k].c}"><h3>${m===1?'★ قدرة خاصة':v>=m?'مكتملة':`${v} من ${m}`}</h3><p>${v?T+'.':(m===1?'':'أول بطاقة: ')+T+'.'}</p><small>${v>=m?'معك في كل جولة.':v?`البطاقة القادمة: ${q[2](v+1)}.`:SAVE.xp.f[s.k]>=FO[s.i]?'هي التالية في هذه النكهة.':`تصلها بعد ${FO[s.i]-SAVE.xp.f[s.k]} من بطاقات «${FLV[s.k].n}».`}</small></div><button class="a xgo" id="xcl" style="${Q([262,1206,500,112],[590,610,500,112])}"><span class="fit">رجوع</span></button>`}
 else{const r=s.r??rankOf(l);e.innerHTML=`${rays}<img class="a bdg" src="ui/xb-${r}.webp" alt="" style="${Q([282,170,460,0],[-40,200,460,0])};height:auto"><div class="a rbn" style="${Q([152,730,720,333],[480,130,720,333])}"><img src="ui/x-ribbon.webp" alt=""><b><span class="fit">${s.n}</span></b></div><div class="a xin one" style="${Q([112,1040,800,210],[480,470,720,220])};--c:#ffd34a"><p>${s.x}</p></div><button class="a xgo" id="xnx" style="${Q([222,1290,580,122],[550,740,580,122])}"><span class="fit">${s.b||'أكمل'}</span></button>`;sfx('braam',{v:.6});sfx('win',{w:.12});sfx('fireB',{v:.5,w:.05})}
 for(const x of $('xo').querySelectorAll('.cf2'))x.remove();if(s.t!=='info'&&!again&&!calm.matches)for(let i=0;i<16;i++){const c=document.createElement('i');c.className='cf2';c.style.cssText=`left:${50+rnd(-6,6)}%;--dx:${rnd(-46,46)}vw;--dy:${rnd(-30,60)}vh;background:${['#ffc93a','#ffe9a0','#ff7a2a','#b26bff','#ff5fae'][i%5]};animation-delay:${rnd(.12,.3)}s`;$('xo').append(c)}fitAll('xo')};
$('xo').onclick=e=>{const b=e.target.closest('button');if(!XO)return;if(!b){if(XO.L[XO.i].t==='info'){sfx('back');xoNext()}return}
 if(b.dataset.k&&!$('xo').classList.contains('tk_')){const k=xsel=b.dataset.k,i=fNode(SAVE.xp.f[k]),q=FLV[k].N[i],v=fvAt(k,i)+1;for(const c of $('xos').querySelectorAll('.pk_'))c.classList.toggle('on',c===b),c.classList.toggle('off',c!==b);
  $('xin').className='a xin one';$('xin').style.setProperty('--c',FLV[k].c);$('xin').innerHTML=`<h3><img src="ui/${q[1]}.webp" alt="">${FM[i]===1?'★ ':''}${q[0]}</h3><p>${q[2](v)}.</p>${pips(k)}`;$('xok').disabled=false;$('xok').innerHTML='<span class="fit">خذها</span>';sfx('take',{r:{h:1,s:.85,l:1.2,w:1.08}[k]});fitAll('xo');return}
 if(b.id==='xok'&&xsel&&!b.disabled){b.disabled=true;const i=xTake(xsel);if(i===null)return;$('xo').classList.add('tk_');$('xos').querySelector('.pk_.on')?.classList.add('go_');sfx('equip');sfx({h:'fireB',s:'guard',l:'bolt',w:'heal'}[xsel],{v:.8});sfx('shing',{w:.08});buzz(35);const o=XO;setTimeout(()=>{$('xo').classList.remove('tk_');if(XO===o)xoNext()},620);return}
 if(b.id==='xlt'){SAVE.xp.no=XL();save();sfx('back');XO.L[XO.i].stop=1;xoNext();return}
 if(b.id==='xcl'||b.id==='xnx'){sfx('tap');const s=XO.L[XO.i];if(s.go){XO=null;$('xo').hidden=true;go(s.go);return}xoNext()}};
addEventListener('resize',()=>XO&&!$('xo').classList.contains('tk_')&&xoDraw(1));
/* ما يستحق الاحتفال بين مستويين، ثم البطاقة */
const xoScenes=(a,b,o={})=>{const L=[];if(rankOf(b)>rankOf(a))L.push({t:'rank',r:rankOf(b),n:RANK[rankOf(b)],x:`لقب جديد عند المستوى ${rankOf(b)*10}.${o.sp?' ومعه تذكرة ذهبية تفتح كرسيًا.':''}`,b:'رائع!'});if(o.ing)L.push({t:'gift',n:`المستوى ${b}`,x:`صندوق مكونات: +${o.ing}، ومعه جوهرة زعيم.`,b:'خذها'});if(picks()>0)L.push({t:'pick',up:1,sp:o.sp&&!L.length});return L};
/* بين الساحات */
const xpAsk=()=>{if(window.noQ||!picks()||SAVE.xp.no===XL()||XO)return;setTimeout(()=>{if(cur==='map'&&!XO&&picks())xoOpen([{t:'pick',up:1}],()=>{ui();save()})},420)};
/* في القائمة: ترحيب بالدفتر أول مرة، أو مستوى وصلته خارج القتال */
const xSoon=()=>{if(window.noQ)return;clearTimeout(xSoon.t);xSoon.t=setTimeout(xpMenu,1500)};
const xpMenu=()=>{const X=SAVE.xp;if(window.noQ||XO||mode!=='menu'||!['menu','cafe','quest','duel'].includes(cur)||!$('obc').hidden||!$('fcard').hidden)return;const l=XL();
 if(X.hi){X.hi=0;X.ll=l;save();xoOpen([{t:'gift',n:'دفتر الطاهي',x:`جولاتك السابقة لم تضع. تبدأ من المستوى ${l}، ومعك ${picks()} بطاقات نكهات تختارها.${xSpoons()?xSpoons()>1?xSpoons()>2?` وربحت ${xSpoons()} تذاكر ذهبية.`:' وربحت تذكرتين ذهبيتين.':' وربحت تذكرة ذهبية.':''}`,b:'افتح الدفتر',go:'xbk'}]);return}
 if(l>X.ll){const a=X.ll;X.ll=l;const o=xpPay();save();xoOpen(xoScenes(a,l,o),()=>{if(cur==='menu')menuUI();if(cur==='cafe')cafeUI();if(cur==='quest')questUI();if(cur==='duel')duelUI()})}};
/* ---------- نهاية الجولة: الشريط يمتلئ أمامك ---------- */
const xpEnd=()=>{const X=SAVE.xp,g=run.xg||0,t1=X.t,t0=Math.max(0,t1-g),a=X.ll,e=$('xpe'),fl=e.querySelector('i'),bd=$('xpr');const o=xpPay();X.ll=XL();save();let last=lvAt(t0);
 const put_=t=>{const l=lvAt(t);fl.style.width=xFrac(t)*100+'%';e.querySelector('u').textContent=l;e.querySelector('b').textContent=l>=XPT.max?'المستوى الأخير':`+${Math.round(t-t0)} خبرة`;return l};bd.src=`ui/xb-${rankOf(last)}.webp`;put_(t0);cancelAnimationFrame(xpEnd.r);clearTimeout(xpEnd.t);
 const T=calm.matches||g<1?1:clamp(700+g*3,900,2400),d0=performance.now()+650;let tk=0;const f=n=>{if(cur!=='end')return;const u=clamp((n-d0)/T,0,1),k=1-(1-u)**2.2,l=put_(t0+(t1-t0)*k);if(u>0&&u<1&&n>tk){tk=n+70;sfx('spark',{v:.22,r:.9+u*.8})}
  if(l>last){last=l;bd.src=`ui/xb-${rankOf(l)}.webp`;e.classList.remove('up');void e.offsetWidth;e.classList.add('up');sfx('reward',{r:1.05});sfx('shing',{v:.7})}if(u<1)xpEnd.r=requestAnimationFrame(f);else if(!window.noQ){const L=xoScenes(Math.min(a,lvAt(t0)),X.ll,o);if(X.no===X.ll&&L.every(s=>s.t==='pick'))return;if(L.length)xpEnd.t=setTimeout(()=>cur==='end'&&!XO&&xoOpen(L),450)}};xpEnd.r=requestAnimationFrame(f)};
/* تفصيل الخبرة في بطاقات النهاية */
const xpNote=()=>{const L=Object.entries(run.xb||{}).filter(q=>q[1]>=1).sort((a,b)=>b[1]-a[1]).slice(0,4);return L.length?`<strong>من أين جاءت خبرتك</strong><br>${L.map(([k,v])=>`${k} ${Math.round(v)}`).join(' · ')}`:''};
/* سطر الإتقان في شاشتي السلاح والتعويذات */
const mBar=(o,k)=>{const x=o[k]||0,l=mlOf(x);return{l,p:l>9?100:(x-MCUM[l-1])/(MCUM[l]-MCUM[l-1])*100}},mTxt=(l,five)=>`${l>=5?'✓':'عند 5:'} ${five}. ${l>9?'✓ مظهر ذهبي.':'وعند 10 مظهر ذهبي.'}`;
let mSeeW=0,mSeeS=0;
