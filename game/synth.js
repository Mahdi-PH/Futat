window.SYN=(()=>{
/* فُتات — مولّد الأصوات. منه صُنع sounds.mp3، ويعمل بديلًا إن تعذّر تحميل الملف */
const FS=44100,NZ=()=>Math.random()*2-1,DK=(t,k)=>Math.exp(-t/k),TH=Math.tanh;
const mk=(d,f)=>{const n=d*FS|0,a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=f(i/FS,i);return a};
const SV=()=>{const s={l:0,b:0,h:0,go(x,f,q){const g=2*Math.sin(Math.PI*Math.min(f,7000)/FS);for(let i=0;i<2;i++){s.l+=g*.5*s.b;s.h=x-s.l-q*s.b;s.b+=g*.5*s.h}return s}};return s};
const mixIn=(a,b,at=0,g=1)=>{const o=at*FS|0;for(let i=0;i<b.length&&i+o<a.length;i++)a[i+o]+=b[i]*g;return a};
const nrm=(a,p=.9)=>{let m=0;for(const v of a)m=Math.max(m,Math.abs(v));const g=m?p/m:1,n=a.length,f=Math.min(n,FS*.012|0);for(let i=0;i<n;i++)a[i]*=g*(i>n-f?(n-i)/f:1);return a};
/* لبنات الأصوات */
const thud=(d,f0,f1,k,dr=1.5)=>{let p=0;return mk(d,t=>{p+=TAU*(f1+(f0-f1)*DK(t,k*.35))/FS;return TH(Math.sin(p)*dr)*DK(t,k)})};
const modes=(d,L)=>mk(d,t=>{let s=0;for(const[f,g,k]of L)s+=Math.sin(TAU*f*t)*g*DK(t,k);return s*Math.min(1,t*2500)});
const hiss=(d,F,q,A)=>{const s=SV();return mk(d,t=>s.go(NZ(),F(t),q).b*A(t))};
const grains=(d,n,spread,lo,hi,len)=>{const a=new Float32Array(d*FS|0);for(let i=0;i<n;i++){const f=rnd(lo,hi),k=rnd(.3,1)*len,s=SV();mixIn(a,mk(k*5,t=>s.go(NZ(),f,.5).b*DK(t,k)),spread*Math.random()**1.6,rnd(.4,1))}return a};
/* حنجرة: نبضة + ترددات فم، للزئير والأنين */
const throat=(d,P,FM,A,br=.25,rough=0)=>{const f1=SV(),f2=SV(),f3=SV();let p=0,j=0;return mk(d,t=>{j+=(NZ()*.5-j)*.004;p+=P(t)*(1+j*rough*4)/FS;const u=p%1,g=(u<.6?Math.sin(u/.6*Math.PI)**2*1.6-.6:-.6+NZ()*.05)*(1+rough*.6*Math.sin(TAU*t*27+j*9)),x=g+NZ()*br,[a,b,c]=FM(t);return TH((f1.go(x,a,.22).b+f2.go(x,b,.2).b*.7+f3.go(x,c,.25).b*.35)*1.6)*A(t)})};
const seqn=(d,L)=>{const a=new Float32Array(d*FS|0);for(const[at,b,g]of L)mixIn(a,b,at,g);return a};
const pluck=(f,d,br=.5,dec=.996)=>{const out=new Float32Array(d*FS|0);for(const dt of[1,1.0035]){const N=FS/(f*dt),n=Math.floor(N),fr=N-n,b=new Float32Array(n+2);let lp=0;for(let i=0;i<n+2;i++){lp+=(NZ()-lp)*br;b[i]=lp}let i=0,y1=0;for(let k=0;k<out.length;k++){const a=b[i],c=b[(i+1)%(n+1)],y=(a*(1-fr)+c*fr)*.5+y1*.5;y1=a*(1-fr)+c*fr;b[i]=y*dec;out[k]+=a;i=(i+1)%(n+1)}}const s=SV();for(let k=0;k<out.length;k++){const v=out[k];out[k]=v*.7+s.go(v,230,.6).b*.6}return nrm(out,.8)};
const bump=(t,a,b)=>t<a?t/a:DK(t-a,b);

/* ---------- المؤثرات ---------- */
const SFX={
 /* الشوكة */
 swing:[.30,3,()=>seqn(.28,[[0,hiss(.26,t=>600+2600*Math.sin(Math.min(1,t/.17)*Math.PI)**1.5,.55,t=>Math.sin(Math.min(1,t/.2)*Math.PI)**2),1],[.05,modes(.2,[[3150,.10,.05],[4720,.06,.04]]),1]])],
 swingBig:[.42,2,()=>seqn(.42,[[0,hiss(.4,t=>350+2000*Math.sin(Math.min(1,t/.27)*Math.PI)**1.5,.5,t=>Math.sin(Math.min(1,t/.32)*Math.PI)**2),1],[.09,modes(.3,[[2350,.16,.10],[3720,.09,.07],[5410,.05,.05]]),1]])],
 /* الضربات حسب المادة */
 hit0:[.62,4,()=>seqn(.26,[[0,thud(.14,230,95,.045,2),.9],[0,grains(.24,12,.055,1500,5200,.007),2.2],[.004,modes(.08,[[430,.4,.018],[910,.2,.012]]),1]])],
 hit1:[.6,4,()=>{const s=SV();return seqn(.3,[[0,thud(.18,340,120,.05,1.6),.8],[0,mk(.24,t=>s.go(NZ(),260+1100*DK(t,.045),.18).b*bump(t,.006,.06)*(1+.5*Math.sin(TAU*38*t))),1.6],[.05,grains(.15,4,.06,900,2200,.008),.7]])}],
 hit2:[.6,4,()=>seqn(.36,[[0,thud(.12,300,140,.03,2),.6],[0,modes(.3,[1,2,3,4,5,6].map(()=>[rnd(2600,6800),rnd(.12,.3),rnd(.02,.07)])),1],[0,grains(.25,14,.09,3200,6800,.005),1.7],[0,modes(.08,[[720,.5,.02],[1310,.3,.015]]),1]])],
 hitB:[.85,4,()=>{const s=SV();return seqn(.34,[[0,thud(.32,165,48,.10,2.6),1],[0,mk(.14,t=>s.go(NZ(),520+900*DK(t,.02),.5).b*DK(t,.028)),2.6],[0,modes(.12,[[262,.5,.035],[415,.35,.025]]),1],[.002,modes(.22,[[2350,.08,.05],[3720,.05,.04]]),1],[.01,grains(.1,4,.03,500,1300,.01),.8]])}],
 crit:[.95,2,()=>seqn(.6,[[0,thud(.5,190,40,.15,3.2),1],[0,grains(.2,8,.03,1200,4200,.012),1.5],[.004,modes(.55,[[1870,.2,.16],[2810,.16,.13],[4230,.10,.09],[6110,.05,.06]]),1]])],
 block:[.75,3,()=>seqn(.4,[[0,modes(.35,[[372,.7,.06],[715,.45,.045],[1180,.3,.03],[1960,.15,.02]]),1],[0,grains(.05,3,.01,2500,5000,.004),1.3],[0,thud(.1,180,120,.03),.5]])],
 guard:[.7,1,()=>seqn(.9,[[0,modes(.85,[[522,.4,.3],[848,.3,.24],[1243,.22,.18],[1904,.15,.12],[2860,.1,.08]]),1],[0,thud(.1,240,140,.03),.7]])],
 die0:[.6,3,()=>seqn(.6,[[0,thud(.16,200,70,.05,2),.9],[0,grains(.55,38,.34,1100,5200,.008),1.8]])],
 die1:[.65,3,()=>{const s=SV();let p=0;return seqn(.5,[[0,mk(.12,t=>{p+=TAU*(160+1100*(t/.09)**2)/FS;return Math.sin(p)*bump(t,.02,.03)}),1],[.07,mk(.3,t=>s.go(NZ(),300+1500*DK(t,.06),.25).b*bump(t,.004,.08)),1.7],[.1,grains(.3,9,.2,700,2400,.012),.8]])}],
 die2:[.7,2,()=>seqn(.95,[[0,thud(.2,240,80,.06,2),.8],[0,modes(.9,Array.from({length:14},()=>[rnd(2200,6900),rnd(.06,.2),rnd(.04,.22)])),1],[0,grains(.85,46,.5,2600,6900,.007),1.5]])],
 breakP:[1,1,()=>seqn(1.4,[[0,thud(.5,210,42,.16,3),1],[0,grains(1,30,.4,700,4800,.016),1.7],[.01,modes(1.2,[[587,.25,.4],[880,.2,.35],[1175,.18,.3],[1760,.1,.25]]),1]])],
 /* البطل */
 hurt:[.85,3,()=>{const f=rnd(.92,1.08);return seqn(.42,[[0,thud(.22,150,55,.07,2.5),.9],[.015,throat(.34,t=>(205-150*t)*f,t=>[720-500*t,1180,2500],t=>bump(t,.02,.09),.15,.2),1.1],[0,grains(.1,5,.03,1500,4000,.008),1]])}],
 dash:[.42,2,()=>hiss(.3,t=>700+4200*Math.min(1,t/.16),.6,t=>Math.sin(Math.min(1,t/.26)*Math.PI)**1.5)],
 step:[.11,4,()=>seqn(.09,[[0,modes(.08,[[rnd(820,1050),.5,.012],[rnd(2100,2700),.25,.007]]),1],[0,thud(.05,170,110,.015),.6]])],
 heal:[.5,1,()=>seqn(.9,[0,2,4,7].map((n,i)=>[i*.07,modes(.6,[[523*2**(n/12),.4,.2],[1046*2**(n/12),.15,.12]]),1]))],
 pick:[.5,2,()=>seqn(.4,[[0,modes(.3,[[784,.4,.09],[1568,.15,.05]]),1],[.07,modes(.33,[[1175,.45,.11],[2350,.15,.06]]),1],[0,grains(.05,3,.02,2000,4000,.005),.6]])],
 revive:[.9,1,()=>seqn(1.8,[[0,hiss(.8,t=>400+4500*t,.5,t=>t/.8*.5),1],...[0,4,7,12,16].map((n,i)=>[.12+i*.1,modes(1.2,[[294*2**(n/12),.35,.5],[588*2**(n/12),.18,.35],[882*2**(n/12),.08,.25]]),1])])],
 heart:[.6,1,()=>seqn(.5,[[0,thud(.2,70,44,.06,1.6),1],[.2,thud(.2,62,40,.06,1.6),.7]])],
 /* الوحش */
 roar:[1,2,()=>{const f=rnd(.9,1.05);return seqn(1.7,[[0,throat(1.6,t=>(72+58*Math.sin(Math.min(1,t/1.2)*Math.PI)**.7)*f,t=>[420+420*Math.sin(Math.min(1,t/1.1)*Math.PI),980+500*Math.sin(Math.min(1,t/.9)*Math.PI),2300],t=>Math.min(1,t/.12)*(t>1?DK(t-1,.22):1),.55,.9),1],[0,thud(1.2,62,38,.6,2),.55]])}],
 growl:[.5,3,()=>throat(.55,t=>68+18*t+rnd(-1,1),t=>[330+240*t,820,1900],t=>Math.sin(Math.min(1,t/.55)*Math.PI)**.8,.4,1)],
 yelp:[.9,1,()=>throat(1.1,t=>230-140*t,t=>[800-420*t,1500-500*t,2600],t=>Math.min(1,t/.03)*(t>.6?DK(t-.6,.16):1),.35,.7)],
 chomp:[.95,2,()=>seqn(.4,[[0,modes(.12,[[880,.5,.02],[1420,.4,.016],[2350,.2,.01]]),1],[0,thud(.3,185,58,.08,3),1],[.0,grains(.1,6,.02,1800,4800,.006),1.6],[.07,modes(.08,[[760,.25,.015],[1260,.2,.012]]),1]])],
 stomp:[1,2,()=>seqn(1.1,[[0,thud(1,88,30,.32,3),1],[0,hiss(.5,t=>200+900*DK(t,.08),.6,t=>DK(t,.12)),1.3],[.09,modes(.9,[[1870,.05,.2],[2430,.05,.24],[3310,.04,.16],[4120,.03,.12]]),1],[.13,grains(.8,12,.4,1500,4500,.008),.5]])],
 pad4:[.35,3,()=>thud(.22,95,46,.07,2)],
 fireB:[.75,1,()=>{const s=SV(),q=SV();return mk(1.2,t=>{const n=NZ();return TH((s.go(n,620+330*Math.sin(t*9),.7).l*1.5+q.go(n*(Math.random()<.02?6:.4),2200,.8).b*.5)*2)*Math.min(1,t/.06)*(t>.9?DK(t-.9,.1):1)})}],
 iceB:[.6,1,()=>seqn(.8,[[0,hiss(.5,t=>3000+2500*DK(t,.1),.4,t=>DK(t,.12)),.9],[0,modes(.75,[[1760,.2,.18],[2637,.18,.15],[3951,.12,.12],[5274,.08,.1]]),1]])],
 charge:[.8,1,()=>{const a=new Float32Array(1.5*FS|0);for(let i=0;i<13;i++)mixIn(a,thud(.18,120,52,.05,2.4),i*.105,.6+.4*(i%2));return mixIn(a,hiss(1.4,t=>250+500*t,.7,t=>.5*Math.min(1,t*4)),0,.8)}],
 dizzy:[.55,1,()=>seqn(1.2,[[0,mk(1.1,t=>Math.sin(TAU*(620*t+38*Math.sin(TAU*5.5*t)/5.5))*DK(t,.5)*.4),1],[0,modes(1,[[1318,.2,.3],[1568,.18,.35],[1976,.12,.3]]),1]])],
 call:[.7,1,()=>seqn(1,[[0,throat(.8,t=>120+90*Math.sin(t*14),t=>[500,1300,2400],t=>Math.sin(Math.min(1,t/.8)*Math.PI),.4,.6),1],[.3,grains(.5,16,.3,900,3000,.012),1]])],
 gulp:[.95,1,()=>{let p=0;return seqn(1.7,[[0,grains(.4,16,.3,900,3400,.012),1.3],[.42,mk(.3,t=>{p+=TAU*(230-420*t+1500*Math.max(0,t-.16)**1.3)/FS;return Math.sin(p)*bump(t,.03,.12)}),1.2],[.78,throat(.8,t=>74+10*Math.sin(t*20),t=>[360+160*Math.sin(t*6),760,1700],t=>Math.min(1,t/.05)*(t>.5?DK(t-.5,.12):1),.35,1),.9]])}],
 /* الجنود */
 squeak:[.22,3,()=>{let p=0;const f=rnd(.9,1.2);return mk(.16,t=>{p+=TAU*(620+900*t/.16)*f/FS;return Math.sin(p+.8*Math.sin(p*2))*Math.sin(t/.16*Math.PI)})}],
 swell:[.3,2,()=>{let p=0;return mk(.5,t=>{p+=TAU*(150+260*t+14*Math.sin(t*60))/FS;return TH(Math.sin(p)*1.5)*(t/.5)*.8*(t>.46?(.5-t)/.04:1)})}],
 spit:[.5,3,()=>{let p=0;return seqn(.2,[[0,mk(.08,t=>{p+=TAU*(900*DK(t,.02)+140)/FS;return Math.sin(p)*DK(t,.02)}),1],[0,hiss(.15,t=>1500,.6,t=>DK(t,.02)),1.4]])}],
 slam:[.85,2,()=>seqn(.7,[[0,thud(.55,130,40,.13,3),1],[0,grains(.6,26,.22,2200,6500,.008),1.4],[0,modes(.15,[[540,.4,.03],[980,.25,.02]]),1]])],
 stab:[.35,3,()=>seqn(.16,[[0,hiss(.13,t=>1800+3000*t/.13,.5,t=>Math.sin(t/.13*Math.PI)),1],[.06,modes(.08,[[1350,.3,.012]]),1]])],
 /* التعويذات */
 fire:[.7,1,()=>{const s=SV();return seqn(.7,[[0,mk(.65,t=>s.go(NZ(),300+2600*Math.min(1,t/.2)*DK(Math.max(0,t-.2),.2),.6).l*bump(t,.14,.17)),1.6],[.05,grains(.5,14,.35,1500,4500,.005),.8],[0,thud(.3,90,140,.12),.5]])}],
 boom:[1,2,()=>{const s=SV();return seqn(1.5,[[0,thud(1.1,140,32,.34,3.5),1],[0,mk(1.2,t=>TH(s.go(NZ(),140+3200*DK(t,.09),.7).l*2.4)*DK(t,.26)),1.1],[.08,grains(1.3,44,1,1200,4800,.006),.7]])}],
 bolt:[.9,2,()=>{const s=SV();let h=1,q=0;return seqn(1.5,[[0,mk(.4,t=>{if(--q<0){q=rnd(10,140);h=Math.random()<.5?1:-1}return s.go(h*(.6+NZ()*.6),5200*DK(t,.2)+500,.6).h*DK(t,.1)}),1],[0,thud(.3,900,60,.06,3),.6],[.06,hiss(1.4,t=>90+500*DK(t,.2),.8,t=>DK(t,.4)*(.7+.3*Math.sin(t*37))),1.5]])}],
 whistle:[.22,2,()=>{let p=0;return mk(.55,t=>{p+=TAU*(1500-1500*t)/FS;return Math.sin(p)*Math.min(1,t*8)*.8})}],
 plop:[.7,3,()=>{const s=SV();return seqn(.35,[[0,thud(.3,170,52,.08,2.4),1],[0,mk(.2,t=>s.go(NZ(),400+1200*DK(t,.04),.3).b*DK(t,.05)),1.3]])}],
 beam:[.62,1,()=>{let a=0,b=0,c=0;const s=SV();return mk(1.55,t=>{const v=1+.012*Math.sin(t*44);a=(a+196*v/FS)%1;b=(b+294.7*v/FS)%1;c=(c+393*v/FS)%1;const x=(a+b+c)*2/3-1;return(s.go(x,900+1500*Math.min(1,t/.4)+300*Math.sin(t*31),.35).l+Math.sin(TAU*1568*t)*.08*Math.sin(t*50))*Math.min(1,t/.08)*(t>1.35?Math.max(0,(1.55-t)/.2):1)})}],
 ice:[.7,1,()=>seqn(1.5,[[0,hiss(1,t=>5200-2500*t,.35,t=>bump(t,.05,.22)),.8],...Array.from({length:11},(_,i)=>[i*.035,modes(.9,[[880*2**([0,3,7,10,12,15,19,22,24,27,31][i]/12),.2,.22],[1760*2**(i/9),.08,.1]]),1]),[.02,grains(.6,16,.3,3000,6800,.006),1]])],
 storm:[.55,1,()=>{const s=SV(),q=SV();return mk(5,t=>{const e=Math.min(1,t/.5)*Math.min(1,(5-t)/.7);return(s.go(NZ(),420+260*Math.sin(t*5.2)+140*Math.sin(t*11),.28).b*1.3+q.go(NZ()*(Math.random()<.01?5:.12),2600,.6).b*.7)*e})}],
 salt:[.8,1,()=>{let p=0;const a=mk(1.6,t=>{p+=TAU*(60+800*DK(t,.35))/FS;return Math.sin(p+Math.sin(p*.5))*bump(t,.02,.55)*(.75+.25*Math.sin(TAU*9*t*DK(t,1)))});return seqn(2.2,[[0,a,1],...[.5,.95,1.45,1.95].map((t,i)=>[t,modes(.12,[[i%2?1500:1900,.3,.015],[3200,.12,.01]]),1])])}],
 lid:[.8,1,()=>seqn(1.8,[[0,modes(1.7,[[311,.4,.55],[523,.35,.45],[846,.28,.35],[1243,.2,.26],[1902,.14,.18],[2710,.08,.12]]),1],[0,thud(.12,260,150,.03),.8]])],
 broth:[.7,1,()=>{const a=seqn(1.6,[0,4,7,12].map((n,i)=>[i*.13,modes(1.1,[[392*2**(n/12),.35,.35],[784*2**(n/12),.12,.2]]),1]));for(let i=0;i<14;i++){let p=0;const f=rnd(300,700);mixIn(a,mk(.07,t=>{p+=TAU*(f+f*9*t)/FS;return Math.sin(p)*Math.sin(t/.07*Math.PI)}),rnd(.1,1.3),.25)}return a}],
 steam:[.65,1,()=>seqn(.8,[[0,hiss(.7,t=>4200-2600*t,.7,t=>bump(t,.02,.16)),1.2],[0,thud(.2,120,320,.05),.8],[.2,thud(.15,320,140,.04),.5]])],
 knives:[.6,1,()=>seqn(1.2,[0,1,2,3].map(i=>[i*.085,modes(.9,[[2093*(1+i*.12),.22,.2],[3322*(1+i*.12),.15,.15],[5070*(1+i*.1),.08,.09]]),1]).concat([[0,hiss(.5,t=>2500+4500*t,.4,t=>Math.sin(Math.min(1,t/.45)*Math.PI)),.5]]))],
 ally:[.7,1,()=>seqn(1,[[0,thud(.15,150,420,.05),1],[.03,grains(.3,14,.16,1100,4200,.008),1.2],...[0,4,7].map((n,i)=>[.16+i*.1,modes(.5,[[587*2**(n/12),.35,.14],[1174*2**(n/12),.12,.08]]),1])])],
 blast:[.7,2,()=>seqn(.6,[[0,thud(.5,170,45,.13,3),1],[0,hiss(.4,t=>300+1800*DK(t,.05),.6,t=>DK(t,.09)),1.4]])],
 no:[.3,1,()=>seqn(.2,[[0,modes(.08,[[220,.5,.02]]),1],[.08,modes(.1,[[196,.5,.02]]),1]])],
 ready:[.24,1,()=>modes(.5,[[1318,.4,.13],[1976,.3,.1],[2637,.12,.07]])],
 /* الواجهة */
 tap:[.4,2,()=>seqn(.09,[[0,modes(.08,[[640,.6,.014],[1410,.3,.009]]),1]])],
 back:[.4,1,()=>seqn(.12,[[0,modes(.1,[[430,.6,.016],[910,.25,.01]]),1]])],
 equip:[.55,1,()=>seqn(.6,[[0,modes(.5,[[1568,.3,.12],[2350,.25,.1],[3720,.12,.06]]),1],[0,modes(.06,[[600,.5,.012]]),1]])],
 take:[.65,1,()=>seqn(1.2,[[0,pluck(294,1,.6),.9],[.09,pluck(441,1,.6),.8]])],
 splash:[.95,1,()=>seqn(2,[[0,modes(.12,[[880,.5,.02],[1420,.4,.016]]),1],[0,thud(.6,180,40,.2,3),1],[.0,grains(.4,16,.2,1500,4800,.007),1.2],[.12,modes(1.8,[[147,.4,.7],[294,.3,.6],[440,.2,.5],[587,.16,.45]]),.9]])],
 start:[.85,1,()=>seqn(1.6,[[0,thud(.4,100,56,.12,2),1],[.16,thud(.4,100,56,.12,2),.8],[.32,thud(.7,100,50,.2,2.4),1],[.32,modes(1.2,[[294,.3,.5],[441,.25,.4],[588,.18,.35]]),1],[.32,grains(.4,8,.1,3000,6500,.012),.7]])],
 reward:[.8,1,()=>seqn(2,[0,1,4,5,7,12].map((n,i)=>[i*.075,pluck(294*2**(n/12),1.4,.65),.6]).concat([[.45,modes(1.4,[[1174,.2,.5],[1760,.15,.4]]),1]]))],
 win:[.95,1,()=>{const a=seqn(4,[0,4,5,7,8,11,12,16].map((n,i)=>[i*.1,pluck(220*2**(n/12),1.8,.65),.55]));for(let i=0;i<14;i++)mixIn(a,thud(.2,i%2?210:105,i%2?170:58,.05,1.6),.1+i*.075,.25+i*.03);for(const n of[0,7,12,16])mixIn(a,modes(2.6,[[293.7*2**(n/12),.2,.9],[587*2**(n/12),.1,.6]]),1.15,1);return mixIn(a,thud(.9,110,48,.3,2.5),1.15,1)}],
 lose:[.9,1,()=>seqn(3.4,[8,7,5,4,1,0].map((n,i)=>[i*.24,pluck(196*2**(n/12),1.8,.35),.6]).concat([[1.6,thud(1.4,80,34,.5,2),.9],[2.1,throat(1,t=>70+8*Math.sin(t*22),t=>[380+120*Math.sin(t*5),760,1700],t=>Math.min(1,t/.06)*(t>.6?DK(t-.6,.14):1),.35,1),.7]]))]};
const OUD=[98,123.5,155.6,196,246.9,311.1,392,493.9,622.3,784];
/* ---------- الآلات ---------- */
const INS={
 ...Object.fromEntries(OUD.map((f,i)=>['o'+i,()=>pluck(f,2.3-i*.12,.42+i*.015,.9978-i*.0006)])),
 bass:()=>nrm(mk(.9,t=>TH((Math.sin(TAU*55*t)+.35*Math.sin(TAU*110*t)*DK(t,.2)+.25*Math.sin(TAU*165*t)*DK(t,.16)+.2*Math.sin(TAU*275*t)*DK(t,.09))*2)*bump(t,.006,.34)),.8),
 doum:()=>nrm(seqn(.5,[[0,thud(.48,170,70,.15,2.4),1],[0,modes(.09,[[215,.5,.03],[430,.4,.02],[690,.2,.012]]),1.1]]),.9),
 tek:()=>nrm(seqn(.2,[[0,hiss(.12,t=>2600,.5,t=>DK(t,.018)),1],[0,modes(.18,[[1180,.4,.03],[1890,.45,.025],[2960,.2,.018]]),1]]),.8),
 ka:()=>nrm(seqn(.14,[[0,hiss(.09,t=>3300,.6,t=>DK(t,.012)),1],[0,modes(.1,[[1520,.35,.016],[2540,.25,.012]]),1]]),.7),
 riq:()=>nrm(seqn(.24,[[0,hiss(.2,t=>6800,.35,t=>DK(t,.045)),1],[0,modes(.2,[[5230,.15,.05],[6410,.15,.06],[6900,.1,.04]]),1]]),.6),
 ney:()=>{const s=SV();let p=0;return nrm(mk(1.7,t=>{const v=1+.006*Math.sin(TAU*5.3*t)*Math.min(1,t*2.5)-.03*DK(t,.03);p+=TAU*440*v/FS;return(Math.sin(p)+.32*Math.sin(2*p)+.12*Math.sin(3*p)+s.go(NZ(),900,.35).b*(.16+.5*DK(t,.05)))*Math.min(1,t/.07)*(t>1?DK(t-1,.22):1)}),.7)},
 pad:()=>{const ph=[0,0,0,0,0],r=[1,1.004,.996,1.5,1.503],s=SV();return nrm(mk(5,t=>{let x=0;for(let i=0;i<5;i++){ph[i]=(ph[i]+110*r[i]/FS)%1;x+=(ph[i]*2-1)*(i>2?.6:1)}return s.go(x,420+160*Math.sin(t*.9),.7).l*Math.min(1,t/1.1)*Math.min(1,(5-t)/1.6)}),.6)},
 bell:()=>nrm(mk(2,t=>Math.sin(TAU*440*t+2.2*DK(t,.25)*Math.sin(TAU*440*3.5*t))*DK(t,.55)+.3*Math.sin(TAU*1320*t)*DK(t,.2)),.6),
 stab:()=>{const ph=[0,0,0];const s=SV();return nrm(mk(.5,t=>{let x=0;for(let i=0;i<3;i++){ph[i]=(ph[i]+[110,110.8,220.6][i]/FS)%1;x+=ph[i]*2-1}return s.go(x,300+2400*DK(t,.07),.6).l*DK(t,.13)}),.7)}};

const RAW={};
const bakeAudio=async tick=>{const L=[...Object.entries(SFX).flatMap(([k,[,n,f]])=>Array.from({length:n},(_,i)=>[k+'#'+i,()=>nrm(f())])),...Object.entries(INS).map(([k,f])=>['@'+k,f])];let t=performance.now();for(let i=0;i<L.length;i++){RAW[L[i][0]]=L[i][1]();if(performance.now()-t>40){tick&&tick(i/L.length);await new Promise(r=>setTimeout(r,0));t=performance.now()}}};

return{SFX,INS,RAW,bakeAudio,OUD}})();
