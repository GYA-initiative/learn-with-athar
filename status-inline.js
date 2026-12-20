const CFG={URL:"https://jedjixrybyxhanaqokre.supabase.co",KEY:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZGppeHJ5Ynl4aGFuYXFva3JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MDI4NTYsImV4cCI6MjExMTI3ODg1Nn0.cDuijI1dkCsTh5ycPHUPCugEI1_4xQxCko-uhGBEVJs"};const $=i=>document.getElementById(i);
const ST={new:["","طلبك قيد المراجعة","وصل طلبك وهنراجعه ونرد عليك قريب.","new"],accepted:["","تم قبولك!","مبروك، تم قبولك في فريق أثر. هنتواصل معاك على رقم الهاتف اللي سجلته.","acc"],rejected:["","للأسف لم يتم قبول طلبك","شكرًا على اهتمامك بأثر.","rej"]};
$("lo").onclick=()=>{$("r").style.display="none";$("f").style.display="block";$("p").value=""};
$("f").onsubmit=async ev=>{ev.preventDefault();$("er").textContent="";$("b").disabled=true;
try{const r=await fetch(CFG.URL+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:CFG.KEY,"Content-Type":"application/json"},body:JSON.stringify({email:$("e").value.trim(),password:$("p").value})});const j=await r.json();
if(!r.ok||!j.access_token){$("er").textContent="الإيميل أو كلمة المرور غلط";return}
const q=await fetch(CFG.URL+"/rest/v1/applications?select=name,status&order=created_at.desc&limit=1",{headers:{apikey:CFG.KEY,Authorization:"Bearer "+j.access_token}});const a=await q.json();
if(!q.ok||!a.length){$("er").textContent="مفيش طلب مسجل بالإيميل ده";return}
const s=ST[a[0].status]||ST.new;$("r").className="c res "+s[3];$("ri").textContent=s[0];$("rt").textContent=(a[0].name?a[0].name+"، ":"")+s[1];$("rd").textContent=s[2];$("f").style.display="none";$("r").style.display="block"}
catch(e){$("er").textContent="حصل خطأ، جرّب تاني"}finally{$("b").disabled=false}};
/* Volunteer request lookup without an account: email + phone, status and date only. */
(function(){
 const $=i=>document.getElementById(i);
 const f=$("vf"); if(!f) return;
 const ST2={new:["طلبك قيد المراجعة","وصل طلب التطوع بتاعك وهنراجعه ونرد عليك قريب.","new"],
  accepted:["تم قبولك!","مبروك، تم قبول طلب التطوع بتاعك. هنتواصل معاك على رقم الهاتف اللي سجلته.","acc"],
  rejected:["للأسف لم يتم قبول طلبك","شكرًا على اهتمامك بالتطوع مع أثر.","rej"]};
 f.onsubmit=async ev=>{
  ev.preventDefault();
  const er=$("ver"), b=$("vb"); er.textContent="";
  const em=$("ve").value.trim(), ph=$("vp").value.replace(/[\s-]/g,"");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){er.textContent="اكتب بريد إلكتروني صحيح.";return}
  if(!/^\+?[0-9]{7,15}$/.test(ph)){er.textContent="اكتب رقم هاتف صحيح (٧ أرقام على الأقل).";return}
  b.disabled=true;
  try{
   const r=await fetch(CFG.URL+"/rest/v1/rpc/check_volunteer_request",{method:"POST",headers:{apikey:CFG.KEY,Authorization:"Bearer "+CFG.KEY,"Content-Type":"application/json"},body:JSON.stringify({p_email:em,p_phone:ph})});
   if(!r.ok){er.textContent="حصلت مشكلة، جرب تاني.";return}
   const j=await r.json().catch(()=>null);
   if(!j){er.textContent="مفيش طلب تطوع بالبريد والرقم دول. اتأكد إنك كتبتهم زي ما قدمت بيهم.";return}
   const st=ST2[j.status]||ST2.new;
   $("vr").className="res "+st[2];
   $("vrt").textContent=st[0];
   $("vrd").textContent=st[1]+(j.created_at?" — تاريخ التقديم: "+new Date(j.created_at).toLocaleDateString("ar-EG-u-nu-latn"):"");
   f.style.display="none"; $("vr").style.display="block";
  }catch(e){er.textContent="حصلت مشكلة، جرب تاني."}
  finally{b.disabled=false}
 };
 $("vlo").onclick=()=>{$("vr").style.display="none";f.style.display="block";$("ve").value="";$("vp").value=""};
})();
