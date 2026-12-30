# تحويل بين ملفات اللعبة المضغوطة وصيغة الأداة
import json,gzip,base64,struct,sys,numpy as np
def zz(b,o,k):# varint دلتا
    a=np.frombuffer(b,np.uint8,offset=o);e=np.flatnonzero(a[:k*5+8]<128)[:k];s=np.r_[0,e[:-1]+1];v=np.zeros(k,np.int64)
    for j in range(5):
        i=s+j;m=i<=e;v[m]|=(a[i[m]].astype(np.int64)&127)<<(7*j)
    return np.cumsum((v>>1)^-(v&1)),o+int(e[-1])+1
def load(p):
    u=gzip.decompress(base64.b64decode(json.load(open(p))['gz']));N=struct.unpack_from('<I',u,0)[0];o=4;v2=N>>24;N&=0xffffff;R=[]
    for _ in range(N):
        if v2:n,k,l=struct.unpack_from('<III',u,o);o+=12
        else:n,k=struct.unpack_from('<II',u,o);l=0;o+=8
        lo=np.frombuffer(u,'<f4',3,o);sc=np.frombuffer(u,'<f4',3,o+12);o+=24;A=np.zeros((n,25),np.float32)
        for j in range(3):
            d=np.frombuffer(u,np.uint8,n,o).astype(int)|np.frombuffer(u,np.uint8,n,o+n).astype(int)<<8;A[:,j]=lo[j]+(np.cumsum(d)&65535)*sc[j];o+=2*n
        for j in range(22):
            b=np.cumsum(np.frombuffer(u,np.uint8,n,o).astype(int))&255;o+=n
            A[:,3+j]=(b.astype(np.uint8).view(np.int8)/127 if j<3 else (b/255.)**2 if j<6 else b if 10<=j<14 else b/255.)
        ix,o=zz(u,o,k);L,o=zz(u,o,l) if l else (np.zeros(0,int),o);R.append((A,ix.astype(np.uint32),L.astype(np.uint32)))
    return R
def raw(R,p):
    with open(p,'wb') as f:
        f.write(struct.pack('<I',len(R)))
        for A,ix,*_ in R:f.write(struct.pack('<II',len(A),len(ix)));f.write(A.astype('<f4').tobytes());f.write(ix.astype('<u4').tobytes())
def unraw(p):
    b=open(p,'rb').read();N=struct.unpack_from('<I',b)[0];o=4;R=[]
    for _ in range(N):
        n,k,l=struct.unpack_from('<III',b,o);o+=12;A=np.frombuffer(b,'<f4',n*25,o).reshape(n,25);o+=n*100;ix=np.frombuffer(b,'<u4',k,o);o+=k*4;L=np.frombuffer(b,'<u4',l,o);o+=l*4;R.append((A,ix,L))
    return R
def order(A,ix,L):# ترتيب الرؤوس بحسب الاستعمال والمثلثات بحسب القرب: ملف أصغر ورسم أسرع
    t=ix.reshape(-1,3).astype(int);c=A[t].mean(1)[:,:3] if len(A)<4e5 else A[t[:,0],:3];lo=A[:,:3].min(0);s=np.ptp(A[:,:3],axis=0).max()/63+1e-9;q=((c-lo)/s).astype(int);m=np.zeros(len(t),int)
    for b in range(6):
        for j in range(3):m|=((q[:,j]>>b)&1)<<(3*b+j)
    t=t[np.argsort(m,kind='stable')];f=t.ravel();u,i=np.unique(f,return_index=True);o=u[np.argsort(i)];r=np.zeros(len(A),int);r[o]=np.arange(len(o));L=r[L.astype(int)].reshape(-1,3) if len(L) else L
    if len(L):L=L[np.argsort(L.min(1),kind='stable')].ravel()
    return A[o],r[f],L
def vi(ix):
    d=np.diff(np.r_[0,ix.astype(np.int64)]);z=np.where(d<0,-d*2-1,d*2);out=np.zeros((len(z),5),np.uint8);k=np.zeros((len(z),5),bool);k[:,0]=1
    for j in range(5):
        out[:,j]=z&127;z=z>>7;m=z>0
        if j<4:out[m,j]|=128;k[:,j+1]=m
    return out[k].tobytes()
def save(R,p):
    O=[struct.pack('<I',len(R)|2<<24)]
    for A,ix,L in R:
        A,ix,L=order(np.asarray(A),ix,L);n=len(A);lo=A[:,:3].min(0);sc=np.maximum(np.ptp(A[:,:3],axis=0)/65535,1e-9).astype('<f4');O.append(struct.pack('<III',n,len(ix),len(L)));O.append(lo.astype('<f4').tobytes()+sc.tobytes())
        dl=lambda b,w:np.diff(np.r_[0,b.astype(np.int64)])&w
        for j in range(3):e=dl(np.clip(np.round((A[:,j]-lo[j])/sc[j]),0,65535),65535);O.append((e&255).astype(np.uint8).tobytes()+(e>>8).astype(np.uint8).tobytes())
        for j in range(22):
            x=A[:,3+j];b=np.round(np.clip(x,-1,1)*127) if j<3 else np.round(np.sqrt(np.clip(x,0,1))*255) if j<6 else x if 10<=j<14 else np.round(np.clip(x,0,1)*255);O.append(dl(b.astype(np.int64)&255,255).astype(np.uint8).tobytes())
        O.append(vi(ix));O.append(vi(L) if len(L) else b'')
    b=b''.join(O);z=gzip.compress(b,9);json.dump({'gz':base64.b64encode(z).decode()},open(p,'w'));return len(b),len(z)
