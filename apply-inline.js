const CFG={URL:"https://jedjixrybyxhanaqokre.supabase.co",KEY:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZGppeHJ5Ynl4aGFuYXFva3JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MDI4NTYsImV4cCI6MjExMTI3ODg1Nn0.cDuijI1dkCsTh5ycPHUPCugEI1_4xQxCko-uhGBEVJs"};const $=i=>document.getElementById(i);
$("f").onsubmit=async ev=>{ev.preventDefault();if($("h").value)return;$("er").textContent="";if(!/^\+?[0-9]{8,15}$/.test($("ph").value.replace(/[\s-]/g,""))){$("er").textContent="اكتب رقم هاتف صحيح (أرقام فقط).";return}$("b").disabled=true;
try{const r=await fetch(CFG.URL+"/auth/v1/signup",{method:"POST",headers:{apikey:CFG.KEY,"Content-Type":"application/json"},body:JSON.stringify({email:$("e").value.trim(),password:$("p").value,data:{name:$("n").value.trim(),age:String(parseInt($("a").value,10)),phone:$("ph").value.replace(/[\s-]/g,"")}})});const j=await r.json().catch(()=>({}));
if(!r.ok){const m=JSON.stringify(j).toLowerCase();$("er").textContent=m.includes("already")?"البريد ده مسجل قبل كده.":m.includes("password")?"كلمة المرور ضعيفة، استخدم 8 حروف أو أكثر.":"حصلت مشكلة، جرب تاني.";$("b").disabled=false;return}
$("p").value="";$("f").style.display="none";$("ok").style.display="block"}catch(e){$("er").textContent="حصلت مشكلة، جرب تاني.";$("b").disabled=false}};
let SIGNUP_EMAIL="";

$("vb").onclick=async()=>{const code=$("code").value.replace(/\D/g,"");$("ve").textContent="";if(code.length!==6){$("ve").textContent="اكتب الكود المكوّن من 6 أرقام.";return}$("vb").disabled=true;
try{const r=await fetch(CFG.URL+"/auth/v1/verify",{method:"POST",headers:{apikey:CFG.KEY,"Content-Type":"application/json"},body:JSON.stringify({type:"signup",email:SIGNUP_EMAIL,token:code})});const j=await r.json().catch(()=>({}));
if(!r.ok){const m=JSON.stringify(j).toLowerCase();$("ve").textContent=(m.includes("expired")||m.includes("invalid"))?"الكود غلط أو انتهت صلاحيته. جرب تاني أو اطلب كود جديد.":"حصلت مشكلة، جرب تاني.";$("vb").disabled=false;return}
$("cf").style.display="none";$("ok").style.display="block"}catch(e){$("ve").textContent="حصلت مشكلة، جرب تاني.";$("vb").disabled=false}};
$("rs").onclick=async ev=>{ev.preventDefault();$("ve").textContent="";$("ve").style.color="#6B6070";$("ve").textContent="بنجهز كود جديد...";
try{const r=await fetch(CFG.URL+"/auth/v1/resend",{method:"POST",headers:{apikey:CFG.KEY,"Content-Type":"application/json"},body:JSON.stringify({type:"signup",email:SIGNUP_EMAIL})});$("ve").style.color="#2B2030";$("ve").textContent=r.ok?"بعتنالك كود جديد على بريدك.":"مقدرناش نبعت كود دلوقتي، جرب بعد شوية."}catch(e){$("ve").style.color="#C0392B";$("ve").textContent="مقدرناش نبعت كود دلوقتي، جرب بعد شوية."}};
/* Public volunteer intake: no auth account, no members row. Writes one volunteer request into applications. */
(function(){
 try{
  var f=document.getElementById("f"); if(!f) return;
  var p=document.getElementById("p"); if(p){p.required=false;p.value="";}
  function intlPhone(v){
    var raw=String(v||"").trim();
    if(!raw) return "";
    var intl=(raw.charAt(0)==="+");
    var d=raw.replace(/[^0-9]/g,"");
    if(!d) return "";
    if(!intl&&d.slice(0,2)==="00"){d=d.slice(2);intl=true;}
    if(d.length<7||d.length>15) return "";
    if(/^([0-9])\1+$/.test(d)) return "";
    if(intl) return "+"+d;
    if(/^01[0-9]{9}$/.test(d)) return d;
    return "+"+d;
  }
  f.onsubmit=async function(ev){
    ev.preventDefault();
    var er=document.getElementById("er"), b=document.getElementById("b"), h=document.getElementById("h");
    if(h&&h.value) return;
    er.textContent="";
    var nm=(document.getElementById("n").value||"").trim();
    if(nm.length<2){er.textContent="اكتب اسمك.";return}
    var ag=parseInt(document.getElementById("a").value,10);
    if(!(ag>=5&&ag<=100)){er.textContent="اكتب سن صحيح.";return}
    var rawPhone=(document.getElementById("ph").value||"");
    if(!rawPhone.trim()){er.textContent="رقم الهاتف مطلوب، هتستخدمه في متابعة طلبك.";return}
    var ph=intlPhone(rawPhone);
    if(!ph){er.textContent="اكتب رقم هاتف صحيح (٧ أرقام على الأقل)، وينفع بكود الدولة زي +966501234567.";return}
    var em=(document.getElementById("e").value||"").trim();
    if(!em){er.textContent="البريد الإلكتروني مطلوب، هتستخدمه في متابعة طلبك.";return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){er.textContent="اكتب بريد إلكتروني صحيح.";return}
    b.disabled=true;
    try{
      var r=await fetch(CFG.URL+"/rest/v1/rpc/submit_volunteer_request",{method:"POST",headers:{apikey:CFG.KEY,Authorization:"Bearer "+CFG.KEY,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({p_name:nm,p_email:em,p_age:ag,p_phone:ph})});
      if(!r.ok){
        var m="";
        try{var j=await r.json(); m=(j&&j.message)||"";}catch(e2){}
        if(m.indexOf("invalid phone")>=0) er.textContent="اكتب رقم هاتف صحيح (٧ أرقام على الأقل)، وينفع بكود الدولة زي +966501234567.";
        else if(m.indexOf("phone required")>=0) er.textContent="رقم الهاتف مطلوب، هتستخدمه في متابعة طلبك.";
        else if(m.indexOf("invalid email")>=0) er.textContent="اكتب بريد إلكتروني صحيح.";
        else if(m.indexOf("email required")>=0) er.textContent="البريد الإلكتروني مطلوب، هتستخدمه في متابعة طلبك.";
        else if(m.indexOf("too many submissions")>=0) er.textContent="قدمت طلبات كتير بنفس البريد، جرب تاني بعد شوية.";
        else if(m.indexOf("request already exists")>=0) er.textContent="في طلب تطوع مسجل بالإيميل ده برقم تليفون مختلف. استخدم نفس رقم التليفون اللي قدمت بيه، أو ابعتلنا من صفحة تواصل معنا لو رقمك اتغير.";
        else er.textContent="حصلت مشكلة، جرب تاني.";
        b.disabled=false;return;
      }
      f.style.display="none";
      var ok=document.getElementById("ok"); if(ok) ok.style.display="block";
    }catch(e){er.textContent="حصلت مشكلة، جرب تاني.";b.disabled=false}
  };
 }catch(e){}
})();
