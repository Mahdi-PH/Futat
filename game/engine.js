/* فُتات — محرك الرسم: نحت بالحقول (SDF)، عظام، ظلال، مواد، ومعالجة الصورة */
const $=i=>document.getElementById(i),TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const cv=$('c'),gl0_=(()=>{try{return cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'})}catch{return null}})(),NOGL=!gl0_,gl=gl0_||new Proxy({},{get:()=>()=>null});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();window.lost3D&&lost3D()});
/* الوضع الخفيف: ظل أصغر، بلا ضباب خلفي، ودقة داخلية أقل */
let LITE=false;
const AZ=1.45;/* مقياس الساحة: كل نصف قطر قديم × AZ */
const HDR=!!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float'));

/* ---------- مصفوفات ---------- */
const ONE=[1,1,1],Z=[0,0,0];
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const trs=(p,r=Z,s=ONE)=>{const ca=Math.cos(r[0]),sa=Math.sin(r[0]),cb=Math.cos(r[1]),sb=Math.sin(r[1]),cc=Math.cos(r[2]),sc=Math.sin(r[2]);
 return new Float32Array([(cb*cc+sb*sa*sc)*s[0],ca*sc*s[0],(-sb*cc+cb*sa*sc)*s[0],0,(-cb*sc+sb*sa*cc)*s[1],ca*cc*s[1],(sb*sc+cb*sa*cc)*s[1],0,sb*ca*s[2],-sa*s[2],cb*ca*s[2],0,p[0],p[1],p[2],1])};
const I=trs(Z);
/* هيكل عظمي: كل عظمة لها محور وأب؛ الوضعية زوايا (وإزاحة اختيارية) */
const pose=(rig,root,rot)=>{const m=[];rig.forEach((b,i)=>{const P=b.u<0?root:m[b.u],r=rot[i];if(!r){m[i]=P;return}const[x,y,z]=b.p;m[i]=mul(P,mul(trs([x+(r[3]||0),y+(r[4]||0),z+(r[5]||0)],r),trs([-x,-y,-z])))});return m};
const about=(M,p,g)=>mul(M,mul(trs(p,Z,[g,g,g]),trs([-p[0],-p[1],-p[2]])));

/* ---------- شبكات ---------- */
const vbo=(a,t=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,a,gl.STATIC_DRAW)};
const mesh=a=>{const v=gl.createVertexArray();gl.bindVertexArray(v);vbo(new Float32Array(a));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);gl.bindVertexArray(null);return{v,n:a.length/6}};
gl.vertexAttrib4f(2,1,1,1,1);gl.vertexAttrib4f(3,1,.35,0,0);gl.vertexAttrib4f(4,0,0,0,0);gl.vertexAttrib4f(5,1,0,0,0);gl.vertexAttrib4f(6,0,0,0,0);
/* المقطع الدوّار يُكتب من أسفل المحور إلى الخارج ثم إلى الأعلى */
const lathe=(prof,seg,smooth=true)=>{const o=[],N=[];for(let j=0;j<prof.length-1;j++){const dr=prof[j+1][0]-prof[j][0],dy=prof[j+1][1]-prof[j][1],l=Math.hypot(dr,dy)||1;N.push([dy/l,-dr/l])}
 const nn=(j,k)=>{const a=N[j],b=N[j+k];if(!smooth||!b||a[0]*b[0]+a[1]*b[1]<.6)return a;const x=a[0]+b[0],y=a[1]+b[1],l=Math.hypot(x,y);return[x/l,y/l]};
 for(let i=0;i<seg;i++)for(let j=0;j<prof.length-1;j++){const A=i/seg*TAU,B=(i+1)/seg*TAU,m=(A+B)/2,n0=nn(j,-1),n1=nn(j,1);
  const P=(q,n,t)=>{const u=smooth?t:m;o.push(q[0]*Math.cos(t),q[1],q[0]*Math.sin(t),n[0]*Math.cos(u),n[1],n[0]*Math.sin(u))},a=prof[j],b=prof[j+1];P(a,n0,A);P(b,n1,A);P(b,n1,B);P(a,n0,A);P(b,n1,B);P(a,n0,B)}return mesh(o)};
const grid=(n,s,f)=>{const o=[],V=(i,j)=>{const x=(i/n-.5)*s,z=(j/n-.5)*s,e=.2,y=f(x,z),a=(f(x-e,z)-f(x+e,z))/(2*e),b=(f(x,z-e)-f(x,z+e))/(2*e),l=Math.hypot(a,1,b);o.push(x,y,z,a/l,1/l,b/l)};for(let i=0;i<n;i++)for(let j=0;j<n;j++){V(i,j);V(i+1,j);V(i+1,j+1);V(i,j);V(i+1,j+1);V(i,j+1)}return mesh(o)};
const ME={
 box:(()=>{const o=[];for(let i=0;i<3;i++)for(const s of[-1,1]){const f=(u,v)=>{const p=[0,0,0],n=[0,0,0];p[i]=s*.5;n[i]=s;p[(i+1)%3]=u*.5;p[(i+2)%3]=v*.5;o.push(...p,...n)};f(-1,-1);f(1,-1);f(1,1);f(-1,-1);f(1,1);f(-1,1)}return mesh(o)})(),
 ball:(()=>{const pr=[];for(let i=0;i<=16;i++){const t=i/16*Math.PI;pr.push([Math.sin(t),-Math.cos(t)])}return lathe(pr,24)})(),
 cone:lathe([[0,0],[.5,0],[0,1]],12),cyl:lathe([[0,0],[.5,0],[.5,1],[0,1]],24),gem:lathe([[0,0],[.42,.05],[.5,.55],[0,1]],6,false),
 disc:lathe([[1,0],[0,0]],48),quad:mesh([-1,-1,0,0,0,1, 1,-1,0,0,0,1, 1,1,0,0,0,1, -1,-1,0,0,0,1, 1,1,0,0,0,1, -1,1,0,0,0,1]),
 sector:(()=>{const o=[];for(let i=0;i<14;i++){const f=k=>(k/14-.5)*1.1,a=f(i),b=f(i+1);o.push(0,0,0,0,1,0,Math.sin(a),0,Math.cos(a),0,1,0,Math.sin(b),0,Math.cos(b),0,1,0)}return mesh(o)})()};

/* ---------- ضجيج لوحدة المعالجة ---------- */
let seed=7;const rs=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const hs=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let u=x-i,v=y-j,w=z-k;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);const L=(a,b,t)=>a+(b-a)*t;return L(L(L(hs(i,j,k),hs(i+1,j,k),u),L(hs(i,j+1,k),hs(i+1,j+1,k),u),v),L(L(hs(i,j,k+1),hs(i+1,j,k+1),u),L(hs(i,j+1,k+1),hs(i+1,j+1,k+1),u),v),w)};

/* ---------- أشكال النحت ---------- */
const inv=(p,R)=>{const m=trs(Z,R);return(x,y,z)=>{x-=p[0];y-=p[1];z-=p[2];return[m[0]*x+m[1]*y+m[2]*z,m[4]*x+m[5]*y+m[6]*z,m[8]*x+m[9]*y+m[10]*z]}};
const E=(p,r,c,o={})=>{const[a,b,d]=r,mn=Math.min(a,b,d),M_=trs(Z,o.R||Z),[A,B_,C_,,D,E_,F,,G,H_,J]=M_;return{...o,c,bc:p,br:Math.max(a,b,d),f:(x,y,z)=>{x-=p[0];y-=p[1];z-=p[2];if(o.R){const u=A*x+B_*y+C_*z,v=D*x+E_*y+F*z;z=G*x+H_*y+J*z;x=u;y=v}const X=x/a,Y=y/b,W=z/d,k0=Math.sqrt(X*X+Y*Y+W*W),k1=Math.sqrt(X*X/a/a+Y*Y/b/b+W*W/d/d);return k1<1e-5?-mn:k0*(k0-1)/k1}}};
const C=(a,b,r1,r2,c,o={})=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],bb=bx*bx+by*by+bz*bz||1e-6;return{...o,c,bc:[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],br:Math.sqrt(bb)/2+Math.max(r1,r2),f:(x,y,z)=>{x-=a[0];y-=a[1];z-=a[2];const t=clamp((x*bx+y*by+z*bz)/bb,0,1);return Math.hypot(x-bx*t,y-by*t,z-bz*t)-(r1+(r2-r1)*t)}}};
const X=(p,h,r,c,o={})=>{const q=inv(p,o.R||Z);return{...o,c,bc:p,br:Math.hypot(...h),f:(x,y,z)=>{[x,y,z]=q(x,y,z);x=Math.abs(x)-h[0]+r;y=Math.abs(y)-h[1]+r;z=Math.abs(z)-h[2]+r;return Math.hypot(Math.max(x,0),Math.max(y,0),Math.max(z,0))+Math.min(Math.max(x,y,z),0)-r}}};
const Tr=(p,R,r,c,o={})=>{const q=inv(p,o.R||Z);return{...o,c,bc:p,br:R+r,f:(x,y,z)=>{[x,y,z]=q(x,y,z);return Math.hypot(Math.hypot(x,z)-R,y)-r}}};
const path=(pts,r1,r2,c,o={})=>pts.slice(1).map((p,i)=>C(pts[i],p,lerp(r1,r2,i/(pts.length-1)),lerp(r1,r2,(i+1)/(pts.length-1)),typeof c==='function'?c(i/(pts.length-1)):c,o));
const sym=f=>[f(-1),f(1)];
/* o: k نعومة الالتحام، b العظمة، g اللمعان، m معدن، e توهج، cut قطع، paint طلاء */
/* تعبئة الشبكة: 36 بايت للرأس الواحد */
const pack=(A,ix)=>{const n=A.length/25,buf=new ArrayBuffer(n*36),f=new Float32Array(buf),b=new Uint8Array(buf),g=new Int8Array(buf),q=v=>Math.max(0,Math.min(255,Math.round(v*255)));
 for(let i=0;i<n;i++){const o=i*25,p=i*36;for(let j=0;j<3;j++){f[i*9+j]=A[o+j];g[p+12+j]=Math.round(A[o+3+j]*127);b[p+16+j]=q(Math.sqrt(Math.max(0,A[o+6+j])))}for(let j=0;j<4;j++){b[p+20+j]=q(A[o+9+j]);b[p+24+j]=A[o+13+j];b[p+28+j]=q(A[o+17+j]);b[p+32+j]=q(A[o+21+j])}}return upload(b,ix)};
const attrs=()=>[[3,gl.FLOAT,false,0],[3,gl.BYTE,true,12],[3,gl.UNSIGNED_BYTE,true,16],[4,gl.UNSIGNED_BYTE,true,20],[4,gl.UNSIGNED_BYTE,false,24],[4,gl.UNSIGNED_BYTE,true,28],[4,gl.UNSIGNED_BYTE,true,32]].forEach(([k,t,nm,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,k,t,nm,36,o)});
const upload=(b,ix,lx)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);vbo(b);const B_=gl.getParameter(gl.ARRAY_BUFFER_BINDING);attrs();vbo(ix,gl.ELEMENT_ARRAY_BUFFER);gl.bindVertexArray(null);const m={v,n:ix.length,ix:1},nv=b.byteLength/36,lod=(o,n)=>{m.lv=gl.createVertexArray();gl.bindVertexArray(m.lv);gl.bindBuffer(gl.ARRAY_BUFFER,B_);attrs();vbo(o,gl.ELEMENT_ARRAY_BUFFER);gl.bindVertexArray(null);m.ln=n;return m};
 /* نسخة مخففة محسوبة مسبقًا تحافظ على الملامح والألوان */ if(lx)return lx.length?lod(lx,lx.length):m;
 /* نسخة مخففة للساحة والظل: تجميع الرؤوس المتقاربة في شبكة على نفس المخزن */
 if(nv>2500){const f=new Float32Array(b.buffer||b,b.byteOffset||0),u=new Uint8Array(b.buffer||b,b.byteOffset||0);let s=0,c=0;for(let i=0;i+2<ix.length&&c<600;i+=3*(1+(ix.length/1800|0)),c++){const p=ix[i]*9,q=ix[i+1]*9;s+=Math.hypot(f[p]-f[q],f[p+1]-f[q+1],f[p+2]-f[q+2])}const h=s/c*2,R=new Uint32Array(nv),K=new Map;
  for(let i=0;i<nv;i++){const k=((Math.floor(f[i*9]/h)+512)*1024+Math.floor(f[i*9+1]/h)+512)*16384+(Math.floor(f[i*9+2]/h)+512)*16+u[i*36+24];const g=K.get(k);if(g===undefined){K.set(k,i);R[i]=i}else R[i]=g}
  const o=new Uint32Array(ix.length);let n=0;for(let i=0;i<ix.length;i+=3){const p=R[ix[i]],q=R[ix[i+1]],r=R[ix[i+2]];if(p!==q&&q!==r&&p!==r){o[n++]=p;o[n++]=q;o[n++]=r}}
  lod(o.slice(0,n),n)}
 return m};
let LOD=0;
/* ملف المجسمات الجاهزة: meshes.json (تيارات فروق مضغوطة). عند غيابه تُنحت على الجهاز بدقة أقل */
let READY=null,RES=1,RB_=1;const MSIZE=4835542;
const unpackMeshes=async(url,tick=()=>{},SZ_=MSIZE)=>{if(!window.DecompressionStream)throw 0;const r=await fetch(url);if(!r.ok)throw 0;let txt;if(r.body&&r.body.getReader){const rd=r.body.getReader(),td=new TextDecoder,P_=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;n+=value.length;P_.push(td.decode(value,{stream:true}));tick(Math.min(1,n/SZ_))}txt=P_.join('')}else txt=await r.text();
 const s=atob(JSON.parse(txt).gz),z=new Uint8Array(s.length);txt='';for(let i=0;i<s.length;){const e=Math.min(s.length,i+3e5);for(;i<e;i++)z[i]=s.charCodeAt(i);await new Promise(r=>setTimeout(r,0))}const u=new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),dv=new DataView(u.buffer);let o=4;const N_=dv.getUint32(0,true),N=N_&0xffffff,v2=N_>>>24,L=[];
 for(let m=0;m<N;m++){const n=dv.getUint32(o,true),k=dv.getUint32(o+4,true),kl=v2?dv.getUint32(o+8,true):0;if(v2)o+=4;const lo=[0,1,2].map(j=>dv.getFloat32(o+8+j*4,true)),sc=[0,1,2].map(j=>dv.getFloat32(o+20+j*4,true));o+=32;const buf=new ArrayBuffer(n*36),f=new Float32Array(buf),b=new Uint8Array(buf);
  for(let j=0;j<3;j++){let p=0;for(let i=0;i<n;i++){p=(p+(u[o+i]|u[o+n+i]<<8))&65535;f[i*9+j]=lo[j]+p*sc[j]}o+=2*n}
  for(const j of[12,13,14,16,17,18,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35]){let p=0;for(let i=0;i<n;i++){p=(p+u[o++])&255;b[i*36+j]=p}}
  const idx=k=>{const ix=new Uint32Array(k);let p=0;for(let i=0;i<k;i++){let z=0,sh=0,c;do{c=u[o++];z|=(c&127)<<sh;sh+=7}while(c&128);p+=(z>>>1)^-(z&1);ix[i]=p}return ix},ix=idx(k),lx=v2?idx(kl):null;await new Promise(r=>setTimeout(r,0));if(url!=='meshes.json')await calmT();L.push(upload(b,ix,lx));await new Promise(r=>setTimeout(r,0))}return L};
const loadMeshes=async(tick=()=>{})=>{if(window.BAKE)return;try{READY=await unpackMeshes('meshes.json',tick)}catch(e){READY=null;RB_=1.5}};
/* يعيد دالة الحقل لقائمة أشكال، وإسقاط نقطة على السطح الأمامي */
const surf=(prims,k=.05)=>{prims=prims.flat(9).filter(p=>!p.paint&&!p.cut);const f=(x,y,z)=>{let d=1e3;for(const p of prims){const q=p.f(x,y,z),K=p.k??k,t=clamp(.5+.5*(d-q)/K,0,1);d=d+(q-d)*t-K*t*(1-t)}return d};return{f,z:(x,y,z0=2)=>{let z=z0;for(let i=0;i<60;i++){const d=f(x,y,z);if(d<.002||z<-3)break;z-=d*.7}return z},out:(x,y,z,dx,dy,dz)=>{const l=Math.hypot(dx,dy,dz);dx/=l;dy/=l;dz/=l;let t=4;for(let i=0;i<80;i++){const d=f(x+dx*t,y+dy*t,z+dz*t);if(d<.002||t<0)break;t-=d*.7}return[x+dx*t,y+dy*t,z+dz*t]}}};
const sculpt=(prims,{h=.05,lo,hi,k=.12,kb=.22,kc:KC=.035,disp,gloss=.35})=>{if(READY&&READY.length)return READY.shift();h*=RES;
 prims=prims.flat(9);const nx=Math.ceil((hi[0]-lo[0])/h)+1,ny=Math.ceil((hi[1]-lo[1])/h)+1,nz=Math.ceil((hi[2]-lo[2])/h)+1,F=new Float32Array(nx*ny*nz),S=4,geo=prims.filter(p=>!p.paint);
 const field=(x,y,z,G=geo)=>{let d=1e3;for(let i=0;i<G.length;i++){const p=G[i];const K=p.k??k,X=x-p.bc[0],Y=y-p.bc[1],W=z-p.bc[2],lim=p.br+(p.cut?Math.max(0,K-d):Math.max(0,d+K));if(X*X+Y*Y+W*W>lim*lim)continue;const q=p.f(x,y,z);if(p.cut){const t=clamp(.5-.5*(d+q)/K,0,1);d=d+(-q-d)*t+K*t*(1-t)}else if(q-d<K){const t=clamp(.5+.5*(d-q)/K,0,1);d=d+(q-d)*t-K*t*(1-t)}}return disp?d+disp(x,y,z):d};
 const id=(i,j,l)=>i+nx*(j+ny*l),skip=h*S*.9+(disp?.16:.02),mx=Math.ceil(nx/S),my=Math.ceil(ny/S),act=[],near=(x,y,z,d,L)=>L.filter(p=>Math.hypot(x-p.bc[0],y-p.bc[1],z-p.bc[2])-p.br<Math.abs(d)+(p.paint?.1:Math.max(p.k??k,p.kb??kb))+h*S*2+.36);
 for(let l=0;l<nz;l+=S)for(let j=0;j<ny;j+=S)for(let i=0;i<nx;i+=S){const d=field(lo[0]+(i+1.5)*h,lo[1]+(j+1.5)*h,lo[2]+(l+1.5)*h),far=Math.abs(d)>skip*1.6,X=lo[0]+(i+1.5)*h,Y=lo[1]+(j+1.5)*h,U=lo[2]+(l+1.5)*h,G=far?0:near(X,Y,U,d,geo);act[i/S+mx*(j/S+my*(l/S))]=far?0:[G,near(X,Y,U,d,prims)];
  for(let c=l;c<Math.min(l+S,nz);c++)for(let b=j;b<Math.min(j+S,ny);b++)for(let a=i;a<Math.min(i+S,nx);a++)F[id(a,b,c)]=far?d:field(lo[0]+a*h,lo[1]+b*h,lo[2]+c*h,G)}
 const cell=new Int32Array(nx*ny*nz).fill(-1),pos=[],vb=[];
 for(let l=0;l<nz-1;l++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let m=0;const v=[];for(let q=0;q<8;q++){const d=F[id(i+(q&1),j+(q>>1&1),l+(q>>2))];v.push(d);if(d<0)m|=1<<q}if(m===0||m===255)continue;
  let x=0,y=0,z=0,n=0;for(let a=0;a<8;a++)for(const t of[1,2,4]){const b=a|t;if(b===a||(v[a]<0)===(v[b]<0))continue;const u=v[a]/(v[a]-v[b]);x+=(a&1)+(t===1?u:0);y+=(a>>1&1)+(t===2?u:0);z+=(a>>2)+(t===4?u:0);n++}
  cell[id(i,j,l)]=pos.length/3;vb.push((i/S|0)+mx*((j/S|0)+my*(l/S|0)));pos.push(lo[0]+(i+x/n)*h,lo[1]+(j+y/n)*h,lo[2]+(l+z/n)*h)}
 const ix=[],Q=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c)};
 for(let l=1;l<nz-1;l++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=F[id(i,j,l)]<0;
  if(s!==F[id(i+1,j,l)]<0)Q(cell[id(i,j-1,l-1)],cell[id(i,j,l-1)],cell[id(i,j,l)],cell[id(i,j-1,l)],s);
  if(s!==F[id(i,j+1,l)]<0)Q(cell[id(i-1,j,l-1)],cell[id(i-1,j,l)],cell[id(i,j,l)],cell[id(i,j,l-1)],s);
  if(s!==F[id(i,j,l+1)]<0)Q(cell[id(i-1,j-1,l)],cell[id(i,j-1,l)],cell[id(i,j,l)],cell[id(i-1,j,l)],s)}
 const n=pos.length/3,A=new Float32Array(n*25),e=h*.6,bw=new Float32Array(14);
 for(let i=0;i<n;i++){let x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2],[G,GP]=act[vb[i]]||[geo,prims],d=field(x,y,z,G),t1=field(x+e,y-e,z-e,G),t2=field(x-e,y-e,z+e,G),t3=field(x-e,y+e,z-e,G),t4=field(x+e,y+e,z+e,G),a=t1-t2-t3+t4,b=-t1-t2+t3+t4,c=-t1+t2-t3+t4,l=Math.hypot(a,b,c)||1;a/=l;b/=l;c/=l;d=clamp(d,-h,h);x-=a*d;y-=b*d;z-=c*d;
  let ao=0;for(const[t,w]of[[.06,.35],[.16,.35],[.34,.3]])ao+=w*clamp(field(x+a*t,y+b*t,z+c*t,G)/t,0,1);
  let D=1e3,r=1,g=1,u=1,gs=gloss,mt=0,gw=0;bw.fill(0);const ty=[0,0,0,0];
  for(const p of GP){const kc=p.kc??KC,X=x-p.bc[0],Y=y-p.bc[1],U=z-p.bc[2],lim=p.br+(p.cut||p.paint?kc+.05:Math.max(0,D+Math.max(kc,p.kb??kb,p.k??k)));if(X*X+Y*Y+U*U>lim*lim)continue;const q=p.f(x,y,z);let t;if(p.cut)t=clamp((.03-q)/.05,0,1);else if(p.paint)t=clamp(.5-q/(2*kc),0,1);else{t=clamp(.5+.5*(D-q)/kc,0,1);const w=clamp(.5+.5*(D-q)/(p.kb??kb),0,1);for(let v=0;v<14;v++)bw[v]*=1-w;bw[p.b||0]+=w;const K=p.k??k,s=clamp(.5+.5*(D-q)/K,0,1);D=D+(q-D)*s-K*s*(1-s)}
   if(p.c&&t>0){r+=(p.c[0]-r)*t;g+=(p.c[1]-g)*t;u+=(p.c[2]-u)*t;gs+=((p.g??gloss)-gs)*t;mt+=((p.m||0)-mt)*t;gw+=((p.e||0)-gw)*t;for(let v=0;v<4;v++)ty[v]+=((p.t===v+1?1:0)-ty[v])*t}}
  let q=i*25,W=0;for(const v of[x,y,z,a,b,c,r,g,u,.25+.75*ao,gs,mt,gw])A[q++]=v;for(let j=0;j<4;j++){let m=0;for(let v=1;v<14;v++)if(bw[v]>bw[m])m=v;A[q+j]=m;A[q+4+j]=bw[m];W+=bw[m];bw[m]=-1}for(let j=4;j<8;j++)A[q+j]=Math.max(0,A[q+j])/(W||1);for(let j=0;j<4;j++)A[q+8+j]=ty[j]}
 if(window.BAKE)BAKE.push([A,new Uint32Array(ix)]);return pack(A,new Uint32Array(ix))};

/* ---------- المظللات ---------- */
/* المظللات تُترجم عند الحاجة فقط: begin يبدأ الترجمة دون انتظار، والفحص عند أول استعمال */
const PAR=gl.getExtension('KHR_parallel_shader_compile');
const prog=(vs,fs)=>{let p=null,ok=false;const loc={},begin=()=>{if(p)return p;p=gl.createProgram();p.sh=[];for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,typeof fs==='function'?fs():fs]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DShadow;\n'+s);gl.compileShader(o);gl.attachShader(p,o);p.sh.push(o)}gl.linkProgram(p);return p},
 use=()=>{if(!ok){begin();if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('shader '+(gl.getProgramInfoLog(p)||'')+(gl.getShaderInfoLog(p.sh[1])||'').slice(0,160));ok=true}return p};
 return new Proxy({},{get:(o,k)=>k==='p'?use():k==='begin'?begin:k==='done'?!p||!PAR||gl.getProgramParameter(p,PAR.COMPLETION_STATUS_KHR):k in loc?loc[k]:loc[k]=gl.getUniformLocation(use(),k)})};
const VS=`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in vec4 s;layout(location=4)in vec4 bi;layout(location=5)in vec4 bw;layout(location=6)in vec4 t;
uniform mat4 B[14],V,L;uniform vec3 S;out vec3 w,N,o,vc;out vec4 sf,lp,ty;
void main(){ty=t;mat4 m=B[int(bi.x)]*bw.x+B[int(bi.y)]*bw.y+B[int(bi.z)]*bw.z+B[int(bi.w)]*bw.w;vec4 q=m*vec4(p,1.);w=q.xyz;N=mat3(m)*(n/(S*S));o=p;vc=c*c;sf=s;lp=L*q;gl_Position=V*q;}`;
const MAINF=`in vec3 w,N,o,vc;in vec4 sf,lp,ty;uniform vec4 C;uniform float G,T,foc;uniform vec3 S,E,ld,lc,sk,gr,fg;uniform sampler2DShadow sm;uniform vec4 spt;uniform vec4 spe;uniform vec4 pA,pB;uniform vec3 cA,cB;uniform vec4 dc;out vec4 O;
/* حسابات آمنة: أطراف المثلثات قد تعطي قيمًا سالبة أو متجهًا صفريًا، فيتلف البكسل وينشره التمويه مربعًا أسود */
float pO(float x,float y){return x>1e-6?pow(x,y):0.;}
vec3 nz(vec3 a,vec3 n){float l=dot(a,a);return l>1e-12?a*inversesqrt(l):n;}
float okf(float x){return x>=0.?min(x,64.):0.;}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return vn(p)*.55+vn(p*2.1)*.28+vn(p*4.3)*.17;}
vec3 bmp(vec3 n,float h){vec3 dx=dFdx(w),dy=dFdy(w),a=cross(dy,n),b=cross(n,dx);float d=dot(dx,a);return nz(abs(d)*n-sign(d)*(dFdx(h)*a+dFdy(h)*b),n);}
float shd(float nl){vec3 q=lp.xyz*.5+.5;if(q.x<.01||q.y<.01||q.x>.99||q.y>.99||q.z>1.)return 1.;q.z-=.0012+.0025*(1.-nl);float s=0.;
#ifdef LITE
q.z-=.0016;for(int i=0;i<4;i++)s+=texture(sm,q+vec3(float(i%2)-.5,float(i/2)-.5,0.)*.0019);return s*.25;
#else
for(int i=0;i<9;i++)s+=texture(sm,q+vec3(float(i%3)-1.,float(i/3)-1.,0.)*.0011);return s/9.;
#endif
}
vec3 env(vec3 r){vec3 c=mix(gr*.55,sk*.8,smoothstep(-.3,.5,r.y));vec3 u=normalize(cross(ld,vec3(0,1,0))),v=cross(u,ld);vec2 q=vec2(dot(r,u),dot(r,v));float f=step(0.,dot(r,ld));vec2 a=abs(q);float win=f*smoothstep(.36,.3,a.x)*smoothstep(.36,.3,a.y)*smoothstep(.0,.035,min(a.x,a.y));return c+lc*win*1.5+sk*smoothstep(.55,.8,-r.x)*smoothstep(-.1,.2,r.y)*.7;}
vec3 lit(vec3 a,vec3 n,vec3 v,float gz,float me,float ao,float sss){float nl=dot(n,ld),s=shd(max(nl,0.)),nv=max(dot(n,v),0.);vec3 h=normalize(ld+v);
 float d=max(0.,(nl+sss)/(1.+sss))*mix(s,1.,sss*.25);vec3 am=mix(gr,sk,n.y*.5+.5)*ao;vec3 sub=mix(vec3(1),vec3(1.25,.85,.75),sss*(1.-clamp(nl,0.,1.)));
 vec3 dif=a*(lc*d*sub+am);float pw=exp2(gz*8.+2.),f=.04+.96*pO(1.-nv,5.);vec3 F=mix(vec3(f),a,me);
 vec3 sp=lc*F*pO(max(dot(n,h),0.),pw)*(pw+8.)*.04*s*max(nl,0.)+env(reflect(-v,n))*F*gz*ao*(me>.5?1.5:1.);
 vec3 rim=sk*pO(1.-nv,3.)*.55*ao*max(0.,n.y*.5+.6);return dif*(1.-me*.9)+sp+rim*(a*.7+.3)*(1.-me);}
#define LN(d,t) smoothstep((t)+aa,(t)-aa,abs(d))
uniform sampler2D pl,fxA;
vec3 plate(vec2 p,inout float g){vec3 c=texture(pl,p/23.6+.5).rgb;c*=c;float sc=vn(vec3(p*1.3,2.));g=.70-.22*smoothstep(.55,.8,sc);c*=.95+.07*sc;return c;}
vec3 plank(vec2 p,inout float g,out float hh){float i=floor(p.x/2.6),r=length(p);vec2 q=vec2(p.x*2.2+i*17.,p.y*.32+i*5.);float n=fb(vec3(q,i)),ring=sin((n*9.+p.x*1.4+i*3.)*3.2)*.5+.5,fi=vn(vec3(p.x*26.,p.y*1.3,i));vec3 c=mix(vec3(.42,.20,.075),vec3(.66,.38,.17),ring*.55+fi*.35);c*=.82+.3*h3(vec3(i,3.,1.));
 float sm2=smoothstep(.0,.05,abs(fract(p.x/2.6)*2.6-0.)*.5);float cut=0.;for(int k=0;k<5;k++){float a=float(k)*1.3+.4;vec2 d=vec2(cos(a),sin(a));float l=abs(dot(p,vec2(-d.y,d.x))-(float(k)*2.3-4.6)+vn(vec3(p*.6,float(k)))*.25);cut=max(cut,smoothstep(.045,.0,l)*smoothstep(4.5,2.,abs(dot(p,d)-float(k)+2.)));}
 float aa=fwidth(r);float gv=smoothstep(.22,.0,abs(r-8.95));c*=1.-.55*gv;c=mix(c,vec3(.80,.58,.34),cut*.5);c*=mix(.45,1.,sm2);g=.42*(1.-cut)*(1.-ring*.3);hh=-cut*.03-gv*.12+fi*.006;return c;}
vec3 ice(vec2 p,inout float g,out float hh){vec2 q=p*.42;vec2 i=floor(q),f=fract(q);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 c=vec2(x,y);vec2 r=c+vec2(h3(vec3(i+c,1.)),h3(vec3(i+c,7.)))-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}float e=sqrt(b)-sqrt(a);float cr=smoothstep(.05,.0,e+vn(vec3(p*3.,0.))*.05-.02),n=fb(vec3(p*.8,3.)),sn=smoothstep(.52,.72,fb(vec3(p*.5,9.)));
 float r=length(p);vec3 c=mix(vec3(.16,.42,.60),vec3(.44,.70,.82),n);c=mix(c,vec3(.80,.92,.97),cr*.75);c=mix(c,vec3(.80,.88,.95),max(sn*.85,smoothstep(8.2,9.4,r+n)));g=mix(.88,.2,max(sn,smoothstep(8.2,9.4,r)));hh=sn*.05+cr*.02;return c;}
void shade(){vec3 n=nz(N,vec3(0,1,0)),v=normalize(E-w),a=max(vc,0.)*C.rgb;float g=clamp(sf.y,0.,1.),me=clamp(sf.z,0.,1.),ao=clamp(sf.x,0.,1.),ss=.25,al=C.a;vec3 em=vec3(0);float fr;
 if(K!=14&&K!=18&&dot(n,v)<-.25)n=-n;fr=pO(1.-max(dot(n,v),0.),3.);
 float bf=smoothstep(foc,foc+9.,length(w.xz));
 /* علامات الخطر: قرص، وخط بأسهم تتحرك باتجاه الضربة، ومخروط. تمتلئ مع العدّ ثم تومض قبل الضربة */
 float bl_=smoothstep(.80,.90,G)*(.55+.45*sin(T*42.))*step(G,.999);
 if(K==14){float r=length(o.xz),er=(1.-r)*S.x;if(r>1.)discard;float rg=smoothstep(.15,.05,abs(er-.10)),fl=G>0.?smoothstep(G+.03,G-.03,r):0.,wv=G>0.?smoothstep(.55,1.,sin(r*S.x*5.-T*7.)*.5+.5):0.;O=vec4(mix(a*(1.25+rg*1.6+fl*.35),vec3(3.4,2.6,1.6),bl_*(.35+.5*rg)),min(1.,al*(.30+rg*1.1+fl*.42+wv*.13)+bl_*.22));return;}
 if(K==13){vec2 q=vec2(o.x*S.x,o.z*S.z);float e=min(S.x*.5-abs(q.x),S.z*.5-abs(q.y)),rg=smoothstep(.14,.05,abs(e-.09)),ch=fract((q.y+abs(q.x)*-.9)*.42-T*1.5),st=smoothstep(.0,.10,ch)*smoothstep(.46,.36,ch),fl=G>0.?smoothstep(.02,-.02,o.z+.5-G):0.;O=vec4(mix(a*(1.25+rg*1.6+st*.8),vec3(3.4,2.6,1.6),bl_*(.30+.5*rg)),min(1.,al*(.24+rg*1.1+st*.34+fl*.30)+bl_*.20));return;}
 if(K==26){float r=length(o.xz),an=abs(atan(o.x,o.z)),e=min((1.-r)*S.x,(.55-an)*r*S.x),rg=smoothstep(.15,.05,abs(e-.10)),wv=fract(r*S.x*.55-T*1.7),st=smoothstep(.0,.12,wv)*smoothstep(.5,.38,wv),fl=G>0.?smoothstep(G+.03,G-.03,r):0.;O=vec4(mix(a*(1.25+rg*1.6+st*.6),vec3(3.4,2.6,1.6),bl_*(.30+.5*rg)),min(1.,al*(.26+rg*1.1+st*.26+fl*.34)+bl_*.20));return;}
 /* أشعة ضوء مائلة، وحلقة الصدمة */
 if(K==36){float x=max(0.,1.-o.x*o.x),y=clamp(o.y*.5+.5,0.,1.);O=vec4(a*x*x*smoothstep(0.,.42,y)*smoothstep(0.,.40,1.-y)*al,0.);return;}
 if(K==37){float r=length(o.xz);O=vec4(a*(smoothstep(.84,.972,r)*smoothstep(1.,.975,r))*al,0.);return;}
 if(K==35){float r=length(o.xz);O=vec4(a,al*pO(max(0.,1.-r),1.35));return;}
#if K<35
 /* ضوء على الأرض، ثم أثر السلاح */
 if(K==27){float f=max(0.,1.-length(o.xz));O=vec4(a*f*f*(.6+.4*f)*al,0.);return;}
 if(K==28){float r=length(o.xz),an=atan(o.x,o.z),bg_=step(1.5,G),u=G-2.*bg_,hw=mix(1.25,3.05,bg_),hd=mix(-hw,hw*1.12,min(1.,u*1.35)),v=smoothstep(hd-mix(1.5,2.6,bg_),hd,an)*step(an,hd)*step(abs(an),hw)*(1.-smoothstep(.55,1.,u)),b_=smoothstep(.42,.86,r)*smoothstep(1.,.93,r),ed_=smoothstep(.80,.90,r)*smoothstep(1.,.94,r);float k_=clamp(b_*.62+ed_*.75,0.,1.)*v;O=vec4(mix(a*1.05,vec3(3.6,3.5,3.3),clamp(ed_*1.1+v*v*.10,0.,1.)),clamp(k_*al,0.,.96));return;}
 /* تشقق الأرض: G عمر الشق */
 if(K==29){float r=length(o.xz),an=atan(o.z,o.x),sd=C.a*17.;float c=0.;for(int k=0;k<2;k++){float n=k==0?8.:15.,z=an/6.2831853*n+vn(vec3(r*(5.+3.*float(k)),sd,float(k)))*1.1+vn(vec3(floor(an*2.),sd,3.))*.4,f=abs(fract(z)-.5)*r*6.2831853/n,wd=(k==0?.030:.016)*(1.-r)+.004;c=max(c,smoothstep(wd,wd*.25,f)*(k==0?1.:smoothstep(.28,.40,r)));}float cr=smoothstep(.20,.0,r)*.5,ri=smoothstep(.03,.0,abs(r-.34-vn(vec3(an*3.,sd,1.))*.10))*.5*step(.5,vn(vec3(an*5.,sd,2.)));O=vec4(a,clamp(max(max(c,cr),ri)*smoothstep(1.,.72,r),0.,1.)*G);return;}
 if(K==18){float r=length(o.xy);float f=smoothstep(1.,.0,r);O=vec4(a*f*f*al,0.);return;}
 if(K==19){float r=length(o.xy);O=vec4(a,al*smoothstep(1.,.1,r));return;}
 if(K==30||K==31){vec2 q=K==30?o.xz*.5+.5:vec2(o.x*.5+.5,.5-o.y*.5);vec4 t=texture(fxA,(S.xy-1.+clamp(q,.02,.98))/vec2(4.,3.));if(t.a<.02)discard;vec3 c=pow(t.rgb,vec3(2.2));O=vec4(c*a*(sk*.55+lc*.42)*1.5+c*c*.5,t.a*al);return;}
 if(K==20){float an=atan(o.z,o.x),r=length(o.xz)+.09*sin(an*5.+C.a*0.)+.05*sin(an*9.+2.);if(r>.93)discard;float h=sqrt(max(0.,1.-r*r))*.5;n=bmp(vec3(0,1,0),h);vec3 c=lit(a,n,v,.95,0.,1.,.8)+a*.25;O=vec4(c,.86*al);return;}
 if(K==1){/* جلد أملس معرّق كما في اللوحة */float lod=smoothstep(.05,.012,max(fwidth(o.x),fwidth(o.y))),q=fb(o*2.1),w1=vn(o*2.6+q*2.2),ve=smoothstep(.10,.0,abs(w1-.5)),p1=vn(o*17.),bel=smoothstep(.25,.6,a.r),pu=smoothstep(.0,.12,a.b-a.g)*(1.-bel);
  a*=.70+.58*q;a=mix(a,a*1.55+vec3(.030,.006,.050),ve*.42*pu);a*=mix(1.,.90+.20*p1,lod);n=nz(mix(n,bmp(n,q*.018+p1*.0035*lod+ve*.004),.8),n);g*=.80+.4*q;ss=.45;}
 else if(K==2){float un=1.-clamp(dot(ty,vec4(1.)),0.,1.);float q=vn(o*9.),p=vn(o*21.),pp=vn(o*46.);float pore=smoothstep(.36,.2,p)+smoothstep(.3,.15,q);a*=mix(1.,.80+.3*vn(o*4.)+.12*p+.10*pp,un);a*=1.-.45*clamp(pore,0.,1.)*(1.-g)*un*(1.-me);n=nz(mix(n,bmp(n,-pore*.022+p*.012+pp*.006),un*(1.-me)),n);ss=.5;}
 else if(K==3){a=plate(w.xz/AZ_,g);ss=.1;n=bmp(n,vn(vec3(w.xz*.7,0.))*.012);}
 else if(K==4){vec2 p=w.xz;float f=max(fwidth(p.x),fwidth(p.y)),lod=smoothstep(.10,.02,f);vec2 q=p/3.6,aw=fwidth(q)*1.2+.012;vec2 tr=abs(fract(q)-.5)*2.;vec2 cel=smoothstep(.5-aw,.5+aw,tr);float t=cel.x+cel.y;vec3 dk=vec3(.30,.010,.022),md=vec3(.52,.030,.050),lt=vec3(.80,.27,.26);a=t<1.?mix(lt,md,t):mix(md,dk,t-1.);float th=sin(p.x*46.)*sin(p.y*46.),nz=vn(vec3(p*9.,1.));a*=.86+.14*th*lod+.18*nz*lod+.14*vn(vec3(p*.5,1.));n=bmp(n,(th*.008+nz*.014)*lod);g=.08;ss=.4;}
 else if(K==5){vec3 r=refract(-v,n,.75);vec3 b=env(r)*a*1.1+a*.22;b+=lc*a*pO(max(dot(-v,ld)*.5+.5,0.),2.)*.12;float q=vn(o*7.);vec3 c=mix(b,env(reflect(-v,n)),.08+.75*fr)+pO(max(dot(n,normalize(ld+v)),0.),120.)*lc*2.*shd(1.);c+=smoothstep(.72,.8,q)*.12;c=mix(c,lit(a,n,v,.8,0.,ao,.8),.45);O=vec4(c+a*G,bf);return;}
 else if(K==6){float q=fb(o*4.+vec3(0,-T*.25,0)),k=pO(1.-abs(q*2.-1.),7.);a=mix(vec3(.05,.015,.01),vec3(.25,.03,.01),q);em=vec3(3.2,.75,.08)*k*(1.1+.4*sin(T*5.))+vec3(.9,.09,.01)*(1.-sf.x)*2.;}
 else if(K==7){vec3 d=normalize(o);vec2 q=d.xy;float r=length(q),an=atan(q.y,q.x);vec3 ir=C.rgb;bool yl=al<.2,bst=al<.5&&!yl;if(al>1.5){r*=1.26;q*=1.26;}float slit=bst?length(q*vec2(3.6,1.)):r*1.5;float rad=bst?.97:.56;
  a=mix(vec3(.93,.90,.86),vec3(.62,.52,.50),smoothstep(.55,1.,r))*mix(1.,.62,smoothstep(.15,.85,q.y));if(bst){float ve=smoothstep(.12,.0,abs(vn(vec3(an*5.,r*7.,1.))-.5))*smoothstep(.55,.95,r);a=mix(a,vec3(.55,.07,.05),ve*.8+smoothstep(.7,1.,r)*.35);}
  float fib=.55+.75*vn(vec3(an*11.,r*4.,0.))+.25*vn(vec3(an*26.,r*3.,4.)),i=smoothstep(rad+.03,rad-.03,r)*step(0.,d.z);vec3 ic=ir*fib*(1.15-r*.9)+ir*1.1*smoothstep(.1,-.5,q.y);a=mix(a,ic,i);a=mix(a,ir*.10,i*smoothstep(rad-.14,rad-.01,r));a=mix(a,vec3(.004),smoothstep(.43,.37,slit)*step(0.,d.z));
  if(yl){r=length(q-vec2(0.,.0));a=mix(vec3(1.,.74,.03),vec3(.92,.42,.006),smoothstep(.55,1.,r)+smoothstep(-.1,-.9,q.y)*.35);a=mix(a,ir*(1.2-.9*smoothstep(-.35,.25,q.y)),smoothstep(.50,.46,r)*step(0.,d.z));a=mix(a,vec3(.006,.003,.002),smoothstep(.30,.26,r)*step(0.,d.z));em=a*G;}
  float cl=smoothstep(.17,.12,length(q-vec2(-.24,.30)))+.7*smoothstep(.09,.05,length(q-vec2(.22,-.20)));if(bst){em=ir*i*smoothstep(.36,.5,slit)*(.50+G);cl*=.8;}em+=vec3(2.0)*cl*step(0.,d.z);g=1.;ss=.1;ao=1.;}
 else if(K==8||K==21){float hh;if(K==8){a=plank(w.xz/AZ_,g,hh);if(n.y<.7){a*=.6;hh=0.;}}else{float q=fb(vec3(o.x*3.,o.y*3.,o.z*.6)),f=vn(vec3(o.xy*24.,o.z*1.5));a*=.65+.5*q+.25*f;hh=f*.01;}n=bmp(n,hh);}
 else if(K==9){float hh;a=ice(w.xz/AZ_,g,hh);n=bmp(n,hh);ss=.6;}
 else if(K==10){float un=(1.-clamp(dot(ty,vec4(1.)),0.,1.))*(1.-me);float q=vn(o*26.),s=h3(floor(o*30.));a*=mix(1.,.86+.2*q,un);n=nz(mix(n,bmp(n,q*.02),un),n);em=un*vec3(3.)*step(.97,s)*smoothstep(.3,.1,length(fract(o*30.)-.5))*step(.7,vc.r)*pO(max(dot(normalize(vec3(h3(floor(o*30.)+3.),h3(floor(o*30.)+5.),h3(floor(o*30.)+9.))*2.-1.),normalize(ld+v)),0.),6.)*3.;ss=.8;}
 else if(K==11){vec2 p=w.xz;float q=fb(vec3(p*.35,1.)),vv=pO(1.-abs(fb(vec3(p*.22+q*1.6,5.))*2.-1.),14.);a=mix(vec3(.035,.07,.06),vec3(.09,.15,.12),q);a=mix(a,vec3(.55,.60,.50),vv*.6);a*=.8+.4*vn(vec3(p*14.,0.));g=.55;}
 else if(K==12){float r=length(o.xz),an=atan(o.z,o.x),sg=abs(fract(an/TAU_*9.)-.5)*2.;vec3 c=vec3(.95,.62,.03);float wall=max(smoothstep(.13/max(r,.1),.03,1.-sg)*step(.0,r),max(smoothstep(.40,.43,r),smoothstep(.08,.05,r)));c*=.8+.5*vn(vec3(an*16.,r*7.,0.));c=mix(c,vec3(.95,.88,.62),wall);c=mix(c,vec3(.93,.62,.04),smoothstep(.455,.47,r));a=abs(n.y)>.5||G<0.?c:vec3(.93,.62,.04);g=.7;ss=.9;}
 else if(K==22||K==34){ss=.3;}
 else if(K==33){ss=.3;/* درع السلطعون: يحمرّ بحسب الحرارة في قناة الشفافية */float bl=smoothstep(-.02,.06,a.b-a.r)*smoothstep(.02,.08,a.g+a.b),q_=vn(o*3.+T*.4);vec3 ht=mix(vec3(.62,.030,.004),vec3(1.,.20,.012),smoothstep(.05,.32,a.g)+q_*.25);float ka=smoothstep(-.22,.22,al*1.5-.22-(fb(o*1.6)*.7+(1.-clamp(o.y*.42,0.,1.))*.35));a=mix(a,ht,bl*ka);a=mix(a,a*vec3(1.05,.62,.30),(1.-bl)*al*.75*step(.4,a.r+a.g));em+=ht*al*(.10+.22*q_)*smoothstep(.3,1.,al)*bl;}
 else if(K==32){a=plate(o.xz,g)*C.rgb;ss=.1;}
 else if(K==23){vec2 p=w.xz/AZ_;float rr=length(p),q=fb(vec3(p*.5,2.)),aa=fwidth(p.x)*1.5+.01;a=mix(vec3(.050,.045,.050),vec3(.105,.090,.090),q);float cr=abs(vn(vec3(p*.62,4.))*2.-1.),glw=smoothstep(.10,.0,cr)*smoothstep(2.5,7.,rr);em=vec3(2.4,.42,.04)*glw*(.55+.25*sin(T*2.+p.x));float gr_=min(abs(fract(p.x/2.2)-.5),abs(fract(p.y/2.2)-.5));a*=mix(.55,1.,smoothstep(.0,.035,gr_));float cb=smoothstep(.62,.8,vn(vec3(p*1.6,9.)));a=mix(a,vec3(.16,.070,.025),cb*.6);g=.42;me=.35;n=bmp(n,q*.02);ss=0.;}
 else if(K==24){vec2 p=w.xz/AZ_;float rr=length(p),br=vn(vec3(p.x*1.2,p.y*26.,1.));a=mix(vec3(.36,.40,.45),vec3(.50,.54,.60),br);float wt=smoothstep(.45,.62,fb(vec3(p*.45,T*.05)));a=mix(a,vec3(.30,.42,.52),wt*.5);float dr=smoothstep(1.35,1.25,rr);a=mix(a,vec3(.03),dr*(.5+.5*step(.0,sin(p.x*9.)*sin(p.y*9.))));g=mix(.55,.92,wt);me=.55;n=bmp(n,br*.004+vn(vec3(p*3.,T*.6))*wt*.02);ss=0.;}
 else if(K==25){vec2 p=w.xz;float q=fb(vec3(p*.25,T*.15));a=mix(vec3(.05,.012,.008),vec3(.20,.03,.01),q);em=vec3(1.9,.35,.03)*pO(q,3.);g=.1;}
 else if(K==15){float th=sin(o.x*95.)*sin(o.y*95.)*sin(o.z*95.);a*=.93+.1*th+.12*fb(o*6.);n=bmp(n,fb(o*7.)*.02);ss=.35;}
 else if(K==16){float q=fb(o*6.),r=abs(vn(o*4.5)*2.-1.);a*=.5+.6*smoothstep(0.,.35,r)+.2*q;n=bmp(n,smoothstep(0.,.35,r)*.05+q*.02);}
 else if(K==17){vec2 p=w.xz;vec2 u=abs(fract(p/3.2)-.5)*3.2;float ba=smoothstep(.16,.1,min(u.x,u.y));a=mix(vec3(.10,.20,.30),vec3(.42,.54,.62),ba);a*=.85+.3*fb(vec3(p*.4,2.));g=mix(.75,.5,ba);n=bmp(n,ba*.08);}
 float tg=dot(ty,vec4(1.));bool ch=K==1||K==2||K==10||K==16||K==21||K==22||K==33||K==34;
 if(tg>.01){float lod=smoothstep(.006,.002,max(fwidth(o.x),fwidth(o.y)));
  if(ty.x>.01){vec3 q=o*430.;float th=sin(q.x+q.z)*sin(q.y);float wr=fb(o*vec3(5.,9.,5.));a*=mix(1.,.90+.09*th*lod+.18*wr,ty.x);n=nz(mix(n,bmp(n,wr*.012),ty.x),n);ss=mix(ss,.35,ty.x);}
  if(ty.y>.01&&K==34){/* فرو: شعيرات منسدلة تخفّ مع البعد */vec3 q=o+.05*vec3(vn(o*3.),vn(o*3.+9.),vn(o*3.+5.));float s1=vn(vec3(q.x*30.,q.y*7.,q.z*30.)),s2=vn(vec3(q.x*72.,q.y*15.,q.z*72.)),l2=smoothstep(.03,.008,max(fwidth(o.x),fwidth(o.y)));float st=s1*.6+s2*.4*l2+.2*(1.-l2);a*=mix(1.,.86+.28*st,ty.y);n=nz(mix(n,bmp(n,(s1*.004+s2*.0022)*l2),ty.y),n);g=mix(g,.16,ty.y);ss=mix(ss,.45,ty.y);em+=a*fr*.35*ty.y*(sk+.25*lc)*ao;}
  else if(ty.y>.01){float st=vn(vec3(o.x*42.,o.y*120.,o.z*80.));a*=mix(1.,.86+.28*st,ty.y);g=mix(g,.36,ty.y);}
  if(ty.z>.01){float p=vn(o*70.);a*=mix(1.,.97+.06*p,ty.z);a+=vec3(.05,.0,-.005)*ty.z*fb(o*6.);n=nz(mix(n,bmp(n,p*.0012*lod),ty.z),n);ss=mix(ss,.62,ty.z);}
  if(ty.w>.01){if(me>.5){float an=atan(o.x,o.y+.0001),z=o.z*8.;vec2 u=vec2(an*1.2732395,z);float f1=sin(u.x*3.1416+sin(u.y*3.)*1.4),f2=cos(u.y*3.+cos(u.x*3.1416)*1.1),pt=f1*f2,ww=max(fwidth(pt),.05);float en=smoothstep(.10+ww,.10,abs(pt))+smoothstep(.62,.62+ww,abs(pt))*.55;en=clamp(en,0.,1.)*step(-.40,o.z)*step(o.z,.31);float wear=fb(o*10.);a*=mix(1.,(.80+.6*wear)*(1.-.72*en),ty.w);g=mix(g,.66-.2*wear,ty.w);n=nz(mix(n,bmp(n,-en*.004),ty.w),n);}
   else{float q=fb(o*13.),c2=vn(o*58.);a*=mix(1.,.74+.46*q+.08*c2,ty.w);n=nz(mix(n,bmp(n,(q*.006+c2*.0022)*lod),ty.w),n);g=mix(g,.36+.22*q,ty.w);}}}
 if(ch&&me>.5&&ty.w<.5){float sc=vn(vec3(o.x*70.,o.y*70.,o.z*9.));g*=.90+.12*sc;a*=.95+.08*sc;}
 vec3 c=lit(a,n,v,clamp(g,0.,1.),me,ao,ss)+em+a*sf.w*1.6;
 if(ch&&me>.5){vec3 r=reflect(-v,n);float st=smoothstep(.1,.75,sin(r.y*4.6+r.x*1.7+.6))*.75+smoothstep(.75,.98,r.y)*.8;c+=a*st*vec3(.72,.76,.90)*(.35+.65*ao)*g;}
 if(ch){/* حافة ذهبية من جهة وزرقاء من الأخرى، كإضاءة الشعار */vec3 rt=normalize(cross(vec3(0,1,0),v));float nv=max(dot(n,v),0.),e=pO(1.-nv,2.4)*ao,q=dot(n,rt);c+=e*(smoothstep(.0,.8,.25*n.y-q)*vec3(2.6,1.15,.26)+smoothstep(.15,.9,q+.1*n.y)*vec3(.35,.70,2.1))*(.30+.9*a+.25*me);}
 if(K!=7&&K!=12)c=mix(c,vec3(1.5,1.25,1.1),max(G,0.));
 /* ضوء الانفجارات والتعويذات يقع على الشخصيات والأرض */
 if(pA.w>0.){vec3 q=pA.xyz-w;float d=dot(q,q);c+=(a+.03)*cA*(max(0.,dot(n,q)*inversesqrt(d+.01))*.85+.15)*pO(max(0.,1.-d/(pA.w*pA.w)),2.);}
#ifndef LITE
 if(pB.w>0.){vec3 q=pB.xyz-w;float d=dot(q,q);c+=(a+.03)*cB*(max(0.,dot(n,q)*inversesqrt(d+.01))*.85+.15)*pO(max(0.,1.-d/(pB.w*pB.w)),2.);}
#endif
 /* بقعة ضوء على مكان القتال، وأطراف أغمق بلون العالم، وظلال أو تموّج ضوء يتحرك على الأرض */
 if(spt.w>.001){float q=smoothstep(spt.z*1.70,spt.z*.40,length((w.xz-spt.xy)*vec2(1.,.86)));
#if K==3||K==4||K==8||K==9||K==11||K==17||K==23||K==24||K==25
 vec3 e=mix(spe.rgb,vec3(1.10,1.07,1.02)*(abs(spe.a-3.)<.5?.84:1.),q);
#ifndef LITE
 vec2 p=w.xz;float k=spe.a;if(k<2.5){float s=smoothstep(.40,.66,vn(vec3(p*(k<1.5?.20:.42)+T*.05,T*.07))*.7+vn(vec3(p*(k<1.5?.55:1.15)-T*.04,T*.09+4.))*.3);e*=1.-.26*s;}
 else if(k<3.5||k>4.5){float a1=vn(vec3(p*.50+T*.10,T*.22)),a2=vn(vec3(p*.95-T*.13,T*.30+7.)),s=pO(1.-abs(a1+a2*.6-.8)*1.9,9.);e+=s*vec3(.30,.42,.50)*(.35+.65*q);}
 else e*=1.+.16*sin(T*5.+p.x*.6)*vn(vec3(p*.35,T*.8));
#endif
 c*=mix(vec3(1.),e,spt.w);
#else
 c*=mix(vec3(1.),mix(mix(spe.rgb,vec3(1.),.45),vec3(1.05),q),spt.w);
#endif
 }
 c=mix(c,fg,smoothstep(24.,86.,length(w.xz))*.9);O=vec4(c,bf);
#endif
}
#ifdef GH
void main(){vec3 n=nz(N,vec3(0,1,0)),v=normalize(E-w);float f=1.-abs(dot(n,v));O=vec4(dc.rgb*(.55+1.1*f*f)+vec3(.9,1.2,1.4)*pO(f,4.),clamp((.20+.55*f)*dc.a,0.,1.));}
#else
void main(){O=vec4(0);
#ifdef DS
 /* يذوب من أطرافه: فحم، ثم جمر، ثم لا شيء */float q=fb(w*vec3(2.6,2.1,2.6)+7.)*.75+vn(w*11.)*.25,da=dc.a>1.5?dc.a-2.:dc.a,z=da*1.12-.08;if(q<z)discard;
#endif
 shade();
#ifdef DS
 /* فوق 2: كساء ذهبي لليلة الوحش الذهبي */if(dc.a>1.5){float l=dot(O.rgb,vec3(.42,.42,.16));vec3 gd=mix(vec3(.20,.065,.003),vec3(1.75,.98,.09),smoothstep(.0,.46,l))+vec3(1.3,1.0,.5)*smoothstep(.42,1.1,l);O.rgb=mix(O.rgb,gd,.88);}
 float j=smoothstep(z+.24,z+.05,q)*smoothstep(.0,.12,da);O.rgb=mix(O.rgb,O.rgb*.10,j);O.rgb+=dc.rgb*(smoothstep(z+.085,z+.015,q)*1.5+smoothstep(z+.03,z,q)*2.2)*smoothstep(.0,.08,da);
#endif
 O=vec4(okf(O.r),okf(O.g),okf(O.b),okf(O.a));}
#endif
`.replace(/TAU_/g,'6.2831853').replace(/AZ_/g,'1.45');
/* مظلل صغير مستقل لكل مادة بدل مظلل واحد ضخم */
const MVS=[{},{}];let MV=MVS[0];const mainV=(k,l=LITE)=>MVS[l?1:0][k]??=prog(VS,`#define K ${k%1000}\n${l?'#define LITE 1\n':''}${k>1999?'#define GH 1\n':k>999?'#define DS 1\n':''}`+MAINF);
/* ---------- ستار الوحش ----------
   كل مؤثر يقع فوق جسم الوحش يشفّ داخله ويبقى كاملًا حوله، ويزداد شفافية كلما تكدست المؤثرات، فلا يختفي الوحش مهما اشتعلت المعركة.
   VFC مركزه على الشاشة ونصفا قطره، VFM أقل ظهور للمؤثر فوقه، VFL حمل المؤثرات فوقه في هذا الإطار */
const VFC=[0,0,0,0],VFS={big:[2.1,2.3,2.0],coon:[1.95,2.2,1.9],crab:[2.6,1.75,1.3],dragon:[2.35,2.2,2.0],mb:[1.15,1.35,1.2]};let VFM=1,VFL=0,VFO=null,VFt=0;
const VFG='uniform vec4 VC;uniform float VM;float veil(){vec2 q=(gl_FragCoord.xy-VC.xy)*VC.zw;return mix(VM,1.,smoothstep(.62,1.35,dot(q,q)));}';
const veilIn=(x,y,z)=>{const o=VFO;if(!o)return 0;const dx=x-o.x,dy=y-o.y,dz=z-o.z,a=(dx*RT[0]+dy*RT[1]+dz*RT[2])/o.rx,b=(dx*UP[0]+dy*UP[1]+dz*UP[2])/o.ry;return Math.max(0,Math.min(1,1.75-Math.hypot(a,b)))};
const veilAdd=(x,y,z,s,w)=>{if(VFO&&w>.004){const k=veilIn(x,y,z);if(k)VFL+=k*w*Math.min(1,s*s/(VFO.rx*VFO.ry)*1.6)}};
const veilSet=()=>{const t=time,dt=Math.min(.1,Math.max(0,t-VFt));VFt=t;let o=null,K=null,s=1;if(mode==='play'&&!(FILM&&!FILM.live)){if(B&&B.dy===undefined&&!(B.hid>0)&&B.hp>0){o=B;K=VFS[B.bk||'big'];s=B.sc||1}else{o=foes.find(e=>e.mb&&e.hp>0);K=VFS.mb}}
 const L=VFL;VFL=0;if(!o){VFO=null;VFM=1;VFC.fill(0);return}const g=.58/(1+L*1.7),m=Math.max(.10,g);VFM=VFO?VFM+(m-VFM)*(1-Math.exp(-(m<VFM?34:6)*Math.max(dt,.004))):m;
 VFO={x:o.x,y:(o.y||0)+K[2]*s,z:o.z,rx:K[0]*s,ry:K[1]*s};const p=pr3(VFO.x,VFO.y,VFO.z),q=pr3(VFO.x+RT[0]*VFO.rx,VFO.y+RT[1]*VFO.rx,VFO.z+RT[2]*VFO.rx),e=pr3(VFO.x+UP[0]*VFO.ry,VFO.y+UP[1]*VFO.ry,VFO.z+UP[2]*VFO.ry),k=cv.width/W;VFC[0]=p[0]*k;VFC[1]=cv.height-p[1]*k;VFC[2]=1/Math.max(1,Math.hypot(q[0]-p[0],q[1]-p[1])*k);VFC[3]=1/Math.max(1,Math.hypot(e[0]-p[0],e[1]-p[1])*k)};
const veilU=P=>{gl.uniform4fv(P.VC,VFC);gl.uniform1f(P.VM,VFM)};
/* الجسيمات في ثلاث دفعات بدل نداء رسم لكل واحدة: دخان، ووهج، وضوء على الأرض */
const spP=prog(`layout(location=0)in vec3 p;layout(location=1)in vec4 q;layout(location=2)in vec4 c;uniform mat4 V;uniform vec3 R,U;uniform int M;out vec2 o;out vec4 k;void main(){o=p.xy;k=c;vec3 w=q.xyz+(M==2?vec3(p.x,0.,p.y):R*p.x+U*p.y)*q.w;gl_Position=V*vec4(w,1.);}`,VFG+`in vec2 o;in vec4 k;uniform int M;out vec4 O;void main(){float r=length(o);if(r>1.)discard;float v=veil();if(M==0){O=vec4(k.rgb,k.a*smoothstep(1.,.1,r)*v);return;}float f=1.-r;if(M==1){f=smoothstep(1.,0.,r);O=vec4(k.rgb*f*f*k.a,0.);}else O=vec4(k.rgb*f*f*(.6+.4*f)*k.a,0.);O*=v;}`);
let SQV_=null,SQB_=null,SQN_=0,SQA_=new Float32Array(8*256);const spG=[0,0,0,0];
const spFill=()=>{const n=spr.length;if(SQA_.length<n*8)SQA_=new Float32Array(Math.max(n*8,SQA_.length*2));let i=0;[19,18,27].forEach((k,g)=>{spG[g]=i/8;for(const d of spr)if(d.k===k){const c=d.c;SQA_[i]=d.x;SQA_[i+1]=d.y;SQA_[i+2]=d.z;SQA_[i+3]=d.r;SQA_[i+4]=c[0];SQA_[i+5]=c[1];SQA_[i+6]=c[2];SQA_[i+7]=d.a;i+=8;if(k!==27)veilAdd(d.x,d.y,d.z,d.r,d.a*(k===19?.55:.22*Math.max(c[0],c[1],c[2])))}});spG[3]=i/8;if(!i)return;
 if(!SQV_){SQV_=gl.createVertexArray();gl.bindVertexArray(SQV_);vbo(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,12,0);SQB_=gl.createBuffer();for(const j of[1,2]){gl.enableVertexAttribArray(j);gl.vertexAttribDivisor(j,1)}gl.bindVertexArray(null)}
 gl.bindBuffer(gl.ARRAY_BUFFER,SQB_);if(SQN_<SQA_.byteLength)gl.bufferData(gl.ARRAY_BUFFER,SQN_=SQA_.byteLength,gl.STREAM_DRAW);gl.bufferSubData(gl.ARRAY_BUFFER,0,SQA_,0,i)};
const spDraw=g=>{const a=spG[g],n=spG[g+1]-a;if(!n)return;gl.useProgram(spP.p);curP=null;gl.bindVertexArray(SQV_);gl.bindBuffer(gl.ARRAY_BUFFER,SQB_);gl.vertexAttribPointer(1,4,gl.FLOAT,false,32,a*32);gl.vertexAttribPointer(2,4,gl.FLOAT,false,32,a*32+16);gl.uniformMatrix4fv(spP.V,false,VP);gl.uniform3fv(spP.R,RT);gl.uniform3fv(spP.U,UP);gl.uniform1i(spP.M,g);veilU(spP);gl.drawArraysInstanced(gl.TRIANGLES,0,6,n);TRI+=n*2};
const dep=prog(VS,`in vec3 w,N,o,vc;in vec4 sf,lp,ty;void main(){}`);
const FSQ=`out vec2 u;void main(){u=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(u*2.-1.,.9999,1.);}`;
const bg=prog(FSQ,`in vec2 u;uniform vec3 A,B2;uniform float as,T,ba;out vec4 O;float h(float n){return fract(sin(n*91.7)*4375.5);}void main(){vec2 p=(u-.5)*vec2(as,1.);vec3 c=mix(A*.5,B2,smoothstep(.45,1.,u.y)*.35+.1);for(float i=0.;i<22.;i++){vec2 q=vec2((h(i)-.5)*max(as,1.)*1.3,.02+h(i+30.)*.5);float r=.025+.06*h(i+60.),d=length(p-q);float k=smoothstep(r,r-.008,d)*(.5+.5*smoothstep(r*.5,r,d));c+=mix(B2,vec3(1.,.55,.2),h(i+9.))*k*(.10+.16*h(i+80.))*(.8+.2*sin(T*.7+i));}O=vec4(c,ba);}`);
const dwn=prog(FSQ,`in vec2 u;uniform sampler2D t;uniform int m;out vec4 O;float okf(float x){return x>=0.?min(x,64.):0.;}void main(){vec2 e=.5/vec2(textureSize(t,0));vec4 s=vec4(0);for(int i=0;i<4;i++){vec4 c=texture(t,u+e*(vec2(i%2,i/2)*2.-1.)*2.);c=vec4(okf(c.r),okf(c.g),okf(c.b),okf(c.a));if(m==0)c=vec4(c.rgb*(c.a+.002),c.a+.002);if(m==1){c.rgb=min(c.rgb,vec3(6.));float l=max(c.r,max(c.g,c.b));c.rgb*=smoothstep(2.6,4.6,l)*.5;}s+=c;}O=s*.25;}`);
const blr=prog(FSQ,`in vec2 u;uniform sampler2D t;uniform vec2 d;out vec4 O;void main(){vec2 e=d/vec2(textureSize(t,0));vec4 s=texture(t,u)*.2;float w[4]=float[](.16,.12,.08,.04);for(int i=0;i<4;i++){float k=float(i)*1.6+1.2;s+=(texture(t,u+e*k)+texture(t,u-e*k))*w[i];}O=s;}`);
const cmp=prog(FSQ,`in vec2 u;uniform sampler2D t,b,f;uniform float as,T,vg,hurt,dof,pk,sat;uniform vec3 tint;uniform sampler2D e;uniform vec4 w0,w1,w2,w3,h0,h1,h2,sl,fl,vc,ik;uniform vec2 pc;uniform float wb,dm,it;out vec4 O;float okf(float x){return x>=0.?min(x,64.):0.;}vec2 uv,A;float ds;
/* بلا مصفوفات ولا حلقات: بعض معالجات الهواتف تنهار منها */
void Wv(vec4 a){if(a.w<=0.)return;vec2 d=(uv-a.xy)*A;float r=length(d),w=.022+a.z*.20,x=(r-a.z)/w,k=exp(-x*x*1.6)*a.w;uv-=d/max(r,.002)/A*k;ds+=k;}
void Hz(vec4 a){if(a.w<=0.)return;vec2 d=(uv-a.xy)*A;float f=smoothstep(0.,1.,1.-length(d*vec2(1.,.72))/max(a.z,.001));uv+=f*a.w*vec2(sin(uv.y*86.-T*11.+sin(uv.x*41.)*2.),.6*cos(uv.x*64.+uv.y*30.-T*9.));}
void main(){uv=u;A=vec2(as,1.);ds=0.;
 /* موجات الصدمة تثني الصورة حولها، والحرارة تموّجها */
 Wv(w0);Wv(w1);Wv(w2);Wv(w3);Hz(h0);Hz(h1);Hz(h2);
 vec4 s=texture(t,uv),q=texture(b,uv);if(ds>.0012){vec2 k=(uv-u)*.12;s.r=texture(t,uv+k).r;s.b=texture(t,uv-k).b;}s=vec4(okf(s.r),okf(s.g),okf(s.b),okf(s.a));vec3 c=mix(s.rgb,q.rgb/max(q.a,.002),smoothstep(.05,.5,s.a)*dof);vec2 p=(u-.5),pp=(uv-pc);/* ارتجاج العدسة: سحب من المركز وتفرّق لوني */if(pk>.0005){vec3 z=c;for(int i=1;i<4;i++){vec2 q=uv-pp*pk*float(i);z.r+=okf(texture(t,q-pp*pk*.5).r);z.g+=okf(texture(t,q).g);z.b+=okf(texture(t,q+pp*pk*.5).b);}c=z*.25;}c+=texture(f,uv).rgb*.55+texture(e,uv).rgb*wb;c*=.40*(1.-dm);c+=fl.rgb*fl.a*(1.-.55*smoothstep(.1,.7,length(p*A)));c*=1.-vg*dot(p,p)*1.5;c=mix(c,vec3(.6,.02,.02),hurt*.62*smoothstep(.26,.74,length(p)));c=mix(c,vc.rgb,vc.a*smoothstep(.34,.80,length(p)));c*=tint;
 c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(1./2.2));c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.14*sat);if(ik.a>.001){float l=dot(c,vec3(.3,.59,.11));float iv=smoothstep(abs(it)-.05,abs(it)+.05,l);if(it<0.)iv=(1.-iv)*smoothstep(.60,.34,length(p));c=mix(c,mix(vec3(.035,.008,.05),ik.rgb,iv),ik.a);}
 if(sl.z>.001){vec2 d=(u-sl.xy)*A;float an=atan(d.y,d.x)*.15915494*54.,i=floor(an),h=fract(sin(i*12.9898+sl.w)*43758.5),h2=fract(h*91.7),n=.30+.34*h2,f=1.-abs(fract(an)-.5)*2.,m=step(.52,h)*smoothstep(n,n+.34,length(d))*smoothstep(1.-(.35+.55*h2),1.,f);c=mix(c,vec3(1.,.965,.90),m*sl.z);}c+=(fract(sin(dot(u*as,vec2(12.98,78.2))+T)*43758.5)-.5)*.018;O=vec4(c,1.);}`);

/* ---------- قوائم الرسم ---------- */
let VP,LM,EYE=[0,0,0],RT=[1,0,0],UP=[0,1,0],W=1,H=1,time=0,Q=1,FOC=11.5,hurtFx=0,tight=13;
const WHT=[1,1,1];
const list=[],flat=[],spr=[];
/* MODV: وضع رسم خاص للشخصية كلها {f:1000 ذوبان أو 2000 طيف، dc:[لون،مقدار]}، وMODM مصفوفة انضغاط */
let MODV=null,MODM=null,DMV=0,INKN=false;const LPA=[[0,0,0,0],[0,0,0]],LPB=[[0,0,0,0],[0,0,0]];
const put=(m,B,o={})=>{B=Array.isArray(B)?B:[B];if(MODM)B=B.map(b=>mul(MODM,b));const d={m,B,s:o.s||ONE,c:o.c||WHT,a:o.a??1,k:o.k||0,g:o.g||0,sh:o.sh??1,gl:o.gl};if(MODV){d.k+=MODV.f;d.dc=MODV.dc;if(MODV.f>1999){flat.push(d);return}if(MODV.dc[3]%2>.35)d.sh=0}list.push(d)};
const at=(m,P,p,r,s,c,k=0,o={})=>put(ME[m]||m,mul(P,trs(p,r,s)),{s,c,k,...o});
const mark=(m,x,z,ry,s,c,a,g=0,k=m==='box'?13:m==='sector'?26:14)=>flat.push({m:ME[m],B:[trs([x,.05+flat.length*.003,z],[0,ry,0],s)],s,c,a,k,g});
/* حد للجسيمات كي لا يختنق الهاتف */
let SPM=620;
const glow=(x,z,r,c,a=1,y=.07)=>spr.push({x,y,z,r,c,a,k:27});
const sprite=(x,y,z,r,c,a=1,k=18)=>spr.length<SPM&&spr.push({x,y,z,r,c,a,k});
const ENV=[
 {n:'مائدة العشاء',ld:[-.55,.78,.42],lc:[3.0,2.05,1.45],sk:[.46,.36,.56],gr:[.46,.18,.15],fg:[.14,.035,.045],hi:[1.15,.42,.16],tint:[1.04,.99,.96]},
 {n:'لوح التقطيع',ld:[.5,.82,.35],lc:[2.9,2.6,2.0],sk:[.42,.52,.56],gr:[.26,.24,.15],fg:[.035,.06,.05],hi:[.55,.75,.40],tint:[1.02,1.02,.94]},
 {n:'رف الثلاجة',ld:[-.3,.9,.3],lc:[1.45,1.9,2.4],sk:[.30,.46,.72],gr:[.16,.28,.42],fg:[.03,.10,.17],hi:[.35,.75,1.],tint:[.95,1.01,1.08]},
 {n:'الفرن المشتعل',ld:[-.35,.80,.50],lc:[3.1,1.75,.85],sk:[.62,.24,.14],gr:[.70,.20,.05],fg:[.16,.030,.012],hi:[1.5,.38,.06],tint:[1.06,.98,.90]},
 {n:'حوض الغسيل',ld:[.35,.88,.35],lc:[1.9,2.2,2.5],sk:[.42,.56,.72],gr:[.22,.30,.38],fg:[.05,.10,.16],hi:[.45,.80,1.1],tint:[.97,1.02,1.05]}];
let ROLL=0;let env=ENV[0];/* بقعة القتال: x,z,نصف القطر,القوة. ولون الأطراف مع نوع حركة الضوء */const SPT=[0,0,9,0],SPE=[.5,.4,.6,1];
const camera=(eye,to,shift,fov=.7,hx=0)=>{const f=1/Math.tan(fov/2),n=.5,F=160,as=W/H,P=new Float32Array([f/as,0,0,0,0,f,0,0,hx,-shift,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0]);const L=look(eye,to);if(ROLL){const c=Math.cos(ROLL),s=Math.sin(ROLL);for(const i of[0,4,8,12]){const x=L[i],y=L[i+1];L[i]=c*x-s*y;L[i+1]=s*x+c*y}}VP=mul(P,L);EYE=eye;RT=[L[0],L[4],L[8]];UP=[L[1],L[5],L[9]]};
const look=(eye,to)=>{let z=eye.map((v,i)=>v-to[i]),l=Math.hypot(...z);z=z.map(v=>v/l);let x=[z[2],0,-z[0]];l=Math.hypot(...x)||1;x=x.map(v=>v/l);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]],d=a=>-(a[0]*eye[0]+a[1]*eye[1]+a[2]*eye[2]);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,d(x),d(y),d(z),1])};

/* ---------- نقش الصحن: خزف أبيض بزهور زرقاء ---------- */
let PLT=null;
const plateTex=()=>{if(PLT)return PLT;const N=2048,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),u=N/23.6;let sd=9;const R_=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};x.fillStyle='#ead4cb';x.fillRect(0,0,N,N);x.translate(N/2,N/2);
 let g=x.createRadialGradient(0,0,0,0,0,8.6*u);g.addColorStop(0,'#efd6c4');g.addColorStop(.7,'#e8cbbd');g.addColorStop(1,'#d8bcbc');x.fillStyle=g;x.beginPath();x.arc(0,0,8.7*u,0,7);x.fill();
 /* لطخات خفيفة في القاع كآثار طعام */ for(let i=0;i<70;i++){const a=R_()*7,r=R_()*8*u,s=(.12+R_()*.5)*u;x.fillStyle=`rgba(150,110,105,${.03+R_()*.05})`;x.beginPath();x.ellipse(Math.cos(a)*r,Math.sin(a)*r,s*1.6,s*.6,a+1.5+R_(),0,7);x.fill()}
 const ring=(r,w,col)=>{x.strokeStyle=col;x.lineWidth=w*u;x.beginPath();x.arc(0,0,r*u,0,7);x.stroke()};ring(8.95,.62,'#dcd3e2');ring(8.62,.055,'#7d8fd0');ring(9.18,.07,'#4a63c4');ring(9.34,.035,'#8b9ad8');ring(11.42,.13,'#6f80cc');ring(11.62,.22,'#cbbfd6');
 const blue=()=>['#2440b4','#2c4cc6','#1d349e','#3a5cd0'][R_()*4|0];
 const petal=(l,w)=>{const q=x.createLinearGradient(0,0,0,-l);q.addColorStop(0,'#6f8ae4');q.addColorStop(.35,blue());q.addColorStop(1,'#16298a');x.fillStyle=q;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-w,-l*.35,-w*.9,-l*.95,0,-l);x.bezierCurveTo(w*.9,-l*.95,w,-l*.35,0,0);x.fill();x.strokeStyle='#dfe4fa66';x.lineWidth=u*.018;x.beginPath();x.moveTo(0,-l*.15);x.lineTo(0,-l*.75);x.stroke()};
 const flower=(s,n)=>{for(let i=0;i<n;i++){x.save();x.rotate(i/n*Math.PI*2+R_()*.15);petal(s*(.9+R_()*.2),s*.42);x.restore()}x.fillStyle='#f3e6da';x.beginPath();x.arc(0,0,s*.20,0,7);x.fill();x.fillStyle='#2a46ba';for(let i=0;i<5;i++){x.beginPath();x.arc(Math.cos(i*1.26)*s*.11,Math.sin(i*1.26)*s*.11,s*.035,0,7);x.fill()}};
 const leaf=(l,w)=>{const q=x.createLinearGradient(0,0,l,0);q.addColorStop(0,'#2440b4');q.addColorStop(1,'#5a76dc');x.fillStyle=q;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(l*.45,-w,l,0);x.quadraticCurveTo(l*.45,w,0,0);x.fill()};
 const M_=13;for(let k=0;k<M_;k++){x.save();x.rotate(k/M_*Math.PI*2);x.translate(0,-10.32*u);const f=k%2?1:.86;
  /* غصن ملتف وأوراق */ for(const d of[-1,1]){x.save();x.scale(d,1);x.strokeStyle='#3450c0';x.lineWidth=u*.055;x.lineCap='round';x.beginPath();x.moveTo(.35*u,.05*u);x.bezierCurveTo(1.0*u,-.55*u,1.55*u,.55*u,2.25*u,.18*u);x.stroke();for(const[a,b,r,l,w]of[[.95,-.18,-1.1,.52,.17],[1.15,.02,.95,.55,.18],[1.62,.20,-.75,.48,.15],[1.85,.26,.8,.50,.16],[2.25,.18,-.1,.42,.14],[.62,-.18,-.9,.34,.12]]){x.save();x.translate(a*u,b*u);x.rotate(r);leaf(l*u,w*u);x.restore()}x.fillStyle='#2a46ba';for(const[a,b,r]of[[1.35,-.42,.07],[1.52,-.52,.05],[2.05,-.28,.06],[1.4,.50,.055]]){x.beginPath();x.arc(a*u,b*u,r*u,0,7);x.fill()}x.restore()}
  x.save();x.scale(1,.92);flower(.82*f*u,k%2?6:5);x.restore();x.restore()}
 const t=gl.createTexture();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);return PLT=t};
/* ---------- الإطارات ---------- */
let SR=0,smT=null;const smF=gl.createFramebuffer();
const mkShadow=n=>{if(SR===n)return;SR=n;if(smT)gl.deleteTexture(smT);smT=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,smT);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SR,SR);
 for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 gl.bindFramebuffer(gl.FRAMEBUFFER,smF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,smT,0);gl.drawBuffers([gl.NONE])};
const setLite=v=>{if(v===LITE&&SR)return;LITE=v;MV=MVS[v?1:0];mkShadow(v?1024:2048);dirty=true};
/* الأرضيات تُرسم بعد الشخصيات، فلا يُحسب ما تحتها */
const FLR=new Set([3,4,8,9,11,17,23,24,25]),kOrd=k=>FLR.has(k)?k+100:k;
let FB=null,FMT=0;
const target=(w,h)=>{const t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,FMT,w,h);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}};
let SZ=0,MSL=false;/* تنعيم مضاعف على الهاتف: شاشته الكثيفة لا تحتاج أكثر */const fit=()=>{const d=SZ?1:Math.min(devicePixelRatio||1,2)*Q;W=SZ||cv.clientWidth||1;H=SZ||cv.clientHeight||1;cv.width=Math.max(2,W*d|0);cv.height=Math.max(2,H*d|0);const w=cv.width,h=cv.height;FMT=HDR?(LITE?gl.R11F_G11F_B10F:gl.RGBA16F):gl.RGBA8;
 if(FB){for(const k of['s','a','b','c','d','e','g']){gl.deleteTexture(FB[k].t);gl.deleteFramebuffer(FB[k].f)}gl.deleteRenderbuffer(FB.rc);gl.deleteRenderbuffer(FB.rd);gl.deleteFramebuffer(FB.m)}
 const q=(n)=>[Math.max(1,w/n|0),Math.max(1,h/n|0)];FB={s:target(w,h),a:target(...q(4)),b:target(...q(4)),c:target(...q(8)),d:target(...q(8)),e:target(...q(18)),g:target(...q(18)),m:gl.createFramebuffer(),rc:gl.createRenderbuffer(),rd:gl.createRenderbuffer()};
 const ms=Math.min(LITE||MSL?2:4,...(gl.getInternalformatParameter(gl.RENDERBUFFER,FMT,gl.SAMPLES)||[0]).slice(0,1));gl.bindFramebuffer(gl.FRAMEBUFFER,FB.m);
 gl.bindRenderbuffer(gl.RENDERBUFFER,FB.rc);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ms,FMT,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,FB.rc);
 gl.bindRenderbuffer(gl.RENDERBUFFER,FB.rd);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ms,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,FB.rd)};
let dirty=true;const roCanvas=new ResizeObserver(()=>dirty=true);roCanvas.observe(cv);
const bonesBuf=new Float32Array(14*16);
let curP=null,FR=0;const useV=k=>{const P=mainV(k),p=P.p;if(curP===p)return P;curP=p;gl.useProgram(p);if(p.fr!==FR){p.fr=FR;gl.uniformMatrix4fv(P.V,false,VP);gl.uniformMatrix4fv(P.L,false,LM);gl.uniform3fv(P.E,EYE);gl.uniform3fv(P.ld,LD);for(const q of['lc','sk','gr','fg'])gl.uniform3fv(P[q],env[q]);gl.uniform1f(P.T,time);gl.uniform1f(P.foc,FOC);gl.uniform4fv(P.spt,SPT);gl.uniform4fv(P.spe,SPE);gl.uniform4fv(P.pA,LPA[0]);gl.uniform3fv(P.cA,LPA[1]);gl.uniform4fv(P.pB,LPB[0]);gl.uniform3fv(P.cB,LPB[1]);gl.uniform1i(P.sm,0);gl.uniform1i(P.pl,3);gl.uniform1i(P.fxA,4)}return P};
const emit=(P,d,full)=>{if(full)P=useV(d.k);if(d.B.length===1)gl.uniformMatrix4fv(P['B[0]'],false,d.B[0]);else{d.B.forEach((m,i)=>bonesBuf.set(m,i*16));gl.uniformMatrix4fv(P['B[0]'],false,bonesBuf,0,d.B.length*16)}
 gl.uniform3fv(P.S,d.s);if(full){gl.uniform4f(P.C,d.c[0],d.c[1],d.c[2],d.a);gl.uniform1f(P.G,d.g);if(d.dc)gl.uniform4fv(P.dc,d.dc);if(d.gl!==undefined)gl.vertexAttrib4f(3,1,d.gl[0],d.gl[1],d.gl[2]||0)}
 const lo=d.m.lv&&(!full||(LOD&&!(d.m.hd&&Q>.7)));gl.bindVertexArray(lo?d.m.lv:d.m.v);if(full)TRI+=lo?d.m.ln/3:d.m.n/3;d.m.ix?gl.drawElements(gl.TRIANGLES,lo?d.m.ln:d.m.n,gl.UNSIGNED_INT,0):gl.drawArrays(gl.TRIANGLES,0,d.m.n);if(full&&d.gl!==undefined)gl.vertexAttrib4f(3,1,.35,0,0)};
const tex=(P,n,u,t)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(P[n],u)};
const pass=(P,to,src,set)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,to?to.f:null);gl.viewport(0,0,to?to.w:cv.width,to?to.h:cv.height);gl.useProgram(P.p);if(src)tex(P,'t',0,src.t);set&&set(P);gl.drawArrays(gl.TRIANGLES,0,3)};
let TRI=0,VXD=null,PFX=null;const PC_=[.5,.5];let LD=[0,1,0];const render=(cx=0,cz=0)=>{TRI=0;if(dirty){fit();dirty=false}
 const l=Math.hypot(...env.ld),ld=env.ld.map(v=>v/l),R=tight,V=look([cx+ld[0]*40,ld[1]*40,cz+ld[2]*40],[cx,0,cz]);LM=mul(new Float32Array([1/R,0,0,0,0,1/R,0,0,0,0,-1/35,0,0,0,-40/35,1]),V);
 gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.bindFramebuffer(gl.FRAMEBUFFER,smF);gl.viewport(0,0,SR,SR);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(dep.p);gl.uniformMatrix4fv(dep.V,false,LM);gl.uniformMatrix4fv(dep.L,false,LM);for(const d of list)if(d.sh)emit(dep,d,false);
 gl.bindFramebuffer(gl.FRAMEBUFFER,FB.m);gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
 LD=ld;FR++;curP=null;gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,plateTex());gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,smT);list.sort((a,b)=>kOrd(a.k)-kOrd(b.k));
 for(const d of list)emit(null,d,true);
 /* الخلفية بعد المجسمات: لا تُحسب إلا للبكسلات الظاهرة */ gl.depthFunc(gl.LEQUAL);gl.bindVertexArray(null);gl.useProgram(bg.p);curP=null;gl.uniform3fv(bg.A,env.fg);gl.uniform3fv(bg.B2,env.hi);gl.uniform1f(bg.as,W/H);gl.uniform1f(bg.ba,SZ?0:1);gl.uniform1f(bg.T,time);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.BLEND);gl.depthMask(false);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);for(const d of flat)emit(null,d,true);veilSet();spFill();spDraw(0);for(const d of spr)if(d.k===28||d.k===31){if(d.fv&&VFO){const f=d.fv;veilAdd(f[0],f[1],f[2],f[3],d.a*.6);d.a*=lerp(1,VFM,veilIn(f[0],f[1],f[2]))}emit(null,d,true)}
 gl.blendFuncSeparate(gl.ONE,gl.ONE,gl.ZERO,gl.ONE);/* لقطة الحبر تُرسم من الشخصيات وحدها */if(!INKN){spDraw(1);spDraw(2);for(const d of spr)if(d.k===36||d.k===37)emit(null,d,true);VXD&&VXD()}gl.disable(gl.BLEND);gl.depthMask(true);
 gl.bindFramebuffer(gl.READ_FRAMEBUFFER,FB.m);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,FB.s.f);gl.blitFramebuffer(0,0,cv.width,cv.height,0,0,cv.width,cv.height,gl.COLOR_BUFFER_BIT,gl.NEAREST);
 gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(null);
 if(!LITE){pass(dwn,FB.a,FB.s,P=>gl.uniform1i(P.m,0));pass(blr,FB.b,FB.a,P=>gl.uniform2f(P.d,1,0));pass(blr,FB.a,FB.b,P=>gl.uniform2f(P.d,0,1))}
 pass(dwn,FB.c,FB.s,P=>gl.uniform1i(P.m,1));pass(blr,FB.d,FB.c,P=>gl.uniform2f(P.d,1.5,0));pass(blr,FB.c,FB.d,P=>gl.uniform2f(P.d,0,1.5));
 if(!LITE){pass(dwn,FB.e,FB.c,P=>gl.uniform1i(P.m,2));pass(blr,FB.g,FB.e,P=>gl.uniform2f(P.d,1.7,0));pass(blr,FB.e,FB.g,P=>gl.uniform2f(P.d,0,1.7))}
 pass(cmp,null,FB.s,P=>{tex(P,'b',1,FB.a.t);tex(P,'f',2,FB.c.t);tex(P,'e',5,FB.e.t);gl.uniform1f(P.wb,LITE?0:.30);gl.uniform1f(P.dm,PFX&&mode!=='menu'?DMV:0);gl.uniform2f(P.pc,PC_[0],PC_[1]);if(PFX)PFX(P);else gl.uniform1f(P.sat,1);gl.uniform1f(P.as,W/H);gl.uniform1f(P.T,time%10);gl.uniform1f(P.vg,1+.5*MD.d+.35*MD.r);gl.uniform1f(P.pk,INKN||opt.calm?0:PUN);gl.uniform1f(P.hurt,hurtFx);gl.uniform1f(P.dof,LITE?0:1);gl.uniform3fv(P.tint,env.tint)});
 list.length=flat.length=spr.length=0};
/* ---------- أطلس المؤثرات المرسومة: 4×3 ---------- */
let FXT=null;const fxTex=()=>new Promise(r=>{const i=new Image;i.onload=()=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.activeTexture(gl.TEXTURE0);FXT=t;r()};i.onerror=()=>r();i.src='ui/fx.webp'});
const gS=i=>[i%4+1,(i>>2)+1,1],gdec=(i,x,z,r,a,rot=0)=>FXT&&flat.push({m:ME.disc,B:[trs([x,.05+flat.length*.003,z],[0,rot,0],[r,1,r])],s:gS(i),c:WHT,a,k:30,g:0});
const gspr=(i,x,y,z,r,a=1,c=WHT)=>FXT&&spr.length<SPM&&spr.push({fv:[x,y,z,r],m:ME.quad,B:[new Float32Array([RT[0]*r,RT[1]*r,RT[2]*r,0,UP[0]*r,UP[1]*r,UP[2]*r,0,0,0,1,0,x,Math.max(y,UP[1]*r*.92+.06),z,1])],s:gS(i),c,a,k:31,g:0});
