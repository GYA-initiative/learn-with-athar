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