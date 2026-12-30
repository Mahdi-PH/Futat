// نحات سريع: يقرأ وصف الأشكال ويخرج شبكة كثيفة
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <cmath>
#include <cstring>
#include <string>
#include <algorithm>
#include <thread>
#include <atomic>
#include <iostream>
#include <fstream>
using namespace std;typedef float F;
static F cl(F v,F a,F b){return max(a,min(b,v));}
static F hs(F x,F y,F z){double s=sin((double)x*127.1+y*311.7+z*74.7)*43758.5453;return s-floor(s);}
static F vn(F x,F y,F z){F i=floor(x),j=floor(y),k=floor(z),u=x-i,v=y-j,w=z-k;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);auto L=[](F a,F b,F t){return a+(b-a)*t;};return L(L(L(hs(i,j,k),hs(i+1,j,k),u),L(hs(i,j+1,k),hs(i+1,j+1,k),u),v),L(L(hs(i,j,k+1),hs(i+1,j,k+1),u),L(hs(i,j+1,k+1),hs(i+1,j+1,k+1),u),v),w);}
struct P{int ty,b,t,cut,paint,fur;F k,kb,kc,g,m,e;F c[3],bc[3],br;vector<F>a;int L;
 F f(F x,F y,F z)const{const F*q=a.data();switch(ty){
  case 0:{x-=q[0];y-=q[1];z-=q[2];const F*M=q+6;F u=M[0]*x+M[1]*y+M[2]*z,v=M[3]*x+M[4]*y+M[5]*z,w=M[6]*x+M[7]*y+M[8]*z;F X=u/q[3],Y=v/q[4],W=w/q[5],k0=sqrt(X*X+Y*Y+W*W);X/=q[3];Y/=q[4];W/=q[5];F k1=sqrt(X*X+Y*Y+W*W);return k1<1e-5?-min(q[3],min(q[4],q[5])):k0*(k0-1)/k1;}
  case 1:{F bx=q[3]-q[0],by=q[4]-q[1],bz=q[5]-q[2],bb=max(1e-6f,bx*bx+by*by+bz*bz);x-=q[0];y-=q[1];z-=q[2];F t=cl((x*bx+y*by+z*bz)/bb,0,1);x-=bx*t;y-=by*t;z-=bz*t;return sqrt(x*x+y*y+z*z)-(q[6]+(q[7]-q[6])*t);}
  case 2:{x-=q[0];y-=q[1];z-=q[2];const F*M=q+7;F r=q[6],u=fabs(M[0]*x+M[1]*y+M[2]*z)-q[3]+r,v=fabs(M[3]*x+M[4]*y+M[5]*z)-q[4]+r,w=fabs(M[6]*x+M[7]*y+M[8]*z)-q[5]+r,U=max(u,0.f),V=max(v,0.f),W=max(w,0.f);return sqrt(U*U+V*V+W*W)+min(max(u,max(v,w)),0.f)-r;}
  case 3:{x-=q[0];y-=q[1];z-=q[2];const F*M=q+5;F u=M[0]*x+M[1]*y+M[2]*z,v=M[3]*x+M[4]*y+M[5]*z,w=M[6]*x+M[7]*y+M[8]*z;F d=sqrt(u*u+w*w)-q[3];return sqrt(d*d+v*v)-q[4];}
  case 4:{int n=q[0];F amp=q[1],tw=q[2],fold=q[4];bool box=q[3]>0;const F*s=q+5;/* لكل نقطة: p3 w h T3 U3 V3 = 14 */F bd=1e9,bt=0;int bi=0;for(int i=0;i<L;i++){const F*A=s+i*14,*B=A+14;F bx=B[0]-A[0],by=B[1]-A[1],bz=B[2]-A[2],X=x-A[0],Y=y-A[1],W=z-A[2],bb=bx*bx+by*by+bz*bz;if(bb<=0)bb=1e-9;F t=cl((X*bx+Y*by+W*bz)/bb,0,1);X-=bx*t;Y-=by*t;W-=bz*t;F d=X*X+Y*Y+W*W;if(d<bd){bd=d;bi=i;bt=t;}}
   const F*a_=s+bi*14,*b_=a_+14;auto m=[&](int k){return a_[k]+(b_[k]-a_[k])*bt;};F dx=x-m(0),dy=y-m(1),dz=z-m(2),e=dx*m(5)+dy*m(6)+dz*m(7),A=dx*m(8)+dy*m(9)+dz*m(10),B=dx*m(11)+dy*m(12)+dz*m(13),ww=m(3),hh=m(4),t=(bi+bt)/L,gr=0;
   if(n){F g=fabs(sin(atan2(A/hh,B/ww)*n*.5+t*tw));gr=amp*(1-g)*(1-g)*min(1.f,ww/.04f);}
   if(box){if(fold)A+=fold*cos(B/ww*4.2+t*3);F r=hh*.95,p=fabs(A)-hh+r,s_=fabs(B)-ww+r,l=fabs(e),U=max(p,0.f),V=max(s_,0.f);return sqrt(U*U+V*V+l*l)+min(max(p,s_),0.f)-r+gr;}
   F X=B/ww,Y=A/hh,mn=min(ww,hh),Z=e/mn,k0=sqrt(X*X+Y*Y+Z*Z);X/=ww;Y/=hh;Z/=ww;F k1=sqrt(X*X+Y*Y+Z*Z);return(k1<1e-5?-mn:k0*(k0-1)/k1)+gr;}
  case 5:return fn((int)q[0],q+1,x,y,z);}return 1e3;}
 static F ell(F x,F y,F z,const F*q){x-=q[0];y-=q[1];z-=q[2];F X=x/q[3],Y=y/q[4],W=z/q[5],k0=sqrt(X*X+Y*Y+W*W);X/=q[3];Y/=q[4];W/=q[5];F k1=sqrt(X*X+Y*Y+W*W);return k1<1e-5?-min(q[3],min(q[4],q[5])):k0*(k0-1)/k1;}
 static F fn(int id,const F*q,F x,F y,F z){
  if(id==1){/* فم: نصف دائرة أسفل قوس. q: cx yTop bend rx yc ry z0 zb off sgn */F u=x-q[0],yu=q[1]+q[2]*u*u,s=q[9],yy=y-q[4];F top=(s>0?(y-yu):(yu-y))*.95,X=u/q[3],Y=(s>0?min(0.f,yy):max(0.f,yy))/q[5],el=(sqrt(X*X+Y*Y)-1)*min(q[3],q[5]);F K=.05,t=cl(.5+.5*(top-el)/K,0,1),d=el+(top-el)*t+K*t*(1-t);return max(d,q[6]-q[7]*X*X-z)-q[8];}
  if(id==2||id==3){/* منديل: قشرة ناعمة مقصوصة مثلثًا، 3: مربعاته */F a=ell(x,y,z,q),b=ell(x,y,z,q+6),k=q[12],t=cl(.5+.5*(b-a)/k,0,1),s=b+(a-b)*t-k*t*(1-t),w=(fabs(x)-q[13]*pow(max(0.f,(y-q[14])/q[15]),q[17]))*.62,d=max(max(s,max(w,(q[14]-y)*.8f)),max(y-q[16],q[18]-z));if(id==2)return d;F A=q[19],U=x*cos(A)+(y-q[14])*sin(A),M=U/q[20];M-=floor(M);return max((fabs(M-.5f)-.25f)*q[20],d-.03f);}
  return 1e3;}};
static vector<P>pr;static vector<int>dt;static vector<vector<F>>dp;static F K0,KB,KC,GL,H;static F lo[3],hi[3];
static F disp(F x,F y,F z){F d=0;for(size_t i=0;i<dp.size();i++){const F*q=dp[i].data();switch(dt[i]){
  case 1:d+=q[0]*(vn(x*q[1],y*q[2],z*q[3])-q[4]);break;case 2:d-=q[0]*fabs(vn(x*q[1],y*q[2],z*q[3])*2-1);break;
  case 3:{F a=atan2(z+.035f,x),b=cl((1.90f-y)/.06f,0,1),k=cl((2.06f-y)/.20f,0,1)*(1-b),gv=pow(1-fabs(sin(a*9+1.1f)),7);d+=.013f*b*gv+.020f*k*pow(1-fabs(sin(a*8+.6f+y*3)),3)+.006f*(1-b)*(vn(x*5,y*5,z*5)-.5f);break;}
  case 4:/* فرو: خصل منسدلة */{F s=vn(x*q[1]+3,y*q[2],z*q[1]),r=vn(x*q[1]*2.1f,y*q[2]*2.3f+7,z*q[1]*2.1f);d+=q[0]*((1-fabs(s*2-1))*.7f+(1-fabs(r*2-1))*.35f-.5f);break;}}}return d;}
static F field(F x,F y,F z,const vector<int>&G){F d=1e3;for(int i:G){const P&p=pr[i];if(p.paint)continue;F K=p.k,X=x-p.bc[0],Y=y-p.bc[1],W=z-p.bc[2],lim=p.br+(p.cut?max(0.f,K-d):max(0.f,d+K));if(X*X+Y*Y+W*W>lim*lim)continue;F q=p.f(x,y,z);if(p.cut){F t=cl(.5-.5*(d+q)/K,0,1);d=d+(-q-d)*t+K*t*(1-t);}else if(q-d<K){F t=cl(.5+.5*(d-q)/K,0,1);d=d+(q-d)*t-K*t*(1-t);}}return dp.size()?d+disp(x,y,z):d;}
template<class T>static void par(int n,T f){atomic<int>c(0);auto w=[&]{for(int i;(i=c++)<n;)f(i);};thread a(w);w();a.join();}
int main(int c,char**v){ifstream in(v[1]);FILE*o=fopen(v[2],"wb");int N;in>>N;uint32_t u=N;fwrite(&u,4,1,o);
 for(int m=0;m<N;m++){int n,nd;in>>n>>nd>>H>>K0>>KB>>KC>>GL;for(F&x:lo)in>>x;for(F&x:hi)in>>x;pr.assign(n,P());dt.clear();dp.clear();for(int i=0;i<nd;i++){int t,k;in>>t>>k;vector<F>q(k);for(F&x:q)in>>x;dt.push_back(t);dp.push_back(q);}
  for(P&p:pr){int k;in>>p.ty>>p.b>>p.t>>p.cut>>p.paint>>p.k>>p.kb>>p.kc>>p.g>>p.m>>p.e;for(F&x:p.c)in>>x;for(F&x:p.bc)in>>x;in>>p.br>>k;p.a.resize(k);for(F&x:p.a)in>>x;if(p.ty==4)p.L=(k-5)/14-1;p.kc=max(p.kc,H*(p.paint?.85f:1.5f));}
  int nx=ceil((hi[0]-lo[0])/H)+1,ny=ceil((hi[1]-lo[1])/H)+1,nz=ceil((hi[2]-lo[2])/H)+1;const int S=8;int mx=(nx+S-1)/S,my=(ny+S-1)/S,mz=(nz+S-1)/S;vector<F>A((size_t)nx*ny*nz);vector<vector<int>>act(mx*my*mz);vector<int>all(n);for(int i=0;i<n;i++)all[i]=i;
  auto id=[&](int i,int j,int l){return i+(size_t)nx*(j+(size_t)ny*l);};F R=H*S*.866f+H;
  par(mz,[&](int l){for(int j=0;j<my;j++)for(int i=0;i<mx;i++){F x=lo[0]+(i*S+S*.5f-.5f)*H,y=lo[1]+(j*S+S*.5f-.5f)*H,z=lo[2]+(l*S+S*.5f-.5f)*H,d=field(x,y,z,all);bool far=fabs(d)>R*1.9f+(dp.size()?.10f:.03f);auto&g=act[i+mx*(j+my*l)];
    if(!far)for(int q=0;q<n;q++){const P&p=pr[q];F X=x-p.bc[0],Y=y-p.bc[1],W=z-p.bc[2],e=max(p.k,p.kb);if(sqrt(X*X+Y*Y+W*W)-p.br<fabs(d)+(p.paint?.05f+p.kc:e+.05f)+R*1.2f)g.push_back(q);}
    for(int c=l*S;c<min(l*S+S,nz);c++)for(int b=j*S;b<min(j*S+S,ny);b++)for(int a=i*S;a<min(i*S+S,nx);a++)A[id(a,b,c)]=far?d:field(lo[0]+a*H,lo[1]+b*H,lo[2]+c*H,g);}});
  vector<int>cell((size_t)nx*ny*nz,-1);vector<F>pos;vector<int>vb;
  for(int l=0;l<nz-1;l++)for(int j=0;j<ny-1;j++)for(int i=0;i<nx-1;i++){int k=0;F e[8];for(int q=0;q<8;q++){e[q]=A[id(i+(q&1),j+(q>>1&1),l+(q>>2))];if(e[q]<0)k|=1<<q;}if(!k||k==255)continue;F x=0,y=0,z=0;int t=0;for(int a=0;a<8;a++)for(int s:{1,2,4}){int b=a|s;if(b==a||(e[a]<0)==(e[b]<0))continue;F w=e[a]/(e[a]-e[b]);x+=(a&1)+(s==1?w:0);y+=(a>>1&1)+(s==2?w:0);z+=(a>>2)+(s==4?w:0);t++;}
    cell[id(i,j,l)]=pos.size()/3;vb.push_back(i/S+mx*(j/S+my*(l/S)));pos.push_back(lo[0]+(i+x/t)*H);pos.push_back(lo[1]+(j+y/t)*H);pos.push_back(lo[2]+(l+z/t)*H);}
  vector<uint32_t>ix;auto Q=[&](int a,int b,int c,int d,bool f){if(a<0||b<0||c<0||d<0)return;uint32_t A_=a,B=b,C=c,D=d;if(f)ix.insert(ix.end(),{A_,B,C,A_,C,D});else ix.insert(ix.end(),{A_,C,B,A_,D,C});};
  for(int l=1;l<nz-1;l++)for(int j=1;j<ny-1;j++)for(int i=1;i<nx-1;i++){bool s=A[id(i,j,l)]<0;if(s!=(A[id(i+1,j,l)]<0))Q(cell[id(i,j-1,l-1)],cell[id(i,j,l-1)],cell[id(i,j,l)],cell[id(i,j-1,l)],s);if(s!=(A[id(i,j+1,l)]<0))Q(cell[id(i-1,j,l-1)],cell[id(i-1,j,l)],cell[id(i,j,l)],cell[id(i,j,l-1)],s);if(s!=(A[id(i,j,l+1)]<0))Q(cell[id(i-1,j-1,l)],cell[id(i,j-1,l)],cell[id(i,j,l)],cell[id(i-1,j,l)],s);}
  // إبقاء القطع الكبيرة فقط
  int nv=pos.size()/3;vector<int>pa(nv);for(int i=0;i<nv;i++)pa[i]=i;auto fd=[&](int x){while(pa[x]!=x)x=pa[x]=pa[pa[x]];return x;};for(size_t i=0;i<ix.size();i+=3){pa[fd(ix[i])]=fd(ix[i+1]);pa[fd(ix[i+1])]=fd(ix[i+2]);}vector<int>ct(nv,0);for(int i=0;i<nv;i++)ct[fd(i)]++;vector<uint32_t>i2;for(size_t i=0;i<ix.size();i+=3)if(ct[fd(ix[i])]>60)i2.insert(i2.end(),{ix[i],ix[i+1],ix[i+2]});ix.swap(i2);
  vector<F>O((size_t)nv*25,0);F e=H*.5;par((nv+4095)/4096,[&](int w0){for(int i=w0*4096;i<min(nv,(w0+1)*4096);i++){F x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2];const auto&G=act[vb[i]].size()?act[vb[i]]:all;F a,b,c,d,l;
    for(int it=0;it<2;it++){d=field(x,y,z,G);F t1=field(x+e,y-e,z-e,G),t2=field(x-e,y-e,z+e,G),t3=field(x-e,y+e,z-e,G),t4=field(x+e,y+e,z+e,G);a=t1-t2-t3+t4;b=-t1-t2+t3+t4;c=-t1+t2-t3+t4;l=sqrt(a*a+b*b+c*c);if(l<1e-9)l=1;F gm=l/(4*e);a/=l;b/=l;c/=l;if(it==0){d=cl(d/max(.5f,min(1.5f,gm)),-H*.7f,H*.7f);x-=a*d;y-=b*d;z-=c*d;}}
    F D=1e3,r=1,g=1,u=1,gs=GL,mt=0,gw=0,bw[14]={0},ty[4]={0};for(int q:G){const P&p=pr[q];F X=x-p.bc[0],Y=y-p.bc[1],U=z-p.bc[2],lim=p.br+(p.cut||p.paint?p.kc+.05f:max(0.f,D+max(p.kc,max(p.kb,p.k))));if(X*X+Y*Y+U*U>lim*lim)continue;F s=p.f(x,y,z),t;if(p.cut)t=cl((H*1.5f-s)/(H*2),0,1);else if(p.paint)t=cl(.5-s/(2*p.kc),0,1);else{t=cl(.5+.5*(D-s)/p.kc,0,1);F w=cl(.5+.5*(D-s)/p.kb,0,1);for(F&j:bw)j*=1-w;bw[p.b]+=w;F h=cl(.5+.5*(D-s)/p.k,0,1);D=D+(s-D)*h-p.k*h*(1-h);}
     if(p.c[0]>=0&&t>0){r+=(p.c[0]-r)*t;g+=(p.c[1]-g)*t;u+=(p.c[2]-u)*t;gs+=(p.g-gs)*t;mt+=(p.m-mt)*t;gw+=(p.e-gw)*t;for(int j=0;j<4;j++)ty[j]+=((p.t==j+1)-ty[j])*t;}}
    F*o_=&O[(size_t)i*25];F w[13]={x,y,z,a,b,c,r,g,u,1,gs,mt,gw};memcpy(o_,w,52);F W=0;for(int j=0;j<4;j++){int k=0;for(int q=1;q<14;q++)if(bw[q]>bw[k])k=q;o_[13+j]=k;o_[17+j]=max(0.f,bw[k]);W+=max(0.f,bw[k]);bw[k]=-1;}for(int j=0;j<4;j++){o_[17+j]/=W>0?W:1;o_[21+j]=ty[j];}}});
  uint32_t h[2]={(uint32_t)nv,(uint32_t)ix.size()};fwrite(h,4,2,o);fwrite(O.data(),4,O.size(),o);fwrite(ix.data(),4,ix.size(),o);printf("mesh %d: %d prims %d v %zu t\n",m,n,nv,ix.size()/3);fflush(stdout);}
 fclose(o);}
