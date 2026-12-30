/* إضافات نسخة أندرويد وحدها. لا تُحمَّل في نسخة المتصفح. تصل مع بقية ملفات اللعبة في التحديث الذاتي. */  /* 9 */
/* زر الرجوع في الهاتف: 1 تعني أن اللعبة تصرفت، و0 تعني إخفاء التطبيق */
window.appBack=()=>{
 if(window.adBack?.())return 1;if(window.tpBack?.())return 1;
 if(XO){($('xlt')||$('xcl')||$('xnx'))?.click();return 1}
 if(cur==='play'){pause();return 1}
 if(cur==='pause'){go('play',true);return 1}
 const b=[...document.querySelectorAll('#s-'+cur+' [data-back]')].find(e=>e.offsetParent!==null&&!e.disabled);
 if(b){b.click();return 1}
 return 0};

/* التحديث الذاتي: ينزل في الخلفية. على شاشة البداية يعمل فورًا، وفي القائمة يظهر زر، وإلا يعمل عند الفتح التالي. */
{const A=window.FutatApp;if(A){
 const st=document.createElement('style');st.textContent=`#upd{position:fixed;z-index:60;left:50%;top:calc(env(safe-area-inset-top,0px) + 10px);transform:translateX(-50%);display:flex;align-items:center;gap:10px;max-width:92vw;min-height:48px;padding:6px 8px 6px 18px;padding-inline:18px 8px;border:2px solid #ffc94d;border-radius:28px;background:linear-gradient(#5a2475,#34104a);color:#fff3dc;font:700 16px/1.2 'Baloo Bhaijaan 2',Tajawal,sans-serif;box-shadow:0 6px 18px #000a;white-space:nowrap;cursor:pointer}#upd[hidden]{display:none}#upd b{padding:7px 16px 4px;border-radius:20px;background:linear-gradient(#ffe27a,#f59a1c);color:#3a1048;font-weight:800}#ver{position:absolute;inset-inline:0;bottom:calc(env(safe-area-inset-bottom,0px) + 6px);text-align:center;font:500 13px/1 Tajawal,sans-serif;color:#e9d3f2b0;pointer-events:none}@media(orientation:landscape){#ver{inset-inline:16px;text-align:left}#upd{left:calc(env(safe-area-inset-left,0px) + 14px);transform:none!important}}@media(prefers-reduced-motion:no-preference){#upd:not([hidden]){animation:updin .35s ease-out}}@keyframes updin{from{opacity:0;transform:translate(-50%,-24px)}}`;document.head.append(st);
 const b=document.createElement('button');b.id='upd';b.hidden=true;document.body.append(b);
 const v=A.version(),name=n=>'1.0.'+n;
 const s=$('s-settings');if(s&&v){const d=document.createElement('div');d.id='ver';d.dir='rtl';d.textContent='الإصدار '+name(v);s.append(d)}
 let act=null,say=0;
 const run=()=>{try{save()}catch{}A.apply()};
 window.appUpdate=()=>{const r=A.ready();
  if(r){if(cur==='splash'&&!window.tapped){run();return}act=run;b.innerHTML='<span>تحديث جديد جاهز</span><b>شغّله</b>'}
  else if(A.old()){act=()=>A.get();b.innerHTML='<span>نسخة أحدث من التطبيق</span><b>نزّلها</b>'}};
 b.onclick=()=>{b.hidden=true;say=0;act&&act()};
 setInterval(()=>{const h=!((act||say>Date.now())&&cur==='menu');if(b.hidden!==h)b.hidden=h},400);
 /* وصلت اللعبة إلى هنا بلا خلل: نثبّت هذه النسخة، وإلا رجع التطبيق وحده إلى ما قبلها */
 setTimeout(()=>{if(window.futat)A.ok();if(A.ready()||A.old())appUpdate()},1500);
 try{const o=+localStorage.futatVer||0;localStorage.futatVer=v;if(o&&v>o){const w=setInterval(()=>{if(cur==='menu'){clearInterval(w);if(!act){b.innerHTML='<span style="padding-inline-end:10px">تم التحديث إلى '+name(v)+'</span>';say=Date.now()+4500}}},500)}}catch{}
}}
