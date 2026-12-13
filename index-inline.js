
const CERT={g:["شهادة مجانية","#1F8A5B"],b:["مجاني بشروط","#2F6FDE"],y:["الشهادة مدفوعة","#B7810A"],n:["بدون شهادة","#6B7186"],u:["تحقق من الشهادة","#8A6BB0"]};
const LANG={ar:"عربي",en:"إنجليزي"};
var bidi=s=>String(s==null?"":s).replace(/[\x20-\x7E\u00A0-\u024F]+/g,function(m){var c=m.trim();return /[A-Za-z]/.test(c)?m.replace(c,"\u2066"+c+"\u2069"):m;});
const $=i=>document.getElementById(i);
const nf=n=>{try{return Number(n).toLocaleString('ar-EG')}catch(e){return String(n)}};
window.RVIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");RVIO.unobserve(e.target)}}),{rootMargin:"0px 0px -30px 0px",threshold:.05}):null;
window.MOREIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))renderBatch()},{rootMargin:"700px 0px"}):null;
/* Course-list corrections applied at render time: rows that are not courses are dropped, and four mis-titled rows are corrected. Every count is computed after this. */
const CX=new Set(["https://learn.saylor.org/",
"https://alison.com/",
"https://ocw.mit.edu/",
"https://oyc.yale.edu/",
"https://www.edraak.org/",
"https://doroob.sa/",
"https://www.rwaq.org/",
"https://www.maharatech.gov.eg/",
"https://www.life-global.org/",
"https://skillshop.withgoogle.com/",
"https://skillbuilder.aws/",
"https://training.fortinet.com/",
"https://learn.mongodb.com/",
"https://skills.github.com/",
"https://academy.hackthebox.com/",
"https://openwho.org/",
"https://unccelearn.org/",
"https://edu.gcfglobal.org/en/",
"https://www.investor.gov/",
"https://chem.libretexts.org/",
"https://www.openculture.com/freelanguagelessons",
"https://www.facebook.com/business/learn",
"https://www.edx.org/learn/architecture/tokyo-institute-of-technology-modern-japanese-architecture-from-meiji-restoration-to-today",
"https://www.edx.org/learn/5g/the-linux-foundation-open-source-and-the-5g-transition",
"https://www.edx.org/learn/medicine/doane-university-lifestyle-medicine-treatments-of-chronic-disease-part-2",
"https://www.edx.org/learn/java/red-hat-fundamentals-of-java-ee-development",
"https://www.edx.org/learn/linux/red-hat-fundamentals-of-red-hat-enterprise-linux",
"https://www.coursera.org/learn/benefits-administration",
"https://www.coursera.org/learn/business-ethics-and-social-responsibility",
"https://www.coursera.org/learn/consumer-behavior-and-b2b-marketing",
"https://www.coursera.org/learn/marketing-channels-supply-chains-retailing-and-wholesaling",
"https://www.coursera.org/learn/product-development-and-services-marketing",
"https://www.coursera.org/learn/introduction-to-essays",
"https://www.coursera.org/learn/paragraphs",
"https://www.coursera.org/learn/research-sources",
"https://www.coursera.org/learn/critical-thinking-skills-eci",
"https://www.coursera.org/learn/research-question-and-proposal",
"https://www.coursera.org/learn/reading-and-writing-about-literature",
"https://www.coursera.org/learn/research-writing-foundations",
"https://www.coursera.org/learn/clarity-and-style-in-writing",
"https://www.coursera.org/learn/population-and-community-ecology",
"https://www.coursera.org/learn/cellular-reproduction",
"https://picoctf.org/"]);
const CO={"https://learn.microsoft.com/en-us/training/paths/viva-glint-360-feedback program/": ["Learn about the Microsoft Viva Glint 360 feedback program", "https://learn.microsoft.com/en-us/training/paths/viva-glint-360-feedback%20program/"], "https://www.edx.org/learn/architecture/tokyo-institute-of-technology-japanese-architecture-and-structural-design": ["Japanese Architecture and Structural Design", "https://www.edx.org/learn/architecture/institute-of-science-tokyo-japanese-architecture-and-structural-design-2"], "https://www.edx.org/learn/science/tokyo-institute-of-technology-science-engineering-ai-data-ethics-ke-xue-ji-shu-ailun-li": ["Science, Engineering, AI & Data Ethics", "https://www.edx.org/learn/engineering/institute-of-science-tokyo-science-engineering-ai-data-ethics-ke-xue-ji-shu-ailun-li"], "https://www.edx.org/learn/law/tokyo-institute-of-technology-basic-japanese-civil-law-2": ["Basic Japanese Civil Law 2", "https://www.edx.org/learn/law/institute-of-science-tokyo-basic-japanese-civil-law-2-2"], "https://www.edx.org/learn/law/tokyo-institute-of-technology-basic-japanese-civil-law": ["Basic Japanese Civil Law", "https://www.edx.org/learn/law/institute-of-science-tokyo-basic-japanese-civil-law-3"]};
const HOSTALIAS={'ar.khanacademy.org':'www.khanacademy.org','www.coursera.org':'coursera.org'};var NOFAV={};NOFAV['allendowney.github.io']=1;NOFAV['course.fast.ai']=1;NOFAV['doroob.sa']=1;NOFAV['gchq.github.io']=1;NOFAV['java-programming.mooc.fi']=1;NOFAV['karpathy.ai']=1;NOFAV['lms.doroob.sa']=1;NOFAV['mml-book.github.io']=1;NOFAV['p.ost2.fyi']=1;NOFAV['programming-23.mooc.fi']=1;NOFAV['www.nand2tetris.org']=1;

/* provider logos: the provider's own favicon, then its favicon.ico, then the letter */
function logoSrc(h,st){var m=MARKDATA[h];if(m)return m;var a=HOSTALIAS[h]||h;
 return st===2?('https://'+a+'/favicon.ico'):('https://www.google.com/s2/favicons?domain='+encodeURIComponent(a)+'&sz=64')}
window.LGOERR=function(img){var p=img.parentNode,s=+img.getAttribute('data-s')||0,h=img.getAttribute('data-h')||'',a=HOSTALIAS[h]||h;
 if(s<2){img.setAttribute('data-s','2');img.src='https://'+a+'/favicon.ico';return}
 p.innerHTML='';p.textContent=p.getAttribute('data-l')||'?'};
function LOGOIMG(h,letter,size){if(!h)return letter;var a=HOSTALIAS[h]||h,st=MARKDATA[h]?3:(NOFAV[a]?2:1);
 return '<img data-h="'+h+'" data-s="'+st+'" src="'+logoSrc(h,st)+'" width="'+size+'" height="'+size+'" alt="" loading="lazy" decoding="async" style="object-fit:contain" onerror="LGOERR(this)">'}

const MARKDATA={};if(window.MARKS)Object.assign(MARKDATA,window.MARKS);
const DEAD=new Set(["https://www.edx.org/learn/java/red-hat-fundamentals-of-java-ee-development", "https://www.edx.org/learn/linux/red-hat-fundamentals-of-red-hat-enterprise-linux", "https://www.coursera.org/learn/benefits-administration", "https://www.coursera.org/learn/business-ethics-and-social-responsibility", "https://www.coursera.org/learn/consumer-behavior-and-b2b-marketing", "https://www.coursera.org/learn/marketing-channels-supply-chains-retailing-and-wholesaling", "https://www.coursera.org/learn/product-development-and-services-marketing", "https://www.coursera.org/learn/introduction-to-essays", "https://www.coursera.org/learn/paragraphs", "https://www.coursera.org/learn/research-sources", "https://www.coursera.org/learn/critical-thinking-skills-eci", "https://www.coursera.org/learn/research-question-and-proposal", "https://www.coursera.org/learn/reading-and-writing-about-literature", "https://www.coursera.org/learn/research-writing-foundations", "https://www.coursera.org/learn/clarity-and-style-in-writing", "https://www.coursera.org/learn/population-and-community-ecology", "https://www.coursera.org/learn/cellular-reproduction"]);
const CD=(function(){var a=[],i,x,o;for(i=0;i<C.length;i++){x=C[i];if(CX.has(x[3]))continue;o=CO[x[3]];if(o){x=x.slice();x[1]=o[0];x[3]=o[1]}a.push(x)}return a})();
const S={f:"",c:"",q:"",l:""};
const fields=[...new Set(CD.map(x=>x[0]))];
let cur=[],shown=0;const BATCH=48;
function chips(){
 const cc=(k)=>{const m={};for(const x of CD){if((k!=="f"&&S.f&&x[0]!==S.f)||(k!=="c"&&S.c&&x[5]!==S.c)||(k!=="l"&&S.l&&x[4]!==S.l))continue;const v=k==="f"?x[0]:k==="c"?x[5]:x[4];m[v]=(m[v]||0)+1;m[""]=(m[""]||0)+1}return m};
 const mf=cc("f"),mc=cc("c"),ml=cc("l");
 const bt=(a,on,txt,k,g)=>'<button class="chip '+(g||"")+(on?"on":"")+'" '+a+(k===0&&!on?' disabled style="opacity:.4;cursor:not-allowed"':'')+'>'+txt+' <small>'+nf(k)+'</small></button>';
 $("fields").innerHTML=[["","الكل"]].concat(fields.map(f=>[f,f])).map(([v,t])=>bt('data-f="'+v+'"',S.f===v,t,mf[v]||0)).join("");
 $("langs").innerHTML=[["ar","عربي"],["en","إنجليزي"]].map(([k,t])=>bt('data-l="'+k+'"',S.l===k,t,ml[k]||0)).join("");
 $("certs").innerHTML=["g","b","y","n","u"].map(k=>[k,CERT[k][0]]).map(([k,t])=>bt('data-c="'+k+'"',S.c===k,t,mc[k]||0)).join("");
 if(window._chipsAnim){["fields","certs","langs"].forEach(id=>$(id).classList.remove("play"))}
 else{window._chipsAnim=1;["fields","certs","langs"].forEach(id=>$(id).classList.add("play"));[...$("fgrid").querySelectorAll(".chip")].forEach((c,i)=>c.style.setProperty("--i",i))}}
function srcLine(u){try{var a=new URL(u);var h=a.hostname.replace(/^www\./,''),pt=a.pathname.replace(/\/$/,'');var p=h+pt;if(p.length>46){var seg=pt.split('/').filter(Boolean);p=h+'/…/'+(seg[seg.length-1]||'')}if(p.length>58)p=p.slice(0,57)+'…';p=p.replace(/&/g,'&amp;').replace(/</g,'&lt;');return '<div class="src" dir="ltr">'+p+'</div>'}catch(e){return ''}}
function cardHTML(x,i){
 return '<article class="card rv" style="--d:'+(i%10)+'" data-i="'+i+'"><div class="top"><span class="logo" data-l="'+(x[2][0]||'?')+'">'+LOGOIMG(x[6],x[2][0]||'?',28)+'</span><span class="pl">'+bidi(x[2])+'</span></div><h3>'+bidi(x[1])+'</h3>'+srcLine(x[3])+(DEAD.has(x[3])?'<div class="src" dir="rtl" style="color:#b3261e">الرابط الرسمي مش شغال حاليًا</div>':'')+'<div class="meta"><span class="tag cert" style="background:'+CERT[x[5]][1]+'">'+CERT[x[5]][0]+'</span><span class="tag">'+LANG[x[4]]+'</span><span class="tag">'+x[0]+'</span></div><div class="act"><a class="btn" href="'+x[3]+'" target="_blank" rel="noopener">التسجيل المباشر</a><button type="button" class="btn ghost" data-d="'+i+'">التفاصيل</button></div></article>';}
function fixLogos(){document.querySelectorAll(".logo img").forEach(i=>{if(i.dataset.done)return;i.dataset.done=1;const bad=()=>{i.parentNode.textContent=i.parentNode.dataset.l};i.onerror=bad;i.onload=()=>{if(i.naturalWidth<=16)bad()}})}
function reveal(){const cs=[...document.querySelectorAll("#out .card:not(.in)")];if(window.RVIO){cs.forEach(c=>RVIO.observe(c))}else{cs.forEach(c=>c.classList.add("in"))}}
function renderBatch(){
 const end=Math.min(shown+BATCH,cur.length);
 if(end<=shown)return;
 let h="";
 for(let i=shown;i<end;i++)h+=cardHTML(cur[i],i);
 $("out").insertAdjacentHTML("beforeend",h);
 shown=end;fixLogos();reveal();}
function list(){
 const q=S.q.trim().toLowerCase();
const CERT={g:["شهادة مجانية","#1F8A5B"],b:["مجاني بشروط","#2F6FDE"],y:["الشهادة مدفوعة","#B7810A"],n:["بدون شهادة","#6B7186"],u:["تحقق من الشهادة","#8A6BB0"]};
const LANG={ar:"عربي",en:"إنجليزي"};
var bidi=s=>String(s==null?"":s).replace(/[\x20-\x7E\u00A0-\u024F]+/g,function(m){var c=m.trim();return /[A-Za-z]/.test(c)?m.replace(c,"\u2066"+c+"\u2069"):m;});
const $=i=>document.getElementById(i);
const nf=n=>{try{return Number(n).toLocaleString('ar-EG')}catch(e){return String(n)}};
window.RVIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");RVIO.unobserve(e.target)}}),{rootMargin:"0px 0px -30px 0px",threshold:.05}):null;
window.MOREIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))renderBatch()},{rootMargin:"700px 0px"}):null;
/* Course-list corrections applied at render time: rows that are not courses are dropped, and four mis-titled rows are corrected. Every count is computed after this. */
const CX=new Set(["https://learn.saylor.org/",
"https://alison.com/",
"https://ocw.mit.edu/",
"https://oyc.yale.edu/",
"https://www.edraak.org/",
"https://doroob.sa/",
"https://www.rwaq.org/",
"https://www.maharatech.gov.eg/",
"https://www.life-global.org/",
"https://skillshop.withgoogle.com/",
"https://skillbuilder.aws/",
"https://training.fortinet.com/",
"https://learn.mongodb.com/",
"https://skills.github.com/",
"https://academy.hackthebox.com/",
"https://openwho.org/",
"https://unccelearn.org/",
"https://edu.gcfglobal.org/en/",
"https://www.investor.gov/",
"https://chem.libretexts.org/",
"https://www.openculture.com/freelanguagelessons",
"https://www.facebook.com/business/learn",
"https://www.edx.org/learn/architecture/tokyo-institute-of-technology-modern-japanese-architecture-from-meiji-restoration-to-today",
"https://www.edx.org/learn/5g/the-linux-foundation-open-source-and-the-5g-transition",
"https://www.edx.org/learn/medicine/doane-university-lifestyle-medicine-treatments-of-chronic-disease-part-2",
"https://www.edx.org/learn/java/red-hat-fundamentals-of-java-ee-development",
"https://www.edx.org/learn/linux/red-hat-fundamentals-of-red-hat-enterprise-linux",
"https://www.coursera.org/learn/benefits-administration",
"https://www.coursera.org/learn/business-ethics-and-social-responsibility",
"https://www.coursera.org/learn/consumer-behavior-and-b2b-marketing",
"https://www.coursera.org/learn/marketing-channels-supply-chains-retailing-and-wholesaling",
"https://www.coursera.org/learn/product-development-and-services-marketing",
"https://www.coursera.org/learn/introduction-to-essays",
"https://www.coursera.org/learn/paragraphs",
"https://www.coursera.org/learn/research-sources",
"https://www.coursera.org/learn/critical-thinking-skills-eci",
"https://www.coursera.org/learn/research-question-and-proposal",
"https://www.coursera.org/learn/reading-and-writing-about-literature",
"https://www.coursera.org/learn/research-writing-foundations",
"https://www.coursera.org/learn/clarity-and-style-in-writing",
"https://www.coursera.org/learn/population-and-community-ecology",
"https://www.coursera.org/learn/cellular-reproduction",
"https://picoctf.org/"]);
const CO={"https://learn.microsoft.com/en-us/training/paths/viva-glint-360-feedback program/": ["Learn about the Microsoft Viva Glint 360 feedback program", "https://learn.microsoft.com/en-us/training/paths/viva-glint-360-feedback%20program/"], "https://www.edx.org/learn/architecture/tokyo-institute-of-technology-japanese-architecture-and-structural-design": ["Japanese Architecture and Structural Design", "https://www.edx.org/learn/architecture/institute-of-science-tokyo-japanese-architecture-and-structural-design-2"], "https://www.edx.org/learn/science/tokyo-institute-of-technology-science-engineering-ai-data-ethics-ke-xue-ji-shu-ailun-li": ["Science, Engineering, AI & Data Ethics", "https://www.edx.org/learn/engineering/institute-of-science-tokyo-science-engineering-ai-data-ethics-ke-xue-ji-shu-ailun-li"], "https://www.edx.org/learn/law/tokyo-institute-of-technology-basic-japanese-civil-law-2": ["Basic Japanese Civil Law 2", "https://www.edx.org/learn/law/institute-of-science-tokyo-basic-japanese-civil-law-2-2"], "https://www.edx.org/learn/law/tokyo-institute-of-technology-basic-japanese-civil-law": ["Basic Japanese Civil Law", "https://www.edx.org/learn/law/institute-of-science-tokyo-basic-japanese-civil-law-3"]};
const HOSTALIAS={'ar.khanacademy.org':'www.khanacademy.org','www.coursera.org':'coursera.org'};var NOICO={};NOICO['p.ost2.fyi']=1;NOICO['www.nand2tetris.org']=1;
var NOFAV={};NOFAV['allendowney.github.io']=1;NOFAV['course.fast.ai']=1;NOFAV['doroob.sa']=1;NOFAV['gchq.github.io']=1;NOFAV['java-programming.mooc.fi']=1;NOFAV['karpathy.ai']=1;NOFAV['lms.doroob.sa']=1;NOFAV['mml-book.github.io']=1;NOFAV['programming-23.mooc.fi']=1;

/* provider logos: the provider's own favicon, then its favicon.ico; a provider with no logo at all is not listed */
function LOGOHOST(x){var h=x&&x[6];return h?(HOSTALIAS[h]||h):''}
function LOGOOK(x){var a=LOGOHOST(x);return !!a&&!NOFAV[a]}
function logoSrc(h,st){var m=MARKDATA[h];if(m)return m;var a=HOSTALIAS[h]||h;
 return st===2?('https://'+a+'/favicon.ico'):('https://www.google.com/s2/favicons?domain='+encodeURIComponent(a)+'&sz=64')}
window.LGOERR=function(img){var p=img.parentNode,s=+img.getAttribute('data-s')||0,h=img.getAttribute('data-h')||'',a=HOSTALIAS[h]||h;
 if(s<2){img.setAttribute('data-s','2');img.src='https://'+a+'/favicon.ico';return}
 p.innerHTML='';p.textContent=p.getAttribute('data-l')||'?'};
function LOGOIMG(h,letter,size){if(!h)return letter;var a=HOSTALIAS[h]||h,st=MARKDATA[h]?3:(NOICO[a]?2:1);
 return '<img data-h="'+h+'" data-s="'+st+'" src="'+logoSrc(h,st)+'" width="'+size+'" height="'+size+'" alt="" loading="lazy" decoding="async" style="object-fit:contain" onerror="LGOERR(this)">'}

const MARKDATA={};if(window.MARKS)Object.assign(MARKDATA,window.MARKS);
const DEAD=new Set(["https://www.edx.org/learn/java/red-hat-fundamentals-of-java-ee-development", "https://www.edx.org/learn/linux/red-hat-fundamentals-of-red-hat-enterprise-linux", "https://www.coursera.org/learn/benefits-administration", "https://www.coursera.org/learn/business-ethics-and-social-responsibility", "https://www.coursera.org/learn/consumer-behavior-and-b2b-marketing", "https://www.coursera.org/learn/marketing-channels-supply-chains-retailing-and-wholesaling", "https://www.coursera.org/learn/product-development-and-services-marketing", "https://www.coursera.org/learn/introduction-to-essays", "https://www.coursera.org/learn/paragraphs", "https://www.coursera.org/learn/research-sources", "https://www.coursera.org/learn/critical-thinking-skills-eci", "https://www.coursera.org/learn/research-question-and-proposal", "https://www.coursera.org/learn/reading-and-writing-about-literature", "https://www.coursera.org/learn/research-writing-foundations", "https://www.coursera.org/learn/clarity-and-style-in-writing", "https://www.coursera.org/learn/population-and-community-ecology", "https://www.coursera.org/learn/cellular-reproduction"]);
const CD=(function(){var a=[],i,x,o;for(i=0;i<C.length;i++){x=C[i];if(CX.has(x[3]))continue;o=CO[x[3]];if(o){x=x.slice();x[1]=o[0];x[3]=o[1]}a.push(x)}return a})();
const S={f:"",c:"",q:"",l:""};
const fields=[...new Set(CD.map(x=>x[0]))];
let cur=[],shown=0;const BATCH=48;
function chips(){
 const cc=(k)=>{const m={};for(const x of CD){if(!LOGOOK(x))continue;if((k!=="f"&&S.f&&x[0]!==S.f)||(k!=="c"&&S.c&&x[5]!==S.c)||(k!=="l"&&S.l&&x[4]!==S.l))continue;const v=k==="f"?x[0]:k==="c"?x[5]:x[4];m[v]=(m[v]||0)+1;m[""]=(m[""]||0)+1}return m};
 const mf=cc("f"),mc=cc("c"),ml=cc("l");
 const bt=(a,on,txt,k,g)=>'<button class="chip '+(g||"")+(on?"on":"")+'" '+a+(k===0&&!on?' disabled style="opacity:.4;cursor:not-allowed"':'')+'>'+txt+' <small>'+nf(k)+'</small></button>';
 $("fields").innerHTML=[["","الكل"]].concat(fields.map(f=>[f,f])).map(([v,t])=>bt('data-f="'+v+'"',S.f===v,t,mf[v]||0)).join("");
 $("langs").innerHTML=[["ar","عربي"],["en","إنجليزي"]].map(([k,t])=>bt('data-l="'+k+'"',S.l===k,t,ml[k]||0)).join("");
 $("certs").innerHTML=["g","b","y","n","u"].map(k=>[k,CERT[k][0]]).map(([k,t])=>bt('data-c="'+k+'"',S.c===k,t,mc[k]||0)).join("");
 if(window._chipsAnim){["fields","certs","langs"].forEach(id=>$(id).classList.remove("play"))}
 else{window._chipsAnim=1;["fields","certs","langs"].forEach(id=>$(id).classList.add("play"));[...$("fgrid").querySelectorAll(".chip")].forEach((c,i)=>c.style.setProperty("--i",i))}}
function srcLine(u){try{var a=new URL(u);var h=a.hostname.replace(/^www\./,''),pt=a.pathname.replace(/\/$/,'');var p=h+pt;if(p.length>46){var seg=pt.split('/').filter(Boolean);p=h+'/…/'+(seg[seg.length-1]||'')}if(p.length>58)p=p.slice(0,57)+'…';p=p.replace(/&/g,'&amp;').replace(/</g,'&lt;');return '<div class="src" dir="ltr">'+p+'</div>'}catch(e){return ''}}
function cardHTML(x,i){
 return '<article class="card rv" style="--d:'+(i%10)+'" data-i="'+i+'"><div class="top"><span class="logo" data-l="'+(x[2][0]||'?')+'">'+LOGOIMG(x[6],x[2][0]||'?',28)+'</span><span class="pl">'+bidi(x[2])+'</span></div><h3>'+bidi(x[1])+'</h3>'+srcLine(x[3])+(DEAD.has(x[3])?'<div class="src" dir="rtl" style="color:#b3261e">الرابط الرسمي مش شغال حاليًا</div>':'')+'<div class="meta"><span class="tag cert" style="background:'+CERT[x[5]][1]+'">'+CERT[x[5]][0]+'</span><span class="tag">'+LANG[x[4]]+'</span><span class="tag">'+x[0]+'</span></div><div class="act"><a class="btn" href="'+x[3]+'" target="_blank" rel="noopener">التسجيل المباشر</a><button type="button" class="btn ghost" data-d="'+i+'">التفاصيل</button></div></article>';}
function reveal(){const cs=[...document.querySelectorAll("#out .card:not(.in)")];if(window.RVIO){cs.forEach(c=>RVIO.observe(c))}else{cs.forEach(c=>c.classList.add("in"))}}
function renderBatch(){
 const end=Math.min(shown+BATCH,cur.length);
 if(end<=shown)return;
 let h="";
 for(let i=shown;i<end;i++)h+=cardHTML(cur[i],i);
 $("out").insertAdjacentHTML("beforeend",h);
 shown=end;reveal();}
function list(){
 const q=S.q.trim().toLowerCase();
 cur=CD.filter(x=>LOGOOK(x)&&(!S.f||x[0]===S.f)&&(!S.c||x[5]===S.c)&&(!S.l||x[4]===S.l)&&(!q||(x[8]||(x[8]=(x[1]+" "+x[2]+" "+x[0]+" "+LANG[x[4]]).toLowerCase())).includes(q)));
 $("cnt").textContent=nf(cur.length)+" كورس";
 shown=0;$("out").innerHTML="";
 if(!cur.length){$("out").innerHTML='<div style="grid-column:1/-1;text-align:center;padding:24px"><p>مفيش نتائج بالفلاتر دي.</p><button id="rst" class="chip">مسح الفلاتر والبحث</button></div>';return}
 if(window.MOREIO){renderBatch()}else{while(shown<cur.length)renderBatch()}}
function openD(i){
 const x=cur[i];if(!x)return;
 $("mt").textContent=bidi(x[1]);
 var _mk='<span class="ologo" data-l="'+(x[2][0]||'?')+'" style="width:46px;height:46px;border-radius:12px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;overflow:hidden;font-weight:800;color:var(--brand);flex:0 0 46px">'+LOGOIMG(x[6],x[2][0]||'?',34)+'</span>';
 $("mb").innerHTML='<div style="display:flex;align-items:center;gap:10px;margin:2px 0 14px">'+_mk+'<span style="font-weight:700;color:var(--brand);font-size:14px;line-height:1.4">'+bidi(x[2])+'</span></div><div class="mrow"><b>المنصة</b><span>'+bidi(x[2])+'</span></div><div class="mrow"><b>المجال</b><span>'+x[0]+'</span></div><div class="mrow"><b>اللغة</b><span>'+LANG[x[4]]+'</span></div><div class="mrow"><b>الشهادة</b><span class="tag cert" style="background:'+CERT[x[5]][1]+'">'+CERT[x[5]][0]+'</span></div><div class="mrow"><b>الرابط الرسمي</b><span style="direction:ltr;font-size:13px">'+x[6]+'</span></div><p class="mnote">المستوى والمدة وباقي التفاصيل متاحة على الصفحة الرسمية للكورس.</p><a class="btn" style="margin-top:14px" href="'+x[3]+'" target="_blank" rel="noopener">التسجيل في الكورس ←</a>';
 $("mv").classList.add("on");document.body.style.overflow="hidden";
 getDet().then(D=>{const d=D&&D[x[3]];if(!d||$("mt").textContent!==x[1])return;const E=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const dur=t=>{const m=/^(\d+) min$/.exec(t||"");if(!m)return t||"";const n=+m[1],h=Math.floor(n/60),r=n%60;return (h?h+" ساعة":"")+(h&&r?" و ":"")+(r?r+" دقيقة":"")};
  const LV={beginner:"مبتدئ",intermediate:"متوسط",advanced:"متقدم"};
  let h='<p class="mdesc" dir="auto">'+E(d.d)+'</p>';
  const row=(k,v)=>v?'<div class="mrow"><b>'+k+'</b><span dir="auto">'+E(v)+'</span></div>':"";
  const mb=$("mb"),first=mb.querySelector(".mrow");
  const extra=row("الجهة المقدمة",d.p)+row("المدة",dur(d.t))+row("المستوى",d.l?d.l.split(", ").map(v=>LV[v]||v).join("، "):"")+(d.k?row("النوع",d.k==="path"?"مسار تعليمي ("+d.n+" وحدات)":"وحدة تعليمية"):"");
  const n=mb.querySelector(".mnote");if(n)n.insertAdjacentHTML("beforebegin",h+extra);}); }
let _det;function getDet(){return _det||(_det=fetch("details.json?v=1").then(r=>r.json()).catch(()=>null))}
function closeD(){$("mv").classList.remove("on");document.body.style.overflow="";}
document.addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;if("f" in b.dataset){S.f=b.dataset.f;S.q="";$("q").value=""}if("c" in b.dataset)S.c=(S.c===b.dataset.c?"":b.dataset.c);if("l" in b.dataset)S.l=(S.l===b.dataset.l?"":b.dataset.l);chips();list()});
let _t;$("q").oninput=e=>{S.q=e.target.value;clearTimeout(_t);_t=setTimeout(list,180)};
$("q").onsearch=e=>{S.q=e.target.value;list()};
$("q").value="";
document.addEventListener("click",e=>{if(e.target.id==="rst"){S.f="";S.c="";S.l="";S.q="";$("q").value="";chips();list()}});
document.addEventListener("click",e=>{
 if(e.target.closest("[data-d]")){e.preventDefault();openD(+e.target.closest("[data-d]").dataset.d);return}
 if(e.target.id==="mv"||e.target.closest("#mx")){closeD();return}
 const card=e.target.closest("#out .card");
 if(card&&!e.target.closest("a,button"))openD(+card.dataset.i);});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeD()});
(function(){var U="https://jedjixrybyxhanaqokre.supabase.co/rest/v1/clicks",K="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZGppeHJ5Ynl4aGFuYXFva3JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MDI4NTYsImV4cCI6MjExMTI3ODg1Nn0.cDuijI1dkCsTh5ycPHUPCugEI1_4xQxCko-uhGBEVJs";window.athLog=function(kind,via,item){try{var v=localStorage.getItem("athar_vid");if(!v){v=(window.crypto&&crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()).slice(0,36);localStorage.setItem("athar_vid",v)}fetch(U,{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({vid:v,kind:kind,via:via,item:String(item||"").slice(0,160)||null}),keepalive:true}).catch(function(){})}catch(e){}}})();
document.addEventListener("click",function(e){var a=e.target.closest("a.btn[href]");if(!a||!a.target)return;var inM=!!a.closest("#mv");var t=inM?document.getElementById("mt").textContent:(a.closest(".card")&&a.closest(".card").querySelector("h3")?a.closest(".card").querySelector("h3").textContent:"");athLog("course",inM?"details":"card",t)},true);
if(window.MOREIO)MOREIO.observe($("sent"));
chips();list();

document.addEventListener("error",function(e){var i=e.target;if(i&&i.tagName==="IMG"&&i.closest&&i.closest(".logo")){var p=i.parentNode;p.textContent=p.dataset.l||""}},true);

/* deep link: /?c=<course index> opens that course's panel */
(function(){try{
 var m=location.search.match(/[?&]c=(\d+)/);if(!m)return;
 var want=+m[1],tries=0;
 var t=setInterval(function(){tries++;
  if(typeof cur!=="undefined"&&cur&&cur.length){
   clearInterval(t);
   if(cur[want]&&typeof openD==="function")openD(want);
  }else if(tries>60){clearInterval(t)}
 },250);
}catch(e){}})();
/* build-touch: retrigger deploy for the ?c= deep link */
