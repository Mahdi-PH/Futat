// dec in.bin out.bin specs... : يخفف الشبكة مع الحفاظ على الحواف والألوان، ويحسب الظل المحيطي، ويبني نسخة أخف على الرؤوس نفسها
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <cmath>
#include <queue>
#include <algorithm>
#include <cstring>
#include <cstdint>
#include <thread>
#include <array>
using namespace std;typedef double D;typedef array<int,3> T3;
struct M{vector<float>A;vector<uint32_t>ix;};// 25 قيمة للرأس: p3 n3 c3 s4 bi4 bw4 ty4
struct Q{D a[10];Q(){memset(a,0,sizeof a);}void add(const Q&o){for(int i=0;i<10;i++)a[i]+=o.a[i];}
 void pl(D x,D y,D z,D d,D w){D v[4]={x,y,z,d};int k=0;for(int i=0;i<4;i++)for(int j=i;j<4;j++)a[k++]+=w*v[i]*v[j];}
 D ev(const float*p)const{D x=p[0],y=p[1],z=p[2];return a[0]*x*x+2*a[1]*x*y+2*a[2]*x*z+2*a[3]*x+a[4]*y*y+2*a[5]*y*z+2*a[6]*y+a[7]*z*z+2*a[8]*z+a[9];}};
static float WC=1,WN=.55,WB=.6;
static D ad(const float*a,const float*b){D s=0;for(int i=0;i<3;i++){D d=sqrt(max(0.f,a[6+i]))-sqrt(max(0.f,b[6+i]));s+=WC*d*d*3;d=a[3+i]-b[3+i];s+=WN*d*d;}
 for(int i=1;i<4;i++){D d=a[9+i]-b[9+i];s+=WC*.6*d*d;}{D d=a[9]-b[9];s+=.25*d*d;}for(int i=0;i<4;i++){D d=a[21+i]-b[21+i];s+=WC*.5*d*d;}
 float w[14]={0};for(int i=0;i<4;i++){w[(int)a[13+i]]+=a[17+i];w[(int)b[13+i]]-=b[17+i];}for(int i=0;i<14;i++)s+=WB*w[i]*w[i];return s;}
static void simp(const vector<float>&A,vector<T3>&F,size_t target,D mx){// يطوي الأضلاع إلى رأس موجود
 int n=A.size()/25;vector<Q>q(n);vector<vector<int>>vt(n);vector<D>ar(n,0);vector<char>dead(F.size(),0),gone(n,0);vector<int>ver(n,0);
 auto P=[&](int i){return &A[i*25];};auto nor=[&](const float*a,const float*b,const float*c,D*o){D u[3],v[3];for(int i=0;i<3;i++){u[i]=b[i]-a[i];v[i]=c[i]-a[i];}o[0]=u[1]*v[2]-u[2]*v[1];o[1]=u[2]*v[0]-u[0]*v[2];o[2]=u[0]*v[1]-u[1]*v[0];return sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2]);};
 for(size_t f=0;f<F.size();f++){D o[3];const float*a=P(F[f][0]);D l=nor(a,P(F[f][1]),P(F[f][2]),o);if(l>1e-14){for(D&x:o)x/=l;D d=-(o[0]*a[0]+o[1]*a[1]+o[2]*a[2]);for(int k:F[f]){q[k].pl(o[0],o[1],o[2],d,l*.5);ar[k]+=l/6;}}for(int k:F[f])vt[k].push_back(f);}
 struct H{D c;int u,v,a,b;bool operator<(const H&o)const{return c>o.c;}};priority_queue<H>h;
 auto cost=[&](int u,int v){D c=q[u].ev(P(v));c=max(c,0.);return c+ar[u]*ad(P(u),P(v))*.045;};
 auto push=[&](int u,int v){h.push({cost(u,v),u,v,ver[u],ver[v]});};
 for(size_t f=0;f<F.size();f++)for(int e=0;e<3;e++){int u=F[f][e],v=F[f][(e+1)%3];push(u,v);push(v,u);}
 size_t live=F.size();vector<int>mk(n,0);int st=0;
 while(live>target&&!h.empty()){H t=h.top();h.pop();if(gone[t.u]||gone[t.v]||ver[t.u]!=t.a||ver[t.v]!=t.b)continue;if(t.c>mx)break;int u=t.u,v=t.v;
  st++;for(int f:vt[v])if(!dead[f])for(int k:F[f])mk[k]=st;int sh=0;st++;vector<int>nb;for(int f:vt[u])if(!dead[f])for(int k:F[f])if(k!=u&&k!=v&&mk[k]==st-1){mk[k]=st;sh++;}
  int com=0;for(int f:vt[u])if(!dead[f]&&(F[f][0]==v||F[f][1]==v||F[f][2]==v))com++;if(sh!=com)continue;
  bool bad=false;for(int f:vt[u]){if(dead[f])continue;T3 g=F[f];if(g[0]==v||g[1]==v||g[2]==v)continue;D a[3],b[3];D la=nor(P(g[0]),P(g[1]),P(g[2]),a);for(int&k:g)if(k==u)k=v;D lb=nor(P(g[0]),P(g[1]),P(g[2]),b);if(lb<1e-13||(a[0]*b[0]+a[1]*b[1]+a[2]*b[2])<.25*la*lb){bad=true;break;}
   D e=0;for(int i=0;i<3;i++){const float*x=P(g[i]),*y=P(g[(i+1)%3]);e=max(e,(D)(x[0]-y[0])*(x[0]-y[0])+(D)(x[1]-y[1])*(x[1]-y[1])+(D)(x[2]-y[2])*(x[2]-y[2]));}if(lb<.03*e){bad=true;break;}}
  if(bad)continue;
  for(int f:vt[u]){if(dead[f])continue;T3&g=F[f];if(g[0]==v||g[1]==v||g[2]==v){dead[f]=1;live--;}else{for(int&k:g)if(k==u)k=v;vt[v].push_back(f);}}
  gone[u]=1;q[v].add(q[u]);ar[v]+=ar[u];ver[v]++;vector<int>o;for(int f:vt[v])if(!dead[f])o.push_back(f);vt[v]=o;st++;for(int f:vt[v])for(int k:F[f])if(k!=v&&mk[k]!=st){mk[k]=st;push(v,k);push(k,v);}}
 vector<T3>o;for(size_t f=0;f<F.size();f++)if(!dead[f])o.push_back(F[f]);F.swap(o);}
// ---- ظل محيطي بأشعة
struct B{float lo[3],hi[3];int l,r,s,n;};
struct Bvh{const vector<float>&A;vector<T3>F;vector<B>b;Bvh(const vector<float>&A,const vector<T3>&f):A(A),F(f){b.reserve(F.size()*2);build(0,F.size());}
 int build(int s,int n){int id=b.size();b.push_back({{1e9,1e9,1e9},{-1e9,-1e9,-1e9},-1,-1,s,n});B x=b[id];for(int i=s;i<s+n;i++)for(int k:F[i])for(int j=0;j<3;j++){x.lo[j]=min(x.lo[j],A[k*25+j]);x.hi[j]=max(x.hi[j],A[k*25+j]);}
  if(n>6){int a=0;for(int j=1;j<3;j++)if(x.hi[j]-x.lo[j]>x.hi[a]-x.lo[a])a=j;int m=n/2;nth_element(F.begin()+s,F.begin()+s+m,F.begin()+s+n,[&](const T3&p,const T3&q){return A[p[0]*25+a]+A[p[1]*25+a]+A[p[2]*25+a]<A[q[0]*25+a]+A[q[1]*25+a]+A[q[2]*25+a];});x.l=build(s,m);x.r=build(s+m,n-m);}b[id]=x;return id;}
 float hit(const float*o,const float*d,float mx)const{int st[64],sp=0;st[sp++]=0;float best=mx;while(sp){const B&x=b[st[--sp]];float t0=0,t1=best;for(int j=0;j<3;j++){float iv=1/(fabs(d[j])<1e-9f?1e-9f:d[j]),a=(x.lo[j]-o[j])*iv,c=(x.hi[j]-o[j])*iv;if(a>c)swap(a,c);t0=max(t0,a);t1=min(t1,c);}if(t0>t1)continue;if(x.l>=0){st[sp++]=x.l;st[sp++]=x.r;continue;}
   for(int i=x.s;i<x.s+x.n;i++){const float*a=&A[F[i][0]*25],*p=&A[F[i][1]*25],*q=&A[F[i][2]*25];float e[3],f[3],h[3],s[3],g[3];for(int j=0;j<3;j++){e[j]=p[j]-a[j];f[j]=q[j]-a[j];s[j]=o[j]-a[j];}h[0]=d[1]*f[2]-d[2]*f[1];h[1]=d[2]*f[0]-d[0]*f[2];h[2]=d[0]*f[1]-d[1]*f[0];float k=e[0]*h[0]+e[1]*h[1]+e[2]*h[2];if(fabs(k)<1e-12)continue;k=1/k;float u=k*(s[0]*h[0]+s[1]*h[1]+s[2]*h[2]);if(u<0||u>1)continue;g[0]=s[1]*e[2]-s[2]*e[1];g[1]=s[2]*e[0]-s[0]*e[2];g[2]=s[0]*e[1]-s[1]*e[0];float v=k*(d[0]*g[0]+d[1]*g[1]+d[2]*g[2]);if(v<0||u+v>1)continue;float t=k*(f[0]*g[0]+f[1]*g[1]+f[2]*g[2]);if(t>1e-4&&t<best)best=t;}}return best;}};
int main(int c,char**v){FILE*f=fopen(v[1],"rb");uint32_t N;fread(&N,4,1,f);vector<M>m(N);for(auto&x:m){uint32_t n,k;fread(&n,4,1,f);fread(&k,4,1,f);x.A.resize(n*25);x.ix.resize(k);fread(x.A.data(),4,n*25,f);fread(x.ix.data(),4,k,f);}fclose(f);
 // لكل مجسم: هدف_كامل هدف_خفيف نصف_قطر_الظل (0 = اتركه)
 f=fopen(v[2],"wb");fwrite(&N,4,1,f);for(uint32_t i=0;i<N;i++){int b=3+i*3;size_t full=atoi(v[b]),lod=atoi(v[b+1]);float R=atof(v[b+2]);M&x=m[i];vector<T3>F(x.ix.size()/3);for(size_t j=0;j<F.size();j++)F[j]={(int)x.ix[j*3],(int)x.ix[j*3+1],(int)x.ix[j*3+2]};
  size_t t0=F.size();Bvh*bv=R>0?new Bvh(x.A,F):nullptr;if(full&&F.size()>full)simp(x.A,F,full,1e9);
  int n=x.A.size()/25;vector<int>re(n,-1);vector<float>A;int c2=0;for(auto&t:F)for(int&k:t){if(re[k]<0){re[k]=c2++;A.insert(A.end(),x.A.begin()+k*25,x.A.begin()+k*25+25);}k=re[k];}
  if(bv){auto job=[&](int s){for(int k=s;k<c2;k+=2){float*a=&A[k*25];float n_[3]={a[3],a[4],a[5]},o[3];for(int j=0;j<3;j++)o[j]=a[j]+n_[j]*.012f*R;float u[3]={n_[1],-n_[0],0};if(fabs(n_[2])>.9f){u[0]=0;u[1]=n_[2];u[2]=-n_[1];}float l=sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2]);for(float&z:u)z/=l;float w[3]={n_[1]*u[2]-n_[2]*u[1],n_[2]*u[0]-n_[0]*u[2],n_[0]*u[1]-n_[1]*u[0]};float s_=0;const int K=96;for(int i=0;i<K;i++){float r2=(i+.5f)/K,r=sqrt(r2),p=i*2.3999632f,z=sqrt(1-r2),d[3];for(int j=0;j<3;j++)d[j]=u[j]*r*cos(p)+w[j]*r*sin(p)+n_[j]*z;float t=bv->hit(o,d,R)/R;s_+=t*t*(3-2*t);}s_/=K;a[9]=min(1.f,.10f+.90f*pow(s_,1.15f));}};thread q(job,1);job(0);q.join();delete bv;}
  vector<T3>L=F;if(lod&&L.size()>lod)simp(A,L,lod,1e9);else L.clear();
  uint32_t h[3]={(uint32_t)c2,(uint32_t)F.size()*3,(uint32_t)L.size()*3};fwrite(h,4,3,f);fwrite(A.data(),4,A.size(),f);fwrite(F.data(),12,F.size(),f);fwrite(L.data(),12,L.size(),f);printf("%u: %zu -> %d v %zu t, lod %zu\n",i,t0,c2,F.size(),L.size());fflush(stdout);}
 fclose(f);}
