/* فُتات — وحشان جديدان: الراكون اللص والسلطعون الغاضب (النحت) */
/* عظام الراكون: جذع، رأس، -، عضدان، كفّان، ساقان، ذيل ×3 */
const RBC=[{p:[0,.80,0],u:-1},{p:[0,2.02,.0],u:0},{p:[0,2.2,.3],u:1},{p:[-.70,1.72,0],u:0},{p:[.70,1.72,0],u:0},{p:[-1.14,1.40,.06],u:3},{p:[1.14,1.40,.06],u:4},{p:[-.62,.55,0],u:-1},{p:[.62,.55,0],u:-1},{p:[0,.62,-.66],u:0},{p:[0,1.0,-1.36],u:9},{p:[0,1.75,-1.70],u:10}];
/* عظام السلطعون: جسم، حاجبان، ذراع وكماشة وإصبع كبيرة، ذراع وكماشة صغيرة، 6 أرجل */
const RBK=[{p:[0,1.0,0],u:-1},{p:[0,2.05,.75],u:0},{p:[-1.08,1.15,.35],u:0},{p:[-1.50,1.13,.84],u:2},{p:[-2.06,1.62,1.18],u:3},{p:[1.08,1.12,.35],u:0},{p:[1.42,1.18,.72],u:5},...[[-.85,.55],[-1.0,0],[-.80,-.60],[.85,.55],[1.0,0],[.80,-.60]].map(([x,z])=>({p:[x,.80,z],u:-1}))];
const BE_={};/* عيونهما */
const BJ=[
['coon',()=>{const c0=[.128,.132,.325],c1=[.062,.060,.140],CR=[.78,.53,.285],DK=[.026,.019,.027],DK2=[.040,.029,.036],PC=[.80,.44,.29],RDI=[.30,.012,.010],RD=[.60,.010,.010],RD2=[.92,.115,.080],LT=[.26,.082,.024],BG=[.40,.135,.030],TL=[.30,.215,.285];
 const TOR=[E([0,.98,0],[1.02,.80,.82],c0,{g:.22}),E([0,1.62,-.04],[.76,.60,.62],c0,{k:.30,g:.22})],HD=[E([0,2.56,0],[1.00,.64,.78],c0,{b:1,k:.10,g:.22}),E([0,2.20,.36],[.74,.36,.52],c0,{b:1,k:.18,g:.22}),E([0,2.42,.80],[.27,.17,.24],CR,{b:1,k:.16,g:.2})],
 S=surf([HD],.1),ST=surf([TOR],.2),on=(x,y,d=0)=>[x,y,S.z(x,y)+d],ot=(x,y,d=0)=>[x,y,ST.z(x,y)+d];BE_.coon=[.330,2.625,S.z(.33,2.625)-.055,.228];
 const tuft=(s,a,b,r,c=c0)=>tube([[a[0]*s,a[1],a[2]],[(a[0]*.45+b[0]*.55)*s,a[1]*.5+b[1]*.5-.02,a[2]*.5+b[2]*.5],[b[0]*s,b[1],b[2]]],t=>r*(1-t)**.92+.008,c,{b:1,k:.045,kc:.03,g:.2},9);
 const fang=(x,y,l,r,up)=>tube([on(x,y,-.045),on(x,y+(up?1:-1)*l*.55,-.012),on(x*1.01,y+(up?1:-1)*l,.005)],t=>r*(1-t)**.75+.010,TTH,{b:1,k:.006,kc:.006,g:.75},7);
 const mf=(x,y,z)=>{const u=x/.45,yu=2.345-.035*u*u;return Math.max(y-yu,(Math.hypot(u,Math.min(0,y-2.30)/.31)-1)*.31,  .50-.30*u*u-z)},MO={c:MTH,b:1,bc:[0,2.2,.7],br:.75,g:.35};
 /* المنديل: قشرة فوق الجذع مقصوصة مثلثًا */
 const kb_=[E([0,.98,0],[1.10,.88,.90]),E([0,1.62,-.04],[.87,.71,.74])],kf=(x,y,z)=>Math.max(Math.min(kb_[0].f(x,y,z),kb_[1].f(x,y,z)),(Math.abs(x)-.98*(y-1.17)/.82)*.62,y-2.06,.10-z),KER={c:RD,k:.010,kc:.008,g:.32,bc:[0,1.6,.4],br:1.15,f:kf},chk=(a,o)=>({c:RD2,paint:1,kc:.010,g:.32,bc:[0,1.6,.4],br:1.2,f:(x,y,z)=>{const u=x*Math.cos(a)+(y-1.17)*Math.sin(a),m=((u/.36)%1+1)%1;return Math.max((Math.abs(m-.5)-.22)*.36,kf(x,y,z)-.02)}});
 M.b_coon=sculpt([TOR,HD,
  /* بطن كريمي بحواف فرو */E([0,.94,.62],[.70,.80,.44],CR,{paint:1,kc:.06,g:.15}),Array.from({length:16},(_,i)=>{const a=-.5+i/15*4.14,x=Math.cos(a)*.70,y=.94+Math.sin(a)*.78;return E(ot(x,y),[.09,.13,.10],CR,{paint:1,kc:.04,g:.15,R:[0,0,a-1.57]})}),
  /* خدّان كريميان وقناع */E([0,2.17,.80],[.83,.33,.80],CR,{b:1,paint:1,kc:.035,g:.15}),sym(s=>[E([.43*s,2.62,.60],[.45,.245,.50],DK,{b:1,paint:1,kc:.02,g:.25,R:[0,0,.10*s]}),E([.76*s,2.52,.42],[.20,.12,.40],DK,{b:1,paint:1,kc:.02,g:.25,R:[0,0,-.35*s]})]),E([0,2.80,.60],[.10,.22,.4],c0,{b:1,paint:1,kc:.03,g:.2}),
  sym(s=>[tuft(s,[.78,2.60,.08],[1.16,2.70,-.04],.20),tuft(s,[.78,2.42,.12],[1.24,2.46,.0],.23),tuft(s,[.70,2.22,.12],[1.12,2.16,.0],.21),tuft(s,[.60,2.55,-.40],[.86,2.42,-.62],.18),
   /* أذنان */E([.63*s,3.06,-.08],[.265,.33,.145],c1,{b:1,k:.05,g:.25,R:[0,0,-.36*s]}),E([.645*s,3.065,.055],[.170,.225,.085],PC,{b:1,cut:1,k:.015,kc:.012,g:.2,R:[0,0,-.36*s]}),E([.640*s,3.045,.0],[.095,.155,.10],RDI,{b:1,paint:1,kc:.018,g:.2,R:[0,0,-.36*s]}),
   E(on(.330*s,2.625),[.215,.212,.06],DK,{b:1,cut:1,k:.012}),{...gbrow(on,s,[.035,2.725],[.2,2.83],[.590,2.920],.080,DK,.095,.066),b:1}]),
  [[0,3.10,.10,0,3.24,-.10],[-.14,3.12,.0,-.20,3.26,-.24],[.14,3.12,0,.18,3.26,-.24],[0,2.95,-.55,0,3.02,-.86],[-.35,2.86,-.5,-.45,2.84,-.84],[.35,2.86,-.5,.45,2.84,-.84],[0,2.62,-.66,0,2.50,-.96],[-.4,2.45,-.6,-.52,2.28,-.82],[.4,2.45,-.6,.52,2.28,-.82]].map(q=>tuft(1,q.slice(0,3),q.slice(3),.13)),
  /* فم عريض: أعلاه مستقيم وأسفله مدوّر */{...MO,cut:1,k:.012,f:mf},{...MO,paint:1,kc:.012,f:(x,y,z)=>mf(x,y,z)-.014},E([0,2.045,.66],[.28,.10,.20],TNG,{b:1,k:.012,kc:.010,g:.7}),
  E(on(0,2.500,.030),[.125,.090,.085],DK2,{b:1,k:.015,kc:.010,g:.75}),fang(-.265,2.345,.095,.042),fang(.265,2.345,.095,.042),fang(-.250,2.085,.095,.045,1),fang(.250,2.085,.095,.045,1),X(on(0,2.330,-.030),[.13,.020,.03],.012,TTH,{b:1,k:.004,g:.7}),
  tube([on(-.42,2.19,-.02),on(-.27,2.020,.0),on(0,1.965,.01),on(.27,2.020,.0),on(.42,2.19,-.02)],()=>.045,CR,{b:1,k:.04,g:.2},10),
  KER,chk(.78,0),chk(-.78,.1),hoop([0,1.955,-.05],.80,.70,{w:()=>.085,th:()=>.075},RD,{k:.03,kc:.01,g:.32},t=>.05*Math.cos(t*TAU),30),E([0,1.98,-.78],[.13,.105,.10],RD,{k:.015,g:.35}),sym(s=>[tube([[.02*s,1.97,-.78],[.12*s,1.86,-.86],[.17*s,1.67,-.87]],t=>.055+.075*t,RD,{k:.02,g:.35},7),E([.20*s,2.02,-.80],[.13,.085,.075],RD2,{k:.02,g:.35,R:[0,0,.35*s]})]),
  /* الحزام والإبزيم والحقيبة */hoop([0,.900,0],1.040,.845,{w:()=>.088,th:()=>.050},LT,{k:.008,kc:.006,g:.4},t=>0,40),X([0,.895,.868],[.250,.190,.055],.050,GLD,{k:.004,m:1,g:.85}),X([0,.895,.915],[.165,.110,.060],.030,LT,{cut:1,k:.004,g:.4}),X([.06,.895,.905],[.125,.026,.022],.018,GLD,{k:.003,m:1,g:.85}),
  X([.86,.80,.56],[.195,.250,.130],.105,BG,{k:.010,g:.35,R:[0,.85,.10]}),X([.885,.945,.590],[.200,.115,.135],.055,LT,{k:.010,g:.4,R:[0,.85,.10]}),E([.975,.840,.695],[.038,.038,.034],GLD,{k:.004,m:1,g:.85}),
  sym(s=>{const u=s<0?3:4,f=s<0?5:6,l=s<0?7:8,m=p=>[p[0]*s,p[1],p[2]];return[
   /* ذراعان وكفّان */C(m([.62,1.72,-.02]),m([1.10,1.42,.05]),.330,.262,c0,{b:u,k:.14,g:.22}),C(m([1.08,1.43,.05]),m([1.28,1.18,.11]),.250,.235,DK2,{b:f,kb:.07,k:.06,kc:.02,g:.35}),E(m([1.33,1.04,.14]),[.270,.255,.275],DK2,{b:f,kb:.07,k:.06,g:.35}),
   [[1.17,.30],[1.33,.36],[1.49,.28]].map(([x,z])=>[C(m([x,.96,z]),m([x-.02,.80,z+.05]),.112,.105,DK2,{b:f,kb:.07,k:.018,g:.35}),C(m([x-.02,.80,z+.05]),m([x-.05,.70,z-.03]),.105,.090,DK2,{b:f,kb:.07,k:.03,g:.35})]),C(m([1.10,1.08,.24]),m([.96,.92,.30]),.105,.092,DK2,{b:f,kb:.07,k:.03,g:.35}),
   /* ساقان وقدمان */E(m([.60,.46,-.02]),[.44,.40,.46],c0,{b:l,k:.16,g:.22}),C(m([.62,.40,0]),m([.66,.20,.04]),.30,.28,DK2,{b:l,k:.05,kc:.03,g:.35}),E(m([.68,.145,.16]),[.350,.165,.42],DK2,{b:l,k:.05,g:.35}),[-.20,0,.20].map((x,i)=>E(m([.68+x,.135,.46-Math.abs(x)*.22]),[.125,.130,.175],DK2,{b:l,k:.015,g:.35}))]}),
  /* الذيل المخطط */tube([[0,.60,-.62],[0,.66,-1.02],[0,1.05,-1.46],[0,1.72,-1.72],[0,2.36,-1.68],[0,2.62,-1.60]],t=>.270+.23*Math.sin(Math.min(1,t*1.25)*1.57),t=>(Math.floor(t*8.99+.02)%2?TL:DK2),{b:9,k:.05,kb:.10,kc:.020,g:.2},36).map((p,i,A)=>({...p,b:i<A.length*.30?9:i<A.length*.62?10:11})),E([0,2.76,-1.56],[.40,.36,.40],DK2,{b:11,k:.10,g:.2})],
  {h:.0330,lo:[-1.80,-.04,-2.40],hi:[1.80,3.50,1.24],k:.08,kb:.20,kc:.014,gloss:.25,disp:(x,y,z)=>-.012*Math.abs(vn(x*11,y*6,z*11)*2-1)})}],
['crab',()=>{const c0=[.006,.150,.215],c1=[.010,.205,.285],BR=[.006,.050,.085],CR=[.78,.53,.275],OR=[.90,.128,.010],OR2=[.66,.045,.005],LP=[.72,.060,.022],MT=[.070,.004,.004];
 const SH=E([0,1.42,-.18],[1.46,.92,1.16],c0,{g:.62}),FC=E([0,1.56,.36],[1.02,.78,.74],c0,{k:.22,g:.62}),BL=E([0,1.02,.08],[1.14,.60,1.02],CR,{k:.03,kc:.02,g:.4}),LJ=E([0,1.10,.42],[.98,.42,.78],CR,{k:.10,kc:.02,g:.4});
 const S=surf([SH,FC,BL,LJ],.1),on=(x,y,d=0)=>[x,y,S.z(x,y)+d],SS=surf([SH,FC],.1);BE_.crab=[.360,2.240,.905,.300];
 const yl=x=>1.43-.30*x*x,mf=(x,y,z)=>Math.max((yl(x)-y)*.9,(Math.hypot(x/.86,(y-1.20)/.80)-1)*.72,.30-z),MO={c:MT,bc:[0,1.6,.9],br:1.1,g:.35},fang=(x,y,l,r,up)=>tube([on(x,y,-.10),on(x,y+(up?1:-1)*l*.5,-.045),on(x*.99,y+(up?1:-1)*l,-.030)],t=>r*(1-t)**.70+.014,TTH,{k:.008,kc:.008,g:.75},8);
 const leg=(s,i,a,b,c)=>{const m=p=>[p[0]*s,p[1],p[2]];return tube([m(a),m(b),m([(b[0]+c[0])/2+.02,(b[1]+c[1])/2,(b[2]+c[2])/2]),m(c)],t=>.185-.125*t**1.6,t=>t>.64?OR:t>.30&&t<.36?c0.map(v=>v*.55):c1,{b:(s<0?7:10)+i,k:.03,kb:.09,kc:.016,g:.6},14)};
 M.b_crab=sculpt([SH,E([0,1.16,-.24],[1.60,.20,1.30],c0,{k:.16,kc:.02,g:.62,R:[.075,0,0]}),X([0,.62,0],[2,.36,2],.01,CR,{cut:1,k:.06}),FC,BL,LJ,
  /* نتوءات الدرع */[[-.80,.72,.34,.12],[.80,.72,.34,.12],[-1,.42,-.05,.200],[1,.42,-.05,.200],[-1,.10,-.42,.185],[1,.10,-.42,.185],[-.9,.30,.42,.09],[.9,.30,.42,.09],[-.45,1,-.30,.13],[.45,1,-.30,.13],[-.60,.62,-.85,.15],[.60,.62,-.85,.15],[0,.55,-1,.16],[0,1,-.45,.12],[-.62,.18,-1,.13],[.62,.18,-1,.13]].map(([x,y,z,r])=>E(SS.out(0,1.42,-.18,x,y,z),[r,r*.95,r],c1,{k:.045,kc:.03,g:.7})),
  fib(40,(x,y,z,i)=>y>0&&i%3===0?E([x*1.46,1.42+y*.92,-.18+z*1.16],[.20,.14,.20],i%2?c1:[.004,.115,.170],{paint:1,kc:.09,g:.62}):[]),
  /* الفم */{...MO,cut:1,k:.020,f:mf},{...MO,paint:1,kc:.014,f:(x,y,z)=>mf(x,y,z)-.016},E([0,1.36,.72],[.56,.22,.30],[.56,.030,.030],{k:.02,kc:.012,g:.75}),
  tube([-.84,-.6,-.3,0,.3,.6,.84].map(x=>on(x,yl(x)+.030,-.080)),()=>.058,LP,{k:.02,kc:.010,g:.7},20),tube([-.90,-.62,-.3,0,.3,.62,.90].map(x=>on(x,yl(x)-.060,-.010)),()=>.078,c1,{k:.025,kc:.012,g:.75},22),
  tube([[-.88,1.22],[-.80,1.52],[-.62,1.80],[-.32,1.97],[0,2.02],[.32,1.97],[.62,1.80],[.80,1.52],[.88,1.22]].map(([x,y])=>on(x,y,-.012)),()=>.052,c1,{k:.03,kc:.012,g:.7},24),
  sym(s=>[fang(.565*s,1.34,.40,.165,1),fang(.205*s,1.42,.22,.150,1),fang(.375*s,1.90,.27,.115)]),X(on(0,1.945,-.050),[.165,.050,.045],.030,TTH,{k:.006,kc:.006,g:.75}),
  /* محجرا العينين والحاجبان */sym(s=>[E([.355*s,2.20,.70],[.300,.300,.30],c1,{k:.08,kc:.02,g:.6}),E([.355*s,2.235,.930],[.265,.265,.20],c0,{cut:1,k:.012}),X([.350*s,2.500,1.010],[.340,.105,.150],.050,BR,{b:1,k:.004,kc:.006,g:.55,R:[0,0,.50*s]})]),
  /* الكماشة الكبيرة */C([-1.10,1.27,0.48],[-1.50,1.13,0.84],.22,.21,c1,{b:2,k:.06,kc:.02,g:.6}),E([-1.54,1.15,0.90],[.24,.24,.24],c0,{b:2,k:.03,g:.6}),E([-1.92,1.39,1.18],[.54,.62,.50],OR,{b:3,kb:.035,k:.05,kc:.02,g:.62}),tube([[-2.06,1.53,1.18],[-2.10,1.95,1.20],[-1.80,2.27,1.24],[-1.42,2.17,1.28],[-1.18,1.81,1.30]],t=>.42*(1-t)**.85+.030,OR,{b:4,kb:.035,k:.05,g:.62},16),tube([[-1.94,1.15,1.18],[-1.70,0.89,1.22],[-1.36,0.93,1.28],[-1.14,1.25,1.30]],t=>.40*(1-t)**.85+.030,OR,{b:3,kb:.035,k:.06,g:.62},14),
  [[-1.52,1.87,1.28,4],[-1.44,1.27,1.30,3],[-1.58,1.59,1.26,3]].map(([x,y,z,b])=>E([x,y,z],[.12,.11,.17],OR2,{b,k:.05,kc:.03,g:.6})),E([-1.28,1.51,1.28],[.17,.17,.5],OR2,{b:3,kb:.035,cut:1,k:.05}),
  /* الصغيرة */C([1.00,1.10,.30],[1.40,1.18,0.72],.19,.18,c1,{b:5,k:.06,kc:.02,g:.6}),E([1.56,1.16,0.90],[.285,.33,.26],OR,{b:6,kb:.035,k:.05,kc:.02,g:.62}),tube([[1.58,1.28,0.94],[1.50,1.52,1.00],[1.28,1.50,1.08],[1.18,1.30,1.12]],t=>.21*(1-t)**.85+.02,OR,{b:6,kb:.035,k:.03,g:.62},10),tube([[1.56,1.04,0.94],[1.44,0.88,1.02],[1.26,0.92,1.08],[1.18,1.08,1.12]],t=>.20*(1-t)**.85+.02,OR,{b:6,kb:.035,k:.03,g:.62},10),
  sym(s=>[leg(s,0,[.80,.80,.40],[1.05,.64,.54],[1.18,.03,.66]),leg(s,1,[.95,.82,0],[1.42,.70,.02],[1.68,.03,.06]),leg(s,2,[.76,.80,-.52],[1.02,.66,-.86],[1.14,.03,-1.12])])],
  {h:.0330,lo:[-2.72,-.04,-1.62],hi:[2.10,2.92,1.94],k:.03,kb:.14,kc:.014,gloss:.6,disp:(x,y,z)=>-.007*Math.abs(vn(x*7,y*7,z*7)*2-1)})}]
];
/* ---------- التحميل: ملف مستقل بعد الميكروبات، وعند تعذّره يبقى الوحش المعروف ---------- */
let BRDY=0,BLOAD=null;
const bruteLoad=()=>BLOAD??=(async()=>{try{const L=await unpackMeshes('brutes.json');if(!L)throw 0;for(const[,f]of BJ){await calmT();READY=L;f();READY=null;await nap()}BRDY=1;mainV(33).begin()}catch(e){READY=null;BRDY=-1;BLOAD=null;console.warn('brutes',e)}})();
/* البيانات */
const BKN={coon:{n:'الراكون اللص',s:'الراكون',in:'سرق كل ما أطعمته للوحش!',t:'خفيف اليد. لا تدع عينك تفارق تعويذاتك.',up:['ما زال جائعًا','الآن يسرق بجد'],win:'هرب الراكون',c:[.45,.45,.85],pet:'خطّاف',tm:'الذي سرقك صار يسرق لك'},
 crab:{n:'السلطعون الغاضب',s:'السلطعون',in:'جاء من قدر يغلي',t:'درعه صلب، وبطنه لا. اجعله يصطدم بالحافة.',up:['سخن درعه','احمرّ من الغضب!'],win:'هرب السلطعون',c:[.15,.62,.72],pet:'كمّاش',tm:'كماشته الكبيرة صارت معك'}};
const bkOf=st=>run.kind==='last'||run.kind==='duel'?null:st===1?'coon':st===3?'crab':null;
const bName=b=>b&&b.bk?BKN[b.bk].n:'الوحش الجائع';

/* ---------- الرسم ---------- */
/* الأطعمة منحوتة على جسد الوحش الأول، فتُلبَس لكل وحش بمقاس جذعه */
const BFIT={coon:{p:[0,1.24,-.16],s:[.93,.86,.66],top:[0,3.17,.02],r:.62,chest:[0,1.22,.80]},crab:{p:[0,1.40,-.18],s:[1.36,.96,.96],top:[0,2.40,-.02],r:.80,chest:[0,.80,.98]}};
const fitM=(F,g)=>mul(trs(F.p,Z,F.s.map(v=>v*g)),trs([0,-1.55,.55]));
const wearFood=(b,k,T,H,G,on,fl)=>{const F=BFIT[k],t=time;let g;const S=g=>F.s.map(v=>v*g);
 if(g=on('chili')){for(const[x,y,z,r]of k==='coon'?[[0,2.02,-.62,.62],[-.42,1.66,-.62,.5],[.42,1.66,-.62,.5],[0,1.30,-.86,.52]]:[[0,2.42,-.45,.62],[-.62,2.26,-.35,.52],[.62,2.26,-.35,.52],[0,2.10,-.95,.55]])at(M.ichili,T,[x,y,z],[-.45,0,-.70-x*.6],[r*g,r*g,r*g],WHT,0);at('ball',T,F.chest,Z,[.34*g,.28*g,.13*g],[1,.4,.05],6);if(!b.far)for(let i=0;i<3;i++){const q=(t*1.1+i*.33)%1;sprite(b.x+Math.sin(i*5+t)*.3*b.sc,(2.6+q*1.4)*b.sc+b.y,b.z,.34*(1-q)*b.sc,[2.4,.7,.1],.55)}}
 if(g=on('nut'))put(M.nut,mul(T,fitM(F,g)),{k:16,g:fl,s:S(g)});
 if((g=on('mint'))&&k==='coon'){for(const[x,y,z,h,q]of[[0,2.00,-.62,.95,0],[-.40,1.78,-.60,.72,.35],[.40,1.78,-.60,.72,-.35],[0,1.42,-.80,.70,0],[-.52,1.30,-.74,.55,.5],[.52,1.30,-.74,.55,-.5]])at('gem',T,[x,y,z],[-.95,0,q],[.30*g,h*g,.30*g],[.22,.80,.92],5,{g:.25})}else if(g){const m=mul(T,fitM(F,g*(on('nut')?1.1:1)));for(const[x,y,z,h,r]of M.gems)at('gem',m,[x,y+(on('nut')?.2:0),z],[-.18,x*3,r],[.44,h*1.05,.44/F.s[2]*.8],[.22,.80,.92],5,{g:.25,s:[.44,h,.44]})}
 if(g=on('coffee'))put(M.coffee,mul(T,fitM(F,g)),{s:S(g)});
 if(g=on('lemon')){at('cyl',H,F.top,[.5,0,-.15],[F.r*g,.10*g,F.r*g],WHT,12);if(Math.sin(t*13)>.3)sprite(b.x+(Math.sin(t*31)>0?.6:-.6)*b.sc,(F.top[1]+.5)*b.sc+b.y,b.z,.55*b.sc,[2.4,2.0,.6],.8)}
 if(g=on('raisin')){const m=fitM(F,1);for(const[x,y,z,r,h]of M.eyeR){if(h)continue;const q=[m[0]*x+m[12],m[5]*y+m[13],m[10]*z+m[14]];at(M.raisin,T,q,[0,x,0],[r*g,r*g,r*g],WHT,0);at('ball',T,[q[0]*1.06,q[1]+.12*r,q[2]+.18*r],[-.35,x*.6+Math.sin(t*2+x*5)*.4,0],[.155*r*g,.155*r*g,.155*r*g],[.95,.10,.06],7,{a:.3,g:.5,sh:0})}for(let i=0;i<4;i++){const a=t*1.2+i*TAU/4;at(M.raisin,G,[Math.cos(a)*2.4,2.0+Math.sin(t*2+i)*.25,Math.sin(a)*2.4],[a,a*1.3,0],[.62*g,.62*g,.62*g],WHT)}}
 if((g=on('honey'))&&!on('nut'))put(M.honey,mul(T,fitM(F,g)),{k:5,c:[1,.92,.8],s:S(g)})};
/* لمسات مشتركة: لهب المراحل، والعيدان الدوّارة، ونجوم الدوخة */
const bkAura=(b,h,stun)=>{const t=time,ph=(b.ph||1)-1;if(ph>0&&!b.far)for(let i=0;i<(LITE?2:4)*ph;i++){const u=(t*.9+i*.37)%1,a=i*2.4;sprite(b.x+Math.sin(a)*1.3*b.sc,(1.4+u*2.2)*b.sc,b.z+Math.cos(a)*1.1*b.sc-.4,.75*(1-u)*b.sc,b.bk==='crab'||ph>1?[2.4,.6,.06]:[.35,.45,1.5],.45*(1-u),19)}
 if(b.orb>0)for(let j=0;j<3;j++){const a=b.orb*3+j*TAU/3;at(M.wstick,I,[b.x+Math.sin(a)*3.4*b.sc,1,b.z+Math.cos(a)*3.4*b.sc],[0,a+1.57,0],[2,2,2],WHT,22)}
 if(stun)for(let i=0;i<4;i++){const a=t*4+i*TAU/4;at('gem',I,[b.x+Math.cos(a)*b.sc,h*b.sc,b.z+Math.sin(a)*b.sc],[a,a,0],[.24,.34,.24],[1,.60,.06],0,{gl:[.6,0,1.2],sh:0})}};
const bkEyes=(k,H,b,z=.62)=>{const e=BE_[k]||(k==='coon'?[.33,2.625,.7,.228]:[.36,2.24,.905,.30]),bl=Math.sin(time*.9+b.sc*3)>.988?.12:1,lx=Math.sin(time*.9)*.08;for(const q of[-1,1])at('ball',H,[e[0]*q,e[1],e[2]],[.02,.06*q+lx,0],[e[3],e[3]*bl,e[3]*z],[.24,.030,.010],7,{a:.1,g:b.ph>2?.25:0,sh:0})};
const drawCoon=(b,dt)=>{const v=b.v??={},w=b.walk,t=time,S=b.s,go=b.go,stun=S==='stun',roar=b.roar>0,wind=!go&&!['walk','stun','drop','flee','up'].includes(S),gw=wind&&b.tt?clamp(1-b.t/b.tt,0,1):0,on=k=>b.show(k),fl=b.flash>0?.45:b.up>0?.25+.2*Math.sin(t*30):0,has_=!!b.stl;
 const run_=S==='walk'&&b.mv!==0||(S==='steal'||S==='rush')&&go||S==='flee',q=ez(v,'q',run_&&!(b.far&&b.mv<.5)?1:0,dt,9),rl=S==='roll'&&go,si=ez(v,'s',stun?1:0,dt,9);
 const sw=Math.sin(w),cw=Math.cos(w),br=Math.sin(t*2.4)*.02,cr=ez(v,'c',wind?.12+.06*gw:0,dt),jx=wind&&gw>.72&&!b.far?Math.sin(t*70)*.04:0;
 /* الذراع: خمش، رمي، ضربة باليدين */
 const cn=b.cn%2?1:-1,aL=ez(v,'l',S==='claw'?(cn<0?(go?.7:-2.0):-.3):S==='bite'||S==='hop'||S==='bolt'||S==='wave'||S==='call'?(go?-.7:-2.5):has_&&!q?-1.05:roar?-.9:S==='fire'||S==='ice'?-.6:0,dt,go?26:11),aR=ez(v,'r',S==='claw'?(cn>0?(go?.7:-2.0):-.3):S==='plate'?(go?-1.2:-2.3-gw*.4):S==='bite'||S==='hop'||S==='bolt'||S==='wave'||S==='call'?(go?-.7:-2.5):has_&&!q?-1.05:roar?-.9:S==='fire'||S==='ice'?-.6:0,dt,go?26:11);
 const pit=ez(v,'p',roar?-.20:stun?-.25:S==='claw'||S==='plate'?(go?.35:-.18):S==='bite'?(go?.55:-.30):S==='steal'&&!go?.75:S==='fire'?(go?.35:-.3):wind?-.2:0,dt,go?22:10),ty=ez(v,'y',S==='plate'?(go?-.7:.75):S==='claw'?(go?-.6:.5)*cn:0,dt,go?22:10);
 const y=b.y||0,R0=[0,b.a+ty*(1-q),0],G0=rl?mul(trs([b.x+jx,y+1.02*b.sc,b.z],R0,[b.sc,b.sc,b.sc]),mul(trs(Z,[t*17,0,0]),trs([0,-1.05,0]))):trs([b.x+jx,y+Math.abs(sw)*q*.16*b.sc,b.z],R0,[b.sc,b.sc*(1-cr*.5),b.sc]),G=si>.01?mul(G0,trs([0,-.34*si,0],[-.12*si,0,Math.sin(t*7)*.05*si])):G0;
 const tp=rl?1.1:q*1.12+pit*(1-q),hd=rl?.75:-q*.98-pit*.5+(roar?-.18:0)+br,arm=(s,a)=>rl?[-1.9,0,-s*.25]:[lerp(a+Math.sin(t*2.1+s)*.05,-1.05+(s*.25+sw)*.95,q),0,lerp(-s*(a<-1?.22:0)+(stun?s*.1:0),s*-.16,q)],leg=s=>rl?[-1.7,0,0,0,.3,.25]:[lerp(-1.35*si,-Math.sin(w+1.9+s*.35)*.85,q),0,0,0,q*Math.max(0,Math.cos(w+1.9))*.20+.05*si,-q*.10+.3*si];
 const tl=Math.sin(t*2.3)*.18*(1-q)+sw*.10*q,B=pose(RBC,G,[[tp,0,0,0,(q?q*(.10+.06*cw):0)+br-cr*.2,q*-.28],[hd,Math.sin(t*.9)*.10*(1-q)*(wind?0:1),stun?Math.sin(t*6)*.14:0],0,arm(-1,aL),arm(1,aR),[lerp(Math.min(0,aL*.25),-.1,q),0,0],[lerp(Math.min(0,aR*.25),-.1,q),0,0],leg(-1),leg(1),rl?[1.6,0,0]:[q*-1.2+Math.sin(t*2.3)*.05,tl,0],[rl?.7:q*-.35,tl*1.2,0],[rl?.6:Math.sin(t*2.3-.8)*.08,tl*1.5,0]]);
 put(M.b_coon,B,{k:22,g:fl});if(!rl)bkEyes('coon',B[1],b);wearFood(b,'coon',B[0],B[1],G,on,fl);
 if(has_){const m=q>.5?mul(B[1],trs([0,1.98,1.02])):mul(B[0],trs([0,1.35,1.12])),c=LC(SPELLS[b.stl.id]?SPELLS[b.stl.id].c:[.3,.6,1]);at('gem',m,[0,0,0],[0,t*2,.15],[.30,.46,.30],c.map(v=>v*.8+.22),5,{gl:[.2,0,1.3],g:.12});sprite(m[12],m[13],m[14],1.15*b.sc,c.map(v=>v*1.6+.15),.7)}
 if(S==='plate'&&!go){const m=mul(B[6],trs([1.36,.72,.42]));at(M.plate,m,Z,[1.2,0,0],[.055,.055,.055],WHT,32,{gl:[.9,.7]})}
 bkAura(b,3.4,stun)};
const drawCrab=(b,dt)=>{const v=b.v??={},w=b.walk,t=time,S=b.s,go=b.go,fp=S==='flip',stun=S==='stun',roar=b.roar>0,wind=!go&&!['walk','stun','drop','flee','up','flip'].includes(S),gw=wind&&b.tt?clamp(1-b.t/b.tt,0,1):0,on=k=>b.show(k),fl=b.flash>0?.45:b.up>0?.25+.2*Math.sin(t*30):0;
 const f=ez(v,'f',fp&&b.t>.35?1:0,dt,fp?9:12),mv=ez(v,'m',S==='walk'&&b.mv!==0||S==='side'&&go||S==='rush'&&go||S==='flee'?1:0,dt),cr=ez(v,'c',wind?.16*gw+.05:0,dt),br=Math.sin(t*2.1)*.02,jx=wind&&gw>.72&&!b.far?Math.sin(t*70)*.05:0,red=ez(v,'h',b.up>0&&b.ph>2?1:b.ph>2?1:b.ph>1?.38:0,dt,2),
 big=ez(v,'b',S==='slam'||S==='bite'||S==='hop'||S==='wave'||S==='bolt'?(go?.62:-1.75-gw*.35):S==='side'?-.9:S==='call'||roar?-1.35:fp?-.8+Math.sin(t*9)*.25:S==='claw'?-.3:-.12,dt,go?30:10),sm=ez(v,'s',S==='claw'?(go?-1.35:.45):S==='bub'?-1.2:S==='call'||roar?-1.2:fp?-.9+Math.sin(t*11)*.3:-.05,dt,go?32:12),ln=ez(v,'l',S==='slam'?(go?.26:-.22):S==='bub'||S==='fire'||S==='ice'?(go?.16:-.20):S==='side'?0:roar?-.16:0,dt,go?22:9),rz=ez(v,'z',S==='side'?(go?.14:-.10):Math.sin(w)*.05*mv,dt,12);
 const s=b.sc,G=trs([b.x+jx,(b.y||0)+Math.abs(Math.sin(w*2))*.07*mv*s,b.z],[0,b.a,0],[s,s*(1-cr*.5),s]),R=f>.01?mul(G,mul(trs([0,1.05+.10*Math.sin(f*Math.PI)*4-.02*f,0],[-1.55*f,0,Math.sin(t*5)*.10*f]),trs([0,-1.12,.08]))):G,cl=Math.max(0,Math.sin(t*1.7))*.25;
 const leg=(sd,i)=>{const p=w*1.5+(((i+(sd>0?1:0))%2)?Math.PI:0),k=fp?Math.sin(t*13+i*2+sd)*.5:Math.sin(p)*.34*mv;return[fp?Math.cos(t*11+i*2)*.3:0,0,k,0,fp?0:Math.max(0,Math.cos(p))*.22*mv+(wind?cr*.3:0),0]};
 const B=pose(RBK,R,[[ln+br*.5,0,rz,0,br-cr*.8,0],[0,0,0,0,fp?.12+Math.sin(t*9)*.05:roar?.10:Math.sin(t*1.3)*.02,0],[big,0,0],[S==='slam'&&go?.35:0,0,0],[0,0,(S==='claw'||wind?-.10:0)-cl*.5],[sm,0,0],[sm*.2,0,0],leg(-1,0),leg(-1,1),leg(-1,2),leg(1,0),leg(1,1),leg(1,2)]);
 put(M.b_crab,B,{k:33,g:fl,a:red});bkEyes('crab',B[0],b,.9);wearFood(b,'crab',B[0],B[0],G,on,fl);if((red>.6||b.ph>2)&&!b.far)for(let i=0;i<(LITE?3:6);i++){const u=(t*.55+i*.29)%1;sprite(b.x+Math.sin(i*2.1)*.9*s,(2.3+u*2.0)*s,b.z+Math.cos(i*3.7)*.6*s,(.30+u*.55)*s,[.62,.52,.48],.34*(1-u)*Math.min(1,u*5),19)}
 bkAura(b,fp?2.9:3.2,stun||fp)};
/* ---------- القتال ---------- */
/* حركات خاصة بهما. البقية (أطعمة الوحش وتقليد التعويذات) مشتركة في beast.js */
const BKS={claw2:0,plate:1,roll:1,steal:1,slam:1,side:1,flip:1,bub:1},BKT={plate:.62,roll:.70,steal:.62,slam:.78,side:.85,bub:.62};
const bkFood=(b,d,FR)=>{const o=[];if(bHas('chili')&&d<FR)o.push('fire','fire');if(bHas('mint'))o.push('ice');if(bHas('coffee')&&d>3&&b.bk==='coon')o.push('rush');if(bHas('lemon'))o.push('bolt');if(bHas('raisin')&&foes.length<2)o.push('call');return o};
const bkPick=(b,d,FR)=>{const ph=b.ph,sc=b.sc,o=bkFood(b,d,FR),big=Math.max(1.75,b.bk==='crab'?2:0);
 if(b.bk==='coon'){if(!b.stl&&stat.t>(b.stT||0)&&d>2.2)return'steal';if(b.stl)o.push('copyS','copyS','copyS');if(d<3.9*sc)o.push('claw','claw','bite');else o.push('plate','plate','roll');o.push('plate','roll');if(ph>2)o.push('roll')}
 else{if(d<5.4*sc)o.push('slam','slam');if(d<3.6*sc)o.push('claw','claw');o.push('side','side','bub');if(d>5)o.push('side','bub');if(ph>2)o.push('side')}
 if(b.learn.length&&stat.t>(b.cpT||0)&&ph>1)o.push('copy');const f=o.filter(k=>k!==b.lastA||k==='copyS');return(f.length?f:o)[Math.random()*(f.length||o.length)|0]};
/* وقت التحذير العادل */
const bkNeed=(b,s)=>{const d=dist(b,P),sc=b.sc;return s==='roll'||s==='side'?fairT((s==='side'?1.75:1.45)*sc+.15):s==='steal'?fairT(1.35*sc):s==='slam'?fairT(2.15*sc):s==='plate'||s==='bub'?.45:0};
const bkReach=(x,z,a)=>{/* المسافة إلى الحافة في اتجاه a */const R=8.2*AZ,sn=Math.sin(a),cs=Math.cos(a),q=x*sn+z*cs;return Math.max(1,-q+Math.sqrt(Math.max(0,q*q+R*R-x*x-z*z)))};
/* السرقة: التعويذة تُقفل عندك، ويستعملها هو. ضرب ذيله أو إتعابه يعيدها */
const stealIt=b=>{const L=P.sp.filter(s=>!s.stl);if(!L.length){const n=Math.min(run.coin||0,8);if(n)coin(-n);b.crm=n;num(P.x,2.9,P.z,n?`-${n} فتات`:'لا شيء!','p');b.stT=stat.t+16;return}
 const s=L[Math.random()*L.length|0];s.stl=1;b.stl=s;b.sg=0;b.se=stat.t+15;b.cpS=stat.t+1.6;stat.stl=(stat.stl||0)+1;num(P.x,3,P.z,'سرق '+SPELLS[s.id].n+'!','p');toast('سرق تعويذتك! اضرب ذيله',2);sfx('gulp',{x:b.x,r:1.3});buzz(60);burst(P.x,1.4,P.z,SPELLS[s.id].c,16,5);ui();drawSpells()};
const giveBack=(b,why)=>{const s=b&&b.stl;if(!s)return;b.stl=null;s.stl=0;s.cd=why?0:Math.min(s.cd,1);b.stT=stat.t+(b.ph>2?11:14);if(why){toast('عادت تعويذتك!',1.4);sfx('reward',{v:.6});sfx('yelp',{x:b.x,r:1.5,v:.5});fx.push({k:'arcT',a:{x:b.x,z:b.z},b:{x:P.x,z:P.z},t:.25});burst(b.x,1.8,b.z,SPELLS[s.id].c,20,6);burst(P.x,1.4,P.z,SPELLS[s.id].c,10,4)}drawSpells()};
/* أثر الضربة بحسب الوحش: يُستدعى من hitBeast */
const bkTake=(m,d,front,spell)=>{const b=B;if(b.bk==='crab'){if(b.s==='flip')return m*1.6;if(!front){m*=.6;if(stat.t>(b.shT||0)){b.shT=stat.t+5;num(b.x,3.1*b.sc,b.z,'درعه صلب','w')}}}
 if(b.bk==='coon'&&b.stl){const tail=!front;b.sg+=d*m*(tail?2.6:1);if(tail&&!spell)burst(b.x-Math.sin(b.a)*1.6*b.sc,1.6*b.sc,b.z-Math.cos(b.a)*1.6*b.sc,[.55,.45,.52],6,3);if(b.sg>b.max*.055)giveBack(b,1)}return m};
/* الحركة */
const bkMove=(b,dt,d,sp,to,sc)=>{const g=(vx,vz,v,k)=>{b.mv=1;b.x+=vx*v*dt;b.z+=vz*v*dt;const o=b.walk/Math.PI|0;b.walk+=dt*k*sp;if((b.walk/Math.PI|0)!==o)sfx('pad4',{x:b.x,r:b.bk==='coon'?1.5:1.7,v:.6})};
 if(b.bk==='coon'){if(b.stl){/* يهرب بما سرقه، وذيله نحوك */
   const away=to+Math.PI,R=Math.hypot(b.x,b.z),rim=clamp((R-5.2*AZ)/(2.4*AZ),0,1),tan=Math.atan2(b.x,b.z)+(b.sd_??=Math.random()<.5?1:-1)*1.75,a=away+turn(0,tan-away,9)*rim,v=d>8.5?0:(b.slow>0?2.6:4.35)*sp;b.a=turn(b.a,v?a:to,dt*(v?5.5:4));if(v)g(Math.sin(b.a),Math.cos(b.a),v,3.4);return}
  b.a=turn(b.a,to,dt*3.4);if(d>2.5*sc)g(Math.sin(b.a),Math.cos(b.a),(d>6?4.4:3.0)*sp,d>6?3.6:2.8);return}
 b.a=turn(b.a,to,dt*2.6);b.sw_=(b.sw_||0)-dt;if(b.sw_<=0){b.sw_=rnd(1.4,2.6);b.sd_=Math.random()<.5?1:-1}const k=d>5?.95:d>2.9*sc?1.25:1.57,a=to+k*b.sd_;if(Math.hypot(b.x+Math.sin(a),b.z+Math.cos(a))>7.6*AZ)b.sd_*=-1;g(Math.sin(a),Math.cos(a),2.75*sp,5.2)};
const bkEnd=(b,st,tm)=>{b.s='walk';b.go=false;b.miss=0;const chain=Math.random()<(b.ph>2?.42:b.ph>1?.22:.05)+D().ch;b.t=chain?.42:(1.28-st*.08)*(.5+tm*.5)*(mix('coffee','lemon')?.72:1)*[1,.88,.74][b.ph-1]};
const bkStun=(b,t,m)=>{b.s='stun';b.go=false;b.t=t;b.rb=0;shake=.5;slam_(b.x,b.z,2.6*b.sc);toast(m||'داخ!',.9);sfx('stomp',{x:b.x});sfx('dizzy',{x:b.x,w:.15});buzz(50)};
const bkStep=(b,dt,d,to,tm,sc,st)=>{const s=b.s,R=[.8,.03,.02],sn=Math.sin,cs=Math.cos;
 if(s==='flip'){b.t-=0;if(b.t<=0){b.s='walk';b.t=.7;b.open=0;burst(b.x,.3,b.z,[.9,.85,.8],16,5);sfx('stomp',{x:b.x,r:1.2});if(b.ph>1)ripple(b.x,b.z,10,6)}return}
 if(!b.go){const g=1-b.t/b.tt;
  /* الاتجاه يثبت قبل الضربة بزمن الخروج */
  if(s==='roll'||s==='steal'||s==='plate'||s==='bub'){b.a=turn(b.a,to,dt*(b.t>b.lk||s==='plate'||s==='bub'?4.2:0));b.da=b.a}
  if(s==='side'){if(b.t>b.lk||b.da===undefined)b.da=to;b.a=turn(b.a,b.da+Math.PI/2,dt*8)}
  if(s==='slam'){if(b.t>b.lk||b.tx===undefined||b.nt){b.nt=0;const r=Math.min(d,3.9*sc);b.a=turn(b.a,to,dt*4);b.tx=b.x+sn(to)*r;b.tz=b.z+cs(to)*r}mark('disc',b.tx,b.tz,0,[2.05*sc,1,2.05*sc],R,.62,g)}
  if(s==='roll'||s==='side'){const L=s==='side'?Math.min(b.L=12.5,bkReach(b.x,b.z,b.da)):bkReach(b.x,b.z,b.da);mark('box',b.x+sn(b.da)*L/2,b.z+cs(b.da)*L/2,b.da,[(s==='side'?1.75:1.45)*2*sc,.01,L],R,.6,g)}
  if(s==='steal'){const L=Math.min(8.5,bkReach(b.x,b.z,b.da));mark('box',b.x+sn(b.da)*L/2,b.z+cs(b.da)*L/2,b.da,[2.7*sc,.01,L],[.45,.10,.85],.6,g)}
  if(b.t>0)return;b.go=true;
  if(s==='slam'){b.t=.55;if(Math.hypot(b.tx-P.x,b.tz-P.z)<2.05*sc)hurt(19);shake=.5;stop=.03;slam_(b.tx,b.tz,2.4*sc,[.7,.55,.42]);burst(b.tx,.3,b.tz,[.75,.55,.38],18,6);sfx('slam',{x:b.x,r:.7});sfx('stomp',{x:b.x});if(b.ph>1)ripple(b.tx,b.tz,10,6);if(b.ph>2)for(let i=0;i<4;i++){const a=i*TAU/4+rnd(0,1);bomb(b.tx+sn(a)*3.2,b.tz+cs(a)*3.2,1.2,.7+i*.08,10,{c:[1,.3,.04],bc:[1,.5,.1]})}}
  if(s==='plate'){b.t=.55;const n=b.ph>1?5:3,V=()=>{const a=ang(b,P);for(let i=0;i<n;i++)shots.push({x:b.x+sn(b.a)*1.2,z:b.z+cs(b.a)*1.2,a:a+(i-(n-1)/2)*.26,v:7.2,t:2.8,d:12,c:[.9,.9,.95],pl:1});sfx('swingBig',{x:b.x,r:1.3});b.a=a};V();for(let i=1;i<b.ph;i++){b.t+=.42;setZ(i*.42,()=>{if(B===b&&b.s==='plate')V()})}}
  if(s==='bub'){b.t=.9;const n=4+b.ph*2;for(let i=0;i<n;i++)setZ(i*.09,()=>{if(!B)return;shots.push({x:b.x+sn(b.a)*1.6*sc,z:b.z+cs(b.a)*1.6*sc,a:b.a+rnd(-1.0,1.0),v:rnd(2.6,3.9),t:5.2,d:8,c:[.5,.8,1],bub:1,w:rnd(0,6)});sfx('plop',{x:b.x,r:1.2+i*.05,v:.5})})}
  if(s==='roll'){b.t=2.2;sfx('charge',{x:b.x,r:1.3})}if(s==='side'){b.t=1.4;b.L=12.5;b.ft_=0;sfx('charge',{x:b.x,r:1.1})}if(s==='steal'){b.t=.62;b.hit_=0;sfx('dash',{x:b.x,r:.8})}return}
 /* أثناء الفعل */
 const go=(v,h,dm,after)=>{const r=v*dt;b.x+=sn(b.da)*r;b.z+=cs(b.da)*r;b.walk+=dt*18;b.L-=r;if(dist(b,P)<h*sc&&P.inv<=0)hurt(dm);else if(dist(b,P)<h*sc&&P.dw>0)perfect();return keep(b,8.2*AZ)};
 if(s==='roll'){if(go(12.6,1.45,17)){shake=.35;slam_(b.x,b.z,2*sc);sfx('stomp',{x:b.x,r:1.3});if((b.rb=(b.rb||0)+1)<(b.ph>2?3:b.ph>1?2:1)){b.go=false;b.lk=bkNeed(b,'roll');b.t=b.tt=b.lk+.16;b.a=ang(b,P)}else bkStun(b,1.75)}return}
 if(s==='steal'){const h=dist(b,P)<1.45*sc;if(h&&!b.hit_&&P.inv<=0){b.hit_=1;hurt(6);stealIt(b);bkEnd(b,st,tm);b.t=1.4;return}if(h&&P.dw>0)perfect();b.x+=sn(b.da)*13.5*dt;b.z+=cs(b.da)*13.5*dt;b.walk+=dt*16;b.mv=1;const e=keep(b,8.2*AZ);if(e||b.t<=0){b.stT=stat.t+7;bkStun(b,1.35,e?'داخ!':'تعثّر!')}return}
 if(s==='side'){const e=go(13.2,1.75,17);if(b.ph>2&&(b.ft_-=dt)<=0){b.ft_=.13;zones.push({k:'fireZ',x:b.x,z:b.z,r:1.15,t:2.4})}else if((b.fu=(b.fu||0)-dt)<=0){b.fu=.07;dust(b.x,b.z,1.1,undefined,4)}
  if(e){b.s='flip';b.go=false;b.sc2=0;b.t=(b.ph>2?3.0:3.6);b.rb=0;shake=.7;stop=.05;slam_(b.x,b.z,3*sc);toast('انقلب! اضرب بطنه',1.6);sfx('stomp',{x:b.x});sfx('boom',{v:.5});sfx('dizzy',{x:b.x,w:.15});sfx('yelp',{x:b.x,r:.9,v:.6});buzz(70);const a=Math.atan2(-b.x,-b.z);b.x+=sn(a)*1.6;b.z+=cs(a)*1.6;b.a=a;stat.flp=(stat.flp||0)+1}
  else if(b.L<=0||b.t<=0){if(b.ph>1&&!b.rb){b.rb=1;b.go=false;b.da=undefined;b.lk=bkNeed(b,'side');b.t=b.tt=b.lk+.22}else{b.rb=0;bkEnd(b,st,tm)}}return}
 if(b.t<=0)bkEnd(b,st,tm)};
/* الراكون يستعمل ما سرقه منك بالضبط */
const bkUse=b=>{const s=b.stl;if(!s)return;const L=b.learn;b.learn=[TN[s.id]?s.id:['broth','salt'].includes(s.id)?'steam':'fire'];const c=b.cpT;copyCat(b);b.learn=L;b.cpT=c};
const bkTick=b=>{if(b.stl){b.stl.cd=99;if(b.s==='drop'||b.s==='flee'||b.hp<=0)giveBack(b);else if(stat.t>b.se)giveBack(b,1)}};
/* الفقاعات تنفجر بسلاحك */
const popB=()=>{let n=0;for(const s of shots)if(s.bub&&s.t>0&&dist(P,s)<(W_().R||2)+.4&&Math.cos(ang(P,s)-P.a)>-.35){s.t=0;n++;burst(s.x,.8,s.z,[.6,.85,1],6,3)}if(n){sfx('plop',{r:1.5});gain(n*1.5)}};
/* الصغير يتبعك بعد أول هزيمة */
const tameBk=k=>{if(!k||SAVE.pets.some(p=>p.bk===k)||!['normal','daily'].includes(run.kind))return null;const parts=Object.keys(fed),was=SAVE.pet,x=raise_(),p=tame(parts,{...x,bk:k});if(was>=0&&SAVE.pets[was]&&was<SAVE.pets.length-1)SAVE.pet=was;save();run.bks=[...(run.bks||[]),k];setZ(1.2,()=>0);return p};
const PIMG=p=>p&&p.bk?'p-'+p.bk:'p-hero',PSLP=p=>p&&p.bk?'ps-'+p.bk:'p-sleep';
/* رسم الصحون والفقاعات */
const drawShot=s=>{if(s.pl){at(M.plate,I,[s.x,.85,s.z],[.12,time*14,.10],[.062,.062,.062],WHT,32,{gl:[.9,.7]});sprite(s.x,.85,s.z,.62,[.9,.25,.15],.35);return true}if(s.bub){const r=.40+.05*Math.sin(time*6+s.w);at('ball',I,[s.x,.85+Math.sin(time*2.4+s.w)*.14,s.z],Z,[r,r,r],[.55,.80,.95],5,{gl:[.95,0,.1],sh:0});sprite(s.x-.13,1.02,s.z,.15,[2.2,2.4,2.6],.9);sprite(s.x,.8,s.z,.75,[1,.2,.12],.30);return true}return false};
