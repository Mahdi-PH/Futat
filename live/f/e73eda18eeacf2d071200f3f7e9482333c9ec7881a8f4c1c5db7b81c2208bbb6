/* فُتات — المؤثرات البصرية: كل الشرر واللهب والبرق والجليد والدخان في نداء رسم واحد.
   كل جسيم مربع واحد، وشكله يُحسب في المظلل: لا صور ولا ملفات. */
const VK={glow:0,str:1,star:2,flame:3,smoke:4,ring:5,zap:6,shard:7,cut:8,twk:9,pow:10,drop:11,beam:12,swirl:13,rune:20,wave:21,frost:22,ash:23,splat:24,vort:25,arc:26,dome:14,twist:15,clock:27};
const vfP=prog(`layout(location=0)in vec2 p;layout(location=1)in vec4 a;layout(location=2)in vec4 b;layout(location=3)in vec4 c;layout(location=4)in vec4 e;uniform mat4 V;uniform vec3 R,U,E;out vec2 o;out vec4 col,ex;flat out int k;out float ar;
void main(){o=p;col=c;ex=e;k=int(b.w+.5);ar=1.;vec3 w;float ca=k==26?1.:cos(e.x),sa=k==26?0.:sin(e.x);
 if(k>19){w=a.xyz+vec3(p.x*ca-p.y*sa,0.,p.x*sa+p.y*ca)*a.w;if(k==26){float cf=cos(e.x),sf=sin(e.x);w.y+=(p.x*cf-p.y*sf)*b.x*a.w+(p.x*sf+p.y*cf)*b.z*a.w;}}
 else if(dot(b.xyz,b.xyz)>1e-6){float l=length(b.xyz);vec3 d=b.xyz/l,m=a.xyz+b.xyz*.5,n=cross(d,E-m);n/=max(length(n),1e-4);float L=l*.5+a.w*(k==6||k==12?0.:.5);ar=L/a.w;w=m+d*p.x*L+n*p.y*a.w;}
 else{vec2 q=p*vec2(1.,e.w);w=a.xyz+(R*(q.x*ca-q.y*sa)+U*(q.x*sa+q.y*ca))*a.w;}
 gl_Position=V*vec4(w,1.);}`,
VFG+`in vec2 o;in vec4 col,ex;flat in int k;in float ar;uniform float T;out vec4 O;
float h(vec2 p){p=fract(p*vec2(.3183,.3679)+.1);p*=17.;return fract(p.x*p.y*(p.x+p.y));}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n2(p)*.65+n2(p*2.3+7.)*.35;}
/* شروط متتابعة لا متداخلة: بعض معالجات الهواتف تتعطل من السلسلة الطويلة */
void sh(){float r=length(o),u=ex.y,s=ex.z;vec3 c=col.rgb;float A=col.a;O=vec4(0.);
 if(k==0){float f=max(0.,1.-r);O=vec4(c*f*f*A,0.);}
 if(k==1){float w=mix(.10,1.,smoothstep(-1.,.55,o.x)),y=o.y/w,f=exp(-y*y*5.)*smoothstep(-1.,.4,o.x)*smoothstep(1.,.82,o.x)*step(abs(o.y),.99);O=vec4((c*f+vec3(1.6,1.5,1.35)*exp(-y*y*26.)*f)*A,f*A*.55);}
 if(k==2){vec2 q=abs(o),d=abs(vec2(o.x+o.y,o.x-o.y))*.7071;float f=exp(-q.y*q.y*190.)*(1.-q.x)*(1.-q.x)+exp(-q.x*q.x*190.)*(1.-q.y)*(1.-q.y)+(exp(-d.x*d.x*260.)*max(0.,.62-d.y)+exp(-d.y*d.y*260.)*max(0.,.62-d.x))*.9,g=max(0.,1.-r);g*=g*g;O=vec4((c*(f+g*.9)+vec3(2.)*(f*f*.6+g*g))*A,min(1.,f*.6+g*.8)*A*.6);}
 if(k==3){float n=fb(vec2(o.x*1.9+s*9.,o.y*1.5-T*2.6+s*5.)),y=o.y*.5+.5,d=length(vec2(o.x*(1.05+.75*y),o.y*.92+.10))+(n-.5)*(.55+.9*y+.7*u),f=smoothstep(.86,.30,d)*smoothstep(1.,.70,abs(o.y))*smoothstep(1.,.80,abs(o.x)),t=clamp(f*1.25-u*.75-y*.22,0.,1.);vec3 q=mix(c*vec3(.34,.10,.10),c*vec3(1.,.72,.7),smoothstep(.0,.38,t));q=mix(q,c*vec3(1.1,1.75,2.2),smoothstep(.38,.78,t));q+=vec3(1.2,1.1,.8)*smoothstep(.80,1.,t);O=vec4(q*f*A,f*A*mix(.92,.75,t));}
 if(k==4){float n=fb(o*1.7+s*11.+vec2(0.,-u*1.2)),d=r+(n-.5)*.85+u*.12,f=smoothstep(.95,.30,d);f*=1.-u*u;float l=.62+.55*(o.y*.45+.35)+(n-.5)*.5;O=vec4(c*l*f*A,f*A);}
 if(k==5){float f=smoothstep(.66,.93,r)*smoothstep(1.,.955,r);O=vec4((c+vec3(1.)*f*f)*f*A,0.);}
 if(k==6){float e=1.-pow(abs(o.x),6.),j=(n2(vec2(o.x*ar*.42+s*37.,floor(T*24.)*1.7))-.5)*1.25+(n2(vec2(o.x*ar*1.5+s*11.,floor(T*24.)*3.1))-.5)*.42,d=abs(o.y-j*(1.-o.x*o.x*.85)),q=smoothstep(.16,.03,d),g=exp(-d*5.5)*step(abs(o.y),.99)*(1.-abs(o.y));float g2=exp(-d*2.6)*step(abs(o.y),.99)*(1.-abs(o.y));O=vec4((mix(c,vec3(.75,.38,3.1),.78)*(g*.9+g2*.55)+c*smoothstep(.30,.08,d)*1.2+vec3(3.2,3.,2.4)*q)*e*A,min(1.,g*.55+g2*.35+q)*e*A*.8);}
 if(k==7){float w=(1.-abs(o.x))*mix(.55,1.,step(o.x,.1)),f=step(abs(o.y),w);float l=o.y>0.?1.25:.62;l+=step(abs(o.y),w*.16)*.9+smoothstep(.72,1.,abs(o.y)/max(w,.01))*.7;O=vec4(c*l*f*A,f*A*.88);}
 if(k==8){float w=(1.-o.x*o.x)*(.55+.45*smoothstep(-1.,.2,o.x)),d=abs(o.y)/max(w,.015),q=smoothstep(.50,.0,d),g=smoothstep(1.,.12,d);O=vec4((c*g*1.15+vec3(3.2,3.1,2.9)*q)*A,min(1.,g*.8+q)*A*.85);}
 if(k==9){vec2 q=abs(o);float f=max(0.,1.-r),x=exp(-q.y*q.y*120.)*(1.-q.x)+exp(-q.x*q.x*120.)*(1.-q.y);O=vec4((c+vec3(.8))*(x*.75+f*f*f)*f*A*(.55+.45*sin(T*19.+s*40.)),0.);}
 if(k==10){float an=atan(o.y,o.x)*.15915494+.5+s,m=11.,i=floor(an*m),f=abs(fract(an*m)-.5)*2.,l=.70+.30*h(vec2(mod(i,m)+s*7.,3.)),e=mix(l,.46,1.-pow(1.-f,1.25)),aa=fwidth(r)+.01,b=smoothstep(e+aa,e-aa,r),q=smoothstep(e-.085+aa,e-.085-aa,r);if(r>1.)b=0.;vec3 g=mix(vec3(2.9,2.4,1.2),c,smoothstep(.05,.42,r/e));g=mix(vec3(.10,.012,.03),g,q);O=vec4(g*b*A,b*A);}
 if(k==11){float f=smoothstep(1.,.86,r),l=.55+.55*max(0.,dot(normalize(vec3(o,sqrt(max(0.,1.-r*r))+.05)),vec3(-.45,.72,.52)));l+=smoothstep(.26,.10,length(o-vec2(-.32,.40)))*1.6;O=vec4(c*l*f*A,f*A);}
 if(k==12){float x=o.x*ar,n=n2(vec2(x*1.1-T*17.,s*9.+o.y*2.)),w=.62+.22*n,d=abs(o.y)/w,q=smoothstep(.34,.06,d),g=smoothstep(1.,.35,d),e=smoothstep(1.,.93,abs(o.x)),z=smoothstep(.16,.02,abs(o.y-.55*sin(x*2.1-T*21.)))+smoothstep(.16,.02,abs(o.y+.55*sin(x*2.1-T*21.)));O=vec4((c*(g*(.50+.6*n)+z*.8)+vec3(2.6,2.2,1.2)*q)*e*A,min(1.,g+z*.5)*e*A*.85);}
 if(k==13){float an=atan(o.y,o.x),f=smoothstep(.10,.0,abs(r-.22-.72*fract((an+T*7.)*.15915494+s)))*smoothstep(1.,.7,r);O=vec4(c*f*A,0.);}
 if(k==15){float y=o.y*.5+.5,w=mix(.16,.92,pow(y,1.25))*(.94+.06*sin(T*9.+y*9.)),x=(o.x-.10*sin(T*4.+y*5.)*y)/w;if(abs(x)<1.){float a=asin(x),z=sqrt(1.-x*x),n=n2(vec2(a*1.3-T*7.+y*4.5,y*6.+T*1.2)),m=n2(vec2(a*2.6-T*12.+y*8.,y*15.+s*9.)),l=smoothstep(.40,.78,n*.62+m*.48),f=smoothstep(0.,.10,y)*smoothstep(1.,.80,y)*smoothstep(0.,.35,z);vec3 q=c*(.35+.85*l)*(.55+.6*z)+c*vec3(1.2,1.1,.8)*pow(l,4.)*.9;O=vec4(q*f*A,f*A*(.30+.55*l));}}
 if(k==14){float z=sqrt(max(0.,1.-r*r)),f=pow(1.-z,2.6)*step(r,1.);vec2 q=o/(.42+z)*5.2+vec2(0.,ex.y*2.);vec2 g=vec2(1.,1.732),a1=mod(q,g)-g*.5,b1=mod(q-g*.5,g)-g*.5,hx=dot(a1,a1)<dot(b1,b1)?a1:b1;hx=abs(hx);float d=max(dot(hx,normalize(g)),hx.x),l=smoothstep(.41,.49,d),b2=smoothstep(.20,.0,abs(o.y*.5+.5-fract(ex.y*1.+T*.45)))*.8;O=vec4(c*(f*1.35+l*(.20+.55*f+b2*.5))*A*smoothstep(1.,.985,r),(f*.45+l*.12)*A*step(r,1.));}
 if(k==27){float an=atan(o.x,-o.y),aa=fwidth(r)*1.2+.005,p=an*.15915494+.5;
#define L2(d,w) smoothstep((w)+aa,(w),abs(d))
 float f=L2(r-.965,.012)+L2(r-.90,.005)+L2(r-.16,.012),t=fract(p*12.),q=fract(p*60.);f+=smoothstep(.055,.04,abs(t-.5)*r)*step(.72,r)*step(r,.88)+smoothstep(.10,.07,abs(q-.5))*step(.83,r)*step(r,.88)*.6;float h1=-T*3.4,h2=-T*.9;vec2 d1=vec2(sin(h1),cos(h1)),d2=vec2(sin(h2),cos(h2));vec2 m=vec2(o.x,-o.y);float u1=dot(m,d1),v1=abs(dot(m,vec2(-d1.y,d1.x))),u2=dot(m,d2),v2=abs(dot(m,vec2(-d2.y,d2.x)));f+=smoothstep(.022+aa,.012,v1*(1.+u1))*step(0.,u1)*step(u1,.80)+smoothstep(.034+aa,.022,v2)*step(0.,u2)*step(u2,.52);float sw_=fract((an-h1)*.15915494);f=min(f,1.2);O=vec4(c*(f+.30*sw_*sw_*sw_*step(r,.9)+max(0.,1.-r)*.10)*A*step(r,1.),(f*.55+.06)*A*step(r,1.));}
 if(k==20){float an=atan(o.y,o.x),aa=fwidth(r)*1.2+.006,p=.15915494*an+.5;
#define L(d,w) smoothstep((w)+aa,(w),abs(d))
  float f=L(r-.955,.014)+L(r-.80,.008)+L(r-.36,.010),t=step(.5,fract(p*36.))*step(.835,r)*step(r,.92);vec2 q=mat2(cos(T*.9),-sin(T*.9),sin(T*.9),cos(T*.9))*o,z=mat2(.7071,-.7071,.7071,.7071)*q;f+=(L(max(abs(q.x),abs(q.y))-.565,.010)+L(max(abs(z.x),abs(z.y))-.565,.010));float a8=(floor(p*8.)+.5)*.785398-3.14159;f+=L(length(o-vec2(cos(a8),sin(a8))*.58)-.075,.012);f=min(f,1.)+t*.55;float wp=smoothstep(0.,.08,ex.w*1.08-fract(p+.25)),gl=max(0.,1.-r);O=vec4(c*(f*wp+gl*.35+smoothstep(.12,.0,abs(r-.88))*.16)*A*step(r,1.),(f*wp*.62+gl*.12)*A*step(r,1.));}
 if(k==21){float an=atan(o.y,o.x),n=n2(vec2(an*6.+s*20.,r*3.)),n3=n2(vec2(an*17.,s*9.)),b=mix(.30,.72,u),f=smoothstep(b,.95,r+(n-.5)*.10)*smoothstep(1.,.965,r),q=smoothstep(.90,.965,r)*smoothstep(1.,.975,r);O=vec4((c*f*(.30+.95*n3)+(c*.75+vec3(.7))*q)*A,min(1.,f*.62+q*.5)*A);}
 if(k==22){float an=atan(o.y,o.x),rd=1.-abs(n2(vec2(an*5.1+s*9.,r*2.))*2.-1.),d=r+.24*(1.-rd)+.06*n2(o*14.),f=smoothstep(.98,.60,d),v=smoothstep(.10,.0,abs(fract(an*3.5+n2(o*3.+s)*.9)-.5)*r)+smoothstep(.05,.0,abs(n2(o*6.+s*5.)-.5))*.7;O=vec4(c*(.75+.9*v)*f*A,f*A*(.62+.2*v));}
 if(k==23){float n=fb(o*3.+s*9.),d=r+(n-.5)*.55,f=smoothstep(.92,.42,d),e=smoothstep(.10,.0,abs(d-.66))*(1.-u)*(1.-u);O=vec4(c*e*(1.2+n)*A,f*A*.72);}
 if(k==24){float an=atan(o.y,o.x),n=n2(vec2(an*2.6+s*9.,1.))*.5+n2(vec2(an*6.1+s*3.,4.))*.3,d=r+n*.75,f=smoothstep(.95,.88,d),l=.75+smoothstep(.12,.0,abs(d-.80))*.9+smoothstep(.13,.02,length(o-vec2(-.18,-.26)))*1.2;O=vec4(c*l*f*A,f*A*.9);}
 if(k==25){float an=atan(o.y,o.x),z=fract(an*.4774648+log(max(r,.02))*1.15+T*1.5),f=smoothstep(0.,.35,z)*smoothstep(1.,.55,z)*smoothstep(1.,.72,r)*smoothstep(.04,.22,r);O=vec4(c*f*A,f*A*.30);}
 if(k==26){/* أثر السلاح: رأس سريع، وذيل ينسلّ خيوطًا ثم يتبدد */float bg=step(1.5,abs(ex.w)),an=atan(o.x,o.y)-ex.x;an=(an-6.2831853*floor(an/6.2831853+.5))*sign(ex.w);float hw=mix(1.45,3.10,bg),p=min(1.,u*mix(3.0,2.2,bg)),hd=mix(-hw,hw,1.-(1.-p)*(1.-p)),tl=mix(hd-mix(2.5,4.6,bg),hd,smoothstep(.30,1.,u)),v=smoothstep(tl,hd,an)*step(an,hd)*step(-hw,an),n=n2(vec2(r*30.,an*1.3+s*7.)),n3=n2(vec2(r*11.+9.,an*2.6)),in_=mix(.90,.40,pow(max(v,0.001),.7)),b=smoothstep(in_,in_+.42,r)*smoothstep(1.,.965,r),q=smoothstep(.86,.955,r)*smoothstep(1.,.975,r)*smoothstep(.15,.9,v),t=1.;
  if(s<.2)t=.30+.95*max(max(smoothstep(.055,.015,abs(r-.94)),smoothstep(.05,.012,abs(r-.82))*.9),smoothstep(.045,.010,abs(r-.70))*.75);else if(s<.4)t=.22+1.*max(smoothstep(.05,.012,abs(r-.94)),smoothstep(.05,.012,abs(r-.80)));
  float ds=smoothstep(u*1.25-.35,u*1.25-.05,n*.6+n3*.5),f=b*v*(.35+.8*n)*t*ds;q*=ds;O=vec4((c*f*1.25+(c*.35+vec3(2.6))*q)*A,min(1.,f*1.15+q)*A*.88);}}
void main(){sh();
 O=vec4(clamp(O.rgb,vec3(0.),vec3(40.)),clamp(O.a,0.,1.))*veil();if(O.a+O.r+O.g+O.b<.004)discard;}`);
/* ترتيب الرسم: أرض، دخان، أجسام، ثم الضوء فوق الجميع */
const VO=k=>k===15?3:k>19?k===22||k===23||k===24?0:1:k===4?2:k===7||k===11?3:k===3?4:k===10?6:5;
/* كم يحجب كل شكل مما خلفه */
const VVW=[.16,.10,.16,.42,.5,.10,.30,.30,.16,.05,.55,.3,.3,.15,.20,.45,0,0,0,0,.06,.08,.1,.1,.1,.08,.14,.05];
const VX=[],VQ=[];let VVA=null,VVB=null,VVN=0,VVD=new Float32Array(16*256),VT_=0;
const vMax=()=>tier>4?170:tier>3?270:tier>2?320:420,vN=n=>Math.max(1,Math.round(n*(tier>4?.40:tier>3?.62:tier>2?.75:1)));
/* جسيم حيّ. k الشكل، s الحجم، s1 حجم النهاية، c اللون، g الجاذبية، dr المقاومة، st طول الذيل بالثواني، f تقريبه من الكاميرا */
const vx_=o=>{if(VX.length>=vMax()&&!o.pr)return;o.T=o.l;o.sd=o.sd_??Math.random();VX.push(o)};
/* شكل لإطار واحد */
const vq=(k,x,y,z,s,c,a=1,{d,rot=0,u=0,sd=.5,as=1}={})=>{if(VQ.length<460)VQ.push([k,x,y,z,s,c,a,d?d[0]:0,d?d[1]:0,d?d[2]:0,rot,u,sd,as])};
const vStep=dt=>{for(let i=VX.length;i--;){const o=VX[i];if(o.dl>0){o.dl-=dt;continue}o.l-=dt;if(o.l<=0){VX[i]=VX[VX.length-1];VX.pop();continue}
  if(o.em&&(o.et=(o.et||0)-dt)<=0){o.et=o.emt;o.em(o)}if(o.vx!==undefined){const q=o.dr?Math.exp(-o.dr*dt):1;o.vx*=q;o.vz*=q;o.vy=(o.vy||0)*(o.g?1:q)-(o.g||0)*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;if(o.y<.06&&o.g){o.y=.06;if(o.land){o.land(o);o.l=0}o.vy*=-.38;o.vx*=.7;o.vz*=.7}}if(o.vr)o.rot=(o.rot||0)+o.vr*dt}};
const vDraw=()=>{const P_=[];for(const o of VX){if(o.dl>0)continue;const u=1-o.l/o.T,s=o.s1===undefined?o.s:lerp(o.s,o.s1,1-(1-u)**(o.e||2)),a=(o.a??1)*(o.in&&u<o.in?u/o.in:1)*(1-u**(o.fd||2.2)),c=o.c1?[lerp(o.c[0],o.c1[0],u),lerp(o.c[1],o.c1[1],u),lerp(o.c[2],o.c1[2],u)]:o.c;let x=o.x,y=o.y,z=o.z;if(o.o){x+=o.o.x;z+=o.o.z;y+=o.o.y||0}
   if(o.f){const dx=EYE[0]-x,dy=EYE[1]-y,dz=EYE[2]-z,l=o.f/Math.hypot(dx,dy,dz);x+=dx*l;y+=dy*l;z+=dz*l}
   const st=o.st||0;P_.push([o.k,x,y,z,s,c,a,o.d?o.d[0]:st?-o.vx*st:0,o.d?o.d[1]:st?-(o.vy||0)*st:0,o.d?o.d[2]:st?-o.vz*st:0,o.rot||0,u,o.sd,o.wp?Math.min(1,u*o.wp):o.as||1])}
 for(const q of VQ)P_.push(q);VQ.length=0;const n=P_.length;if(!n)return;P_.sort((a,b)=>VO(a[0])-VO(b[0]));if(VVD.length<n*16)VVD=new Float32Array(Math.max(n*16,VVD.length*2));
 let i=0;const D=VVD;for(const q of P_){const k=q[0],c=q[5],sg=q[7]||q[8]||q[9];/* المقطع يبدأ من الذيل وينتهي عند الرأس */const sh_=sg&&k!==26;D[i]=q[1]+(sh_?q[7]:0);D[i+1]=q[2]+(sh_?q[8]:0);D[i+2]=q[3]+(sh_?q[9]:0);D[i+3]=Math.max(.001,q[4]);D[i+4]=-q[7];D[i+5]=-q[8];D[i+6]=-q[9];D[i+7]=k;D[i+8]=c[0];D[i+9]=c[1];D[i+10]=c[2];D[i+11]=q[6];D[i+12]=q[10];D[i+13]=q[11];D[i+14]=q[12];D[i+15]=q[13];veilAdd(q[1],q[2],q[3],q[4],q[6]*VVW[k]*Math.min(2.5,Math.max(c[0],c[1],c[2])));if(k>19)D[i+1]=Math.max(D[i+1],.07+(i/16%12)*.002);i+=16}
 if(!VVA){VVA=gl.createVertexArray();gl.bindVertexArray(VVA);vbo(new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,8,0);VVB=gl.createBuffer();for(let j=1;j<5;j++){gl.enableVertexAttribArray(j);gl.vertexAttribDivisor(j,1)}}
 gl.bindVertexArray(VVA);gl.bindBuffer(gl.ARRAY_BUFFER,VVB);if(VVN<D.byteLength)gl.bufferData(gl.ARRAY_BUFFER,VVN=D.byteLength,gl.STREAM_DRAW);gl.bufferSubData(gl.ARRAY_BUFFER,0,D,0,i);for(let j=0;j<4;j++)gl.vertexAttribPointer(j+1,4,gl.FLOAT,false,64,j*16);
 gl.useProgram(vfP.p);curP=null;gl.uniformMatrix4fv(vfP.V,false,VP);gl.uniform3fv(vfP.R,RT);gl.uniform3fv(vfP.U,UP);gl.uniform3fv(vfP.E,EYE);gl.uniform1f(vfP.T,time%60);veilU(vfP);
 gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.drawArraysInstanced(gl.TRIANGLES,0,6,n);TRI+=n*2;gl.bindVertexArray(null)};
/* إن رفض الهاتف هذا المظلل تستمر اللعبة بدونه */
VXD=()=>{try{vDraw()}catch(e){console.error(e);VXD=null;VX.length=VQ.length=0;gl.bindVertexArray(null);curP=null}};

/* ---------- وصفات جاهزة ---------- */
const VHT=[2.8,1.25,.22],VGL=[2.9,1.55,.20],VEM=[2.6,.62,.06],VCO=[.45,1.5,2.4],WHT_=[2.4,2.3,2.1];
/* شرر بذيل: a اتجاه الاندفاع، sp اتساعه */
const vSpark=(x,y,z,n,c,v=9,{a,sp=1.1,l=.38,s=.055,g=15,up=.55}={})=>{for(let i=vN(n);i--;){const q=a===undefined?rnd(0,TAU):a+rnd(-sp,sp),w=v*rnd(.35,1.15);vx_({k:1,x,y,z,vx:Math.sin(q)*w,vy:w*rnd(.05,up*1.6),vz:Math.cos(q)*w,g,dr:2.2,l:l*rnd(.6,1.3),s:s*rnd(.7,1.4),s1:.012,c,st:.055})}};
const vSmoke=(x,y,z,n,c,{r=.8,s=.55,s1=1.3,l=.9,up=1.3,a=.5,v=1.6,dl=0}={})=>{for(let i=vN(n);i--;){const q=rnd(0,TAU),w=rnd(.1,1)*r;vx_({k:4,x:x+Math.sin(q)*w,y:y+rnd(0,.35),z:z+Math.cos(q)*w,vx:Math.sin(q)*v,vy:rnd(.4,1)*up,vz:Math.cos(q)*v,dr:2.4,l:l*rnd(.7,1.2),s:s*rnd(.7,1.2),s1:s1*rnd(.8,1.2),c,a,rot:rnd(0,TAU),vr:rnd(-.8,.8),dl:dl+rnd(0,.05)})}};
const vFire=(x,y,z,n,{r=.6,s=.55,s1=.9,l=.5,up=2.6,v=2.5,c=[2.6,.95,.13],a=.95}={})=>{for(let i=vN(n);i--;){const q=rnd(0,TAU),w=rnd(0,1)*r;vx_({k:3,x:x+Math.sin(q)*w,y:y+rnd(0,.4),z:z+Math.cos(q)*w,vx:Math.sin(q)*v*rnd(.3,1),vy:up*rnd(.5,1.2),vz:Math.cos(q)*v*rnd(.3,1),dr:2.6,l:l*rnd(.65,1.25),s:s*rnd(.7,1.2),s1:s1*rnd(.7,1.2),c,a,rot:rnd(-.35,.35),as:1.35})}};
const vEmber=(x,y,z,n,c=VEM,r=1.4)=>{for(let i=vN(n);i--;)vx_({k:0,x:x+rnd(-r,r),y:y+rnd(0,.8),z:z+rnd(-r,r),vx:rnd(-1,1),vy:rnd(1,3.2),vz:rnd(-1,1),dr:.8,l:rnd(.6,1.4),s:rnd(.05,.12),s1:.02,c})};
const vStar=(x,y,z,s,c,l=.16,f=1)=>vx_({k:2,x,y,z,l,s:s*.55,s1:s,c,rot:rnd(-.5,.5),vr:rnd(-2,2),f,pr:1});
const vPow=(x,y,z,s,c,l=.20)=>vx_({k:10,x,y,z,l,s:s*.55,s1:s,e:4,fd:5,c,rot:rnd(-.4,.4),f:1.5,pr:1});
const vCut=(x,y,z,L,w,c,l=.17)=>{const q=rnd(-.85,.85)+(Math.random()<.5?0:.25),cx_=Math.cos(q)*L*(Math.random()<.5?-1:1),sy=Math.sin(q)*L,d=[RT[0]*cx_+UP[0]*sy,RT[1]*cx_+UP[1]*sy,RT[2]*cx_+UP[2]*sy];vx_({k:8,x:x+d[0]*.5,y:y+d[1]*.5,z:z+d[2]*.5,d,l,s:w,s1:w*.12,e:1,fd:4,c,f:1.4,pr:1})};
const vWave=(x,z,r,c,l=.45,a=1,s0=.25)=>vx_({k:21,x,y:.1,z,l,s:r*s0,s1:r,e:3,fd:1.6,c,a,rot:rnd(0,TAU),pr:1});
const vRune=(x,z,r,c,l=.6,o)=>vx_({k:20,x,y:.1,z,o,l,s:r*.82,s1:r,c,wp:3.4,fd:3,vr:1.2,pr:1});
const vAsh=(x,z,r,l=3.2,c=[2.6,.55,.05])=>vx_({k:23,x,y:.08,z,l,s:r*.8,s1:r,e:5,c,a:.9,rot:rnd(0,TAU),fd:4});
const vFrost=(x,z,r,l=2.4)=>vx_({k:22,x,y:.08,z,l,s:r*.25,s1:r,e:4,c:[.55,.95,1.25],a:.85,rot:rnd(0,TAU),fd:4,pr:1});
const vShard=(x,y,z,n,c,v=7,s=.16)=>{for(let i=vN(n);i--;){const q=rnd(0,TAU),w=v*rnd(.4,1.1);vx_({k:7,x,y,z,vx:Math.sin(q)*w,vy:rnd(2,6.5),vz:Math.cos(q)*w,g:15,dr:.9,l:rnd(.45,.85),s:s*rnd(.6,1.3),s1:s*.4,c,st:.06})}};
const vDrops=(x,y,z,n,c,v=4.5,s=.12)=>{for(let i=vN(n);i--;){const q=rnd(0,TAU),w=v*rnd(.3,1.1);vx_({k:11,x,y,z,vx:Math.sin(q)*w,vy:rnd(2.5,6),vz:Math.cos(q)*w,g:16,l:rnd(.4,.8),s:s*rnd(.6,1.4),s1:s*.3,c})}};
const vTwk=(x,y,z,n,c,r=1.5,l=.9)=>{for(let i=vN(n);i--;){const q=rnd(0,TAU),w=Math.sqrt(Math.random())*r;vx_({k:9,x:x+Math.sin(q)*w,y:y+rnd(-.3,1.4),z:z+Math.cos(q)*w,vx:0,vy:rnd(.2,.9),vz:0,l:l*rnd(.5,1.2),s:rnd(.12,.26),s1:.05,c})}};
/* برق من نقطة إلى نقطة، بفروع */
const vZap=(a,b,w=.52,c=[2.7,1.45,.10],l=.22,br=2)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];for(let i=0;i<(LITE?1:2);i++)vx_({k:6,x:b[0],y:b[1],z:b[2],d:d.map(v=>-v),l:l*(i?.7:1),s:w*(i?1.5:1),c,a:i?.55:1,fd:1.4,pr:1});for(let i=0;i<vN(br);i++){const u=rnd(.2,.8),p=[a[0]+d[0]*u,a[1]+d[1]*u,a[2]+d[2]*u],q=[rnd(-1.3,1.3),rnd(-.9,.9),rnd(-1.3,1.3)];vx_({k:6,x:p[0]+q[0],y:Math.max(.1,p[1]+q[1]),z:p[2]+q[2],d:q.map(v=>-v),l:l*.7,s:w*.5,c,a:.8,fd:1.4})}};

/* ضربة سلاح: شق مضيء باتجاه عشوائي، ونجمة، وشرر يندفع مع الضربة، وفرقعة مرسومة عند الضربة القوية */
let VW_=0;const vHit=(x,y,z,c,{a,big,cr,sc=1,no}={})=>{if(no){vStar(x,y,z,.55*sc,[1.6,1.4,1.2],.12);vSpark(x,y,z,5,[2.2,1.6,.9],7,{a:a===undefined?a:a+Math.PI,sp:.8});return}
 const L=(big?2.3:1.5)*sc;vCut(x,y,z,L,(big?.24:.15)*sc,c);if(big||cr)vCut(x,y,z,L*.85,.15*sc,c,.21);vStar(x,y,z,(big?1.35:.85)*sc,c.map(v=>v*.6+.9),big?.20:.14);vSpark(x,y,z,big?14:7,c.map(v=>v*.7+.6),big?12:9,{a,sp:big?1.4:.95});
 if(cr||big)vPow(x,y+.15,z,(cr?1.25:.95)*sc,cr?[2.9,.75,.04]:[2.8,1.35,.08]);if(big&&VW_!==stat.t){VW_=stat.t;vWave(P.x,P.z,3.3*sc,c,.34,.55)}};
/* انفجار ناري */
const vBoom=(x,z,r,o={})=>{jBoom(x,z,r);const y=.7;vStar(x,y+.3,z,r*1.15,[2.8,1.7,.7],.18);vPow(x,y+.4,z,r*.72,[2.9,.85,.05],.22);vWave(x,z,r*1.35,[2.6,.85,.16],.5);vAsh(x,z,r*.95);vFire(x,.35,z,18,{r:r*.5,s:.75*r/2.7,s1:1.45*r/2.7,up:3.8,v:4.6,l:.62});vSmoke(x,.8,z,9,[.17,.10,.10],{r:r*.55,s:.8,s1:1.9,l:1.35,up:2.6,a:.62,dl:.12});vSpark(x,y,z,16,VHT,12,{up:.9});vEmber(x,.3,z,12)};
const vIce=(x,z,r)=>{jIce(x,z,r);vFrost(x,z,r*1.02);vWave(x,z,r*1.12,[.5,1.8,2.6],.5);vStar(x,1.1,z,1.7,[.8,1.8,2.6],.2);for(let i=0,n=vN(16);i<n;i++){const a=i/n*TAU+rnd(-.12,.12),q=r*rnd(.45,1.),h_=rnd(1.0,2.5),t=rnd(.2,.6);vx_({k:7,x:x+Math.sin(a)*(q+t),y:h_,z:z+Math.cos(a)*(q+t),d:[-Math.sin(a)*t*2,-h_*1.05,-Math.cos(a)*t*2],l:rnd(.5,.85),dl:q/r*.16,s:rnd(.24,.42),s1:.16,c:[.85,1.75,2.35],fd:5,e:1})}vSmoke(x,.3,z,8,[.75,.95,1.10],{r:r*.7,s:.6,s1:1.5,up:.5,v:3,a:.30});vShard(x,.6,z,8,[.7,1.4,1.8],8,.10);vTwk(x,.6,z,14,[.8,1.7,2.4],r)};
/* موت خصم صغير: نفخة دخان بلونه، وفرقعة، وقطع */
const vPoof=(e,c)=>{const g=e.mb||e.elite||e.t===2?1.45:1,x=e.x,z=e.z,k=c.map(v=>v*1.15+.10);{const w=Math.min(...c)>.5?[2.7,1.35,.12]:c.map(v=>v*2.4+.2);vPow(x,.95,z,.62*g,w,.17)};vSmoke(x,.3,z,4*g,k,{r:.45*g,s:.34*g,s1:.80*g,l:.55,a:.45,v:2.8});vSpark(x,.8,z,8*g,c.map(v=>v*2.2+.5),9);vDrops(x,.8,z,6*g,k,5,.13);vWave(x,z,1.7*g,c.map(v=>v*2+.35),.36,.7)};

/* ---------- ربط كل تأثير في اللعبة بشكله ---------- */
const SPC_={fire:[2.7,.75,.12],bolt:[2.7,1.55,.12],rain:[1.0,1.7,.25],beam:[2.8,1.15,.08],ice:[.45,1.7,2.4],storm:[2.4,1.1,.40],salt:[1.25,1.35,2.3],lid:[2.5,1.25,.55],broth:[.6,2.1,.45],steam:[1.6,1.9,2.2],knives:[1.2,1.6,2.4],ally:[2.4,1.7,.9]};
const vCast=id=>{jCast(id);const c=spc(id),x=P.x,z=P.z;vRune(0,0,1.75,c,.62,P);vStar(x+Math.sin(P.a)*.7,1.5,z+Math.cos(P.a)*.7,1.25,c,.20);for(let i=0,n=vN(9);i<n;i++){const a=i/n*TAU,r=1.7;vx_({k:1,x:x+Math.sin(a)*r,y:.25,z:z+Math.cos(a)*r,vx:-Math.sin(a)*3.4+Math.cos(a)*3,vy:4.4,vz:-Math.cos(a)*3.4-Math.sin(a)*3,dr:.6,l:.42,s:.06,s1:.02,c,st:.10})}
 if(id==='steam'||id==='ally')vSmoke(id==='ally'?x+Math.sin(P.a)*1.5:x,.4,id==='ally'?z+Math.cos(P.a)*1.5:z,11,id==='ally'?[1.7,1.45,1.05]:[1.6,1.8,1.95],{r:.8,s:.6,s1:1.5,l:.9,a:.6});if(id==='lid')vWave(x,z,2.4,c,.5);if(id==='broth'){vWave(x,z,2.2,c,.6);vTwk(x,.8,z,12,c,1.1)}if(id==='salt'){vWave(x,z,8.5,c,.9,.6);vTwk(x,1,z,22,[1.7,1.8,2.6],5,1.5)}};
const vRise=(o,c,r=.9)=>{const a=rnd(0,TAU);vx_({k:1,o,x:Math.sin(a)*r,y:.1,z:Math.cos(a)*r,vx:0,vy:rnd(2.4,4.2),vz:0,l:rnd(.4,.7),s:.05,s1:.02,c,st:.12})};
/* كل إطار: يلاحق التأثيرات الجارية */
const vTick=dt=>{VT_+=dt;jTick(dt);const on=(p=.5)=>Math.random()<Math.min(1,p*dt*60*(LITE?.55:1));
 for(const f of fx){const nw=!f.v_;f.v_=1;
  if(f.k==='slash'){if(nw)vx_({k:26,o:P,x:0,y:f.big?1.0:1.05,z:0,d:f.big?[.0001,0,.0001]:[f.dir*(.20+.16*Math.random())*-1,0,.10+.10*Math.random()],l:f.big?.42:.30,s:f.R*1.18,s1:f.R*1.26,c:f.c,rot:f.a,as:f.dir*(f.big?2:1),fd:6,pr:1,sd_:{fork:.1,sticks:.3}[P.wpn]??.7});const u=1-f.t/f.T,hw=f.big?3.05:1.25,hd=f.dir*Math.min(1,u*1.35)*hw*2-f.dir*hw,a=f.a+hd,r=f.R*rnd(.86,1.04);for(let i=0;i<(LITE?1:2);i++)vx_({k:1,x:P.x+Math.sin(a)*r,y:.95+rnd(-.1,.15),z:P.z+Math.cos(a)*r,vx:Math.cos(a)*f.dir*7+Math.sin(a)*2.5,vy:rnd(.2,2),vz:-Math.sin(a)*f.dir*7+Math.cos(a)*2.5,g:7,dr:3,l:rnd(.16,.32),s:.05,s1:.01,c:f.c.map(v=>v*.7+.5),st:.06})}
  if(nw&&f.k==='nova'){if(f.ice)vIce(f.x,f.z,f.r);else{vWave(f.x,f.z,f.r*1.15,f.c,.45);if(f.c[2]>1)vSmoke(f.x,.3,f.z,10,[1.6,1.8,1.95],{r:f.r*.5,s:.5,s1:1.3,v:3.5,a:.5})}}
  if(f.k==='ball'){vx_({k:3,x:f.x,y:.95,z:f.z,vx:-Math.sin(f.a)*3+rnd(-.6,.6),vy:rnd(.2,1.2),vz:-Math.cos(f.a)*3+rnd(-.6,.6),l:rnd(.22,.38),s:.52,s1:.12,c:[2.6,.85,.11],rot:rnd(-.6,.6),as:1.2});if(on(.6))vSpark(f.x,.9,f.z,2,VHT,4,{a:f.a+Math.PI,sp:.7,g:6});if(on(.35))vSmoke(f.x,1,f.z,1,[.16,.10,.09],{r:.1,s:.25,s1:.7,l:.6,a:.4})}
  if(nw&&f.k==='arcT'){jZap(f.b.x,f.b.z);vZap([f.a.x,1.2,f.a.z],[f.b.x,1.1,f.b.z],.36);vStar(f.b.x,1.1,f.b.z,1.15,[2.7,1.8,.4],.18);vSpark(f.b.x,1.1,f.b.z,8,[2.8,1.6,.15],8);vWave(f.b.x,f.b.z,1.7,[2.6,1.4,.10],.35,.8)}
  if(f.k==='storm'){const k=Math.min(1,f.t*2),c=f.hot?[2.7,.8,.10]:[2.6,.95,.16];for(let i=0;i<(LITE?2:4);i++)if(on(.9)){const y=rnd(.1,3.2),r=(.35+y*.55)*k,a=rnd(0,TAU);vx_({k:1,x:f.x+Math.sin(a)*r,y,z:f.z+Math.cos(a)*r,vx:Math.cos(a)*8,vy:1.6,vz:-Math.sin(a)*8,l:.30,s:.12,s1:.03,c:Math.random()<.3?[1.0,1.9,.25]:Math.random()<.3?[2.8,1.8,.3]:c,st:.15})}if(on(.4))vSmoke(f.x,.15,f.z,1,f.hot?[.25,.10,.06]:[.70,.38,.20],{r:1.6*k,s:.5,s1:1.2,l:.6,a:.45,v:2.4});if(f.hot&&on(.8))vFire(f.x,.2,f.z,1,{r:1.6,s:.5,s1:.8,up:4.4,v:1})}}
 if(P.beam>0){const sn=Math.sin(P.a),cs=Math.cos(P.a);if(on(.9)){const u=rnd(1,11);vx_({k:1,x:P.x+sn*u+cs*rnd(-.4,.4),y:1.05+rnd(-.2,.3),z:P.z+cs*u-sn*rnd(-.4,.4),vx:sn*9+rnd(-2,2),vy:rnd(-.5,2.6),vz:cs*9+rnd(-2,2),dr:3,l:.32,s:.055,s1:.01,c:VGL,st:.07})}for(const t of targets()){const dx=t.x-P.x,dz=t.z-P.z,u=dx*sn+dz*cs,w=Math.abs(dx*cs-dz*sn);if(u>0&&u<11&&w<(t===B?1.5*B.sc:.95)&&on(.35))vSpark(t.x-sn*.5,1.05,t.z-cs*.5,3,VGL,8,{a:P.a+Math.PI,sp:1.2})}}
 if(P.regen>0&&on(.45)){vRise(P,SPC_.broth);if(on(.4))vTwk(P.x,.7,P.z,1,SPC_.broth,.8)}
 if(P.slowT>0&&on(.35))vTwk(P.x,.4,P.z,1,[1.5,1.6,2.4],5.5,1.3);
 if(P.dash>0){for(let i=0;i<(LITE?1:3);i++)vx_({k:1,x:P.x+rnd(-.5,.5),y:rnd(.3,1.7),z:P.z+rnd(-.5,.5),vx:-P.dx*rnd(5,10),vy:0,vz:-P.dz*rnd(5,10),l:.24,s:.045,s1:.01,c:[.7,1.6,2.5],st:.12});if(on(.5))vSmoke(P.x,.15,P.z,1,[.80,.78,.80],{r:.2,s:.3,s1:.8,l:.45,a:.4})}
 for(const e of foes){if(e.burn>0&&on(.22))vFire(e.x,.5,e.z,1,{r:.35,s:.34,s1:.2,up:2.4,v:.4});if(e.frz>0&&on(.08))vTwk(e.x,.6,e.z,1,VCO,.8);if(e.rg&&on(.25))vFire(e.x,.2,e.z,1,{r:1.2,s:.4,s1:.3,up:3,v:.3})}
 if(B&&solid()){if(B.burn>0&&on(.34)){const a=rnd(0,TAU),r=rnd(1.35,1.7)*B.sc;vFire(B.x+Math.sin(a)*r,.25,B.z+Math.cos(a)*r*.8-.35*B.sc,1,{r:.1,s:.42,s1:.2,up:2.5,v:.3})}if(B.ph>2&&on(.35))vEmber(B.x,.4,B.z,1,VEM,1.8*B.sc)}};
/* رسم ثابت لكل إطار: الشعاع، الحلقات، السكاكين */
const vLive=()=>{jLive(1/60);const t=time;for(const s of shots)if(s.a!==undefined&&!(LITE&&shots.length>14)){const c=s.fr?[.6,1.2,2.6]:(s.c||[1,.5,.2]).map(v=>v*1.9+.15),L=Math.min(1.5,(s.v||5)*.22);vq(1,s.x,.72,s.z,.20,c,.75,{d:[-Math.sin(s.a)*L,0,-Math.cos(s.a)*L]})}
 for(const f of fx){if(f.k==='storm'){const k=Math.min(1,f.t*2,(5-f.t)*3+.2);vq(25,f.x,.12,f.z,2.9*k,f.hot?[1.9,.45,.05]:[.95,.40,.10],.55);vq(15,f.x,2.55,f.z,2.75*k,f.hot?[2.6,.62,.06]:[1.05,.30,.05],1,{sd:.3});vq(15,f.x,1.9,f.z,1.95*k,f.hot?[3,1.5,.3]:[2.2,1.1,.22],.55,{sd:.8});}
  if(f.k==='olive'&&f.d<=0&&f.x!==undefined){const u=clamp(f.t/.6,0,1),y=.4+u*11;vq(1,f.x,y+.3,f.z,.30,[.7,1.2,.2],.55,{d:[0,2.6,0]})}}
 if(P.beam>0){const sn=Math.sin(P.a),cs=Math.cos(P.a),k=Math.min(1,P.beam*5,(1.4-P.beam)*8),x=P.x+sn*.8,z=P.z+cs*.8;vq(12,x+sn*10.6,1.05,z+cs*10.6,.62*k,[2.8,.92,.04],1,{d:[-sn*10.6,0,-cs*10.6]});vq(2,x,1.05,z,(1.25+.2*Math.sin(t*40))*k,VGL,.9,{rot:t*3});vq(0,x,1.05,z,1.3*k,[2.4,1.1,.15],.7)}
 if(P.orb>0){const k=Math.min(1,P.orb*3,(6-P.orb)*5);for(let j=0;j<4;j++){const a=P.orb*4.6+j*TAU/4,c=P.ohot?[2.7,.8,.10]:[.75,1.25,2.2];let px=P.x+Math.sin(a)*2.3,pz=P.z+Math.cos(a)*2.3;for(let q=1;q<(LITE?4:7);q++){const b=a+q*.17,nx=P.x+Math.sin(b)*2.3,nz=P.z+Math.cos(b)*2.3;vq(0,nx,.92,nz,.42-q*.04,c,.55*(1-q/7.5)*k);vq(1,px,.92,pz,.17-q*.017,c,(1-q/7.5)*k,{d:[nx-px,0,nz-pz]});px=nx;pz=nz}}}
 if(P.arm>0){vq(20,P.x,.1,P.z,1.7,[2.2,.85,.22],.6,{as:1,rot:-t*.6})}
 if(P.volt&&Math.random()<.5){const a=rnd(0,TAU);vq(6,P.x+Math.sin(a)*1.4,rnd(.4,1.8),P.z+Math.cos(a)*1.4,.2,[2.4,1.9,.55],1,{d:[rnd(-1,1),rnd(-.7,.7),rnd(-1,1)],sd:Math.random()})}
 if(P.slowT>0){const k=Math.min(1,P.slowT*2);vq(20,P.x,.1,P.z,5.6,[.40,.50,1.5],.30*k,{as:1,rot:t*.15});vq(21,P.x,.1,P.z,5.6*((t*.35)%1),[.5,.6,1.5],.30*k*(1-(t*.35)%1))}};
