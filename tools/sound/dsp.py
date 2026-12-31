# لبنات توليد الصوت: كلها حساب رياضي، بلا عينات خارجية
import numpy as np, math
from numba import njit
from scipy.signal import butter,sosfilt,fftconvolve
FS=44100;R=np.random.default_rng(7);PI=np.pi;TAU=2*PI
rnd=lambda a,b:float(R.uniform(a,b))
T=lambda d:np.arange(int(d*FS))/FS
nz=lambda d:R.uniform(-1,1,int(d*FS))
dk=lambda t,k:np.exp(-t/k)
def ev(d,*p):# غلاف من نقاط (زمن، قيمة)
    return np.interp(T(d),[a for a,_ in p],[b for _,b in p])
def A(d,a,k,h=0):t=T(d);return np.minimum(1,t/max(a,1e-4))*np.where(t<a+h,1,dk(np.maximum(0,t-a-h),k))
def bump(d,c=.5,p=1.5):u=T(d)/d;return np.where(u<c,np.sin(u/c*PI/2),np.cos((u-c)/(1-c)*PI/2)).clip(0)**p
def lp(x,f,n=2):return sosfilt(butter(n,min(f,20000)/(FS/2),output='sos'),x)
def hp(x,f,n=2):return sosfilt(butter(n,f/(FS/2),'high',output='sos'),x)
def bpf(x,a,b,n=2):return sosfilt(butter(n,[a/(FS/2),min(b,20000)/(FS/2)],'band',output='sos'),x)
@njit(cache=True)
def _svf(x,f,q,m):
    y=np.zeros(len(x));a=b=0.
    for i in range(len(x)):
        g=math.tan(math.pi*min(f[i],19000.)/44100.);k=1/q[i];h=1/(1+g*(g+k));v3=x[i]-b;v1=h*(a+g*v3);v2=b+g*v1;a=2*v1-a;b=2*v2-b
        y[i]=v2 if m==0 else v1*k if m==1 else x[i]-k*v1-v2
    return y
def svf(x,f,q=1.,m=1):
    n=len(x);f=np.broadcast_to(np.asarray(f,float),n).copy();q=np.broadcast_to(np.asarray(q,float),n).copy();return _svf(np.asarray(x,float),f,q,m)
def osc(f,d=None,ph=0):# جيب بتردد متغير
    f=np.asarray(f,float);f=np.full(int(d*FS),float(f)) if f.ndim==0 else f;return np.sin(TAU*np.cumsum(f)/FS+ph)
@njit(cache=True)
def _saw(f,p):
    y=np.zeros(len(f))
    for i in range(len(f)):
        dt=f[i]/44100.;p+=dt
        if p>=1:p-=1
        v=2*p-1
        if p<dt:t=p/dt;v-=t+t-t*t-1
        elif p>1-dt:t=(p-1)/dt;v-=t*t+t+t+1
        y[i]=v
    return y
def saw(f,d=None,p=0.):
    f=np.asarray(f,float);f=np.full(int(d*FS),float(f)) if f.ndim==0 else f;return _saw(f,p)
def mix(d,*L):# (زمن، صوت، شدة)
    o=np.zeros(int(d*FS))
    for at,x,g in L:
        i=max(0,int(at*FS));n=min(len(x),len(o)-i)
        if n>0:o[i:i+n]+=x[:n]*g
    return o
def modal(d,L,att=.0004):
    t=T(d);o=np.zeros(len(t))
    for f,g,k in L:
        if f<19000:o+=np.sin(TAU*f*t+rnd(0,6))*g*dk(t,k)
    return o*np.minimum(1,t/att)
def drop(d,f0,f1,k,kp=.05,dr=1.6):# جسم الضربة: جيب ينزل
    t=T(d);return np.tanh(osc(f1+(f0-f1)*dk(t,kp))*dr)*dk(t,k)*np.minimum(1,t/.0015)
def grains(d,n,spread,lo,hi,ln,sk=1.7):
    o=np.zeros(int(d*FS))
    for _ in range(n):
        k=ln*rnd(.3,1);m=int(k*6*FS);x=svf(R.uniform(-1,1,m),rnd(lo,hi),2.2)*np.exp(-np.arange(m)/FS/k);i=int(spread*R.random()**sk*FS);e=min(m,len(o)-i)
        if e>0:o[i:i+e]+=x[:e]*rnd(.35,1)
    return o
def whoosh(d,lo,hi,c=.5,q=1.4,p=2.,body=.5):
    u=T(d)/d;b=bump(d,c,p);f=lo+(hi-lo)*bump(d,c,1.3);x=svf(nz(d),f,q)+.5*svf(nz(d),f*2.1,q)+body*svf(nz(d),f*.35+60,1.1);return x*b
def bubble(f,k=.05,up=3.):# فقاعة تصعد نغمتها
    d=k*4;t=T(d);return osc(f*(1+up*t/d))*np.sin(np.minimum(1,t/(d*.12))*PI/2)*dk(t,k)
def bubbles(d,n,lo,hi,g=1.):
    return mix(d,*[(rnd(0,d*.85),bubble(rnd(lo,hi),rnd(.012,.05),rnd(.6,3)),g*rnd(.3,1)) for _ in range(n)])
def ir(d,k,lpf=5000,pre=.008,seed=3):
    r=np.random.default_rng(seed);t=T(d);x=r.normal(0,1,len(t))*np.exp(-t/k);y=lp(x,lpf);y=.55*y+.45*lp(x*np.exp(-t/(k*.8)),lpf*.3)*1.6
    for dt,g in((.011,.8),(.019,.6),(.031,.5),(.043,.35),(.061,.3)):y[int(dt*FS)]+=g*9
    y[:int(pre*FS)]=0;return y/np.sqrt((y**2).sum())
def verb(x,w=.22,k=.45,d=None,lpf=4500,seed=3):
    d=d or k*3;y=fftconvolve(x,ir(d,k,lpf,seed=seed));y[:len(x)]+=0;o=w*y;o[:len(x)]+=x;return o
def norm(x,p=.95,fade=.012):
    x=np.asarray(x,float);x=x-lp(x,14,1) if len(x)>4000 else x;m=np.abs(x).max() or 1;x=x*p/m;n=min(len(x)//2,int(fade*FS));x[-n:]*=np.linspace(1,0,n);x[:40]*=np.linspace(0,1,40);return x
def trim(x,db=-52):
    e=np.abs(x);th=e.max()*10**(db/20);i=np.nonzero(e>th)[0];return x[:min(len(x),i[-1]+int(.02*FS))]
sat=lambda x,g=2.:np.tanh(x*g)/np.tanh(g)
@njit(cache=True)
def _voice(f,oq,jit,shi,sub,br,nzs,rs):
    # مصدر الحنجرة: نبضات هواء بارتجاف، وتناوب بين نبضة قوية وضعيفة يعطي الزمجرة
    n=len(f);y=np.zeros(n);p=0.;amp=1.;ff=1.;k=0;pg=0.
    for i in range(n):
        p+=f[i]*ff/44100.
        if p>=1.:
            p-=1.;k+=1;ff=1.+rs[k%len(rs)]*jit[i];amp=(1.+rs[(k*7+3)%len(rs)]*shi[i])*(1.-sub[i]*(k%2))*(1.-.5*sub[i]*((k//2)%2))
        o=oq[i];tp=o*.66;tn=o*.34
        g=.5*(1-math.cos(math.pi*p/tp)) if p<tp else math.cos(math.pi/2*(p-tp)/tn) if p<tp+tn else 0.
        g*=amp;d=(g-pg)*44100./max(f[i],20.)*.16;pg=g
        y[i]=d+nzs[i]*br[i]*(.25+g)
    return y
@njit(cache=True)
def _form(x,F,B):# رنين الفم: ترددات متتالية متغيرة
    n=len(x);y=x.copy()
    for j in range(F.shape[0]):
        a=b=0.
        for i in range(n):
            r=math.exp(-math.pi*B[j,i]/44100.);c=2*r*math.cos(2*math.pi*min(F[j,i],20000.)/44100.);g=1-c+r*r
            v=g*y[i]+c*a-r*r*b;b=a;a=v;y[i]=v
    return y
VOW={'a':(730,1090,2440,3400),'o':(480,820,2400,3300),'u':(320,700,2250,3200),'e':(530,1840,2480,3500),'i':(290,2200,2950,3600),'r':(420,1150,1650,2900),'A':(860,1300,2600,3500)}
def voice(d,f,vow,amp,size=1.,oq=.62,jit=.02,shi=.1,sub=0.,br=.12,rough=0.,rf=26.,bw=1.,drive=1.6):
    """vow: [(زمن 0..1, حرف)], size: طول الحلق (أكبر = وحش أضخم), rough: خشونة"""
    n=int(d*FS);g=lambda v:np.broadcast_to(np.asarray(v,float),n).copy();u=np.arange(n)/n;f=g(f)
    F=np.array([np.interp(u,[a for a,_ in vow],[VOW[c][j] for _,c in vow]) for j in range(4)])/size;Bw=np.array([90,110,170,260])[:,None]*bw*(1+F/4000)
    w=lp(R.normal(0,1,n),7,1);w/=np.abs(w).max()+1e-9;f=f*(1+w*jit*1.5)
    x=_voice(f,g(oq),g(jit),g(shi),g(sub),g(br),R.normal(0,1,n),R.normal(0,1,4096).clip(-2,2))
    y=_form(x,F,np.broadcast_to(Bw,(4,n)).copy())
    if np.any(np.asarray(rough)>0):
        q=lp(R.normal(0,1,n),9,1);q/=np.abs(q).max()+1e-9;m=.5+.5*np.sin(TAU*np.cumsum(g(rf)*(1+.35*q))/FS);y=y*(1-g(rough)*m)
    y/=np.abs(y).max()+1e-9;return np.tanh(y*drive)/np.tanh(drive)*g(amp)
@njit(cache=True)
def _ks(b,n,N,dec,br,st):
    out=np.zeros(n);L=int(N);fr=N-L;buf=b.copy();i=0;y1=0.;a1=0.
    for k in range(n):
        a=buf[i];c=buf[(i+1)%(L+1)];v=a*(1-fr)+c*fr;y=v*(1-br)+y1*br;y1=v;o=-st*y+a1;a1=y+st*o;buf[i]=o*dec;out[k]=a;i=(i+1)%(L+1)
    return out
def string(f,d,br=.4,dec=.997,pick=.14,st=0.,soft=.5):# وتر مضروب
    N=FS/f-.5-(st>0)*.6;L=int(N);b=np.zeros(L+2);x=R.uniform(-1,1,L+2);l=0
    for i in range(L+2):l+=(x[i]-l)*soft;b[i]=l
    k=max(1,int(pick*L));b=b-np.roll(b,k)*.85;return _ks(b,int(d*FS),N,dec,br,st)
