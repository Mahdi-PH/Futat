# mk.py: يجمع المجسمات الجديدة مع القديمة في ملفات اللعبة
import sys;sys.path.insert(0,'/home/claude/cast');import pk,subprocess,os,numpy as np
D='/home/claude/cast/';G='/home/claude/futat/'
# الوظيفة: (دقة النحت، [(مكان الشبكة، مثلثات كاملة، مثلثات خفيفة، نصف قطر الظل)...])
J={'hero':('CAST:0',.55,[(0,56000,18000,.30)]),'hat':('CAST:1',.6,[(1,11000,3600,.40),(2,10000,3600,.25)]),'fork':('CAST:2',.45,[(3,9000,3000,.12)]),
 'beast':('CAST:3',.55,[(4,50000,20000,.9)]),'teeth':('CAST:4',.7,[(5,5000,2000,.5),(6,6000,2400,.5),(7,14000,5600,.4)]),
 'coon':('BJ:coon',.44,[(100,50000,19000,.6),(101,12000,4600,.5)]),'crab':('BJ:crab',.52,[(102,50000,20000,.6)]),
 'dragon':('BJ:dragon',.44,[(103,56000,21000,.9),(104,3200,1600,.3)])}
def run(k,res=None):
    j,r,o=J[k];r=res or r;p=f'/tmp/c_{k}'
    for c in(['node','nb.js',p+'.txt',f'{j}@{r}'],['./sc',p+'.txt',p+'.bin'],['./dec',p+'.bin',D+f'out_{k}.bin']+[str(x) for q in o for x in q[1:]]):
        x=subprocess.run(c,cwd=D,capture_output=True,text=True)
        if x.returncode:print(k,x.stdout[-300:],x.stderr[-900:]);sys.exit(1)
        if c[0]!='node':print(k,x.stdout.strip())
def lods(R,p,skip=()):
    if os.path.exists(p):return pk.unraw(p)
    pk.raw(R,'/tmp/l.bin');a=[]
    for i,(A,ix,_) in enumerate(R):t=len(ix)//3;a+=['0','0' if i in skip or len(A)<1300 else str(max(900,int(t/3.2))),'0']
    subprocess.run([D+'dec','/tmp/l.bin',p]+a,check=True,capture_output=True);return pk.unraw(p)
if __name__=='__main__':
    for k in [a for a in sys.argv[1:] if a!='germs']:run(*k.split('@')[:1])
    M=lods(pk.load(D+'base_meshes.json'),D+'l_meshes.bin');B=[0]*5
    for k,(j,r,o) in J.items():
        f=D+f'out_{k}.bin'
        if os.path.exists(f):
            for q,m in zip(o,pk.unraw(f)):
                if q[0]>=100:B[q[0]-100]=m
                else:M[q[0]]=m
    print('meshes',pk.save(M,G+'meshes.json'),'brutes',pk.save(B,G+'brutes.json'))
    if 'germs' in sys.argv:print('germs',pk.save(lods(pk.load(D+'base_germs.json'),D+'l_germs.bin'),G+'germs.json'))
    s=open(G+'engine.js').read();import re
    s=re.sub(r'MSIZE=\d+',f"MSIZE={os.path.getsize(G+'meshes.json')}",s);open(G+'engine.js','w').write(s)
