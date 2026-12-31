import sys,json,subprocess,os,re;sys.path.insert(0,'/home/claude/snd')
from dsp import *
import dsp,beasts,fx,ins
G='/home/claude/futat/'
LOW={k:.55 for k in('stomp','heart','imp','boom','slam','hitB','chomp','pad4','blast','braam','splash','start','lose','hurt','crit','win','breakP','charge')}
TW={'heart':.7,'big_gr':.65,'stomp':.8,'start':.8,'splash':.8,'sq0':1.4,'hit2':1.25,'spit':1.3,'step':1.2}
def lufs(x):# شدة مسموعة تقريبية على سماعة هاتف: أعلى نافذة 100ms بعد ترشيح
    y=hp(x,320,1);n=int(.1*FS);p=np.convolve(y**2,np.ones(n)/n,'same') if len(y)>n else np.array([(y**2).mean()]);return math.sqrt(p.max())
def pack(items,ch,path,br,sr):
    pos=.1;pieces=[];M={}
    for k,x in items:
        x=x if x.ndim==ch and ch==2 else x;d=len(x)/FS;M[k]=[round(pos,3),round(d,3)];pieces.append((pos,x));pos+=d+.06
    n=int((pos+.2)*FS);o=np.zeros((n,2) if ch==2 else n,np.float32)
    for p,x in pieces:i=int(round(p*FS));o[i:i+len(x)]=x
    o.tofile('/tmp/o.f32');subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(FS),'-ac',str(ch),'-i','/tmp/o.f32','-ar',str(sr),'-c:a','libmp3lame','-b:a',br,'-compression_level','0',path],check=True)
    d=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',path,'-f','f32le','-ar',str(FS),'-ac',str(ch),'-'],capture_output=True).stdout,np.float32).reshape((-1,2) if ch==2 else -1);a=o[:,0] if ch==2 else o;b=d[:,0] if ch==2 else d
    m=int(3*FS);c=fftconvolve(b[:m+4000],a[:m][::-1]);lag=(c.argmax()-(m-1))/FS;print(path,'sec',round(pos,1),'KB',os.path.getsize(path)//1024,'lag',round(lag,4));return M
def fin(x,ch,db=-44):
    if ch==1:return trim(norm(x,.92),db)
    x=x*(.92/np.abs(x).max());e=np.abs(x).max(1);i=np.nonzero(e>10**(db/20))[0][-1];x=x[:min(len(x),i+800)];m=min(len(x)//2,1800);x[-m:]*=np.linspace(1,0,m)[:,None];x[:30]*=np.linspace(0,1,30)[:,None];return x
A_=[];vol={}
for src in(fx,beasts):
    for k,(n,f,v) in src.S.items():
        L=[]
        for i in range(n):
            x=f(i);x=beasts.pres(x,LOW[k]) if k in LOW else x;L.append(fin(x,1,-37))
        q=np.mean([lufs(x) for x in L]);vol[k]=[round(float(v*TW.get(k,1)*.20/q),3),n];A_+=[(f'{k}#{i}',x) for i,x in enumerate(L)]
I1=[('@'+k,fin(f(),1,-40)) for k,(f,c) in ins.S.items() if c==1];I2=[('@'+k,fin(f(),2,-40)) for k,(f,c) in ins.S.items() if c==2]
if __name__=='__main__':
    s=pack(A_+I1,1,G+'sounds.mp3','112k',36000 if 0 else 44100);t=pack(I2,2,G+'score.mp3','128k',44100)
    il={k:round(float(lufs(x if x.ndim==1 else x.mean(1))),3) for k,x in I1+I2}
    open(G+'sprite.js','w').write('/* مواضع الأصوات: s داخل sounds.mp3، وm داخل score.mp3: [البداية، المدة]. vol: [الشدة، عدد النسخ]. z: نغمات مناطق كل آلة، il: شدة كل آلة */\nconst SPR='+json.dumps({'pad':0,'vol':vol,'s':s,'m':t,'z':ins.Z,'il':il},separators=(',',':'))+';\n')
    mx=max(vol.items(),key=lambda a:a[1][0]);print('max vol',mx,{k:v[0] for k,v in vol.items() if v[0]>2.2})
