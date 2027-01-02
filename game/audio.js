/* فُتات — المازج والموسيقى المتغيرة */
/* ---------- المازج ---------- */
let AC=null,BUS=null;const BUFS={};/* الاسم: [المقطع، البداية، المدة] */
const FS=44100,NZ=()=>Math.random()*2-1,DK=(t,k)=>Math.exp(-t/k);
/* صدى كل عالم: مائدة خشب، لوح تقطيع، ثلاجة، فرن حديد، حوض ماء. [الطول، الخفوت، النعومة، القوة] */
const ROOM=[[1.7,.42,.30,1],[1.3,.32,.24,.9],[2.6,.75,.62,1.15],[2.1,.55,.20,1.1],[2.3,.62,.42,1.15]];
/* درجة الصوت لهذا الجهاز: 0 كامل، 1 هاتف، 2 هاتف ضعيف. تنزل وحدها إن تقطّع الصوت فعلًا، وتُحفظ أسبوعًا.
   AVC أقصى عدد أصوات معًا، AIR نسبة طول الصدى، ALH مخزون الصوت بالثواني كي لا يفرغ حين ينشغل المعالج */
const PHN=matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent),AVC=[64,40,26],AIR=[1,.6,.38],ALH=['interactive',.05,.10];
let AL=(()=>{let b=PHN?(navigator.deviceMemory||4)<4||(navigator.hardwareConcurrency||8)<=4?2:1:0;try{const q=JSON.parse(localStorage.futatSnd||'0');if(q&&Date.now()-q.t<6048e5)b=Math.max(b,q.l|0)}catch{}return Math.min(2,b)})();
const mkIR=(ac,[L0,k0,br,g])=>{const L=L0*AIR[AL],k=Math.min(k0,L*.3),r=ac.sampleRate,ir=ac.createBuffer(2,r*L|0,r);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0,h=0;for(let i=0;i<d.length;i++){const t=i/r,w=NZ();l+=(w-l)*(br*DK(t,k)+.05);h+=(l-h)*.02;d[i]=(l-h*.6)*DK(t,k)*(t<.010?0:1)}for(const[t,a]of[[.013,.7],[.021,-.55],[.034,.5],[.047,-.35],[.071,.3]])d[(t*(1+c*.13)*r)|0]+=a*.9;let e=0;for(const v of d)e+=v*v;e=g*.62/Math.sqrt(e);for(let i=0;i<d.length;i++)d[i]*=e}return ir};
const plug=ac=>{const g=v=>{const n=ac.createGain();n.gain.value=v;return n},hp=ac.createBiquadFilter(),hp2=ac.createBiquadFilter(),pre=g(1),cp=ac.createDynamicsCompressor(),lm=ac.createDynamicsCompressor(),lp=ac.createBiquadFilter(),cv2=ac.createConvolver(),sh=ac.createBiquadFilter(),bs=ac.createBiquadFilter();cp.threshold.value=-17;cp.knee.value=14;cp.ratio.value=3.2;cp.attack.value=.006;cp.release.value=.2;lm.threshold.value=-3.5;lm.knee.value=2;lm.ratio.value=16;lm.attack.value=.001;lm.release.value=.08;
 cv2.normalize=false;cv2.buffer=mkIR(ac,ROOM[0]);lp.type='lowpass';lp.frequency.value=16000;lp.Q.value=.4;sh.type='highshelf';sh.frequency.value=5200;sh.gain.value=1.5;bs.type='lowshelf';bs.frequency.value=110;bs.gain.value=1;
 /* العميق جدًا لا تُخرجه سماعة الهاتف، لكنه يرجّها فتخشخش ويخنق بقية الصوت */hp.type=hp2.type='highpass';hp.frequency.value=hp2.frequency.value=PHN?74:38;hp.Q.value=-2.7;hp2.Q.value=2.3;
 const out=g(.92),tr=g(.82),sfx=g(1),mus=g(1),duck=g(1),rs1=g(.16),rm=g(.22),wet=g(1),big=g(.5);pre.connect(hp).connect(hp2).connect(cp);sfx.connect(pre);mus.connect(lp).connect(duck).connect(pre);sfx.connect(rs1).connect(cv2);big.connect(cv2);duck.connect(rm).connect(cv2);cv2.connect(wet).connect(pre);cp.connect(sh).connect(bs).connect(tr).connect(lm).connect(out).connect(ac.destination);return{sfx,mus,duck,lp,big,cv2,wet,rk:0}};
/* الصدى يخفت ثم يتبدل ثم يعود، فلا طقّة عند تغيّر المرحلة */
const room=(k,f)=>{if(!BUS||BUS.rk===k&&!f)return;BUS.rk=k;const B_=BUS,ac=AC;B_.wet.gain.setTargetAtTime(0,ac.currentTime,.03);setTimeout(()=>{if(B_.rk!==k)return;try{B_.cv2.buffer=mkIR(ac,ROOM[k]);B_.wet.gain.setTargetAtTime(1,ac.currentTime+.02,.06)}catch{}},180)};
/* الملفان يُفكّان بدقة تناسب الهاتف كي لا يثقلا الذاكرة */
const lowMem=()=>(navigator.deviceMemory||4)<=4,decSnd=async(u,c,r)=>{const q=await fetch(u);if(!q.ok)throw 0;return new OfflineAudioContext(c,1,r).decodeAudioData(await q.arrayBuffer())};
const loadAudio=async()=>{try{const b=await decSnd('sounds.mp3',1,lowMem()?24000:32000);for(const k in SPR.s)BUFS[k]=[b,SPR.s[k][0]+SPR.pad,SPR.s[k][1]]}
 catch{await new Promise((y,n)=>{const e=document.createElement('script');e.src='synth.js';e.onload=y;e.onerror=n;document.head.append(e)}).catch(()=>{});if(window.SYN){await SYN.bakeAudio();const c=new OfflineAudioContext(1,1,FS);for(const k in SYN.RAW){const b=c.createBuffer(1,SYN.RAW[k].length,FS);b.copyToChannel(SYN.RAW[k],0);BUFS[k]=[b,0,b.duration]}for(let i=0;i<10;i++)BUFS['@oud'+i]=BUFS['@o'+i];BUFS['@bas0']=BUFS['@bass'];BUFS['@ney0']=BUFS['@ney1']=BUFS['@ney']}return}
 for(let i=0;i<2;i++)try{const b=await decSnd('score.mp3',2,lowMem()?24000:36000);for(const k in SPR.m)BUFS[k]=[b,SPR.m[k][0]+SPR.pad,SPR.m[k][1]];return}catch{await new Promise(r=>setTimeout(r,1500))}};
const newAC=()=>{const K=window.AudioContext||window.webkitAudioContext;try{return new K({latencyHint:ALH[AL]})}catch{return new K()}};
const wake=()=>{try{if(!AC){AC=newAC();BUS=plug(AC);vols()}if(AC.state!=='running')AC.resume()}catch{}};
const vols=()=>{if(!BUS)return;BUS.sfx.gain.setTargetAtTime(opt.vs**1.5*1.15,AC.currentTime,.03);BUS.big.gain.setTargetAtTime(opt.vs**1.5*.5,AC.currentTime,.03);BUS.mus.gain.setTargetAtTime(opt.vm**1.5*1.1,AC.currentTime,.05)};
const lastP={};let live=0;
/* كل الأصوات الحية. عند بلوغ الحد يخفت أقدم صوت موسيقي، ولا يُمس صوت الضربة */
const VLV=[];const room4=(ac,w)=>{for(let i=VLV.length;i--;)if(VLV[i].e<w||VLV[i].ac!==ac)VLV.splice(i,1);while(VLV.length>=AVC[AL]){const i=VLV.findIndex(v=>v.m&&v.w<w-.05);if(i<0)return VLV.length<AVC[AL]+12;const v=VLV.splice(i,1)[0];v.g.gain.cancelScheduledValues(w);v.g.gain.setTargetAtTime(0,w,.018);try{v.s.stop(w+.12)}catch{}}return true};
/* مخرج مشترك لكل اتجاه بدل عقدة لكل صوت */
const panTo=(ac,to,p)=>{const q=Math.round(p*8);if(!q||!ac.createStereoPanner)return to;const m=to.pb??={};if(!m[q]){m[q]=ac.createStereoPanner();m[q].pan.value=q/8;m[q].connect(to)}return m[q]};
const voice=(ac,k,when,gain,rate,to,pan=0,dur=0,far=0)=>{const b=BUFS[k];if(!b||!room4(ac,when))return null;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b[0];s.playbackRate.value=rate;g.gain.value=gain;let o=s;if(far>.05){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=14000*(1-far)**1.6+1300;o=s.connect(f)}o.connect(g);g.connect(panTo(ac,to,pan));let L=b[2];if(dur){g.gain.setValueAtTime(gain,when+dur);g.gain.setTargetAtTime(0,when+dur,.05);L=Math.min(L,(dur+.32)*rate)}s.start(when,b[1],L);VLV.push({s,g,ac,w:when,e:when+L/rate,m:k[0]==='@'});return s};
/* تشغيل مؤثر: x موضعه في الساحة (يمين/يسار)، v شدته، r سرعته. الأصوات الضخمة لها صدى أوسع */
const BIGS=new Set(['imp','braam','boom','stomp','breakP','big_roar','big_rage','coon_roar','coon_rage','crab_roar','crab_rage','dragon_roar','dragon_rage','big_end','coon_end','crab_end','dragon_end','win','lose']);
/* مدير الأصوات: يجمع أصوات اللحظة الواحدة ويختار الأهم. 3 لا يُسقط: إصابتك وإنذار الخصم والانتصارات، 0 زينة */
const P3S=new Set(['hurt','win','lose','revive','braam','reward','charge','whistle','heart','breakP','riser','start','call','tap','back']),P2S=new Set(['crit','imp','slam','boom','guard','fire','fireB','bolt','ice','iceB','storm','beam','salt','lid','broth','steam','knives','ally','blast','dash','heal','swell','stomp','chomp','splash','shing','growl','roar','no']),P0S=new Set(['step','spark','squeak','gsq','swish','pad4','spit','plop']);
const priS=n=>P3S.has(n)||/_(roar|rage|end|r|d)$/.test(n)?3:P2S.has(n)||/_(atk|v|hurt|lol|gr)$/.test(n)?2:P0S.has(n)||/^sq\d/.test(n)?0:1;
const GAPS={crit:.12,ready:.15,spark:.09,hitB:.07,boom:.12,stomp:.12,dash:.1};
const SQ=[],RCT=[];let SQf=0;
const pickS=(Q,t)=>{const pl=mode==='play'&&cur==='play',cap=opt.calm?3:4,out=[];while(RCT.length&&RCT[0]<t-1.1)RCT.shift();
 for(const q of Q.map(([n,o])=>({n,o,t:t+(o.w||0),p:priS(n)})).sort((x,y)=>y.p-x.p)){const g=q.n==='no'?pl?1:.12:GAPS[q.n]||.035;if(q.t-(lastP[q.n]??-9)<g&&q.t>=(lastP[q.n]??-9))continue;
  if(pl){let k=0,s=0;for(const r of RCT){if(Math.abs(r-q.t)<.05)k++;if(r>q.t-1&&r<=q.t)s++}if(q.p<3&&(k>=cap||s>=(opt.calm?9:q.p?14:9))||k>=cap+2)continue}
  lastP[q.n]=q.t;RCT.push(q.t);const v=q.o.v??1;out.push([q.n,pl&&q.n==='no'?{...q.o,v:v*.4}:pl&&q.n==='step'&&(foes.length||B)?{...q.o,v:v*.5}:q.o])}return out};
const flushS=()=>{SQf=0;const Q=SQ.splice(0);if(!AC||AC.state!=='running')return;for(const[n,o]of pickS(Q,AC.currentTime))try{sfx_(n,o)}catch{}};/* خلل الصوت لا يوقف اللعبة أبدًا */
const sfx=(n,o)=>{SQ.push([n,o||{}]);if(!SQf){SQf=1;queueMicrotask(flushS)}};
const sfx_=(n,{x,v=1,r=1,w=0,z}={})=>{if(!AC||!BUS||!opt.vs||AC.state!=='running'||!SPR.vol[n])return;const t=AC.currentTime+w;if(live>30)return;const[vol,k]=SPR.vol[n],fr=x===undefined||mode!=='play'?0:clamp((Math.abs(x-P.x)-5)/11,0,.55),s=voice(AC,n+'#'+(Math.random()*k|0),t,vol*v*rnd(.88,1.05)*(1-fr*.55),r*(k>1?rnd(.95,1.06):1),BUS.sfx,x===undefined?0:clamp((x-cx)/9,-.75,.75),0,fr);if(s){if(BIGS.has(n))voice(AC,n+'#0',t,vol*v*.35,r,BUS.big);live++;s.onended=()=>{live=Math.max(0,live-1)}}return s};
const duck=(a=.45,t=.5)=>{if(!BUS)return;const g=BUS.duck.gain,n=AC.currentTime;g.cancelScheduledValues(n);g.setTargetAtTime(a,n,.02);g.setTargetAtTime(1,n+t*.4,t*.5)};
/* حنجرة كل خصم: vx(من، 'atk'|'gr'|'roar'|'rage'|'hurt'|'end') */
const vk=b=>b.mb?b.mb==='cub'?'ice':b.mb:b.bk||'big',vx=(b,k,o={})=>{const m=vk(b),n=b.mb?m+{atk:'_v',gr:'_v',hurt:'_v',roar:'_r',rage:'_r',end:'_d'}[k]:m+'_'+k,small=b.mb&&k!=='rage'&&k!=='end'&&k!=='roar';if(b.mb==='cub')o={...o,r:(o.r||1)*1.5,v:(o.v||1)*.7};if(BUFS[n+'#0'])return sfx(n,{x:b.x,...o});return sfx({atk:'growl',gr:'growl',hurt:'yelp',roar:'roar',rage:'roar',end:'yelp'}[k],{x:b.x,...o,r:(o.r||1)*(b.mb?1.4:b.bk==='coon'?1.5:b.bk==='crab'?.8:b.bk==='dragon'?.85:1)})};
/* يتكلم الخصم بين الضربات من نفسه، ويتألم حين يوجعه الضرب */
const vMut=b=>{if((b.vT??=stat.t+rnd(2,4))<stat.t&&!(b.hid>0)&&b.s!=='stun'){b.vT=stat.t+(b.ph>2||b.rg?rnd(2.2,3.6):rnd(3.6,6.2));if(b.bk==='coon'&&Math.random()<.4)sfx('coon_lol',{x:b.x,v:.8});else vx(b,'gr',{v:b.mb?.5:.85})}};
const vOw=(b,d)=>{b.vD=(b.vD||0)+d;if(b.vD>b.max*.045&&(b.vO||0)<stat.t){b.vD=0;b.vO=stat.t+1.5;vx(b,'hurt',{v:b.mb?.55:.8,r:b.mb?1.18:1})}};

/* أصوات الجنود الصغار والجراثيم */
const fv=(e,r=1)=>{if(e.mb)return vx(e,'atk');const g=e.t>=20,n=g?'gsq':'sq'+FT[e.t].s;if(BUFS[n+'#0'])sfx(n,{x:e.x,r:r*(g?.86+(e.t%6)*.09:e.t===1?1.12:1),v:.9});else sfx('squeak',{x:e.x,r})};

/* ---------- الموسيقى: أوركسترا المطبخ ----------
   كل جملة: درجة:طول بوحدات الخطوة، وr سكوت. الدرجات من المقام نفسه.
   اللحن الأول في كل مقطوعة يبدأ بنداء واحد (0 1 3 2)، فتعرف اللعبة من أربع نغمات. */
const HIJ=[0,100,400,500,700,800,1000],BAY=[0,150,300,500,700,800,1000],NAH=[0,200,300,500,700,800,1100],NKR=[0,200,300,600,700,900,1000],KRD=[0,100,300,500,700,800,1000];
/* الطبقات: o عود، O عود غليظ، s سنطور، n ناي، v وتريات باللحن، p وتريات ممتدة، c جوقة، h صيحة الجوقة، z وتريات متقطعة، b نحاس، w باص، g كأس، m خشب، d دربكة، k أدوات المطبخ، t طبول ضخمة، r رق، q مخفقة، x صنج */
const TR={
 menu:{bpm:80,root:146.8,sc:HIJ,L:16,ch:[0,0,3,0,3,1,3,0],lv:.9,
  seq:['0:4 1:2 3:2 2:6 1:2','0:3 1:1 2:4 1:8','4:4 5:2 4:2 3:4 2:4','3:3 2:1 1:4 0:8','7:4 6:2 5:2 4:6 5:2','4:3 3:1 2:4 3:8','4:2 3:2 2:2 1:2 3:4 2:4','1:4 0:12'],
  fm:['ogwq','ogwq','ogwqp','ogwqp','snwpkq','snwpkq','snwpckq','snwpckq','onwpcdkq','onwpcdkq','onwpcdkq','onwpcdkq','vowpcdkqg','vowpcdkqg','vowpcdkqg','ogpw'],
  dr:{doum:'x.......x.......x.......x.x.....',tek:'....x.......x.......x.......x.-.',cln0:'......-.........-.............-.',spn0:'..-...-...-...-...-...-...-.-.-.'}},
 a0:{bpm:108,root:146.8,sc:HIJ,L:16,ch:[0,0,3,0,3,0,1,0],
  seq:['0:2 1:2 3:2 2:2 4:4 3:2 2:2','1:2 2:2 3:2 1:2 0:6 r:2','0:2 0:1 1:1 3:2 2:2 5:3 4:1 3:4','2:2 3:1 2:1 1:2 2:2 0:8','7:3 6:1 5:2 4:2 5:2 6:1 5:1 4:4','4:2 5:1 4:1 3:2 2:2 3:3 2:1 1:4','4:1 4:1 5:2 4:2 3:2 2:1 2:1 3:2 2:2 1:2','0:2 1:2 3:2 2:2 1:2 0:6'],
  fm:['owdkr','owdkr','owdkrz','owdkrz','snwdkrp','snwdkrp','snwdkrpz','snwdkrpz','ogwdkrz','ogwdkrz','osnwdkrzt','osnwdkrzt','vowdkrzpt','vowdkrzpt','vonwdkrzptb','owdkrx'],
  dr:{doum:'X..-..x.X.-.x...X..-..x.X.-.x.-.',tek:'..x...x.....x.-x..x...x.....x-xx',pot0:'....x.......x.......x.......x...',spn0:'x.-.x.-.x.-.x.-.x.-.x.-.x.-.x-x-',riq:'-.x.-.x.-.x.-.x.-.x.-.x.-.x.-.xx'}},
 a1:{bpm:116,root:146.8,sc:BAY,L:16,ch:[0,0,3,0,3,4,2,0],
  seq:['0:2 1:2 3:3 2:1 1:2 2:2 3:4','4:3 3:1 2:2 1:2 2:4 r:4','3:2 4:2 6:3 5:1 4:2 3:2 4:4','5:2 4:2 3:2 2:2 1:3 2:1 0:4','7:2 7:1 6:1 5:2 4:2 5:2 6:2 4:4','6:2 5:1 4:1 5:2 3:2 4:6 r:2','3:1 3:1 4:2 3:2 2:2 1:1 1:1 2:2 1:2 0:2','1:2 2:2 1:2 -1:2 0:8'],
  fm:['swdk','swdk','swdkr','swdkr','omwdkrp','omwdkrp','omwdkrpz','omwdkrpz','snwdkrz','snwdkrz','sonwdkrzt','sonwdkrzt','vswdkrpzt','vswdkrpzt','vsnwdkrpzt','swdkx'],
  dr:{doum:'X.x...X.X.....x.X.x...X.X.....x.',tek:'...x....x...x.-....x....x..xx.xx',chp:'x..-x.-.x..-x.-.x..-x.-.x.-xx-x-',pot1:'......x.......x.......x.......x.',whk:'..-...-...-...-...-...-...-...-.',riq:'..x...x...x...x...x...x...x...x.'}},
 a2:{bpm:98,root:130.8,sc:NAH,L:12,ch:[0,5,3,4,2,5,4,0],
  seq:['4:6 2:3 4:3','7:6 6:3 4:3','5:3 4:3 3:3 2:3','1:6 r:6','2:3 3:3 4:6','9:3 8:3 7:6','5:3 6:3 4:3 2:3','1:3 -1:3 0:6'],
  fm:['gp','gp','gwpk','gwpk','snwpkc','snwpkc','snwpkcd','snwpkcd','gowpkcd','gowpkcd','gowpkcdt','gowpkcdt','vgwpkcdtz','vgwpkcdtz','vgnwpkcdtz','gpcx'],
  dr:{doum:'x.....x.....x.....x...x.',tek:'...x.....x.....x.....x..',cln0:'..-.....-.....-.....-...',cln1:'-.....-.....-.....-..-..',ka:'....--....--....--....--'}},
 a3:{bpm:126,root:146.8,sc:HIJ,L:16,ch:[0,0,1,0,3,1,3,0],
  seq:['0:1 0:1 1:2 3:2 2:2 0:1 0:1 1:2 4:4','5:2 4:2 3:2 2:2 1:4 0:4','0:1 0:1 1:2 3:2 2:2 5:1 4:1 3:2 4:4','3:1 2:1 1:2 2:1 1:1 0:2 0:8','7:2 8:2 7:2 6:2 5:2 6:2 4:4','5:1 5:1 4:2 3:2 5:2 4:2 3:2 2:4','3:1 2:1 3:2 4:1 3:1 2:2 3:1 2:1 1:2 2:2 1:2','0:2 1:2 3:2 2:2 1:2 0:6'],
  fm:['Ozwdk','Ozwdk','Ozwdkt','Ozwdkt','onzwdktrb','onzwdktrb','onzwdktrb','onzwdktrb','szwdktr','szwdktr','sozwdktrp','sozwdktrp','vozwdktrbc','vozwdktrbc','vonzwdktrbc','Owdktx'],
  dr:{doum:'X..xx.X.X..xx.X.X..xx.X.X..xx.X.',tek:'....x..x....x..x....x..x....x.xx',pan0:'....X.......X.......X.......X...',pot1:'x.x...x.x.x...x.x.x...x.x.x...xx',riq:'x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-xx'}},
 a4:{bpm:110,root:130.8,sc:BAY,L:16,ch:[0,3,4,0,4,3,2,0],
  seq:['4:3 5:1 4:2 2:2 3:4 r:4','0:3 1:1 3:2 2:2 1:4 r:4','4:3 5:1 7:2 6:2 5:4 4:4','3:2 2:2 1:2 2:2 0:8','7:3 8:1 7:2 5:2 6:4 r:4','4:3 5:1 4:2 3:2 2:4 3:4','0:2 1:2 3:2 2:2 4:4 3:4','2:2 1:2 2:2 1:2 0:8'],
  fm:['mwk','mwk','mwkpd','mwkpd','gnwkpd','gnwkpd','gnwkpdc','gnwkpdc','omwkpdr','omwkpdr','osmwkpdrt','osmwkpdrt','vomwkpdrtc','vomwkpdrtc','vonmwkpdrtc','mpkwx'],
  dr:{doum:'X..x..x...X.x...X..x..x...X.x...',tek:'....x...x.....x.....x...x..x..x.',drp0:'..x.......x.......x.......x.....',drp1:'.....-......-........-......-..-',pot0:'......x.......-.......x.......-.',riq:'..x...x...x...x...x...x...x...x.'}},
 /* الجورجينا العراقية: عشر خطوات 3+2+2+3 */
 mini:{bpm:140,root:146.8,sc:HIJ,L:10,ch:[0,0,3,1,3,4,1,0],bs:1,
  seq:['0:3 1:2 3:2 2:3','1:3 2:2 1:2 0:3','4:3 5:2 4:2 3:3','3:3 2:2 1:5','7:3 6:2 5:2 4:3','5:3 4:2 3:2 4:3','3:1 2:1 1:1 2:2 3:2 2:3','1:3 2:2 0:5'],
  fm:['Owdkth','Owdkt','Ozwdkt','Ozwdktb','osnzwdktr','osnzwdktr','osnzwdktrb','osnzwdktrb','szwdktrp','szwdktrp','sozwdktrpb','sozwdktrpb','vozwdktrpbc','vozwdktrpbc','vonzwdktrpbc','Owdktbhx'],
  dr:{doum:'X....x....X....x..x.',tek:'...x...x.....x...x.x',pot0:'x..x.x.x..x..x.x.x.x',tai1:'X....x.x..X....x.x..',riq:'x-xx-x-x-xx-xx-x-xxx'}},
 /* الوحش الجائع: خطوة ثقيلة وجوقة */
 big:{bpm:132,root:146.8,sc:HIJ,L:16,ch:[0,0,1,0,3,3,1,0],bs:1,
  seq:['0:2 0:2 1:2 0:2 3:4 2:4','0:2 0:2 1:2 0:2 4:3 3:1 1:4','0:2 0:2 1:2 3:2 5:4 4:4','3:2 2:2 1:2 2:2 0:8','7:4 8:4 7:2 6:2 5:4','4:4 5:4 4:2 3:2 2:4','7:2 6:2 5:2 4:2 5:2 4:2 3:2 2:2','1:4 3:4 2:2 1:2 0:4'],
  fm:['Obwdthc','Obwdtc','Obzwdt','Obzwdth','oOzwdtrb','oOzwdtrb','onOzwdtrbp','onOzwdtrbp','vObzwdtrc','vObzwdtrc','vObzwdtrch','vObzwdtrch','sObzwdtrp','sObzwdtrp','sonbzwdtrpc','Obwdtchx'],
  dr:{tai0:'X.....X.X.......X.....X.X...x.x.',tai1:'....X......x.xx.....X......xxxxx',doum:'X..xX...X..xX.x.X..xX...X..xX.x.',tek:'....x.......x..x....x.......x.xx',pan0:'............X...............X...',riq:'..x...x...x...x...x...x...x.x.xx'}},
 /* التنين: أثقل المعارك وأعلاها. نداء اللعبة يأتي بطيئًا عظيمًا ثم يشتعل */
 dragon:{bpm:144,root:138.6,sc:HIJ,L:16,ch:[0,0,3,1,0,5,3,0],bs:1,
  seq:['0:4 1:4 3:4 2:4','0:2 0:1 0:1 1:2 3:2 4:6 3:2','7:4 8:2 7:2 5:4 4:4','3:2 4:2 3:2 2:2 1:4 0:4','7:2 7:2 8:2 10:2 9:4 8:4','7:3 5:1 4:4 5:2 4:2 3:4','4:2 5:2 7:2 5:2 4:2 3:2 2:2 1:2','3:4 2:4 1:2 1:2 0:4'],
  fm:['Obwdthc','Obwdthc','Obzwdthc','Obzwdth','oOzwdtrbc','oOzwdtrbc','onOzwdtrbpc','onOzwdtrbpc','vObzwdtrch','vObzwdtrch','vObzwdtrch','vObzwdtrch','vsObzwdtrpc','vsObzwdtrpc','vsonbzwdtrpch','Obwdtchx'],
  dr:{tai0:'X..X..X.X.......X..X..X.X...X.X.',tai1:'....X.....x.xx......X.....xxXxXx',doum:'X.xX..x.X.xX..x.X.xX..x.X.xX.xXx',tek:'....x.......x..x....x.......x.xx',pan0:'X...........X.........X.....X...',riq:'x.x.x.x.x.x.x.x.x.x.x.x.x.xxxxxx'}},
 /* الراكون: سباعي متسلل، 14 خطوة */
 coon:{bpm:138,root:146.8,sc:NKR,L:14,ch:[0,0,4,0,2,4,4,0],bs:1,
  seq:['0:2 2:1 3:1 4:2 3:2 2:2 0:4','0:2 2:1 3:1 5:2 4:2 3:2 2:4','4:1 4:1 5:2 6:2 5:2 4:2 3:4','2:1 3:1 2:2 1:2 -1:2 0:6','7:2 6:1 5:1 4:2 5:2 3:2 4:4','4:2 3:1 2:1 3:2 4:2 2:2 3:4','7:1 8:1 7:2 5:2 6:2 4:2 3:4','3:1 2:1 1:2 2:2 1:2 0:6'],
  fm:['mwkz','mwkz','mOwkzd','mOwkzd','sowkzdr','sowkzdr','sowkzdrb','sowkzdrb','mnwkzdrt','mnwkzdrt','mnowkzdrt','mnowkzdrt','vswkzdrtp','vswkzdrtp','vsnwkzdrtpb','mOwkdtx'],
  dr:{doum:'X.....x...x...X.....x...x...',tek:'..x.x...x...x...x.x...x.x.xx',cln0:'x.......-.......x.......-...',cln1:'....-.......-.......-.......',spn1:'x.x.x.x.x.x.x.x.x.x.x.x.xxxx',tai1:'X.......X...X.X.......X.X.X.',riq:'x-x-x-x-x-x-x-x-x-x-x-x-x-xx'}},
 /* السلطعون: زحف بحري ثقيل، 12 خطوة، وقدور تُطرق */
 crab:{bpm:134,root:130.8,sc:KRD,L:12,ch:[0,0,1,0,3,2,1,0],bs:1,
  seq:['0:3 0:2 1:1 3:3 2:2 1:1','0:3 4:3 3:6','0:3 0:2 1:1 3:3 4:2 5:1','4:2 3:1 2:2 1:1 0:6','7:3 7:2 6:1 5:3 6:2 5:1','4:3 3:2 4:1 5:6','5:2 4:1 3:2 2:1 3:2 2:1 1:3','1:2 2:1 1:3 0:6'],
  fm:['Obwkth','Obwkt','Obwkdt','Obwkdth','sObwkdt','sObwkdt','snObwkdtp','snObwkdtp','vObwkdtc','vObwkdtc','vObwkdtch','vObwkdtch','osbwkdtrz','osbwkdtrz','osnbwkdtrzp','Obwkdtchx'],
  dr:{tai0:'X.....X.....X.....X..x..',tai1:'...X.....X.x...X.....XxX',pan0:'X.....x.....X.....x.....',pot0:'...x.x...x.x...x.x...xxx',doum:'X..x..X..x.xX..x..X..xxx',drp0:'..-.....-.....-.....-...',riq:'x.xx.xx.xx.xx.xx.xx.xxxx'}}};
for(const k in TR){const T=TR[k];T.ph=T.seq.map((s,q)=>{let t=0;const o={};for(const e of s.split(' ')){const[d,l]=e.split(':');if(d!=='r')o[t]=[+d,+l];t+=+l}if(t!==T.L)throw new Error('ميزان '+k+' '+q+' '+t);return o});for(const i in T.dr)if(T.dr[i].length!==T.L*2)throw new Error('إيقاع '+k+' '+i+' '+T.dr[i].length)}
const KIT=new Set(['pot0','pot1','pan0','spn0','spn1','cln0','cln1','chp','drp0','drp1','whk']),DV={X:1,x:.72,'-':.38},DPAN={tek:.18,ka:-.2,riq:.34,pot0:-.4,pot1:.42,pan0:-.15,spn0:.5,spn1:-.5,cln0:.55,cln1:-.55,chp:-.3,drp0:-.6,drp1:.6,whk:.3};
/* موضع كل آلة وشدتها */
const IN={oud:[.62,-.14],san:[.44,.26],ney:[.36,.2],str:[.40,0],spi:[.26,0],cho:[.40,0],cha:[.36,0],brs:[.30,0],bas:[.32,0],mar:[.46,-.22],gls:[.36,0]},DG={doum:.46,tek:.50,ka:.30,riq:.17,tai0:.24,tai1:.24,pot0:.24,pot1:.24,pan0:.40,spn0:.20,spn1:.20,cln0:.15,cln1:.15,chp:.42,drp0:.26,drp1:.22,whk:.20};
const zn=(k,f)=>{const L=SPR.z[k];let b=0;for(let i=1;i<L.length;i++)if(Math.abs(Math.log(L[i]/f))<Math.abs(Math.log(L[b]/f)))b=i;return[k+b,f/L[b]]};
const gN=k=>.2/(SPR.il['@'+k]||.2);
const f5=f=>f*1.498;/* خامسة صافية */
const hz=(T,d,K=1)=>T.root*K*2**(Math.floor(d/7)+T.sc[((d%7)+7)%7]/1200);
/* يجدول خطوة واحدة. I: 0 هدوء بلا خصوم، 1 قتال، 2 غضب، 3 الثلث الأخير */
const stepMus=(ac,to,T,st,t,I=1)=>{const L=T.L,bar=st/L|0,s=st%L,b16=bar%16,q=60/T.bpm/4,K=I>2?2**(2/12):1,n=T.ph[bar%8][s],lite=LITE,lv=(T.lv||(T.bs?.8:1))*(I>2?1.12:1);let F=T.fm[b16];if(I>1&&T.bs)F+='zbr';if(I>2)F+='ctp';
 if(I===0)F=F.replace(/[dtbzhx]/g,'');const has_=c=>F.includes(c);
 const pl=(k,f,g,p=0,d=0,w=0)=>{const[z,r]=zn(k,f),c=IN[k];return voice(ac,'@'+z,t+w+rnd(0,.006),c[0]*g*lv*gN(z)*rnd(.9,1.06),r,to,clamp(c[1]+p,-1,1),d)},hit=(k,g,r=1,w=0)=>voice(ac,'@'+k,t+w+rnd(0,.004),(DG[k]||.3)*g*lv*gN(k)*.8*rnd(.86,1.08),r*rnd(.985,1.015),to,DPAN[k]||0);
 /* الإيقاع، ولفّة في آخر كل ثمانية موازين */const last=bar%8===7&&s>=L-8,two=(bar%2)*L+s;
 for(const k in T.dr){const c=DV[T.dr[k][two]],kit=KIT.has(k),tk=k[0]==='t'&&k[1]==='a';if(!c||lite&&c<.5||!(kit?has_('k')||has_('q')&&(k==='spn0'||k==='cln0'):tk?has_('t'):k==='riq'?has_('r'):has_('d')))continue;if(last&&(k==='tek'||k==='doum'))continue;hit(k,c*(I===0?.6:1))}
 if(last&&has_('d')){const i=s-(L-8);hit(['doum','ka','tek','ka','doum','tek','tek','tek'][i],.6+.05*i);if(I>1)hit(i%2?'tai1':'tai0',.35+.07*i)}
 if(I>2&&has_('t')&&s%2===0&&!last)hit('tai1',s%4?.30:.5,1.12);
 if(has_('q')&&s%2===1&&!lite)hit('whk',s%4===3?.8:.45);
 /* الجذر والباص والامتداد */const bd=T.ch[bar%8],f0=hz(T,bd,K),down=s===0,half=s===(L>>1);
 if(has_('w')){const lo=f0>200?f0/4:f0/2;if(down)pl('bas',lo,.95,0,q*L*.55);else if(T.bs?(s%2===0&&(T.dr.doum[two]!=='.')):half)pl('bas',s%4===2&&T.bs?lo*2:lo,.62,0,q*3)}
 const hold=down&&(bar%2===0||T.ch[(bar-1)%8]!==bd),hl=q*L*(bar%2===0&&T.ch[(bar+1)%8]===bd?2:1);
 if(has_('p')&&hold){const f=f0/2<150?f0:f0/2;pl('str',f,.55,0,hl);pl('str',f5(f),.42,0,hl)}
 if(has_('c')&&hold){pl('cho',f0<120?f0*2:f0,.66,0,hl);pl('cho',f5(f0)*(I>2?2:1),.42,0,hl)}
 if(has_('h')&&(down||half&&bar%2))pl('cha',f0,down?.9:.7);
 if(has_('b')&&(down||T.bs&&s===(L>>1)-2&&bar%2||I>2&&half))pl('brs',bar%2?f0:f0/2,down?.8:.62,0,q*(down?6:3));
 if(has_('z')&&(I>2||s%2===0)){const a=(s>>(I>2?0:1))%4;pl('spi',a%2?f5(f0):a&&I>2?f0*2:f0,(s%4===0?.62:.42)*(I>1?1.1:.9))}
 if(has_('x')&&down&&BUFS['@crs'])voice(ac,'@crs',t,.16,1,to);if(b16===14&&s===0&&BUFS['@swl'])voice(ac,'@swl',t+q*L*2-2.2*1>t?t+q*L*2-2.15:t,.13,1,to);
 /* اللحن */if(n){const f=hz(T,n[0],K),ln=n[1]*q,a=down||half?1.06:.94;
  if(has_('o')){pl('oud',f,a,0,0);if(n[1]>=4&&!lite)for(let i=2;i<n[1];i++)pl('oud',f,.22+.06*(i%2),0,0,i*q)}
  if(has_('O')){pl('oud',f/2,a*.95,0,ln*1.4);if(!has_('o'))pl('oud',f,a*.55,.3,ln*1.5)}
  if(has_('s')){const g=f<250?f*2:f;pl('san',g,a);if(n[1]>=3&&!lite)for(let i=1;i<Math.min(6,n[1]*2);i++)pl('san',g,.26-.02*i,0,0,i*q/2)}
  if(has_('m')){pl('mar',f*2,a);if(n[1]>=3)pl('mar',f*2,.4,0,0,q*2)}
  if(has_('g'))pl('gls',f*2,a*.9);
  if(has_('n')&&n[1]>=2)pl('ney',f*2,.72,0,Math.max(.14,ln*.95));
  if(has_('v'))pl('str',f<200?f*2:f,.95,0,ln*.96)}};
/* البديل القديم إن لم تُحمّل الآلات: لحن العود وحده */
let muT=null,muS=0,muN=0,mfT=16000,hbT=0,hbN=0,muI=1;
const trackNow=()=>mode==='load'||cur==='splash'?null:mode==='menu'?'menu':mode==='end'?null:FILM&&!FILM.live&&!FILM.snd?null:phase==='beast'&&B?(B.bk||'big'):foes.some(e=>e.mb)?'mini':'a'+Math.min(stage,4);
const heatNow=w=>TR[w].bs?(B&&B.ph>2||foes.some(e=>e.rg)?3:B&&B.ph>1?2:1):w[0]==='a'&&mode==='play'&&!foes.length&&!goal?0:1;
setInterval(()=>{if(!AC||!BUS||AC.state!=='running')return;const now=AC.currentTime,w=trackNow();
 const quiet=cur==='pause'||(mode==='play'&&cur!=='play'),f=quiet?420:mode==='choose'?750:mode==='play'&&P.hp/P.max<.25?1700:P.slowT>0?600:16000;if(f!==mfT){mfT=f;BUS.lp.frequency.setTargetAtTime(f,now,.12)}
 /* أربع نبضات تخفت، ولا تعود إلا بعد أن تتعافى وتضعف من جديد */if(mode==='play'&&cur==='play'){const h=P.hp/P.max;if(h>.35)hbN=0;else if(h<.25&&hbN<4&&now>hbT){hbT=now+.85;sfx('heart',{v:[.85,.65,.45,.28][hbN++]})}}
 if(mode==='play')room(Math.min(stage,4));else if(mode==='menu')room(0);
 if(!w){muT=null;return}if(muN<now){muN=now+.06;if(!muT)muS=0}
 if(!opt.vm)return;while(muN<now+.22){const T0=TR[muT]||TR[w];if(muT!==w&&(!muT||muS%T0.L===0||TR[w].bs)){muT=w;muS=0}const T=TR[muT];if(muS%T.L===0)muI=heatNow(muT);if(BUFS['@oud0'])stepMus(AC,BUS.mus,T,muS,muN,muI);muN+=60/(T.bpm*(muI>2?1.07:1)*(T.bs?1+Math.min(stage,4)*.02:1))/4;muS++}},55);
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
/* مراقب التقطيع: إن تأخرت ساعة الصوت عن الساعة الحقيقية فقد ضاع منه شيء. مرتان متتاليتان تُنزلان الدرجة */
const reAC=()=>{const o=AC;try{AC=newAC();BUS=plug(AC)}catch{AC=o;return}for(const k in lastP)delete lastP[k];RCT.length=VLV.length=0;live=0;hbT=muN=mfT=0;const t=AC.currentTime;BUS.sfx.gain.value=BUS.big.gain.value=BUS.mus.gain.value=0;vols();AC.resume();setTimeout(()=>{try{o.close()}catch{}},60)};
const sndDown=()=>{if(AL>1)return false;AL++;try{localStorage.futatSnd=JSON.stringify({l:AL,t:Date.now()})}catch{}reAC();return true};
let WD=null,WDn=0;const sndWatch=(c,p,u)=>{if(!WD){WD={c,p,u};return 0}if(p-WD.p<5)return 0;const lost=(p-WD.p)-(c-WD.c),un=u-WD.u;WD={c,p,u};if(lost>.25||un>4)WDn++;else WDn=0;if(WDn>1){WDn=0;WD=null;return sndDown()?2:1}return 0};
setInterval(()=>{if(!AC||AC.state!=='running'||document.hidden){WD=null;WDn=0;return}sndWatch(AC.currentTime,performance.now()/1000,(AC.playbackStats||AC.playoutStats)?.underrunEvents??AC.playoutStats?.fallbackFramesEvents??0)},1000);
