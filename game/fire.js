/* فُتات — نار المطبخ: العودة اليومية. كل أرقامها هنا */
const FIR={max:7,dmg:.02,hp:3,gift:5,loss:[0,1,3],off:3,wilt:.10,keep:3,cold:.10,lidEvery:7,lids:2};
SAVE.fire={lv:0,last:null,chk:0,streak:0,gap:0,lost:0,lids:0,cold:false,wl:0,gift:0,best:0,card:null,...SAVE.fire};
const FI=SAVE.fire;
/* رقم اليوم في تقويم الهاتف: يتبدل عند منتصف الليل حيث اللاعب، ولا يتأثر بالتوقيت الصيفي */
const dayN=()=>{const d=new Date;return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const fDmg=()=>run.kind==='duel'?1:1+FIR.dmg*FI.lv,fHp=()=>run.kind==='duel'?0:FIR.hp*FI.lv;
/* الذبول: لا يمس جواهر الزعماء، ولا ينزل مكوّن تحت 3 */
const wilt=()=>{let n=0;for(const k in ING){if(k==='gem')continue;const v=CF.ing[k]||0,c=Math.min(Math.round(v*FIR.wilt),Math.max(0,v-FIR.keep));if(c>0){CF.ing[k]=v-c;n+=c}}return n};
/* تُستدعى عند فتح القائمة: تحسب الأيام التي مضت بلا لعب منذ آخر حساب */
const fireOpen=()=>{const d=dayN();if(FI.last===null)return null;if(!obOn('fire')){FI.chk=Math.max(FI.chk,d-1);return null}const from=Math.max(FI.last,FI.chk);
 if(d<from){/* ساعة الهاتف رجعت: لا ثواب ولا عقاب، ونبدأ العدّ من هنا */FI.last=FI.chk=d;save();return null}
 let m=d-from-1;if(m<1)return null;FI.chk=d-1;const u=Math.min(FI.lids,m);FI.lids-=u;m-=u;
 const c=FI.card=FI.card||{lv0:FI.lv,wilt:0,used:0};c.used+=u;
 if(m>0){const was=FI.gap,g=FI.gap=was+m,L=n=>n>=FIR.off?99:FIR.loss[n],cut=Math.min(FI.lv,L(g)-L(was));FI.lv-=cut;FI.lost+=cut;if(g>=2&&!FI.wl){FI.wl=1;c.wilt+=wilt()}if(g>=FIR.off)FI.cold=true;FI.streak=0}
 c.gap=FI.gap;c.lv=FI.lv;c.left=FI.lids;save();return c};
/* أول وحش يسقط في اليوم، أو أول فوز، يرفع النار */
const fireLit=()=>{if(run.kind==='duel')return null;const d=dayN();if(run.d0&&d>run.d0&&FI.last!==null)FI.chk=Math.max(FI.chk,run.d0);/* جولة عبرت منتصف الليل ليست غيابًا */fireOpen();
 if(FI.last!==null&&d<=FI.last)return null;const a=FI.lv,back=Math.ceil(FI.lost/2);FI.lv=Math.min(FIR.max,a+1+back);FI.streak=FI.last!==null&&!FI.gap?FI.streak+1:1;const lid=FI.streak%FIR.lidEvery===0&&FI.lids<FIR.lids;if(lid)FI.lids++;
 Object.assign(FI,{last:d,chk:d,gap:0,lost:0,wl:0,card:null,best:Math.max(FI.best,FI.streak)});save();return run.fl={a,b:FI.lv,back,lid}};
/* رسائل قصيرة تنتظر بداية القتال التالي، حيث يراها اللاعب */
const say_=t=>(run.msg??=[]).push(t),sayAll=()=>{(run.msg||[]).forEach((t,i)=>setZ(2+i*2.6,()=>toast(t,2.3)));run.msg=[]};
/* اليد الباردة: صحة أقل حتى يسقط أول وحش */
const chill=()=>{if(!FI.cold||run.kind==='duel')return;run.cold=Math.round(P.max*FIR.cold);P.max-=run.cold;P.hp=Math.min(P.hp,P.max)};
const warmUp=()=>{FI.cold=false;if(!run.cold)return;P.max+=run.cold;if(mode!=='end')P.hp=Math.min(P.max,P.hp+run.cold);run.cold=0};
const beastFell=()=>{xp(XPT.beast+10*Math.min(4,mode==='end'?stage:stage-1),'الوحوش');if(run.kind==='duel')return;const c=run.cold;warmUp();const f=fireLit();if(mode==='play'){if(c)say_('دفئت يدك، وعادت صحتك');if(f&&obOn('fire'))say_(`ارتفعت النار: ${f.b} من ${FIR.max}`)}save()};
const giftOk=()=>FI.lv>=FIR.max&&FI.gift!==dayN();
const giftTake=()=>{if(!giftOk())return null;FI.gift=dayN();const a={...CF.ing};addIng(FIR.gift);save();return Object.keys(ING).filter(k=>(CF.ing[k]||0)>(a[k]||0)).map(k=>[k,CF.ing[k]-(a[k]||0)])};
/* ---------- الشاشة والموقد وبطاقة العودة ---------- */
const flImg=l=>l>5?3:l>2?2:1,dayW=n=>n===1?'يومًا واحدًا':n===2?'يومين':n<11?n+' أيام':n+' يومًا';
/* لهب الموقد يكبر مع الدرجة: [العرض، الارتفاع] بوحدة اللوحة */
const flSz=l=>{const k=flImg(l),w=k===1?92+l*22:k===2?150+(l-3)*32:290+(l-6)*50;return[w,w*[1.284,1.154,.873][k-1]]};
let fgot=null;
const hearthUI=()=>{const l=FI.lv,e=$('fireb');e.setAttribute('aria-label',`نار المطبخ، الدرجة ${l} من ${FIR.max}`);e.innerHTML=`${l?`<img src="ui/fl-${flImg(l)}.webp" alt="" style="width:${46+l*6}%">`:'<img class="off" src="ui/co-0.webp" alt="">'}<b>${l?`النار ${l} من ${FIR.max}`:FI.last===null?'نار المطبخ':'الموقد بارد'}</b>${giftOk()?'<i></i>':''}`;
 const c=FI.card,d=$('fcard');d.hidden=!c;if(!c)return;const [t,x]=!c.gap?['الغطاء حفظ نارك',`غبت ${dayW(c.used)}، ولم تنزل النار درجة. ${c.left?c.left===1?'بقي لك غطاء واحد.':'بقي لك غطاءان.':'لم يبقَ لك غطاء.'}`]:c.gap===1?[c.lv0?'خفتت النار قليلًا':'اشتاق إليك الموقد',c.lv0?`نزلت من ${c.lv0} إلى ${c.lv}. جولة واحدة وتعود.`:'جولة واحدة وتشتعل النار من جديد.']:c.gap===2?[c.lv0?'النار تكاد تنام':'اشتاق إليك الموقد',`${c.lv0?`نزلت من ${c.lv0} إلى ${c.lv}${c.wilt?`، وذبل ${ingW(c.wilt)}`:''}. `:c.wilt?`ذبل ${ingW(c.wilt)}. `:''}القدر ينتظرك.`]:['انطفأ الموقد',`يدك باردة: صحتك أقل بـ10%${c.wilt?`، وذبل ${ingW(c.wilt)}`:''}. اهزم وحشًا واحدًا تدفأ.`];
 $('fct').textContent=t;$('fcx').textContent=x};
const ingW=n=>n===1?'مكوّن واحد':n===2?'مكوّنان':n<11?n+' مكونات':n+' مكوّنًا';
const fcOut=n=>{FI.card=null;save();sfx('tap');$('fcard').hidden=true;if(n)go(n)};
$('fcb').onclick=()=>fcOut('prep');$('fcz').onclick=()=>fcOut();
const fireUI=()=>{const l=FI.lv,lit=FI.last!==null&&dayN()<=FI.last,[w,h]=flSz(l),nx=Math.min(FIR.max,l+1);
 $('ffl').innerHTML=l?`<img class="a flm" src="ui/fl-${flImg(l)}.webp" alt="" style="${A_(512-w/2,556-h,w,h)}">`:`<img class="a" src="ui/co-0.webp" alt="" style="${A_(446,420,132,123)};opacity:.8">`;
 $('fdm').innerHTML=`<b>+${l*2}%</b><span>قوة السلاح</span>`;$('fhp').innerHTML=`<b>+${l*FIR.hp}</b><span>صحة</span>`;$('flv').innerHTML=`<span class="fit">${l?`النار ${l} من ${FIR.max}`:'الموقد بارد'}</span>`;
 $('fco').innerHTML=Array.from({length:FIR.max},(_,i)=>`<img class="a ${i<l?'lt':''}" src="ui/co-${i<l?1:0}.webp" alt="" style="${A_(810-i*113,634,104,98)}">`).join('');
 $('ftx').innerHTML=ln(FI.cold?'يدك باردة حتى يسقط أول وحش.':lit?l>=FIR.max?'النار في أعلاها. عد غدًا لتبقى.':`لعبت اليوم. غدًا ترتفع إلى ${nx}.`:FI.lost>1?`اهزم وحشًا اليوم، ترجع إلى ${Math.min(FIR.max,l+1+Math.ceil(FI.lost/2))}.`:l>=FIR.max?'اهزم وحشًا اليوم لتبقى النار في أعلاها.':`اهزم وحشًا اليوم، ترتفع إلى ${nx}.`)+ln(l>=FIR.max?'وكل يوم وهي في أعلاها، هدية مكونات.':`الدرجة ${nx}: سلاح +${nx*2}%، وصحة +${nx*FIR.hp}.`,'rw_');
 $('fld').innerHTML=[0,1].map(i=>`<img class="a ${i<FI.lids?'':'no_'}" src="ui/lid.webp" alt="" style="${A_(i?290:530,936,204,135)}">`).join('');
 $('flt').innerHTML=`<p><strong>${FI.lids?FI.lids===1?'عندك غطاء واحد':'عندك غطاءان':'لا غطاء عندك'}</strong> · ${FI.streak?`أيامك المتتالية ${FI.streak}`:'ابدأ أيامًا متتالية'}</p><p>كل 7 أيام متتالية غطاء، يحمي النار من غياب يوم.</p>`;
 const G=giftOk();$('fgf').disabled=!G;$('fgf').innerHTML=`<span class="fit">${G?'خذ هدية اليوم':l>=FIR.max?'أخذت هدية اليوم':'هدية يومية عند الدرجة 7'}</span>`;
 $('fru').innerHTML=fgot?fgot.map(([k,n])=>`<span><img src="ui/x-${k}.webp" alt="${ING[k]}">+${n}</span>`).join(''):'<p>غياب يوم ينزلها درجة، ويومين ثلاثًا، وثلاثة أيام تطفئها.<br>كراسيك وضيوفك وأسلحتك ورفاقك لا تُمس.</p>';fitAll('s-fire')};
$('fgf').onclick=()=>{const g=giftTake();if(!g)return;fgot=g;sfx('reward');fireUI()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&cur==='menu')menuUI()});
/* اليد الباردة في القتال: بخار أزرق حول قبضته */
const drawCold=()=>{if(!run.cold||mode!=='play')return;const hx=P.x+Math.sin(P.a+.9)*.62,hz=P.z+Math.cos(P.a+.9)*.62;mark('disc',P.x,P.z,0,[1.25,1,1.25],[.05,.42,.95],.42+.06*Math.sin(time*3),0,20);for(let i=0;i<8;i++){const u=(time*.5+i/8)%1;sprite(hx+Math.sin(i*2.4+time*1.5)*(.12+u*.3),.8+u*1.9,hz+Math.cos(i*2.4+time)*(.12+u*.3),.42+u*.5,[.05,.42,1.15],.85*(1-u),19)}};
