(function(){const $=i=>document.getElementById(i);
const ST={new:["طلبك قيد المراجعة","وصل طلبك وهنراجعه ونرد عليك قريب.","new"],accepted:["تم قبولك!","مبروك، تم قبولك في فريق أثر. هنتواصل معاك على رقم الهاتف اللي سجلته.","acc"],rejected:["للأسف لم يتم قبول طلبك","شكرًا على اهتمامك بأثر.","rej"]};
$("tlo").onclick=()=>{$("tr").style.display="none";$("tf").style.display="block";$("tp").value=""};
$("tf").onsubmit=async ev=>{ev.preventDefault();$("ter").textContent="";$("tb").disabled=true;
try{const r=await fetch(CFG.URL+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:CFG.KEY,"Content-Type":"application/json"},body:JSON.stringify({email:$("te").value.trim(),password:$("tp").value})});const j=await r.json();
if(!r.ok||!j.access_token){$("ter").textContent="الإيميل أو كلمة المرور غلط";return}
const q=await fetch(CFG.URL+"/rest/v1/applications?select=name,status&order=created_at.desc&limit=1",{headers:{apikey:CFG.KEY,Authorization:"Bearer "+j.access_token}});const a=await q.json();
if(!q.ok||!a.length){$("ter").textContent="مفيش طلب مسجل بالإيميل ده";return}
const st=ST[a[0].status]||ST.new;$("tr").className="res "+st[2];$("trt").textContent=(a[0].name?a[0].name+"، ":"")+st[0];$("trd").textContent=st[1];$("tf").style.display="none";$("tr").style.display="block"}
catch(e){$("ter").textContent="حصل خطأ، جرّب تاني"}finally{$("tb").disabled=false}};})();
/* Volunteer request lookup without an account: email + phone, status and date only. */
(function(){
 const $=i=>document.getElementById(i);
 const f=$("vf"); if(!f) return;
 const ST2={new:["طلبك قيد المراجعة","وصل طلب التطوع بتاعك وهنراجعه ونرد عليك قريب.","new"],
  accepted:["تم قبولك!","مبروك، تم قبول طلب التطوع بتاعك. هنتواصل معاك على رقم الهاتف اللي سجلته.","acc"],
  rejected:["للأسف لم يتم قبول طلبك","شكرًا على اهتمامك بالتطوع مع أثر.","rej"]};
 f.onsubmit=async ev=>{
  ev.preventDefault();
  const er=$("ver"), b=$("vb2"); er.textContent="";
  const em=$("ve2").value.trim(), ph=$("vp").value.replace(/[\s-]/g,"");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){er.textContent="اكتب بريد إلكتروني صحيح.";return}
  if(!/^\+?[0-9]{8,15}$/.test(ph)){er.textContent="اكتب رقم هاتف صحيح (أرقام فقط).";return}
  b.disabled=true;
  try{
   const r=await fetch(CFG.URL+"/rest/v1/rpc/check_volunteer_request",{method:"POST",headers:{apikey:CFG.KEY,Authorization:"Bearer "+CFG.KEY,"Content-Type":"application/json"},body:JSON.stringify({p_email:em,p_phone:ph})});
   if(!r.ok){er.textContent="حصلت مشكلة، جرب تاني.";return}
   const j=await r.json().catch(()=>null);
   if(!j){er.textContent="مفيش طلب تطوع بالبريد والرقم دول. اتأكد إنك كتبتهم زي ما قدمت بيهم.";return}
   const st=ST2[j.status]||ST2.new;
   $("vr").className="res "+st[2];
   $("vrt").textContent=st[0];
   $("vrd").textContent=st[1]+(j.created_at?" — تاريخ التقديم: "+new Date(j.created_at).toLocaleDateString("ar-EG"):"");
   f.style.display="none"; $("vr").style.display="block";
  }catch(e){er.textContent="حصلت مشكلة، جرب تاني."}
  finally{b.disabled=false}
 };
 $("vlo").onclick=()=>{$("vr").style.display="none";f.style.display="block";$("ve2").value="";$("vp").value=""};
})();
