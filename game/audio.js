/* فُتات — المازج والموسيقى المتغيرة */
/* ---------- المازج ---------- */
let AC=null,BUS=null;const BUFS={};/* الاسم: [المقطع، البداية، المدة] */
const FS=44100,NZ=()=>Math.random()*2-1,DK=(t,k)=>Math.exp(-t/k);
const plug=ac=>{const g=v=>{const n=ac.createGain();n.gain.value=v;return n},cp=ac.createDynamicsCompressor(),lp=ac.createBiquadFilter(),cv2=ac.createConvolver();cp.threshold.value=-15;cp.knee.value=12;cp.ratio.value=5;cp.attack.value=.004;cp.release.value=.18;
 const ir=ac.createBuffer(2,ac.sampleRate*1.5|0,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<d.length;i++){const t=i/ac.sampleRate;l+=(NZ()-l)*(.55*DK(t,.5)+.08);d[i]=l*DK(t,.32)*(t<.012?t/.012:1)}}cv2.buffer=ir;lp.type='lowpass';lp.frequency.value=16000;lp.Q.value=.4;
 const out=g(.95),sfx=g(1),mus=g(1),duck=g(1),rs1=g(.13),rm=g(.20),wet=g(1.6);sfx.connect(cp);mus.connect(lp).connect(duck).connect(cp);sfx.connect(rs1).connect(cv2);duck.connect(rm).connect(cv2);cv2.connect(wet).connect(cp);cp.connect(out).connect(ac.destination);return{sfx,mus,duck,lp}};
const loadAudio=async()=>{try{const r=await fetch('sounds.mp3');if(!r.ok)throw 0;const b=await new OfflineAudioContext(1,1,FS).decodeAudioData(await r.arrayBuffer());for(const k in SPR.s)BUFS[k]=[b,SPR.s[k][0]+SPR.pad,SPR.s[k][1]]}
 catch{await new Promise((y,n)=>{const e=document.createElement('script');e.src='synth.js';e.onload=y;e.onerror=n;document.head.append(e)}).catch(()=>{});if(window.SYN){await SYN.bakeAudio();const c=new OfflineAudioContext(1,1,FS);for(const k in SYN.RAW){const b=c.createBuffer(1,SYN.RAW[k].length,FS);b.copyToChannel(SYN.RAW[k],0);BUFS[k]=[b,0,b.duration]}}}};
const wake=()=>{try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();BUS=plug(AC);vols()}if(AC.state!=='running')AC.resume()}catch{}};
const vols=()=>{if(!BUS)return;BUS.sfx.gain.setTargetAtTime(opt.vs**1.5*1.15,AC.currentTime,.03);BUS.mus.gain.setTargetAtTime(opt.vm**1.5*1.1,AC.currentTime,.05)};
const lastP={};let live=0;
const voice=(ac,k,when,gain,rate,to,pan=0,dur=0)=>{const b=BUFS[k];if(!b)return null;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b[0];s.playbackRate.value=rate;g.gain.value=gain;s.connect(g);if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p).connect(to)}else g.connect(to);if(dur){g.gain.setValueAtTime(gain,when+dur);g.gain.setTargetAtTime(0,when+dur,.05)}s.start(when,b[1],b[2]);return s};
/* تشغيل مؤثر: x موضعه في الساحة (يمين/يسار)، v شدته، r سرعته */
const sfx=(n,o)=>{try{return sfx_(n,o)}catch{}};/* خلل الصوت لا يوقف اللعبة أبدًا */
const sfx_=(n,{x,v=1,r=1,w=0}={})=>{if(!AC||!BUS||!opt.vs||AC.state!=='running'||!SPR.vol[n])return;const t=AC.currentTime+w;if(t-(lastP[n]||-1)<.035||live>30)return;lastP[n]=t;const[vol,k]=SPR.vol[n],s=voice(AC,n+'#'+(Math.random()*k|0),t,vol*v*rnd(.88,1.05),r*(k>1?rnd(.94,1.07):1),BUS.sfx,x===undefined?0:clamp((x-cx)/9,-.75,.75));if(s){live++;s.onended=()=>live--}return s};
const duck=(a=.45,t=.5)=>{if(!BUS)return;const g=BUS.duck.gain,n=AC.currentTime;g.cancelScheduledValues(n);g.setTargetAtTime(a,n,.02);g.setTargetAtTime(1,n+t*.4,t*.5)};

/* ---------- الموسيقى ----------
   كل جملة: درجة:طول بوحدات 1/16، والميزان 16 وحدة. الدرجات من المقام نفسه. */
const HIJ=[0,100,400,500,700,800,1000],BAY=[0,150,300,500,700,800,1000],NAH=[0,200,300,500,700,800,1100];
const TR={
 menu:{bpm:82,root:146.8,sc:HIJ,dr:['D.......T...k...','D.....k.T.......'],lead:'oud',pad:1,riq:0,bass:[0,0,3,0],
  seq:['4:4 5:2 4:2 3:4 2:4','3:3 2:1 1:4 0:8','0:2 1:2 2:4 3:2 4:2 3:4','2:2 1:2 0:12','7:4 6:2 5:2 4:8','5:2 4:2 3:2 2:2 3:8','4:2 3:2 2:2 1:2 2:4 3:4','1:4 0:12'],ney:[4,5,6,7]},
 a0:{bpm:108,root:146.8,sc:HIJ,dr:['D.Tk..T.D.k.T.kk','D.Tk..TkD.k.T.k.'],lead:'oud',pad:.6,riq:1,bass:[0,0,3,0],
  seq:['0:2 0:1 1:1 2:2 3:2 4:4 3:2 2:2','3:2 3:1 4:1 3:2 2:2 1:4 0:4','0:2 0:1 1:1 2:2 3:2 4:4 5:2 4:2','3:2 2:2 1:2 2:2 0:8','7:3 6:1 5:2 4:2 5:3 4:1 3:2 2:2','4:2 3:2 2:2 1:2 0:4 -1:2 0:2','4:2 4:1 5:1 4:2 3:2 5:4 4:4','3:2 2:2 1:2 2:2 0:8'],ney:[4,5]},
 a1:{bpm:114,root:146.8,sc:BAY,dr:['D.T.k.D.D.k.T.kk','D.T.k.D.D.TkT.k.'],lead:'oud',pad:.4,riq:1,bass:[0,0,3,0],
  seq:['0:2 1:2 2:2 3:2 2:2 1:2 0:4','3:3 2:1 3:2 4:2 3:4 2:2 1:2','4:4 5:2 4:2 3:2 4:2 3:2 2:2','3:2 2:2 1:2 2:2 1:2 0:6','4:2 4:2 5:2 6:2 5:4 4:4','6:2 5:2 4:2 3:2 4:8','5:2 4:2 3:2 2:2 3:2 2:2 1:2 2:2','1:4 0:12'],ney:[4,5,6]},
 a2:{bpm:102,root:130.8,sc:NAH,dr:['D..k..T.D..k..T.','D..k..T.D.kkT.k.'],lead:'bell',pad:1,riq:.6,bass:[0,5,3,4],
  seq:['0:2 2:2 4:2 7:2 6:4 5:2 4:2','5:2 4:2 3:2 2:2 1:4 0:4','3:2 5:2 7:2 5:2 4:4 3:2 2:2','1:2 2:2 1:2 -1:2 0:8','4:3 3:1 2:2 1:2 2:4 4:4','3:2 2:2 1:2 0:2 -1:4 0:4','7:4 6:4 5:4 4:4','3:2 2:2 1:2 -1:2 0:8'],ney:[4,6]},
 a3:{bpm:122,root:146.8,sc:HIJ,dr:['D.kTD.T.D.kTD.Tk','D.kTD.T.DkTkD.Tk'],lead:'oud',pad:.7,riq:1,bass:[0,1,3,0],
  seq:['4:2 4:1 5:1 4:2 3:2 4:4 2:2 1:2','3:2 3:1 4:1 3:2 2:2 1:4 0:4','0:2 1:2 3:2 4:2 5:3 4:1 3:4','2:2 3:2 2:2 1:2 0:8','7:2 6:2 5:2 6:2 7:4 5:4','4:2 5:2 4:2 3:2 2:4 1:4','3:2 2:1 3:1 4:2 2:2 1:3 2:1 1:4','0:6 1:2 0:8'],ney:[4,5]},
 a4:{bpm:110,root:130.8,sc:BAY,dr:['D..kT.k.D.D.T.k.','D..kT.k.D.kkT.kk'],lead:'bell',pad:1,riq:.8,bass:[0,3,4,0],
  seq:['0:3 2:1 4:4 3:2 2:2 1:4','2:3 3:1 4:4 5:2 4:2 2:4','4:2 5:2 7:4 6:2 5:2 4:4','3:2 2:2 1:4 0:8','7:4 5:2 6:2 4:4 5:4','3:3 4:1 5:2 4:2 3:4 2:4','4:2 3:2 2:2 3:2 1:4 2:4','1:4 0:12'],ney:[4,5,6]},
 boss:{bpm:134,root:146.8,sc:HIJ,dr:['D..kD.T.D..kD.Tk','D..kD.T.DkTkD.Tk'],lead:'oud',low:1,pad:.8,riq:1,stab:1,bass:[0,0,1,0],
  seq:['0:2 0:1 0:1 1:2 0:2 2:2 1:2 0:4','0:2 0:1 0:1 3:2 2:2 1:2 2:1 1:1 0:4','0:2 0:1 0:1 1:2 0:2 2:2 1:2 0:4','4:2 3:2 2:2 1:2 2:2 1:2 0:4','4:2 4:1 4:1 5:2 4:2 3:2 2:2 3:4','2:2 1:2 2:2 3:2 1:2 0:6','7:2 7:1 6:1 7:2 5:2 6:2 4:2 5:4','4:1 3:1 2:1 1:1 2:1 1:1 0:2 1:4 0:4'],ney:[4,5,6]}};
for(const k in TR)TR[k].ph=TR[k].seq.map((s,q)=>{let t=0;const o={};for(const e of s.split(' ')){const[d,l]=e.split(':').map(Number);o[t]=[d,l];t+=l}if(t!==16)throw new Error('ميزان '+k+' '+q);return o});
const OUD=[98,123.5,155.6,196,246.9,311.1,392,493.9,622.3,784],oud=f=>{let b=0;for(let i=1;i<10;i++)if(Math.abs(Math.log(OUD[i]/f))<Math.abs(Math.log(OUD[b]/f)))b=i;return['o'+b,f/OUD[b]]};
const hz=(T,d)=>T.root*2**(Math.floor(d/7)+T.sc[((d%7)+7)%7]/1200);
/* يجدول خطوة واحدة من المقطوعة */
const stepMus=(ac,to,T,st,t,I=1)=>{const bar=st/16|0,s=st%16,V=(k,g,r=1,p=0,d=0)=>voice(ac,'@'+k,t+rnd(0,.005),g*rnd(.85,1.08),r,to,p,d),q=60/T.bpm/4,ph=T.ph[bar%8],n=ph[s];
 const fill=bar%8===7&&s>=8,c=fill?'DkTkTkTT'[s-8]:T.dr[bar%2][s],acc=s%4===0?1:.8;
 if(c==='D')V('doum',.40*acc);if(c==='T')V('tek',.44*acc,1,.15);if(c==='k')V('ka',.23*rnd(.7,1.1),1,-.15);
 if(T.riq&&(s%4===2||(I>1&&s%2===0)))V('riq',.17*T.riq*(s%8===6?1.4:1),1,.3);
 if(n){const f=hz(T,n[0]),ln=n[1]*q;if(T.lead==='oud'){const L=T.low?.5:1,[k1,r1]=oud(f*L);V(k1,T.low?.46:.62,r1,-.12,T.low?ln*1.3:0);if(T.low){const[k2,r2]=oud(f);V(k2,.46,r2,.2,ln*1.5)}else if(n[1]>=4){const[k2,r2]=oud(f);for(let i=1;i<n[1];i++)voice(ac,'@'+k2,t+i*q,.17+.05*(i%2),r2,to,-.12)}}else V('bell',.42,f*2/440,-.1);
  if(T.ney.includes(bar%8)&&bar%16>7&&(n[1]>=2))V('ney',.24,f*2/440,.25,Math.max(.12,ln*.92))}
 const bd=T.bass[(bar/2|0)%4];if(c==='D'&&!fill||s===0)V('bass',.25,hz(T,bd)/2/55);
 if(T.pad&&s===0&&bar%2===0){const f=hz(T,bd);V('pad',.11*T.pad,f/110,-.3);V('pad',.08*T.pad,f*2/110,.3)}
 if(T.stab&&(s===0||(s===6&&bar%2)))V('stab',.17*I,hz(T,bd)/110,.1);if(T.stab&&I>1&&s%8===4)V('stab',.12,hz(T,bd+4)/110,-.2)};
let muT=null,muS=0,muN=0,mfT=16000,hbT=0;
const trackNow=()=>mode==='load'||cur==='splash'?null:mode==='menu'?'menu':mode==='end'?null:phase==='beast'&&B?'boss':foes.some(e=>e.mb)?'boss':'a'+Math.min(stage,4);
setInterval(()=>{if(!AC||!BUS||AC.state!=='running')return;const now=AC.currentTime,w=trackNow();
 const quiet=cur==='pause'||(mode==='play'&&cur!=='play'),f=quiet?420:mode==='choose'?750:mode==='play'&&P.hp/P.max<.25?1500:P.slowT>0?600:16000;if(f!==mfT){mfT=f;BUS.lp.frequency.setTargetAtTime(f,now,.12)}
 if(mode==='play'&&cur==='play'&&P.hp/P.max<.25&&now>hbT){hbT=now+.85;sfx('heart')}
 if(!w){muT=null;return}if(muN<now){muN=now+.06;if(!muT)muS=0}
 if(!opt.vm)return;while(muN<now+.2){if(muS%16===0&&muT!==w){muT=w;muS=0}if(!muT)muT=w;const T=TR[muT],I=muT==='boss'&&B&&B.ph>2?1.5:1;stepMus(AC,BUS.mus,T,muS,muN,I);muN+=60/(T.bpm*(I>1?1.05:1)*(muT==='boss'?1+stage*.03:1))/4;muS++}},55);
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
