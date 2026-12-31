# التذاكر الذهبية: الترقية، الكسب، الصرف، الكراسي، الأنصاف، الشباك
import time,json
from playwright.sync_api import sync_playwright
bad=[];n=0
def ok(k,v,d=''):
    global n;n+=1
    if not v:bad.append(k);print('✗',k,d)
def S(done,base=0,un=3,tok=4,tr=2,hwin=1,t=0,end=0,**k):
    return {"load":["fire","ice","broth"],"opt":{"diff":"mid"},"st":{"runs":14,"wins":2,"best":600,"kills":900},"wpn":"fork","un":["spoon","sticks","pan","coin","hp","feast","shop","hat"][:un],"tok":tok,"hwin":hwin,"tr":["clean","dry","noble","swift"][:tr],"cafe":{"ing":{"bread":40,"olive":40,"sugar":40,"steel":40,"pepper":40,"onion":40,"flour":40,"raisin":40,"gem":40},"done":list(range(done)),"n":0,"warm":0,"t":t,"end":end,"base":base,"mem":list(range(17)),"last":0,"v2":1},"ob":{"all":1,"on":[],"n":14,"r":-1,"k":0,"les":[]},"xp":{"t":0,"f":{"h":0,"s":0,"l":0,"w":0},"w":{},"s":{},"ll":1,"r":1,"no":0,"z":1,"hi":0,"k":2,"q":[]},**k}
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"])
    def new(save=None,port=8123):
        pg=b.new_context(viewport={"width":412,"height":860}).new_page();pg.on('pageerror',lambda e:bad.append('ERR '+str(e)+(e.stack or '')[:160]));pg.route("**/fonts.g*/**",lambda r:r.abort());pg.add_init_script("window.noQ=1")
        if save:pg.add_init_script("if(!localStorage.futat)localStorage.futat="+json.dumps(json.dumps(save)))
        pg.goto(f'http://localhost:{port}/index.html');pg.wait_for_function("window.futat&&(futat.s.R3||ERR3)",timeout=90000);return pg
    # الترقية تطابق كراسي النسخة السابقة تمامًا، ولا يضيع شيء
    for i,sv in enumerate([S(3),S(9,un=8,tok=14,tr=4,hwin=4),S(2,un=0,tok=0,tr=0,hwin=-1),S(5,base=11,un=8,tok=9,t=1),S(13,base=11,un=8,tok=20,t=2,end=1),S(1,un=1,tok=0,tr=0,hwin=0)]):
        o=new(sv,8124);a=o.evaluate("[chairs(),seated(),spoons(),coreOf(packSave())]");pg=new(sv);E=pg.evaluate;c=E("[chairs(),seated(),spoons(),coreOf(packSave())]")
        ok(f'mig{i} chairs',a[:3]==c[:3],(a,c));ok(f'mig{i} core same',a[3]==c[3]);x=a[2]-sv['cafe']['base']-(a[0]-2);ok(f'mig{i} balance',E("tix()")==max(0,x),(E("tix()"),x));E("save();0");t0=E("tix()");pg.reload();pg.wait_for_function("window.futat&&(futat.s.R3||ERR3)",timeout=90000);ok(f'mig{i} once',E("tix()")==t0);o.close();pg.close()
    pg=new();E=pg.evaluate;ok('pristine keys',E("Object.keys(JSON.parse(packSave())).filter(k=>!(k in PRISTINE)).join()")=='',E("Object.keys(JSON.parse(packSave())).filter(k=>!(k in PRISTINE)).join()"));ok('new zero',E("[tix(),chairs(),SAVE.hf]")==[0,2,0]);ok('cafe pristine',E("Object.keys(CF).filter(k=>!(k in PRISTINE.cafe)).join()")=='',E("Object.keys(CF).join()"));pg.close()
    # الكسب
    pg=new(S(4,un=1,tok=1,tr=0,hwin=0));E=pg.evaluate;t=E("tix()");e0=E("[spoons(),chairs(),tix()]");ok('state',e0==[3,5,0],e0)
    ok('half1',E("tHalf()")=='½1|' and E("[tix(),SAVE.hf]")==[0,1]);ok('half2',E("tHalf()")=='½2|' and E("[tix(),SAVE.hf]")==[1,0])
    E("SAVE.tr.push('clean');0");ok('exam +1',E("tix()")==2);E("SAVE.xp.t=XCUM[5];0");ok('level 5 +1',E("tix()")==3);ok('chairs not auto',E("chairs()")==5)
    E("SAVE.hf=0;go('menu',true);go('duel');const D=dqNow();D.s.got=D.q.map(q=>q[0]);D.s.cl=[];duelUI();0")
    for i in range(3):pg.locator('[data-dq]').first.click(force=True);time.sleep(.35)
    time.sleep(.3);ok('list gives half',E("[SAVE.hf,tix()]")==[1,3]);ok('popup',not E("$('tkp').hidden") and 'نصف' in E("$('tkp').textContent"));ok('half badge',E("!!document.querySelector('.sct .hf_')"))
    E("run.sps=[];dayDone(true);0");ok('daily joins',E("[SAVE.hf,tix()]")==[0,4] and E("run.sps")==['½2|وليمة اليوم'],E("run.sps"));E("dayDone(true);0");ok('daily once',E("tix()")==4)
    ok('lines','نصف تذكرة: س' in E("tLine('½1|س')") and 'التصق' in E("tLine('½2|س')") and 'تذكرة ذهبية: س' in E("tLine('س')"))
    # الكراسي
    E("go('cafe');0");time.sleep(.6);ok('free seat',E("freeCh()")==1);pg.locator('.st1.nx').click(force=True);time.sleep(.7);ok('card shown',E("!!document.querySelector('.tkc_ [data-o]')"))
    pg.locator('.tkc_ .go').click(force=True);time.sleep(.1);E("tOpen();tOpen();0");time.sleep(2.4);ok('one ticket one chair',E("[tix(),chairs(),freeCh()]")==[3,6,2],E("[tix(),chairs(),freeCh()]"));ok('saved',E("JSON.parse(localStorage.futat).cafe.op")==4);ok('no leftovers',E("document.querySelectorAll('.tfl').length")==0)
    ok('booth locked',not E("tixOn()"));E("go('tix');0");ok('stays',E("cur")=='cafe' and 'ينفتح' in E("$('tkp').textContent"))
    pg.locator('[data-s]').first.click(force=True);time.sleep(.6);ok('5th guest opens booth',E("seated()")==5 and E("tixOn()"));E("csaid=null;cafeUI();0")
    E("go('tix');0");time.sleep(.5);ok('booth',E("cur")=='tix');ok('4 cards',E("document.querySelectorAll('.tcd').length")==4)
    # اختيار الوحش
    pg.locator('[data-c=pick]').click(force=True);pg.locator('#txb').click(force=True);time.sleep(.4);pg.locator('[data-x=crab]').click(force=True);pg.locator('#tpg').click(force=True);time.sleep(.3);ok('picked',E("[SAVE.tkn.bc,tix(),$('tp').hidden]")==['crab',2,True],E("[SAVE.tkn.bc,tix()]"))
    pg.locator('#txb').click(force=True);time.sleep(.3);pg.locator('[data-x=coon]').click(force=True);pg.locator('#tpg').click(force=True);time.sleep(.2);ok('switch free',E("[SAVE.tkn.bc,tix()]")==['coon',2])
    E("start({});0");time.sleep(.3);ok('run has it',E("[run.bc,SAVE.tkn.bc]")==['coon',None]);ok('all worlds',E("[0,1,2,3,4].map(bkOf)")==['coon']*5);E("keepRun();0");ok('kept',E("SAVE.cur.run.bc")=='coon');E("go('menu',true);resume();0");time.sleep(.3);ok('resumed',E("run.bc")=='coon')
    E("SAVE.cur=null;start({});0");ok('next run normal',E("[0,1,2,3,4].map(bkOf)")==[None,'coon',None,'crab',None]);E("run.bc='big';0");ok('big',E("[1,3].map(bkOf)")==[None,None])
    # الزينة
    E("go('menu',true);go('tix');SAVE.tok+=5;tixUI();0");t=E("tix()");pg.locator('[data-c=deco]').click(force=True);pg.locator('#txb').click(force=True);time.sleep(.3)
    pg.locator('[data-x=x_sea]').click(force=True);pg.locator('#tpg').click(force=True);time.sleep(.2);ok('hat',E("[hatNow(),tix()]")==['x_sea',t-3],E("[hatNow(),tix()]"));pg.locator('#tpg').click(force=True);time.sleep(.2);ok('hat off',E("hatNow()")!='x_sea' and E("tix()")==t-3)
    pg.locator('[data-x=t_snow]').click(force=True);pg.locator('#tpg').click(force=True);time.sleep(.2);ok('trail',E("SAVE.tkn.tr")=='t_snow' and E("tix()")==t-6 and E("wCol()===TRL.t_snow.c"))
    E("SAVE.tkn.own=['x_rain','t_rain'];SAVE.tkn.tr='t_rain';SAVE.hat='x_rain';tMig();0");ok('old colour swapped',E("[SAVE.tkn.own.join(),SAVE.tkn.tr,hatNow()]")==['x_mint,t_snow','t_snow','x_mint']);E("SAVE.hat=null;0")
    ok('back closes',E("tpBack()") and E("$('tp').hidden") and E("cur")=='tix');E("go('gear');0");time.sleep(.3);ok('gear ok',E("document.querySelectorAll('.ht_').length")==9)
    # ليلة الوحش الذهبي
    E("SAVE.tok+=3;go('menu',true);go('tix');BRDY=BRDY||-1;DSRD[0].add(1);DSRD[1].add(1);0");t=E("tix()");g=E("CF.ing.gem||0");pg.locator('[data-c=gold]').click(force=True);pg.locator('#txb').click(force=True);time.sleep(1);ok('gold starts',E("run.kind")=='gold' and E("tix()")==t-2 and E("SAVE.tkn.gn")==1,E("[run.kind,tix()]"));ok('no trials here',E("run.heat")==0)
    hp=E("B.max/(BHP[4]*D().hp)");ok('harder',abs(hp-1.35)<.01,hp);E("filmOff();FILM=null;P.inv=0;P.dw=0;P.arm=0;P.shield=0;P.rev=0;hurt(99999);0");time.sleep(1.6);ok('lost keeps night',E("[mode,SAVE.tkn.gn]")==['end',1]);ok('no ad here',E("$('ad').hidden"));ok('free again',E("$('again').textContent")=='أعد الليلة مجانًا');E("if(XO){XO=null;$('xo').hidden=true}0")
    pg.locator('#again').click(force=True);time.sleep(.8);ok('again free',E("[run.kind,tix()]")==['gold',t-2]);pets=E("SAVE.pets.length");w=E("SAVE.st.wins");i0=E("Object.values(CF.ing).reduce((a,b)=>a+b,0)")
    E("filmOff();FILM=null;finish(true);0");time.sleep(3.4);ok('won',E("[SAVE.tkn.gn,(CF.ing.gem||0)]")==[0,g+4],E("CF.ing"));ok('+12',E("Object.values(CF.ing).reduce((a,b)=>a+b,0)")>=i0+16);ok('no pet, no win count',E("SAVE.pets.length")==pets and E("SAVE.st.wins")==w);ok('line',"جواهر" in E("$('note').textContent"));E("if(XO){XO=null;$('xo').hidden=true}0");pg.locator('#again').click(force=True);time.sleep(.5);ok('to booth',E("cur")=='tix')
    # لا تذاكر
    E("CF.sp=spoons();tsel_='gold';tixUI();0");ok('earn label',E("$('txb').textContent")=='اربح تذاكر');pg.locator('#txb').click(force=True);time.sleep(.3);ok('to duel',E("cur")=='duel');ok('no debt',E("tPay(1)")==False and E("tix()")==0)
    # مائدة جديدة
    E("CF.done=[...Array(13).keys()];CF.op=11;CF.t=1;CF.end=1;SAVE.tok+=4;go('cafe');0");time.sleep(.4);pg.locator('[data-new]').click(force=True);time.sleep(.4);ok('new table',E("[seated(),chairs(),tix()]")==[0,2,4],E("[seated(),chairs(),tix()]"))
    # حفظ قديم من السحابة
    old=S(3);E("applySave("+json.dumps(json.dumps(old))+");0");ok('cloud old',E("[chairs(),seated(),CF.tv]")==[13 if False else E("Math.min(13,2+Math.min(11,spoons()))"),3,1],E("[chairs(),tix(),spoons()]"));ok('tkn reset',E("SAVE.tkn.own.length")==0)
    s=E("packSave()");E("SAVE.tok=99;CF.op=0;applySave("+json.dumps(s)+");0");a=json.loads(E("packSave()"));b0=json.loads(s);ok('cloud new roundtrip',a==b0,{k:(a.get(k),b0.get(k)) for k in set(a)|set(b0) if a.get(k)!=b0.get(k)})
    b.close()
bad=sorted(set(bad));print(n,'checks',len(bad),'bad',bad)
