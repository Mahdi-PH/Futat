import sys,time,importlib;sys.path.insert(0,'/home/claude/snd');t=time.time()
import numpy as np;b=importlib.import_module(sys.argv[1])
from dsp import *
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
S=b.S;pre=sys.argv[3].split(',') if len(sys.argv)>3 else None
tot=0;L=[]
for k,(n,f,v) in S.items():
    if pre and not any(k.startswith(p) for p in pre):continue
    for i in range(n):
        x=f(i)
        if not np.isfinite(x).all():print('NAN',k)
        x=trim(norm(x));tot+=len(x)/44100
        if i==0:L.append((k,x))
print(len(L),'secs',round(tot,1),round(time.time()-t,1))
c=8;r=-(-len(L)//c);fig,ax=plt.subplots(r,c,figsize=(30,3*r))
for a in ax.flat:a.axis('off')
for (k,x),a in zip(L,ax.flat):
    a.specgram(x+1e-7,NFFT=1024,Fs=44100,noverlap=800,vmin=-120,vmax=-30);a.set_ylim(0,8000);p=np.abs(np.fft.rfft(x))**2;fr=np.fft.rfftfreq(len(x),1/44100);a.set_title(f'{k} {len(x)/44100:.2f}s rms{20*np.log10(np.sqrt((x**2).mean())):.0f} cen{(p*fr).sum()/p.sum():.0f}',fontsize=12)
plt.tight_layout();plt.savefig(sys.argv[2],dpi=50)
