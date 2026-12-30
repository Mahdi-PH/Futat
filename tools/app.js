/* إضافات نسخة أندرويد وحدها. لا تُحمَّل في نسخة المتصفح. */
/* زر الرجوع في الهاتف: 1 تعني أن اللعبة تصرفت، و0 تعني إخفاء التطبيق */
window.appBack=()=>{
 if(cur==='play'){pause();return 1}
 if(cur==='pause'){go('play',true);return 1}
 const b=[...document.querySelectorAll('#s-'+cur+' [data-back]')].find(e=>e.offsetParent!==null&&!e.disabled);
 if(b){b.click();return 1}
 return 0};
