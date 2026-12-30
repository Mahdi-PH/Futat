/* فُتات — الرفيق: طبع وشكل من قراراتك، وهجمة مشتركة لكل نوع، وكرسي على المائدة حين يكبر */
/* ---------- الطبع: يُكتب لحظة ترويضه من طريقة لعبك في تلك الجولة ---------- */
const TRAIT={fierce:{n:'شرس',t:'يعضّ أسرع بالثلث',w:'لأنك هزمته على نار شديدة'},loyal:{n:'وفيّ',t:'يشفيك 20 إن قاربت السقوط',w:'لأنك فزت وأنت على آخر نَفَس'},glutton:{n:'أكول',t:'عضّته أقوى بالربع',w:'لأنك تركت له كل ما أكله'},calm:{n:'هادئ',t:'قدراته تعود أسرع بالربع',w:'لأنك قطعت منه ما أطعمته'}};
const trOf=p=>TRAIT[p&&p.tr]?p.tr:'calm';
const raise_=()=>{const L=Object.keys(fed),c=L.filter(k=>!(fed[k]>0)).length;return{tr:P.hp<=P.max*.3?'loyal':run.diff==='hard'||(run.heat||0)>=3?'fierce':c<2?'glutton':'calm',r:{d:run.diff,h:run.heat||0,c}}};
const grown=()=>SAVE.pets.filter(p=>petLv(p)>=5);
/* ---------- صورته في الواجهات: ما أكله ظاهر على جسمه. المواضع نسب من صورة الوحش الصغير ---------- */
const WEAR={chili:[2,34,24,30],mint:[-9,16,29,-16],lemon:[79,-9,25,14],nut:[80,40,26,8],coffee:[-10,50,26,-10],raisin:[43,50,16,0],honey:[79,72,26,0]};
const petWear=p=>{const S=p.sk;return[...new Set([S,...p.parts])].filter(Boolean).map(k=>{const m=k===S,[x,y,w,a]=m?(k==='chili'?[32,-8,27,0]:p.bk==='crab'?[46,-3,26,0]:[31,-12,28,0]):WEAR[k];return`<img class="wr_" src="ui/${k==='chili'?'p-chili':'t-'+k}.webp" alt="" style="left:${x}%;top:${y}%;width:${w}%;transform:rotate(${a}deg)">`}).join('')};
const petPic=(p,st='')=>`<span class="pp_" style="--pc:${p.sk?col(FOODS[p.sk].c):'#b26bff'};${st}"><img class="pb_" src="ui/${PIMG(p)}.webp" alt="">${petWear(p)}</span>`;
/* ---------- الهجمة المشتركة ---------- */
const DUO={chili:{n:'نفَس واحد',t:'تنفخان معًا، فيحترق كل من أمامكما'},mint:{n:'عاصفة الثلج',t:'يتجمد كل من حولكما، ثم ينكسر'},nut:{n:'القشرة المتدحرجة',t:'يدور حولك كالكرة، ويغلّفك بدرع'},coffee:{n:'ضربة المقص',t:'تعبران الهدف معًا ثلاث مرات'},lemon:{n:'رعد التوأمين',t:'ثماني صواعق على من حولكما'},raisin:{n:'مطر الزبيب',t:'يقذف تسع زبيبات متفجرة'},honey:{n:'حضن العسل',t:'يشفيك، ويلصق أعداءك بالأرض'},none:{n:'قفزة الأصدقاء',t:'يقفز على هدفك بكل وزنه'}};
const dk=p=>p&&DUO[p.sk]?p.sk:'none',DC=k=>FOODS[k]?FOODS[k].c.map(v=>.3+v*2.2):[1.6,.7,2.4];
const bond=n=>{if(!pet||pet.duo||mode!=='play')return;const a=P.bd||0;if(a>=100)return;P.bd=Math.min(100,a+n*(grown().length?1.33:1)*(1+.05*(pet.lv-1)));if(P.bd>=100){sfx('ready',{v:1.2,r:.8});if(!SAVE.dts){SAVE.dts=1;save();tips(['زر رفيقك أضاء: اضربا معًا'])}}};
const cone_=(a,R,c)=>targets().filter(t=>dist(P,t)<R+(t===B?1.2*B.sc:.4)&&Math.cos(ang(P,t)-a)>c);
const duo=()=>{if(mode!=='play'||cur!=='play'||!pet||pet.duo)return;if((P.bd||0)<100){sfx('no',{v:.5});return}const T=near(P,14)[0];if(!T){toast('لا أحد أمامكما بعد',1.1);return}
 const k=dk(pet),m=pet.pw*(1+stage*.24),c=DC(k),H=(t,d,kb=0)=>strike(t,d*m,P,'feast',false,kb),alive=()=>T.hp>0?T:near(P,14)[0],LN=(t,d)=>setZ(t,()=>{if(pet)d()});
 P.bd=0;P.inv=Math.max(P.inv,1.5);P.a=ang(P,T);P.cast=.5;pet.duo={k,t:1.35,T:1.35,x:pet.x,z:pet.z};SAVE.cnt.duo=(SAVE.cnt.duo||0)+1;upX('duo',15,'b2');num(P.x,3.6,P.z,DUO[k].n+'!','d');cine({get x(){return(P.x+T.x)/2},get z(){return(P.z+T.z)/2}},.75,.80);slo=Math.max(slo,.16);
 fx.push({k:'lum',x:P.x,z:P.z,r:6,c,t:.4,T:.4});burst(P.x,1.2,P.z,c.map(v=>v/2.5),16,5);sfx('call',{r:1.3});sfx('growl',{r:1.4});duck(.4,.8);buzz(60);
 if(k==='chili')for(let i=0;i<6;i++)LN(.28+i*.12,()=>{const a=P.a+(i%2?.10:-.10);for(const t of cone_(a,8.5,.70)){H(t,15);t.burn=4}for(let j=0;j<(LITE?12:20);j++){const q=a+rnd(-.62,.62),r=rnd(1.2,8);flame(P.x+Math.sin(q)*r,rnd(.4,1.6),P.z+Math.cos(q)*r,2,.75)}fx.push({k:'lum',x:P.x+Math.sin(a)*4,z:P.z+Math.cos(a)*4,r:7,c:[2.6,.8,.1],t:.2,T:.2});sfx('fireB',{v:.7,r:1+i*.05});shake=Math.max(shake,.14)});
 if(k==='mint')for(const[t0,r,d]of[[.32,9,46],[.72,6,44]])LN(t0,()=>{fx.push({k:'nova',x:P.x,z:P.z,t:.55,T:.55,r,c:[.25,1.5,1.7],ice:true});area(P.x,P.z,r,d*m,'feast',t=>t.frz=Math.max(t.frz,t===B?1.2:2.4));crack(P.x,P.z,r*.6,3);sfx('ice',{r:t0>.5?.8:1});shake=Math.max(shake,.3)});
 if(k==='nut'){P.arm=Math.min(70,P.arm+40);P.armT=7;sfx('lid');for(let i=0;i<7;i++)LN(.25+i*.15,()=>{for(const t of near(pet,2.3))H(t,17,6);dust(pet.x,pet.z,1.3);sfx('slam',{x:pet.x,v:.45,r:1.3})})}
 if(k==='coffee')for(let i=0;i<3;i++)LN(.24+i*.30,()=>{const t=alive();if(!t)return;const a=ang(P,t),L=(t===B?2.6*B.sc:1.7);fx.push({k:'arcT',a:{x:P.x,z:P.z},b:{x:t.x,z:t.z},t:.16});for(let j=0;j<7;j++)fx.push({k:'puff',x:lerp(P.x,t.x,j/7),z:lerp(P.z,t.z,j/7),t:.4,T:.4});P.x=t.x+Math.sin(a)*L;P.z=t.z+Math.cos(a)*L;keep(P,8.6*AZ);P.a=ang(P,t);P.tr=.3;H(t,34,5);fx.push({k:'slash',a:P.a,dir:i%2?1:-1,R:3.4,big:1,t:.24,T:.24,c:[2.4,1.1,.3]});stop=.04;sfx('swingBig',{r:1.2});sfx('dash')});
 if(k==='lemon')for(let i=0;i<8;i++)LN(.26+i*.11,()=>{const L=near(P,12),t=L[i%Math.max(1,L.length)];if(!t)return;fx.push({k:'arcT',a:{x:pet.x,z:pet.z},b:{x:t.x,z:t.z},t:.22});zones.push({k:'arc',x:t.x,z:t.z,r:1.4,t:.2});H(t,14);sfx('bolt',{x:t.x,v:.6,r:.9+i*.05});shake=Math.max(shake,.12)});
 if(k==='raisin')for(let i=0;i<9;i++)LN(.28+i*.11,()=>{const t=alive()||T,x=t.x+(i?rnd(-1.9,1.9):0),z=t.z+(i?rnd(-1.9,1.9):0);burst(x,.6,z,FOODS.raisin.c,9,6);fx.push({k:'nova',x,z,t:.3,T:.3,r:2.3,c:[1.2,.4,1.8]});crack(x,z,1.5,2.5);area(x,z,2.2,15*m,'feast');sfx('blast',{x,v:.7,r:1+i*.04});shake=Math.max(shake,.18)});
 if(k==='honey')LN(.38,()=>{heal(32+4*pet.lv);P.regen=Math.max(P.regen,2);P.rg=5;fx.push({k:'nova',x:P.x,z:P.z,t:.6,T:.6,r:7.5,c:[2.4,1.4,.2]});area(P.x,P.z,7.5,62*m,'feast',t=>{t.slow=5;if(t!==B)t.frz=Math.max(t.frz,.6)});sfx('broth');sfx('plop',{v:1.4,r:.6});shake=.25});
 if(k==='none')LN(.72,()=>{const t=alive()||T;slam_(t.x,t.z,4);area(t.x,t.z,4.2,96*m,'feast');sfx('stomp');sfx('boom',{v:.6});shake=.6;stop=.07})};
/* حركة الرفيق أثناء الهجمة */
const stepDuo=dt=>{const b=pet,p=P,D=b.duo,T=near(p,16)[0],u=1-(D.t-=dt)/D.T;b.mv=1;b.walk+=dt*16;b.roar=.4;b.s='walk';
 if(D.k==='nut'){const a=u*TAU*2.2+p.a,r=2.7;b.x=p.x+Math.sin(a)*r;b.z=p.z+Math.cos(a)*r;b.a=a+Math.PI/2;b.y=.3+Math.abs(Math.sin(u*22))*.5}
 else if((D.k==='none')&&T){const q=clamp(u/.55,0,1);b.x=lerp(D.x,T.x,q);b.z=lerp(D.z,T.z,q);b.y=Math.sin(q*Math.PI)*4.2;b.a=ang(b,T)}
 else{const a=p.a+1.35,q=1-Math.exp(-14*dt);b.x+=(p.x+Math.sin(a)*1.7-b.x)*q;b.z+=(p.z+Math.cos(a)*1.7-b.z)*q;b.a=T?ang(b,T):p.a;b.y=Math.max(0,Math.sin(Math.min(1,u*3.4)*Math.PI))*1.1}
 if(D.t<=0){b.duo=null;b.y=0;b.cd=.8;b.sd=Math.max(b.sd,3);keep(b,8.6*AZ)}};
const drawDuo=()=>{const b=pet;if(!b||!b.lv)return;const c=DC(dk(b));if(b.duo){const u=1-b.duo.t/b.duo.T,k=Math.sin(Math.min(1,u*1.05)*Math.PI);for(const o of[P,b]){glow(o.x,o.z,3.2,c,.7*k);for(let i=0;i<(LITE?6:11);i++){const a=time*7+i*TAU/11,r=1.1+.25*Math.sin(time*9+i);sprite(o.x+Math.sin(a)*r,.3+((time*1.7+i*.19)%1)*2.1,o.z+Math.cos(a)*r,.24*k,c,.9*k)}}}
 else if((P.bd||0)>=100){glow(b.x,b.z,1.9,c,.45+.2*Math.sin(time*6));for(let i=0;i<4;i++){const u=(time*.8+i/4)%1;sprite(b.x+Math.sin(i*2.4+time)*.6,.6+u*1.5,b.z+Math.cos(i*2.4+time)*.6,.13*(1-u)+.03,c,1-u)}}};
/* ---------- كرسيه على المائدة ---------- */
const PSAY={chili:'أنفخ على الحساء كي يبرد. لا ينفع.',mint:'تركت لكم الثلج كله. تقريبًا.',nut:'إن لم تكسروا الجوز، فأنا هنا.',coffee:'لم أنم منذ يومين. ما أجمل العشاء!',lemon:'أنا من وضع الليمونة على رأسه.',raisin:'عددت الكراسي مرتين. لي واحد!',honey:'التصقت بالوسادة. لن أقوم أبدًا.',none:'هل هذا الصحن كله لي؟'};
const PSEAT=[[312,584,128,112],[592,584,128,112]];
const petSeats=()=>{const s=SAVE.pets[SAVE.pet];return grown().sort((a,b)=>(b===s)-(a===s)).slice(0,2)};
const petSeatUI=()=>petSeats().map((p,i)=>{const[x,y,w,h]=PSEAT[i];return`<button class="a pst" data-p="${SAVE.pets.indexOf(p)}" aria-label="${petName(p)}، رفيقك" style="${A_(x,y,w,h)}"><img src="ui/v-cush.webp" alt="">${petPic(p,'left:11%;top:-26%;width:78%')}</button>`}).join('');
const petCard=p=>{const t=TRAIT[trOf(p)];return`<div class="kc th"><div class="pf"><div class="ring">${petPic(p,'left:5%;top:12%;width:90%')}</div><b><span class="fit">${petName(p)}</span></b></div><div class="kb"><p class="bub">«${PSAY[dk(p)]}»</p><h4>${t.n}${p.tr?`، ${t.w}`:""}</h4><p class="gft">الهدية: الهجمة المشتركة تمتلئ أسرع بالثلث</p></div><div class="kbt"><button class="alt" data-x>كُل يا صغير</button></div></div>`};
