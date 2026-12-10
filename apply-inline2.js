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