/* فُتات — تنين الجمر: الأجنحة والرسم والقتال. مجسمه منحوت في brutes.js */
/* غشاء الجناح من مفرش المائدة: مربعات حمراء وبيضاء بحواف ممزقة، يُبنى عند أول رسم */
const dgWing=()=>M.dWing??=(()=>{
 const P_=[[.40,1.82],[.80,2.35],[1.22,2.86],[1.95,3.02],[2.72,2.62],[2.52,2.44],[2.55,2.32],[2.34,2.18],[2.36,1.98],[2.30,1.66],[2.10,1.86],[1.98,1.80],[1.84,1.88],[1.62,1.66],[1.52,1.70],[1.38,1.34],[1.20,1.58],[1.08,1.52],[.96,1.62],[.80,1.34],[.70,1.38],[.46,1.22]];
 const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 let area=0;P_.forEach((p,i)=>{const q=P_[(i+1)%P_.length];area+=p[0]*q[1]-q[0]*p[1]});const L=area<0?[...P_].reverse():[...P_],T=[];
 for(let guard=0;L.length>2&&guard<400;guard++){let done=false;for(let i=0;i<L.length;i++){const a=L[(i+L.length-1)%L.length],b=L[i],c=L[(i+1)%L.length];if(cr(a,b,c)<=1e-9)continue;if(L.some(p=>p!==a&&p!==b&&p!==c&&cr(a,b,p)>=0&&cr(b,c,p)>=0&&cr(c,a,p)>=0))continue;T.push([a,b,c]);L.splice(i,1);done=true;break}if(!done)break}
 const ca=Math.cos(.42),sa=Math.sin(.42),W=.20,to=p=>[p[0]*ca+p[1]*sa,-p[0]*sa+p[1]*ca],fr=p=>[p[0]*ca-p[1]*sa,p[0]*sa+p[1]*ca];
 const clip=(poly,ax,v,dir)=>{const o=[];for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],ip=(p[ax]-v)*dir>=0,iq=(q[ax]-v)*dir>=0;if(ip)o.push(p);if(ip!==iq){const u=(v-p[ax])/(q[ax]-p[ax]);o.push([p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u])}}return o};
 const COL=[[.86,.56,.44],[.66,.055,.035],[.36,.006,.006]],A=[],ix=[];
 const zz=(x,y)=>(x<1.22?lerp(-.47,-.70,clamp((x-.40)/.82,0,1)):-.70)-.09*Math.sin(clamp((x-.4)/2.3,0,1)*Math.PI)*Math.sin(clamp((3.05-y)/1.8,0,1)*Math.PI);
 const vert=(x,y,z,nz,c,s,bn)=>{const ao=.80+.2*clamp((x-.4)/.9,0,1);A.push(s*x,y,z,0,0,nz,c[0],c[1],c[2],ao,.16,0,.05,bn,0,0,0,1,0,0,0,1,0,0,0);return A.length/25-1};
 for(const[s,bn]of[[-1,9],[1,10]])for(const t of T){const q=t.map(to),xs=q.map(p=>p[0]),ys=q.map(p=>p[1]);
  for(let i=Math.floor(Math.min(...xs)/W);i<=Math.floor(Math.max(...xs)/W);i++)for(let j=Math.floor(Math.min(...ys)/W);j<=Math.floor(Math.max(...ys)/W);j++){
   let g=clip(q,0,i*W,1);g=clip(g,0,(i+1)*W,-1);g=clip(g,1,j*W,1);g=clip(g,1,(j+1)*W,-1);if(g.length<3)continue;const c=COL[(i&1)+(j&1)];
   for(const[dz,nz]of[[.012,1],[-.012,-1]]){const id=g.map(p=>{const[x,y]=fr(p);return vert(x,y,zz(x,y)+dz,nz,c,s,bn)});for(let k=1;k<id.length-1;k++)ix.push(id[0],id[k],id[k+1])}}}
 return pack(new Float32Array(A),new Uint32Array(ix))})();

/* ---------- الرسم ---------- */
const DGF=[0,3.07,.08];
const drawDragon=(b,dt)=>{const v=b.v??={},w=b.walk,t=time,S=b.ps||b.s,go=b.ps?!!b.pg:b.go,stun=S==='stun',roar=b.roar>0,wind=!go&&!['walk','stun','drop','flee','up'].includes(S),gw=wind&&b.tt?clamp(1-b.t/b.tt,0,1):0,on=k=>b.show(k),fl=b.flash>0?fk_(b,.24):b.up>0&&!FILM?.25+.2*Math.sin(t*30):0;
 const br_=S==='breath',fly=S==='fly'&&go,drop=S==='drop'&&(b.y||0)>0,mv=ez(v,'m',S==='walk'&&b.mv!==0||S==='flee'?1:0,dt),si=ez(v,'s',stun?1:0,dt,9),sw=Math.sin(w),br=Math.sin(t*2.2),cr=ez(v,'c',wind?(S==='fly'?.22*gw:.05*gw):0,dt),jx=wind&&gw>.72&&!b.far?Math.sin(t*70)*.035:0,cn=b.cn%2?1:-1;
 const yell=roar||S==='up'||S==='call';
 const body=ez(v,'p',br_?(go?.20:-.24*gw-.06):S==='claw'?(go?.30:-.14):S==='bite'?(go?.42:-.26):S==='gust'?(go?.22:-.22):fly?.30:yell?-.18:stun?.10:wind?-.14:0,dt,go?20:9);
 const head=ez(v,'h',br_?(go?.16:-.48*gw):S==='bite'?(go?.24:-.40):yell?-.38:stun?.34:S==='rain'?-.55:fly?-.18:0,dt,go?22:9);
 const jaw=ez(v,'j',br_?(go?.62:.06+.12*gw):S==='bite'?(go?.10:.62):yell||S==='rain'?.55:stun?.22:S==='claw'||S==='gust'?.28:.03+.02*br,dt,16);
 const arm=s=>{const me=s===cn,a=S==='claw'?(me?(go?.55:-2.0):-.35):S==='bite'?(go?-.5:-.9):br_?(go?-.5:.25):S==='gust'?(go?-1.0:.4):fly?.7:yell?-1.15:S==='rain'||S==='wave'||S==='hop'||S==='call'||S==='bolt'?(go?-.6:-2.1):S==='fire'||S==='ice'?-.7:wind?-.4:0;return ez(v,'a'+s,a,dt,go?26:10)};
 const aL=arm(-1),aR=arm(1);
 /* الجناحان: z رفع وخفض، y إلى الأمام والخلف */
 const wz=ez(v,'wz',br_?(go?.16:.34*gw):fly?0:S==='gust'?(go?-.15:.50):yell||S==='rain'||drop?.44:stun?-.42:S==='claw'||S==='bite'?.18:0,dt,go?20:9),
  wy=ez(v,'wy',br_?(go?.14:.22):S==='gust'?(go?-.85:.62):stun?.10:S==='claw'?-.10:0,dt,go?22:8),
  flap=fly?Math.sin(t*19)*.62:drop?Math.sin(t*11)*.42:br*.07+mv*Math.sin(w)*.09+(S==='gust'&&!go?Math.sin(t*14)*.08*gw:0);
 const wing=s=>[0,s*wy,s*(wz+flap)];
 const leg=s=>{const k=Math.sin(w+(s>0?Math.PI:0)),up=Math.max(0,Math.cos(w+(s>0?Math.PI:0)));return[fly?.65:si*-1.15+k*.42*mv,0,0,0,up*.20*mv+si*.04+(fly?.14:0),si*.22]};
 const tl=Math.sin(t*1.7)*.22+sw*.16*mv+(S==='claw'&&go?-cn*.5:0),y=b.y||0,s_=b.sc;
 let G=trs([b.x+jx,y+Math.abs(sw)*mv*.12*s_,b.z],[fly?.12:0,b.a+(S==='claw'?(go?-.38:.30)*cn*(wind?gw:1):0),0],[s_*(1+cr*.25),s_*(1-cr*.55),s_*(1+cr*.2)]);
 if(si>.01)G=mul(G,trs([0,-.22*si,0],[-.06*si,0,Math.sin(t*5)*.06*si]));
 const B=pose(RBD,G,[[body,0,stun?Math.sin(t*4)*.07:sw*.055*mv,0,br*.018-cr*.18,0],[head+br*.018,Math.sin(t*.8)*.09*(wind?0:1),stun?Math.sin(t*6)*.15:-sw*.04*mv],0,[aL+br*.04,0,-.06*br-(aL<-1?-.2:0)],[aR+br*.04,0,.06*br-(aR<-1?.2:0)],[Math.min(0,aL*.22),0,0],[Math.min(0,aR*.22),0,0],leg(-1),leg(1),wing(-1),wing(1),[stun?.06:Math.sin(t*2.1)*.04,tl,0],[Math.sin(t*2.1-.9)*.07,tl*1.3,0],[jaw,0,0]]);
 put(M.b_dragon,B,{k:34,g:fl});put(dgWing(),B,{g:fl*.6,sh:1});bkEyes('dragon',B[1],b,.78);wearFood(b,'dragon',B[0],B[1],G,on,fl);
 /* لهب الرأس: يكبر مع المراحل، وينطفئ حين يدوخ */
 const fs_=ez(v,'fl',stun?0:(b.ph>2?1.42:b.ph>1?1.2:1)*(br_&&!go?1+.45*gw:1),dt,stun?7:4);
 if(fs_>.06){const m=mul(B[1],mul(trs(DGF,[Math.sin(t*7.3)*.09-mv*.12,0,Math.sin(t*9.7)*.11],[fs_*(1+.07*Math.sin(t*17)),fs_*(1+.14*Math.sin(t*13)+.06*Math.sin(t*29)),fs_]),trs([-DGF[0],-DGF[1],-DGF[2]])));put(M.b_dragonF,m,{sh:0});
  const c=mul(B[1],trs([0,3.38,.06]));sprite(c[12],c[13],c[14],.72*fs_*s_,[2.4,.9,.12],.42);if(!b.far&&!LITE){const u=(t*1.4)%1;sprite(c[12]+Math.sin(t*5)*.2,c[13]+u*.9*s_,c[14],.10*(1-u),[2.6,1.4,.3],1-u)}}
 else{const c=mul(B[1],trs([0,3.22,.06]));for(let i=0;i<3;i++){const u=(t*.7+i*.34)%1;sprite(c[12]+Math.sin(i*2+t)*.14,c[13]+u*1.1*s_,c[14],(.16+u*.40)*s_,[.42,.40,.42],.5*(1-u)*Math.min(1,u*5),19)}}
 /* البطن يتوهج وهو يسحب نفسه: هذه لحظة ضربه */
 if(br_&&!go){const m=mul(B[0],trs([0,1.15,1.05]));sprite(m[12],m[13],m[14],(.75+.8*gw)*s_,[2.4,.85,.10],.26+.30*gw)}
 if(br_&&go){const m=mul(B[1],trs([0,2.14,1.02])),dx=Math.sin(b.a),dz=Math.cos(b.a);sprite(m[12],m[13],m[14],.55*s_,[2.8,1.6,.4],.8);for(let i=0;i<(LITE?6:11);i++){const u=(t*2.3+i*.23)%1,d=u*DGR*.92,side=Math.sin(i*7.1+t*3)*u*1.5;sprite(m[12]+dx*d+dz*side,lerp(m[13],.7,u),m[14]+dz*d-dx*side,.22+u*.85,[2.6,1.05-.6*u,.08],.55*(1-u*u))}}
 bkAura(b,3.6,stun)};

/* ---------- القتال ---------- */
const DGR=7.4;/* مدى النفث */
const dgPick=(b,d,o)=>{const sc=b.sc;if(d<3.9*sc)o.push('claw','claw','bite');else o.push('fly');if(d<DGR)o.push('breath','breath','breath','gust');else o.push('fly','breath');if(b.ph>1)o.push('gust','fly','rain');if(b.ph>2)o.push('rain','rain')};
const dgNeed=(b,s)=>s==='breath'?fairT(Math.min(dist(b,P),DGR)*.52):s==='fly'?fairT(2.2*b.sc):.45;
/* يمشي ثقيلًا نحوك، ومن بعيد يدور حولك قليلًا */
const dgMove=(b,dt,d,sp,to,sc)=>{b.sw_=(b.sw_||0)-dt;if(b.sw_<=0){b.sw_=rnd(1.8,3);b.sd_=Math.random()<.5?1:-1}b.a=turn(b.a,to,dt*2.8);if(d<2.6*sc||gapTo(P,b,HR)<=.2)return;const a=d>6?to:to+b.sd_*.7;if(Math.hypot(b.x+Math.sin(a),b.z+Math.cos(a))>7.6*AZ)b.sd_*=-1;b.mv=1;b.x+=Math.sin(a)*2.5*sp*dt;b.z+=Math.cos(a)*2.5*sp*dt;const o=b.walk/Math.PI|0;b.walk+=dt*6.2*sp;if((b.walk/Math.PI|0)!==o)sfx('pad4',{x:b.x,r:.9,v:.7})};
/* أثر ضربتك: بطنه المتوهج ضعيف، وإن ضربته كفاية وهو يسحب النفس اختنقت ناره */
const dgTake=(b,m,d)=>{if(b.s==='stun')return m*1.4;if(b.s==='breath'&&!b.go&&b.hp>0){m*=1.25;if(stat.t<(b.chT||0))return m;/* لا تختنق مرتين متتاليتين */b.br_=(b.br_||0)+d*m;if(b.br_>b.max*.028){b.br_=0;b.chT=stat.t+14;stat.ch=(stat.ch||0)+1;bkStun(b,2.6,'اختنقت ناره! اضربه');sfx('steam',{x:b.x,v:1.3});burst(b.x,2.9*b.sc,b.z,[.55,.52,.55],18,4)}}return m};
const dgStep=(b,dt,d,to,tm,sc,st)=>{const s=b.s,sn=Math.sin,cs=Math.cos,R=[.9,.10,.01],end=()=>bkEnd(b,st,tm);
 if(!b.go){const g=1-b.t/b.tt;
  if(s==='breath'){if(b.t>b.lk)b.a=turn(b.a,to,dt*3.6);mark('sector',b.x,b.z,b.a,[DGR,1,DGR],[.95,.16,.01],.6,g)}
  if(s==='gust'){if(b.t>b.lk)b.a=turn(b.a,to,dt*4.2);mark('sector',b.x,b.z,b.a,[DGR,1,DGR],[.95,.48,.04],.5,g)}
  if(s==='fly'){if(b.t>b.lk||b.tx===undefined||b.nt){b.nt=0;const q={x:P.x,z:P.z};keep(q,7.6*AZ);b.tx=q.x;b.tz=q.z}b.a=turn(b.a,Math.atan2(b.tx-b.x,b.tz-b.z),dt*6);mark('disc',b.tx,b.tz,0,[2.2*sc,1,2.2*sc],R,.62,g)}
  if(s==='rain'){b.a=turn(b.a,to,dt*3);b.roar=.1}
  if(b.t>0)return;b.go=true;b.br_=0;
  if(s==='breath'){b.t=b.tt=b.ph>2?1.5:1.1;b.ft_=0;b.open=1.6;sfx('fireB',{x:b.x,v:1.4,r:.85});vx(b,'atk');
    /* جمر يتطاير أثناء النفَس: يلاحق من يدور حوله */
    if(b.ph>1)for(let i=0;i<b.ph;i++)setZ(.15+i*.42,()=>{if(B===b&&b.s==='breath')bomb(P.x+(P.mx||0)*.75,P.z+(P.mz||0)*.75,1.15,.85*Math.min(1.15,tm),10,{fall:1,c:[1,.26,.02],bc:[1,.55,.12],sf:'boom'})})}
  if(s==='fly'){b.t=b.tt=.78;b.fx_=b.x;b.fz_=b.z;sfx('swingBig',{x:b.x,r:.55,v:1.5});vx(b,'atk',{v:.7});dust(b.x,b.z,2.2*sc)}
  if(s==='gust'){b.t=b.tt=.75;const n=b.ph>1?3:2;vx(b,'atk',{v:.8,r:1.15});const V=k=>{for(let i=0;i<5;i++)shots.push({x:b.x+sn(b.a)*1.5*sc,z:b.z+cs(b.a)*1.5*sc,a:b.a+(i-2)*.23+(k%2?.115:0),v:6.2,t:2.4,d:10,c:[1,.42,.05]});sfx('swish',{x:b.x,r:.6,v:1.4})};V(0);for(let k=1;k<n;k++)setZ(k*.24,()=>{if(B===b&&b.s==='gust')V(k)})}
  if(s==='rain'){b.t=b.tt=1.5;sfx('fireB',{x:b.x,r:.6});vx(b,'rage',{v:.8});shake=.35;for(let i=0;i<6+st/2;i++)bomb(P.x+(P.mx||0)*i*.6+(i?rnd(-3.4,3.4):0),P.z+(P.mz||0)*i*.6+(i?rnd(-3.4,3.4):0),1.3,(.9+i*.17)*Math.min(1.15,tm),12,{fall:1,c:[1,.26,.02],bc:[1,.55,.12],sf:'boom',end:i%2?q=>zones.push({k:'fireZ',x:q.x,z:q.z,r:.95,t:2.2}):null})}
  return}
 if(s==='breath'){b.a=turn(b.a,to,dt*(b.ph>2?1.15:b.ph>1?.9:.65));const q=ang(b,P);if(d<DGR&&cs(q-b.a)>.87)hurt(13);
  if((b.ft_-=dt)<=0){b.ft_=.06;const a=b.a+rnd(-.42,.42),r=rnd(1.8,DGR-.6);vFire(b.x+sn(a)*r,.25,b.z+cs(a)*r,2,{r:.45,s:.42,s1:.75,up:1.8,v:1.1,l:.42,a:.8});flame(b.x+sn(a)*r*.7,.8,b.z+cs(a)*r*.7,1.3,.34);if(b.ph>2&&Math.random()<.16){const z={k:'fireZ',x:b.x+sn(a)*r,z:b.z+cs(a)*r,r:.9,t:2.4};keep(z,8.4*AZ);zones.push(z)}}}
 if(s==='fly'){const u=clamp(1-b.t/b.tt,0,1),e=u*u*(3-2*u);b.x=lerp(b.fx_,b.tx,e);b.z=lerp(b.fz_,b.tz,e);b.y=sn(u*Math.PI)*4.2;
  if(b.t<=0){b.y=0;shake=.55;stop=.03;if(Math.hypot(b.x-P.x,b.z-P.z)<2.2*sc)hurt(18);slam_(b.x,b.z,2.9*sc,[.8,.42,.2]);burst(b.x,.3,b.z,[1,.5,.1],20,7);sfx('slam',{x:b.x,r:.7});sfx('stomp',{x:b.x});if(b.ph>1)ripple(b.x,b.z,11,6.2);if(b.ph>2)for(let i=0;i<5;i++){const a=i*TAU/5+rnd(0,1),z={k:'fireZ',x:b.x+sn(a)*2.9,z:b.z+cs(a)*2.9,r:1,t:2.6};keep(z,8.4*AZ);zones.push(z)}b.open=1.2;end()}return}
 if(s==='gust'&&b.tt-b.t<.5&&d<DGR&&cs(ang(b,P)-b.a)>.7){P.x+=sn(b.a)*3.4*dt;P.z+=cs(b.a)*3.4*dt;keep(P,8.4*AZ)}
 if(b.t<=0)end()};
