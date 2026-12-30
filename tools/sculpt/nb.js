// node nb.js out.bin res jobSpec...   jobSpec: CAST:0 | BJ:coon
const fs=require('fs'),vm=require('vm');const G='/home/claude/futat/';
const any=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:k===Symbol.iterator?function*(){}:any(),apply:()=>any(),construct:()=>any(),set:()=>true});
const noGL=new Proxy({},{get:(t,k)=>()=>null});
const el=()=>({getContext:()=>null,addEventListener(){},style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},setAttribute(){},querySelector:()=>el(),querySelectorAll:()=>[],hidden:false,set innerHTML(v){},set textContent(v){}});
const ctx={console,Math,document:{getElementById:el,createElement:el,querySelector:el,querySelectorAll:()=>[],body:el(),documentElement:el(),addEventListener(){}},ResizeObserver:class{observe(){}},devicePixelRatio:1,setTimeout,clearTimeout,performance,addEventListener(){},localStorage:{getItem:()=>null,setItem(){}},navigator:{userAgent:'',maxTouchPoints:0},matchMedia:()=>({matches:false,addEventListener(){}}),location:{search:'',hash:''},requestAnimationFrame(){},fetch:()=>Promise.reject(0)};
const LN=fs.readFileSync(G+'germs.js','utf8').split('\n').findIndex(l=>/const GJ=/.test(l));let src0=['engine','models','chars','chars2'].map(f=>fs.readFileSync(G+f+'.js','utf8')).join('\n')+'\n'+fs.readFileSync(G+'germs.js','utf8').split('\n').slice(0,LN).join('\n')+'\n'+fs.readFileSync(G+'brutes.js','utf8').split('/* ---------- التحميل')[0];
const rp=(a,b)=>{if(src0.split(a).length!==2)throw a;src0=src0.replace(a,()=>b)};
const R9='((m)=>[m[0],m[1],m[2],m[4],m[5],m[6],m[8],m[9],m[10]])';
rp('return{...o,c,bc:p,br:Math.max(a,b,d),f:',`return{...o,D:[0,...p,...r,...${R9}(M_)],c,bc:p,br:Math.max(a,b,d),f:`);
rp('return{...o,c,bc:[(a[0]+b[0])/2','return{...o,D:[1,...a,...b,r1,r2],c,bc:[(a[0]+b[0])/2');
rp('return{...o,c,bc:p,br:Math.hypot(...h),f:',`return{...o,D:[2,...p,...h,r,...${R9}(trs(Z,o.R||Z))],c,bc:p,br:Math.hypot(...h),f:`);
rp('return{...o,c,bc:p,br:R+r,f:',`return{...o,D:[3,...p,R,r,...${R9}(trs(Z,o.R||Z))],c,bc:p,br:R+r,f:`);
rp('return{...o,c,bc,br,f:','return{...o,D:[4,n,amp,twist,box?1:0,fold,...q.flatMap((p,i)=>[...p,W[i],H[i],...T[i],...U[i],...V_[i]])],c,bc,br,f:');
rp('if(READY&&READY.length)return READY.shift();h*=RES;','if(READY&&READY.length)return READY.shift();return REC(prims,{h,lo,hi,k,kb,KC,disp,gloss,dz:arguments[1].dz});');
rp('const sculpt=(prims,{h=.05','const sculpt=function(prims,{h=.05');rp('kc:KC=.035,disp,gloss=.35})=>{','kc:KC=.035,disp,gloss=.35}){');
ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
const src=src0;
vm.runInContext(src+`\n;window.BAKE=[];window.GO=(res,q)=>{RES=res;READY=null;const[a,b]=q.split(':');const L=a==='CAST'?CAST_:a==='BJ'?BJ:JOBS;(L.find(x=>x[0]===b)||L[+b])[1]();return BAKE.length}`,ctx,{filename:'all.js'});

const OUT=[];const f6=x=>{if(!(x===x)||!isFinite(x))throw new Error('nan');return+x.toPrecision(7)};
ctx.REC=(prims,o)=>{prims=prims.flat(9);const L=[];const dz=o.dz||[];if(o.disp&&!o.dz)console.log('!! disp without dz');
 L.push([prims.length,dz.length,o.h*ctx.RS_,o.k,o.kb,o.KC,o.gloss,...o.lo,...o.hi].map(f6).join(' '));for(const d of dz)L.push([d[0],d.length-1,...d.slice(1)].join(' '));
 for(const p of prims){if(!p.D)throw new Error('prim without D '+Object.keys(p));const a=p.D.slice(1);L.push([p.D[0],p.b||0,p.t||0,p.cut?1:0,p.paint?1:0,p.k??o.k,p.kb??o.kb,p.kc??o.KC,p.g??o.gloss,p.m||0,p.e||0,...(p.c||[-1,-1,-1]),...p.bc,p.br,a.length,...a].map(f6).join(' '))}
 OUT.push(L.join('\n'));return{}};
const[,,out,...jobs]=process.argv;for(const j of jobs){const[a,r]=j.split('@');ctx.RS_=+(r||1);ctx.GO(1,a)}
fs.writeFileSync(out,OUT.length+'\n'+OUT.join('\n')+'\n');console.log('parts',OUT.length)
