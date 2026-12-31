# أوركسترا المطبخ: آلات وترية وجوقة ونحاس وطبول، ومعها قدور وملاعق وكؤوس وسكين ومخفقة
from dsp import *
S={}# الاسم: (دالة، قناة 1 أو 2)
Z={}# مناطق النغمات
def st(L,Rr):n=max(len(L),len(Rr));o=np.zeros((n,2));o[:len(L),0]=L;o[:len(Rr),1]=Rr;return o
def pan(x,p):a=(p+1)*PI/4;return np.stack([x*math.cos(a),x*math.sin(a)],1)*1.2
def sverb(o,w=.3,k=.8,d=None,f=4200):
    d=d or k*2;n=len(o)+int(d*FS);y=np.zeros((n,2));y[:len(o)]=o
    for c in(0,1):y[:,c]+=w*(fftconvolve(o[:,c],ir(d,k,f,seed=11+c))[:n] if len(o)+int(d*FS)-1>=n else np.pad(fftconvolve(o[:,c],ir(d,k,f,seed=11+c)),(0,n))[:n])
    return y
def cents(x,f):# كم تبعد النغمة عن هدفها
    a=x[int(.05*FS):int(1.05*FS)];a=a*np.hanning(len(a));N=2**19;s=np.abs(np.fft.rfft(a,N));c=np.linspace(-120,120,481);return c[int(np.argmax([sum(s[int(round(f*2**(q/1200)*h*N/FS))]/h**.5 for h in(1,2,3,4)) for q in c]))]
def tuned(g):# يضبط الوتر قبل العزف
    def h(x,i):
        y=x
        for _ in range(3):y*=2**(-cents(g(y,i),x)/1200)
        return g(y,i)
    return h
def zone(k,fs,f,ch):
    f=tuned(f) if k in('oud','san') else f
    Z[k]=[round(x,1) for x in fs]
    for i,x in enumerate(fs):S[f'{k}{i}']=((lambda x=x,i=i:f(x,i)),ch)
# ---- عود: وتران متقاربان وصندوق خشبي
def body(x,L):
    y=x*.6
    for f,q,g in L:y=y+svf(x,f,q)*g
    return y
def oud(f,i):
    d=2.5-i*.14;x=string(f*1.0012,d,.30+i*.012,.9972-i*.0005,.17,0,.55)+.85*string(f*.9985,d,.33+i*.012,.9970-i*.0005,.21,0,.5);x=x+mix(d,(0,svf(nz(.02),2600,1)*np.linspace(1,0,int(.02*FS)),.35))
    return body(x,[(110,3,.35),(205,4,.6),(390,5,.35),(720,4,.2)])*np.minimum(1,T(d)/.001)
zone('oud',[98,123.5,155.6,196,246.9,311.1,392,493.9,622.3,784],oud,1)
# ---- سنطور: أربعة أوتار معدنية تُطرق
def san(f,i):
    d=2.3-i*.16;x=sum(string(f*c,d,.10,.9988-i*.0006,.08+.03*j,0,.9) for j,c in enumerate((.9988,1.,1.0011,1.0021)));return hp(x*.5,f*.7)+mix(d,(0,modal(.05,[(2300,.4,.006),(4100,.3,.004)]),.5))
zone('san',[293.7,415.3,587.3,830.6,1174.7],san,1)
# ---- ناي: نَفَس مسموع
def ney(f,i):
    d=1.9;t=T(d);v=1+.007*np.sin(TAU*5.2*t)*np.minimum(1,t*1.8)-.035*dk(t,.035);am=ev(d,(0,0),(.07,1),(1.2,.92),(d,0));p=TAU*np.cumsum(f*v)/FS;x=np.sin(p)+.34*np.sin(2*p+.4)+.20*np.sin(3*p)+.06*np.sin(4*p);br=svf(nz(d),f*v,9)*1.6+svf(nz(d),f*2.02,8)*.6+.10*hp(nz(d),2500);return (x*.8+br*(.16+.7*dk(t,.05)))*am
zone('ney',[329.6,587.3],ney,1)
# ---- وتريات: جماعة من المناشير المتمايلة مع صندوق
def ens(f,d,n,am,cut,vib=.0045,det=.006):
    o=np.zeros((int(d*FS),2));t=T(d)
    for j in range(n):
        r=rnd(4.6,6.2);p=rnd(0,6);dr=lp(R.normal(0,1,len(t)),1.2,1);dr/=np.abs(dr).max();fr=f*(1+rnd(-det,det)+vib*np.sin(TAU*r*t+p)*np.minimum(1,t*2)+.002*dr);o+=pan(saw(fr,p=rnd(0,1)),(j/(n-1)*2-1)*.8)
    for c in(0,1):x=o[:,c];x=svf(x,cut,.8,0);o[:,c]=(x+svf(x,420,3)*.4+svf(x,1150,3)*.35+svf(x,2700,3)*.25)*am
    return o/n
def strg(f,i):d=4.6;am=ev(d,(0,0),(.55,1),(3.2,.95),(d,0));return sverb(ens(f,d,9,am,min(1500+f*3,4200)),.25,.6,.5)
zone('str',[110,220,440],strg,2)
def spic(f,i):d=.34;am=A(d,.008,.085,.02);x=ens(f,d,6,am,2600+f*2,0,.007);x+=pan(svf(nz(d),2600,1)*A(d,.002,.02)*.12,0);return sverb(x,.22,.35,.35)
zone('spi',[110,220,440],spic,2)
# ---- جوقة
from beasts import voice,VOW
def cho(f,i):
    d=4.2;n=7;o=np.zeros((int(d*FS),2));t=T(d);am=ev(d,(0,0),(.5,1),(2.8,.95),(d,0));sz=[1.12,.92][i];v=[[(0,'u'),(.15,'o'),(.7,'o'),(1,'u')],[(0,'u'),(.15,'a'),(.7,'a'),(1,'o')]][i]
    for j in range(n):x=voice(d,f*(1+rnd(-.006,.006)+.006*np.sin(TAU*rnd(4.7,5.9)*t+rnd(0,6))),v,am,sz*rnd(.95,1.05),.72,.01,.06,0,.12,0,20,1.,1.2);o+=pan(x,(j/(n-1)*2-1)*.85)
    return sverb(o/n,.45,1.1,1.)
zone('cho',[146.8,293.7],cho,2)
def cha(f,i):# «ها!» الجوقة
    d=.6;n=8;o=np.zeros((int(d*FS),2));am=ev(d,(0,0),(.03,1),(.22,.8),(d,0))
    for j in range(n):x=voice(d,f*(1+rnd(-.012,.012))*ev(d,(0,1.03),(.05,1),(d,.96)),[(0,'o'),(.2,'a'),(1,'a')],am,rnd(1.05,1.2),.55,.02,.1,.05,.4,.1,30,1.,2.);o+=pan(x,(j/(n-1)*2-1)*.8)
    return sverb(o/n,.45,.9,.9)
zone('cha',[146.8,220],cha,2)
# ---- نحاس منخفض
def brs(f,i):
    d=1.5;t=T(d);am=ev(d,(0,0),(.04,1),(.3,.75),(.9,.6),(d,0));o=np.zeros((len(t),2))
    for j in range(5):x=saw(f*(1+rnd(-.004,.004)+.012*dk(t,.04)*-1),p=rnd(0,1));x=svf(x,180+2600*am**1.6,1.2,0);o+=pan(np.tanh(x*1.8),(j/4*2-1)*.6)
    return sverb(o/5*am[:,None],.32,.9,.8,3000)
zone('brs',[73.4,110,164.8],brs,2)
# ---- باص، ماريمبا، زجاج
S['bas0']=((lambda:(lambda d:np.tanh((string(55,d,.45,.9972,.2,0,.3)*1.3+.8*osc(55,d)*A(d,.004,.4)+.35*osc(110,d)*A(d,.004,.22)+.2*osc(220,d)*A(d,.003,.1))*1.5))(1.3)),1);Z['bas']=[55]
def mar(f,i):return modal(.7,[(f,.8,.22),(f*3.93,.25,.05),(f*9.2,.08,.018)])+mix(.7,(0,svf(nz(.02),1200,1)*A(.02,.001,.005),.3))
zone('mar',[293.7,587.3],mar,1)
def gls(f,i):# كأس يُدار الإصبع على حافته
    d=2.6;t=T(d);o=np.zeros((len(t),2))
    for j,(m,g,k) in enumerate(((1,1,.9),(2.74,.35,.5),(5.1,.14,.25),(.5,.12,.8))):o+=pan(np.sin(TAU*f*m*t*(1+.0006*j)+.8*np.sin(TAU*4.4*t)*.12)*g*dk(t,k),(-1)**j*.45)
    return sverb(o*np.minimum(1,t/.004)[:,None],.35,1.,.8,8000)
zone('gls',[587.3,1174.7],gls,2)
# ---- طبول
P=lambda k,f,ch=1:S.__setitem__(k,(f,ch))
P('doum',lambda:mix(.7,(0,drop(.65,185,66,.17,.03,2.4),1),(0,modal(.12,[(215,.5,.035),(438,.4,.022),(690,.2,.012)]),1.1),(0,svf(nz(.03),900,1)*A(.03,.001,.008),.7)))
P('tek',lambda:mix(.26,(0,svf(nz(.12),2900,1.2)*A(.12,.0005,.018),1),(0,modal(.24,[(1180,.4,.035),(1895,.5,.03),(2960,.25,.02),(4100,.1,.012)]),1)))
P('ka',lambda:mix(.16,(0,svf(nz(.09),3500,1.3)*A(.09,.0005,.011),1),(0,modal(.1,[(1560,.35,.017),(2590,.25,.012)]),1)))
P('riq',lambda:mix(.3,(0,svf(nz(.28),7600,1.)*A(.28,.001,.05),.8),(0,modal(.28,[(5230,.2,.06),(6410,.2,.07),(8200,.12,.05)]),1)))
def tai(f,k,d):
    def g():
        x=mix(d,(0,drop(d,f*2.1,f,k,.035,2.8),1.2),(0,modal(d,[(f*1.59,.4,k*.5),(f*2.14,.3,k*.35),(f*2.65,.2,k*.25)]),.9),(0,svf(nz(.08),700,.8)*A(.08,.001,.018),1.6),(0,svf(nz(.03),2600,1)*A(.03,.0005,.006),.9));x=hp(x,48,2);return sverb(st(x,x),.42,1.,1.1,2200)
    return g
P('tai0',tai(58,.42,1.4),2);P('tai1',tai(84,.28,.9),2)
P('pot0',lambda:modal(.9,[(412,.6,.22),(418,.4,.2),(1035,.45,.14),(1790,.3,.09),(2840,.18,.05)])+mix(.9,(0,nz(.004),.3)))
P('pot1',lambda:modal(.6,[(655,.6,.14),(1610,.4,.09),(2720,.28,.05),(4300,.12,.03)]))
P('pan0',lambda:modal(1.1,[(238,.7,.3),(247,.4,.28),(655,.4,.16),(1240,.35,.1),(2210,.22,.06),(3600,.1,.03)])+mix(1.1,(0,drop(.2,240,90,.04),.7)))
P('spn0',lambda:modal(.14,[(1350,.6,.016),(2700,.35,.01),(620,.4,.02)]))
P('spn1',lambda:modal(.12,[(1720,.6,.014),(3300,.3,.009),(800,.35,.016)]))
P('cln0',lambda:modal(.8,[(2093,.5,.2),(3870,.3,.12),(6100,.15,.07)]))
P('cln1',lambda:modal(.7,[(2637,.5,.16),(4950,.28,.1),(7400,.12,.05)]))
P('chp',lambda:mix(.18,(0,svf(nz(.06),4200,1)*A(.06,.0005,.008),.8),(.0,modal(.16,[(310,.7,.03),(740,.45,.02),(1450,.25,.012)]),1.1)))
P('drp0',lambda:bubble(620,.05,1.6));P('drp1',lambda:bubble(930,.04,1.8))
P('whk',lambda:mix(.14,(0,svf(nz(.12),6200,.8)*bump(.12,.35,2),1),(.02,modal(.08,[(4200,.15,.012)]),1)))
def crs():
    d=2.6;o=np.stack([hp(nz(d),3200)*(dk(T(d),.55)+.8*dk(T(d),.06))+.8*modal(d,[(rnd(2500,9000),rnd(.02,.07),rnd(.2,.9)) for _ in range(26)]) for _ in(0,1)],1);return o
P('crs',crs,2)
def swl():d=2.2;u=T(d)/d;return np.stack([hp(nz(d),2600)*u**3.2+modal(d,[(rnd(2500,8000),.03,9) for _ in range(12)])*u**3 for _ in(0,1)],1)*np.where(u>.985,(1-u)/.015,1)[:,None]
P('swl',swl,2)
