/* خادم حسابات فُتات على Supabase. هذا المفتاح عام بطبيعته: لا يفتح إلا دوال server/001_accounts.sql */
window.FCLOUD=async(f,b)=>{
 const r=await fetch('https://znlgatlbnaaurlmfjcgf.supabase.co/rest/v1/rpc/futat_'+f,{method:'POST',cache:'no-store',headers:{apikey:'sb_publishable_plt_X09u2ONokp3lz9RumQ_tOEJQNlJ','Content-Type':'application/json'},body:JSON.stringify(b)});
 if(!r.ok)throw Error('off');return r.json()};
