/* ATHAR opportunities: shared renderer for scholarships / volunteering */
(function(){var U="https://jedjixrybyxhanaqokre.supabase.co/rest/v1/clicks",K="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZGppeHJ5Ynl4aGFuYXFva3JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MDI4NTYsImV4cCI6MjExMTI3ODg1Nn0.cDuijI1dkCsTh5ycPHUPCugEI1_4xQxCko-uhGBEVJs";window.athLog=function(kind,via,item){try{var v=localStorage.getItem("athar_vid");if(!v){v=(window.crypto&&crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()).slice(0,36);localStorage.setItem("athar_vid",v)}fetch(U,{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({vid:v,kind:kind,via:via,item:String(item||"").slice(0,160)||null}),keepalive:true}).catch(function(){})}catch(e){}}})();
const OCFG={URL:"https://jedjixrybyxhanaqokre.supabase.co",KEY:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZGppeHJ5Ynl4aGFuYXFva3JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MDI4NTYsImV4cCI6MjExMTI3ODg1Nn0.cDuijI1dkCsTh5ycPHUPCugEI1_4xQxCko-uhGBEVJs"};
const $=i=>document.getElementById(i);
const bidiTxt=v=>String(v==null?"":v).replace(/[\x20-\x7E\u00A0-\u024F]+/g,m=>{const c=m.trim();return /[A-Za-z]/.test(c)?m.replace(c,"\u2066"+c+"\u2069"):m;});
const bidi=v=>esc(bidiTxt(v));
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const domOf=u=>{try{return new URL(u).hostname.replace(/^www\./,"")}catch(e){return""}};
const OLANG={ar:"عربي",en:"إنجليزي"};
const SEC="ثانوي";const GRP="ماجستير ودكتوراه وبكالوريوس";const OLOGO={"www2.daad.de":"static.daad.de.png","ares-ac.be":"ares-ac.be.png","euroculturemaster.eu":"www.euroculturemaster.eu.png","global-coop.eu":"www.global-coop.eu.png","globe-master.eu":"globe-master.eu.png","msc-waves.eu":"msc-waves.eu.png","eg.emb-japan.go.jp":"mext.svg","ugc.edu.hk":"ugc.png","faculty.ksu.edu.sa":"ksu.png","qu.edu.qa":"qu.png","future.utoronto.ca":"utoronto.svg","biasiswa.mohe.gov.my":"kpt.svg","mfa.gov.bn":"brunei.png","ssp.org":"ssp.jpg","campuschina.org":"campuschina.png","isdb.org":"isdb.png","studyinromania.gov.ro":"romania.svg","campusfrance.org":"campusfrance.png","cgis.kfupm.edu.sa":"kfupm.svg","dfat.gov.au":"dfat.png","alqasimia.ac.ae":"alqasimia.png","iu.edu.sa":"iu.svg","sawirisfoundation.org":"sawiris.jpg","resala.org":"resala.org.png","mekeg.org":"mekeg.org.png","57357.org":"57357.org.png","injaz-egypt.org":"injaz-egypt.org.png","educateme-foundation.org":"educateme-foundation.org.png","unv.org":"unv.org.png","qalaascholarships.org":"qalaa.png","adb.org":"adb.org.png","admissions.kaust.edu.sa":"admissions.kaust.edu.sa.png","aub.edu.lb":"aub.edu.lb.png","aus.edu":"aus.edu.png","cscuk.fcdo.gov.uk":"cscuk.fcdo.gov.uk.png","cuhk.edu.hk":"cuhk.edu.hk.png","eg.uwc.org":"eg.uwc.org.png","epfl.ch":"epfl.ch.png","ethz.ch":"ethz.ch.png","fes.de":"fes.de.png","fulbright-egypt.org":"fulbright-egypt.org.png","globalscholars.yale.edu":"globalscholars.yale.edu.png","hbku.edu.qa":"hbku.edu.qa.png","helsinki.fi":"helsinki.fi.png","iiccairo.esteri.it":"iiccairo.esteri.it.png","imperial.ac.uk":"imperial.ac.uk.png","kaad.de":"kaad.de.png","kaist.ac.kr":"kaist.ac.kr.png","knight-hennessy.stanford.edu":"knight-hennessy.stanford.edu.png","ku.ac.ae":"ku.ac.ae.png","kyoto-u.ac.jp":"kyoto-u.ac.jp.png","lse.ac.uk":"lse.ac.uk.png","nawa.gov.pl":"nawa.gov.pl.png","ntu.edu.sg":"ntu.edu.sg.png","nyuad.nyu.edu":"nyuad.nyu.edu.png","polyu.edu.hk":"polyu.edu.hk.png","registryservices.ed.ac.uk":"registryservices.ed.ac.uk.png","risefortheworld.org":"risefortheworld.org.png","sbfi.admin.ch":"sbfi.admin.ch.png","si.se":"si.se.png","snu.ac.kr":"snu.ac.kr.png","stipendiumhungaricum.hu":"stipendiumhungaricum.hu.png","studyinazerbaijan.edu.az":"studyinazerbaijan.edu.az.png","studyinestonia.ee":"studyinestonia.ee.png","studyinjapan.go.jp":"studyinjapan.go.jp.png","studyinkorea.go.kr":"studyinkorea.go.kr.png","studyinnl.org":"studyinnl.org.png","studyintaiwan.org":"studyintaiwan.org.png","sydney.edu.au":"sydney.edu.au.png","the.akdn":"the.akdn.png","turkiyeburslari.gov.tr":"turkiyeburslari.gov.tr.png","uaeu.ac.ae":"uaeu.ac.ae.png","ubc.ca":"ubc.ca.png","ucd.ie":"ucd.ie.png","ucl.ac.uk":"ucl.ac.uk.png","vliruos.be":"vliruos.be.png","worldlearning.org":"worldlearning.org.png","yenching.pku.edu.cn":"yenching.pku.edu.cn.png","aalto.fi":"aalto.fi.png","aauw.org":"aauw.org.png","aucegypt.edu":"aucegypt.edu.png","cambridgetrust.org":"cambridgetrust.org.png","chevening.org":"chevening.org.png","egypt.afs.org":"egypt.afs.org.png","gatescambridge.org":"gatescambridge.org.png","ku.edu.kw":"ku.edu.kw.png","ox.ac.uk":"ox.ac.uk-crest.png","rotary.org":"rotary.org.png","unimelb.edu.au":"unimelb.edu.au.png","vanier.gc.ca":"vanier.gc.ca.png","worldbank.org":"worldbank.org.png","kth.se":"kth.se.png","tsinghua.edu.cn":"tsinghua.edu.cn.png","u-tokyo.ac.jp":"u-tokyo.ac.jp.png","uob.edu.bh":"uob.edu.bh.png","squ.edu.om":"squ.edu.om.png","rhodeshouse.ox.ac.uk":"rhodeshouse.ox.ac.uk.png","knb.kemdikbud.go.id":"knb.kemdikbud.go.id.png","mbzuai.ac.ae":"mbzuai.ac.ae.png","hultprize.org":"hultprize.org.png","imaginecup.microsoft.com":"imaginecup.microsoft.com.png","spaceappschallenge.org":"spaceappschallenge.org.png","acpc.global":"acpc.global.png","e.huawei.com":"e.huawei.com.png","arabiotai.org":"arabiotai.org.png","ieeextreme.org":"ieeextreme.org.png","technovationchallenge.org":"technovationchallenge.org.png","dell.com":"dell.com.png","eonetwork.org":"eonetwork.org.png","ieee-cas.org":"ieee-cas.org.svg","cie.co.at":"cie.co.at.svg","forms.gle":"beshababha.jpg","letsdoitworld.org":"letsdoitworld.org.png","bemyeyes.com":"bemyeyes.com.png","ted.com":"ted.com.png","transcription.si.edu":"transcription.si.edu.png","amara.org":"amara.org.png","missingmaps.org":"missingmaps.org.png","baheya.org":"baheya.org.png","librivox.org":"librivox.org.png","pgdp.net":"pgdp.net.png","zooniverse.org":"zooniverse.org.png","ebird.org":"ebird.org.png","commonvoice.mozilla.org":"commonvoice.mozilla.org.png","science.nasa.gov":"science.nasa.gov.png","foldingathome.org":"foldingathome.org.png","inaturalist.org":"inaturalist.org.png","translationcommons.org":"translationcommons.org.png","openstreetmap.org":"openstreetmap.org.png","en.wikipedia.org":"en.wikipedia.org.png","scistarter.org":"scistarter.org.png","lingua.globalvoices.org":"lingua.globalvoices.org.png","hotosm.org":"hotosm.org.png","hayakarima.com":"hayakarima.com.png","egyptianrc.org":"egyptianrc.org.png","ncpd.gov.eg":"ncpd.gov.eg.png","egypt-aburish.org":"egypt-aburish.org.png","eltatawaahaya.org.eg":"eltatawaahaya.org.eg.png","vsointernational.org":"vsointernational.org.png","specialolympics.org":"specialolympics.org.png","trommons.org":"trommons.org.png","tarjimly.org":"tarjimly.org.png","youthmappers.org":"youthmappers.org.png","stallcatchers.com":"stallcatchers.com.png","en.wikisource.org":"en.wikisource.org.png","familysearch.org":"familysearch.org.png","350.org":"350.org.png","egyptianclothingbank.org":"egyptianclothingbank.org.png","7cups.com":"7cups.com.png","observer.globe.gov":"observer.globe.gov.png","mandelarhodes.org":"mandelarhodes.org.png","boell.de":"boell.de.png","ertegun.ox.ac.uk":"ertegun.ox.ac.uk.png","globalugrad.org":"globalugrad.org.png","qmul.ac.uk":"qmul.ac.uk.png","leeds.ac.uk":"leeds.ac.uk.png","birmingham.ac.uk":"birmingham.ac.uk.png","strath.ac.uk":"strath.ac.uk.png","warwick.ac.uk":"warwick.ac.uk.png","schwarzmanscholars.org":"schwarzmanscholars.org.png","lunduniversity.lu.se":"lunduniversity.lu.se.png","utwente.nl":"utwente.nl.png","en.snu.ac.kr":"en.snu.ac.kr.png","cgs.ku.edu.kw":"cgs.ku.edu.kw.png","admission.kaist.ac.kr":"admission.kaist.ac.kr.png","admission.cuhk.edu.hk":"admission.cuhk.edu.hk.png","adelaide.edu.au":"adelaide.edu.au.png","otago.ac.nz":"otago.ac.nz.png","unibocconi.it":"unibocconi.it.png","scholarships.unimelb.edu.au":"scholarships.unimelb.edu.au.png","knb.kemdiktisaintek.go.id":"knb.kemdiktisaintek.go.id.png","international.join-tsinghua.edu.cn":"international.join-tsinghua.edu.cn.png","nottingham.ac.uk":"nottingham.ac.uk.png","gla.ac.uk":"gla.ac.uk.png","study-uk.britishcouncil.org":"study-uk.britishcouncil.org.png","manchester.ac.uk":"manchester.ac.uk.png","monash.edu":"monash.edu.png","scholarships.unsw.edu.au":"scholarships.unsw.edu.au.png","static.daad.de":"static.daad.de.png","universiteitleiden.nl":"universiteitleiden.nl.png","tudelft.nl":"tudelft.nl.png","sciencespo.fr":"sciencespo.fr.png","universite-paris-saclay.fr":"universite-paris-saclay.fr.png","berea.edu":"berea.edu.png","iaea.org":"iaea.org.png","eastwestcenter.org":"eastwestcenter.org.png","peointernational.org":"peointernational.org.png","mcgill.ca":"mcgill.ca.png","uu.se":"uu.se.png","rug.nl":"rug.nl.png","studienstiftung.de":"studienstiftung.de.png","international.ku.edu.tr":"international.ku.edu.tr.png","tcd.ie":"tcd.ie.png","college.harvard.edu":"college.harvard.edu.png","admissions.yale.edu":"admissions.yale.edu.png","sfs.mit.edu":"sfs.mit.edu.png","uwaterloo.ca":"uwaterloo.ca.png","oead.at":"oead.at.png","humphreyfellowship.org":"humphreyfellowship.org.png","bath.ac.uk":"bath.ac.uk.png","southampton.ac.uk":"southampton.ac.uk.png","york.ac.uk":"york.ac.uk.png","uwa.edu.au":"uwa.edu.au.png","massey.ac.nz":"massey.ac.nz.png","deakin.edu.au":"deakin.edu.au.png","newcastle.edu.au":"newcastle.edu.au.png","uow.edu.au":"uow.edu.au.png","griffith.edu.au":"griffith.edu.au.png","qut.edu.au":"qut.edu.au.png","future.mcmaster.ca":"future.mcmaster.ca.png","uottawa.ca":"uottawa.ca.png","ru.nl":"ru.nl.png","finaid.cornell.edu":"finaid.cornell.edu.png","admission.brown.edu":"admission.brown.edu.png","financialaid.duke.edu":"financialaid.duke.edu.png","vanderbilt.edu":"vanderbilt.edu.png","undergrad.admissions.columbia.edu":"undergrad.admissions.columbia.edu.png","financialaid.rice.edu":"financialaid.rice.edu.png","admissions.caltech.edu":"admissions.caltech.edu.png","williams.edu":"williams.edu.png","grinnell.edu":"grinnell.edu.png","nus.edu.sg":"nus.edu.sg.png","postech.ac.kr":"postech.ac.kr.png","middlebury.edu":"middlebury.edu.png","unipd.it":"unipd.it.png","su.se":"su.se.png","cardiff.ac.uk":"cardiff.ac.uk.png","sussex.ac.uk":"sussex.ac.uk.png","reading.ac.uk":"reading.ac.uk.png","le.ac.uk":"le.ac.uk.png","ncl.ac.uk":"ncl.ac.uk.png","aston.ac.uk":"aston.ac.uk.png","tees.ac.uk":"tees.ac.uk.png","surrey.ac.uk":"surrey.ac.uk.png","kent.ac.uk":"kent.ac.uk.png","essex.ac.uk":"essex.ac.uk.png","ait.ac.th":"ait.ac.th.png","ntu.ac.uk":"ntu.ac.uk.png","coventry.ac.uk":"coventry.ac.uk.png","corsi.unibo.it":"corsi.unibo.it.png","dmu.ac.uk":"dmu.ac.uk.png","herts.ac.uk":"herts.ac.uk.png","mmu.ac.uk":"mmu.ac.uk.png","bournemouth.ac.uk":"bournemouth.ac.uk.png","bangor.ac.uk":"bangor.ac.uk.png","ulster.ac.uk":"ulster.ac.uk.png","staffs.ac.uk":"staffs.ac.uk.png","beds.ac.uk":"beds.ac.uk.png","wlv.ac.uk":"wlv.ac.uk.png","lsbu.ac.uk":"lsbu.ac.uk.png","gre.ac.uk":"gre.ac.uk.png","uclouvain.be":"uclouvain.be.png","frs-fnrs.be":"frs-fnrs.be.png","studyinbelgium.be":"studyinbelgium.be.png","tigp.sinica.edu.tw":"tigp.sinica.edu.tw.png","cgu.edu.tw":"cgu.edu.tw.png","emotion-master.eu":"emotion-master.eu.png","groundwatermaster.eu":"groundwatermaster.eu.png","emlex.eu.usc.gal":"emlex.eu.usc.gal.png","gem-msc.eu":"gem-msc.eu.png","epog.eu":"epog.eu.png","eesic.eu":"eesic.eu.png","glodep.eu":"glodep.eu.png","imfse.be":"imfse.be.png","master-eu-core.ec-nantes.fr":"master-eu-core.ec-nantes.fr.png","multiphase-master.eu":"multiphase-master.eu.png","eusmat.net":"eusmat.net.png","master-mitra.eu":"master-mitra.eu.png","emabg.eu":"emabg.eu.png","erasmus-plus.ec.europa.eu":"erasmus-plus.ec.europa.eu.png","marie-sklodowska-curie-actions.ec.europa.eu":"marie-sklodowska-curie-actions.ec.europa.eu.png","ec.europa.eu":"erasmus-plus.ec.europa.eu.png","taiwanscholarship.moe.gov.tw":"taiwanscholarship.moe.gov.tw.png","admissions.au.edu.tw":"au.edu.tw.png","au.edu.tw":"au.edu.tw.png","globalstudies-masters.eu":"globalstudies-masters.eu.png","imsoglo.eu":"imsoglo.eu.png","lawgid.ius.bg.ac.rs":"lawgid.ius.bg.ac.rs.png","master-janus-security-defense.eu":"master-janus-security-defense.eu.png","cle.unibo.it":"cle.unibo.it.png","mastergeotech.info":"mastergeotech.info.png","greening-energy-market-finance-emjm.eu":"greening-energy-market-finance-emjm.eu.png","application.europhotonics.org":"application.europhotonics.org.png","i-mesc.eu":"i-mesc.eu.png","life.univ-cotedazur.eu":"life.univ-cotedazur.eu.png","globallocal-erasmusmundus.eu":"globallocal-erasmusmundus.eu.png","mespom.eu":"mespom.eu.png","planthealth.upv.es":"planthealth.upv.es.png","apply-space-med.tchooz.app":"apply-space-med.tchooz.app.png","emlds.fcsh.unl.pt":"emlds.fcsh.unl.pt.png","masterlive-vaccinology.eu":"masterlive-vaccinology.eu.png","emship.eu":"emship.eu.png","mundusjournalism.com":"mundusjournalism.com.png","candidatures-erasmusmundus.agroparistech.fr":"candidatures-erasmusmundus.agroparistech.fr.png","bioceb.eu":"bioceb.eu.png","emjmdsteps.eu":"emjmdsteps.eu.png","master-telme.fr":"master-telme.fr.png","amir-em-master.com":"amir-em-master.com.png","unite-codas-master.eu":"unite-codas-master.eu.png","master-cyberus.eu":"master-cyberus.eu.png","quanteem.eu":"quanteem.eu.png","iadt.ie":"iadt.ie.png","emmir.org":"emmir.org.png","study.fsv.cuni.cz":"study.fsv.cuni.cz.png","efi.int":"efi.int.png","nohanet.org":"nohanet.org.png","apply.nohanet.org":"nohanet.org.png","amherst.edu":"amherst.edu.png","brunel.ac.uk":"brunel.ac.uk.png","catchafire.org":"catchafire.org.png","exeter.ac.uk":"exeter.ac.uk.png","fold.it":"foldingathome.org.png","icdf.org.tw":"icdf.org.tw.png","international.vluhr.be":"international.vluhr.be.png","lifemakers.org":"lifemakers.org.png","lincoln.ac.uk":"lincoln.ac.uk.png","maastrichtuniversity.nl":"maastrichtuniversity.nl.png","mapgive.state.gov":"mapgive.state.gov.png","mtcp.kln.gov.my":"mtcp.kln.gov.my.png","nu.edu.eg":"nu.edu.eg.png","oia.ccu.edu.tw":"oia.ccu.edu.tw.png","postf.org":"postf.org.png","sheffield.ac.uk":"sheffield.ac.uk.png","vu.nl":"vu.nl.png","w3.bilkent.edu.tr":"w3.bilkent.edu.tr.png","you.ubc.ca":"ubc.ca.png","intermaths.eu":"intermaths.eu.png","master-egei.eu":"master-egei.eu.png","ceipi.edu":"ceipi.edu.png","emerald.uliege.be":"emerald.uliege.be.png","multidiverse.eu":"multidiverse.eu.png","eminent-master.eu":"eminent-master.eu.png","imrd.eu":"imrd.eu.png","floodriskmaster.org":"floodriskmaster.org.png","europubhealth.org":"europubhealth.org.png","master-ediss.eu":"master-ediss.eu.png","mathsdisc.eu":"mathsdisc.eu.png","humanresponse.eu":"humanresponse.eu.png","master-epico.ec-nantes.fr":"master-epico.ec-nantes.fr.png","emm-aces.org":"emm-aces.org.png","master-remplus2.eu":"master-remplus2.eu.png","hygieiamaster.eu":"hygieiamaster.eu.png","infectious-diseases-one-health.eu":"infectious-diseases-one-health.eu.png","ipcv.eu":"ipcv.eu.png","cybersure-master.eu":"cybersure-master.eu.png","ectplus.eu":"ectplus.eu.png","issf-master.eu":"issf-master.eu.png","master-cde.eu":"master-cde.eu.png","densys.univ-lorraine.fr":"densys.univ-lorraine.fr.png","emsse.eu":"emsse.eu.png","master-cne.eu":"master-cne.eu.png","master-meta4-0.eu":"master-meta4-0.eu.png","ifrosmaster.org":"ifrosmaster.org.png","neurodata-master.org":"neurodata-master.org.png","msc-frp.org":"msc-frp.org.png","eu-conexus.eu":"eu-conexus.eu.png","emildai.eu":"emildai.eu.png","each.ut.ee":"each.ut.ee.png","filmmemory.eu":"filmmemory.eu.png","reanima.eu":"reanima.eu.png","maiamaster.org":"maiamaster.org.png","master-lascala.eu":"master-lascala.eu.png","internationalmastercriminology.eu":"internationalmastercriminology.eu.png","epsmaster.eu":"epsmaster.eu.png","neurasmus.u-bordeaux.fr":"neurasmus.u-bordeaux.fr.png","wintour-master.eu":"wintour-master.eu.png","emle.org":"emle.org.png","imt-atlantique.fr":"imt-atlantique.fr.png","murcs.eu":"murcs.eu.png","master-biopham.eu":"master-biopham.eu.png","imlex.org":"imlex.org.png","mamaself.eu":"mamaself.eu.png","clide.umk.pl":"clide.umk.pl.png","response-able-futures.eu":"response-able-futures.eu.png","relic-ma.eu":"relic-ma.eu.png","master-strains.eu":"master-strains.eu.png","microscom.eu":"microscom.eu.png","dcmaps.eu":"dcmaps.eu.png","merconsortium.eu":"merconsortium.eu.png","up.pt":"up.pt.png","ssi-master.eu":"ssi-master.eu.png","master-photonics4security.eu":"master-photonics4security.eu.png","www.freecodecamp.org":"www.freecodecamp.org.png","www.theodinproject.com":"www.theodinproject.com.png","developer.mozilla.org":"developer.mozilla.org.png","web.dev":"web.dev.png",};
let ODATA=[],OS={q:"",a:"",b:"",c:""},OR=[],OSHOWN=24;
let OFA=[],OFB=[],OFC=[];
window.RVIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in","rvd");RVIO.unobserve(e.target)}}),{rootMargin:"0px 0px -30px 0px",threshold:.05}):null;
function vdrop(id,label,vals,cur,key){
 const el=$(id);if(!el)return;
 const its=[["","الكل"]].concat(vals.map(v=>[v,v]));
 el.innerHTML='<div class="vsel"><button type="button" class="vsel-b" data-k="'+key+'" aria-haspopup="listbox" aria-expanded="false"><span class="vsel-l">'+esc(label)+'</span><span class="vsel-v">'+esc(cur||"الكل")+'</span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button><div class="vsel-m" role="listbox">'+its.map(p=>'<button type="button" class="vsel-i'+(cur===p[0]?" on":"")+'" data-k="'+key+'" data-c="'+esc(p[0])+'" role="option" aria-selected="'+(cur===p[0])+'">'+esc(p[1])+'</button>').join("")+'</div></div>';
}
function obuildV(){
 OFC=[...new Set(ODATA.map(x=>x[OKEYC]).filter(Boolean))];
 ["lc","la","lb"].forEach(id=>{const e=$(id);if(e)e.style.display="none"});
 let row=$("vrow");
 if(!row){row=document.createElement("div");row.id="vrow";row.className="vrow";const f=$("lc");if(f&&f.parentNode)f.parentNode.insertBefore(row,f)}
 ["fc","fa","fb"].forEach(id=>{const e=$(id);if(e){e.style.display="";row.appendChild(e)}});
 vdrop("fc",(typeof OKIND!=="undefined"&&OKIND==="competition")?"النمط":"مكان التطوع",OFC,OS.c,"c");
 vdrop("fa","المكان",OFA,OS.a,"a");
 vdrop("fb","المجال",OFB,OS.b,"b");
}
async function oload(){
 try{
  const SEL="id,kind,title,org,url,country,level,funding,field,place,deadline,deadline_text,lang,active,sort,created_at,opens_at,mode,verified_at,updated_at,description,benefits,coverage,conditions,selection,steps,documents,official_notes,contact,duration,age,lang_req,awards,programs,commitment,branches,sources";
  const ORD=OKIND==="volunteer"?"created_at.desc,id.asc":"sort.asc,created_at.desc,id.asc";
  const CH=1000;let acc=[],from=0;
  for(;;){
   const r=await fetch(OCFG.URL+"/rest/v1/opportunities?kind=eq."+OKIND+"&active=is.true&select="+SEL+"&order="+ORD+"&limit="+CH+"&offset="+from,{headers:{apikey:OCFG.KEY}});
   if(!r.ok)throw 0;
   const pg=await r.json();if(!Array.isArray(pg))throw 0;
   acc=acc.concat(pg);
   if(pg.length<CH||acc.length>=20000)break;
   from+=CH;
  }
  ODATA=acc;
  try{localStorage.setItem("ath_o_"+OKIND,JSON.stringify(ODATA))}catch(e){}
 }catch(e){
  ODATA=[];try{ODATA=JSON.parse(localStorage.getItem("ath_o_"+OKIND)||"[]")}catch(x){}
  if(!ODATA.length){$("out").innerHTML='<div class="empty in"><b>تعذر تحميل البيانات</b><p>تأكد من الاتصال بالإنترنت ثم حدّث الصفحة.</p></div>';return}
 }
 try{obuild();orender()}catch(e){$("out").innerHTML='<div class="empty in"><b>حصلت مشكلة في العرض</b><p>حدّث الصفحة وجرّب تاني.</p></div>'}
}
function obuild(){
 OFA=[...new Set(ODATA.map(x=>x[OKEYA]).filter(Boolean))];
 if(OKEYA==="level"){OFA=[SEC,GRP]}
 OFB=[...new Set(ODATA.map(x=>x[OKEYB]).filter(Boolean))];
 if(typeof OKIND!=="undefined"&&(OKIND==="volunteer"||OKIND==="competition")){obuildV();return}
 const bt=(a,on,txt)=>'<button class="chip'+(on?" on":"")+'" '+a+'>'+txt+'</button>';
 $("fa").innerHTML=bt('data-a=""',OS.a==="","الكل")+OFA.map(v=>bt('data-a="'+esc(v)+'"',OS.a===v,esc(v))).join("");
 if(typeof OKEYC!=="undefined"&&OKEYC&&$("fc")){OFC=[...new Set(ODATA.map(x=>x[OKEYC]).filter(Boolean))];
  $("fc").innerHTML=bt('data-m=""',OS.c==="","الكل")+OFC.map(v=>bt('data-m="'+esc(v)+'"',OS.c===v,esc(v))).join("");
  $("fc").style.display=OFC.length?"":"none";$("fc").previousElementSibling.style.display=OFC.length?"":"none";}
 if($("fb")){if(OKEYB==="country"){
  const its=[["","كل الدول"],...OFB.map(v=>[v,v])];
  $("fb").innerHTML='<div class="osel" id="osel"><button type="button" class="osel-btn" id="oselb" aria-haspopup="listbox" aria-expanded="false"><span class="osel-t">'+(OS.b?esc(OS.b):"كل الدول")+'</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button><div class="osel-menu" role="listbox">'+its.map(p=>'<button type="button" class="osel-it'+(OS.b===p[0]?" on":"")+'" data-c="'+esc(p[0])+'" role="option" aria-selected="'+(OS.b===p[0])+'"><span>'+esc(p[1])+'</span>'+(OS.b===p[0]?'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>':"")+'</button>').join("")+'</div></div>';
 }else{
  $("fb").innerHTML=bt('data-b=""',OS.b==="","الكل")+OFB.map(v=>bt('data-b="'+esc(v)+'"',OS.b===v,esc(v))).join("");
 }}
 for(const[id,arr]of[["fa",OFA],["fb",OFB]]){const el=$(id);if(!el)continue;el.style.display=arr.length?"":"none";el.previousElementSibling.style.display=arr.length?"":"none"}
}
const MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const dfm=d=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(d));return m?(+m[3])+" "+MON[+m[2]-1]+" "+m[1]:String(d||"")};
function dtxt(o){const p=[];if(o.opens_at)p.push("يفتح "+dfm(o.opens_at));if(o.deadline)p.push("يغلق "+dfm(o.deadline));else if(o.deadline_text)p.push(o.deadline_text);return p.join(" · ")}
function oddLamp(o){
 if(!o.deadline)return null;
 const mm=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(o.deadline));if(!mm)return null;const d=new Date(+mm[1],+mm[2]-1,+mm[3]),now=new Date();
 const days=Math.ceil((d-now)/864e5);
 if(days<0)return ["closed","مغلقة"];
 if(days<=21)return ["close",days<=0?"اخر يوم":"فاضل "+days+" يوم"];
 return null;
}

function oStatus(o){
 if(o.active===false)return {cls:"closed",txt:"مغلقة"};
 if(o.deadline){const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(o.deadline));
  if(m){const d=new Date(+m[1],+m[2]-1,+m[3]),now=new Date(),days=Math.ceil((d-now)/864e5);
   if(days<0)return {cls:"closed",txt:"مغلقة"};
   if(days<=21)return {cls:"soon",txt:"اقترب الموعد النهائي"};
   return {cls:"open",txt:"متاحة"};}}
 if(o.deadline_text&&String(o.deadline_text).trim())return {cls:"soon",txt:"غير محدد"};
 return {cls:"soon",txt:"غير محدد"};
}
function oVerify(o){
 const v=o.verified_at?String(o.verified_at):"";
 return v?{ok:1,txt:"تم التحقق من المصدر الرسمي"}:{ok:0,txt:"قيد المراجعة"};
}
function oUpdated(o){
 if(o.updated_at)return String(o.updated_at);
 const c=[];["created_at","verified_at"].forEach(k=>{if(o[k])c.push(String(o[k]))});
 if(!c.length)return "";c.sort();return c[c.length-1];
}
function ostatHTML(o){
 const st=oStatus(o),vf=oVerify(o),up=oUpdated(o);
 return '<div class="ostat"><span class="ost ost-'+st.cls+'">'+st.txt+'</span><span class="ovf'+(vf.ok?' ok':'')+'">'+vf.txt+'</span>'+(up?'<span class="oupd">آخر تحديث '+dfm(up)+'</span>':'')+'</div>';
}
function orender(){
 const q=OS.q.trim().toLowerCase();
 const r=ODATA.filter(x=>(!OS.a||(OKEYA==="level"?(OS.a===SEC?String(x[OKEYA]||"").indexOf(SEC)>=0:/ماجستير|دكتوراه|بكالوريوس/.test(String(x[OKEYA]||""))):x[OKEYA]===OS.a))&&(!OS.b||x[OKEYB]===OS.b)&&(!OS.c||typeof OKEYC==="undefined"||!OKEYC||x[OKEYC]===OS.c)&&(!q||(x.title+" "+x.org+" "+(x.field||"")+" "+(x.country||"")).toLowerCase().includes(q)));
 if(!ODATA.length){
  $("out").innerHTML='<div class="empty in"><div class="eic"><svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#3f2a47" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+OEMPTY_ICON+'</svg></div><b>'+OEMPTY_T+'</b><p>'+OEMPTY_P+'</p></div>';
  $("cnt").textContent="";return;
 }
 if(!r.length){
  $("out").innerHTML=(OS.a===SEC&&OKEYA==="level"&&!OS.b&&!q)?'<div class="empty in"><b>مفيش منح ثانوي حاليا</b><p>هنضيف منح الثانوية أول ما تتاح من مصادرها الرسمية.</p></div>':'<div class="empty in"><b>مفيش نتائج بالفلاتر دي</b><p>جرّب تمسح البحث أو الفلاتر.</p></div>';
  $("cnt").textContent="";return;
 }
 $("cnt").textContent=r.length+" "+OUNIT;
 OR=r;OSHOWN=24;opaint();
}
function opaint(){
 const list=OR.slice(0,OSHOWN);
 $("out").innerHTML=list.map(o=>{
  const lamp=oddLamp(o),_dm=domOf(o.url),_lg=OLOGO[_dm];
  return '<article class="ocard" data-i="'+ODATA.indexOf(o)+'"><div class="top"><span class="logo" data-l="'+esc((o.org||"?")[0])+'"><img src="'+(_lg?"i/logos/"+_lg:"https://www.google.com/s2/favicons?domain="+esc(_dm)+"&sz=128")+'" alt="" loading="lazy"></span><span class="pl">'+bidi(o.org)+'</span>'+(o.country?'<span class="ct">'+bidi(o.country)+'</span>':'')+'</div><h3>'+bidi(o.title)+'</h3><div class="meta">'+(o[OKEYA]?'<span class="tag">'+bidi(o[OKEYA])+'</span>':'')+(OKEYB!=="country"&&OKEYB!=="field"&&o[OKEYB]?'<span class="tag">'+esc(o[OKEYB])+'</span>':'')+(o.field?'<span class="tag">'+esc(o.field)+'</span>':'')+(o.lang?'<span class="tag">'+(OLANG[o.lang]||esc(o.lang))+'</span>':'')+'</div>'+ostatHTML(o)+'<div class="foot">'+(dtxt(o)?'<span class="dl'+(lamp?" "+lamp[0]:"")+'">'+dtxt(o)+'</span>':'<span class="dl">مفتوح</span>')+(lamp?'<span class="lamp">'+lamp[1]+'</span>':'')+'</div><div class="oact"><a class="obtn" href="'+esc(o.url)+'" target="_blank" rel="noopener">التقديم المباشر</a><button type="button" class="obtn ghost" data-d="'+ODATA.indexOf(o)+'">التفاصيل</button></div></article>';
 }).join("")+(OR.length>OSHOWN?'<div class="omore-wrap"><button type="button" class="obtn" id="omore">اعرض المزيد ('+(OR.length-OSHOWN)+' '+OUNIT+')</button></div>':"");
 var ocards=document.querySelectorAll("#out .ocard"),ORM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 ocards.forEach((c,i)=>{c.style.setProperty("--d",Math.min(i,12));if(RVIO&&!ORM){c.classList.add("rv");RVIO.observe(c)}else{c.classList.add("in")}});
 document.querySelectorAll("#out .logo img").forEach(i=>{const bad=()=>{if(i.parentNode)i.parentNode.textContent=i.parentNode.dataset.l};i.onerror=bad;i.onload=()=>{if(i.naturalWidth<=16)bad()}});
}
document.addEventListener("click",e=>{
 if(e.target.closest("#omore")){e.preventDefault();OSHOWN+=24;opaint();return}
 const vb=e.target.closest(".vsel-b");
 if(vb){e.preventDefault();const w=vb.parentNode,op=w.classList.toggle("open");vb.setAttribute("aria-expanded",op);document.querySelectorAll(".vsel.open").forEach(x=>{if(x!==w)x.classList.remove("open")});return}
 const vi=e.target.closest(".vsel-i");
 if(vi){const k=vi.dataset.k,v=vi.dataset.c;if(k==="a")OS.a=v;else if(k==="b")OS.b=v;else OS.c=v;obuild();orender();return}
 if(!e.target.closest(".vsel"))document.querySelectorAll(".vsel.open").forEach(x=>x.classList.remove("open"));
});
document.addEventListener("click",e=>{
 const sb=e.target.closest("#oselb");
 if(sb){e.preventDefault();const w=document.getElementById("osel");const op=w.classList.toggle("open");sb.setAttribute("aria-expanded",op);return}
 const oi=e.target.closest(".osel-it");
 if(oi){OS.b=oi.dataset.c;obuild();orender();return}
 const ow=document.getElementById("osel");
 if(ow&&ow.classList.contains("open")&&!e.target.closest("#osel")){ow.classList.remove("open");const bb=document.getElementById("oselb");if(bb)bb.setAttribute("aria-expanded","false")}
 const b=e.target.closest(".chip");if(!b)return;
 if("a" in b.dataset)OS.a=b.dataset.a;
 if("b" in b.dataset)OS.b=b.dataset.b;
 if("m" in b.dataset)OS.c=b.dataset.m;
 obuild();orender();
});
$("q").addEventListener("input",e=>{OS.q=e.target.value;orender()});

(function(){
 const st=document.createElement("style");
 st.textContent=".ocard{cursor:pointer}.oact{display:flex;gap:8px;padding-top:4px}.obtn{flex:1;display:inline-flex;align-items:center;justify-content:center;background:var(--brand);color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:10px 12px;border-radius:10px;border:0;cursor:pointer;font:inherit;font-weight:700;font-size:14px}.obtn.ghost{background:transparent;color:var(--brand);border:1.5px solid var(--brand);flex:0 0 auto}#ov{position:fixed;inset:0;background:#3f2a47aa;display:none;align-items:flex-end;justify-content:center;z-index:80}#ov.on{display:flex}.omc{background:#fff;border-radius:18px 18px 0 0;width:100%;max-width:560px;max-height:86vh;overflow:auto;padding:20px 18px 28px;animation:oUp .25s ease}@keyframes oUp{from{transform:translateY(40px);opacity:.4}to{transform:none;opacity:1}}@media(min-width:640px){#ov{align-items:center;padding:24px}.omc{border-radius:18px}}.omh{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:6px}.omh h3{margin:0;font-size:19px;line-height:1.5}#ox{border:0;background:var(--bg);color:var(--ink);width:34px;height:34px;border-radius:10px;font-size:16px;cursor:pointer;flex:none}.orow{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid var(--line);font-size:14px}.orow b{color:var(--mute);font-weight:600;white-space:nowrap}.orow span{text-align:left}.osec{margin-top:16px}.osec h4{margin:0 0 6px;font-size:15px;color:var(--brand)}.onote{margin:18px 0 0;padding:10px 12px;background:var(--bg);border-radius:10px;font-size:13px;line-height:1.7;color:var(--ink);font-weight:600}.ol{list-style:none;margin:0;padding:0}.ol li{position:relative;padding:0 18px 0 0;margin:0 0 9px;font-size:14px;line-height:1.75;color:var(--ink)}.ol li:last-child{margin-bottom:0}.ol li:before{content:\"\";position:absolute;right:2px;top:.72em;width:6px;height:6px;border-radius:50%;background:var(--brand)}.osec p{margin:0;font-size:14px;line-height:1.8;color:var(--ink);white-space:normal}.vrow{display:flex;gap:7px;align-items:stretch;margin:0 0 14px}.vsel{position:relative;flex:1 1 0;min-width:0}.vsel-b{width:100%;display:flex;align-items:center;gap:5px;background:var(--s);border:1.5px solid var(--line);border-radius:12px;padding:9px 9px;font:inherit;font-size:12.5px;color:var(--ink);cursor:pointer}.vsel-l{color:var(--mute);font-size:11px;font-weight:700;white-space:nowrap}.vsel-v{flex:1;text-align:left;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vsel.open .vsel-b{border-color:var(--brand)}.vsel-m{display:none;position:absolute;top:calc(100% + 6px);right:0;left:auto;min-width:230px;max-width:min(80vw,320px);background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 30px #3f2a4726;padding:5px;z-index:60;max-height:250px;overflow:auto}.vsel.open .vsel-m{display:block}.vsel-i{display:block;width:100%;text-align:right;background:none;border:0;padding:9px 10px;border-radius:8px;font:inherit;font-size:13.5px;color:var(--ink);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vsel-i.on{background:var(--brand);color:#fff;font-weight:800}";
 document.head.appendChild(st);
const st3=document.createElement("style");
st3.textContent=".ostat{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:2px 0 2px}"
 +".ost{border-radius:99px;padding:2px 9px;font-weight:800;font-size:11.5px}"
 +".ost-open{background:#1f7a4d1a;color:#1f7a4d}.ost-soon{background:#b8860b22;color:#8a6508}.ost-closed{background:#6b60701f;color:#6b6070}"
 +".ovf{border-radius:99px;padding:2px 9px;font-weight:700;font-size:11.5px;background:#3f2a4712;color:#3f2a47}"
 +".ovf.ok{background:#1f7a4d1a;color:#1f7a4d}"
 +".oupd{color:var(--mute);font-size:11px;font-weight:700}"
 +".omore-wrap{grid-column:1/-1;text-align:center;padding:14px 0 4px}.omore-wrap .obtn{max-width:300px;margin:0 auto;flex:none;padding:12px 22px}"
 +"@media(max-width:700px){.vrow{flex-direction:column;gap:8px}.vrow .vsel{flex:0 0 auto;width:100%}"
 +".vsel-m{left:0;right:0;min-width:0;max-width:100%;width:100%}.vsel-b{padding:11px 12px;font-size:13.5px}}";
document.head.appendChild(st3);

 const m=document.createElement("div");m.id="ov";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");
 m.innerHTML='<div class="omc"><div class="omh"><h3 id="ot2"></h3><button id="ox" type="button" aria-label="إغلاق">\u2715</button></div><div id="ob"></div></div>';
 document.body.appendChild(m);
})();
const nl=s=>esc(s).replace(/\n/g,"<br>");
const OSEC_S=[["description","عن الفرصة"],["coverage","التغطية والمبالغ"],["conditions","الشروط"],["documents","المستندات المطلوبة"],["steps","طريقة التقديم والرسوم"],["selection","طريقة الاختيار"],["official_notes","ملاحظات مهمة من الموقع الرسمي"],["benefits","المميزات"],["contact","التواصل الرسمي"]];const OSEC_V=[["description","عن الفرصة"],["programs","أنواع التطوع والبرامج"],["age","السن"],["conditions","الشروط والمتطلبات"],["steps","خطوات الانضمام"],["commitment","الالتزام بالوقت"],["branches","الفروع والمواقع"],["contact","التواصل"],["benefits","المميزات"],["documents","المستندات المطلوبة"]];const OSEC_C=[["description","عن المسابقة"],["programs","الفئات والمسارات"],["age","السن وحجم الفريق"],["conditions","الشروط والأهلية"],["commitment","المدة والمواعيد"],["benefits","الجوائز والمميزات"],["steps","المراحل وخطوات التقديم"],["documents","المستندات المطلوبة"],["contact","التواصل"]];
const OSEC=(typeof OKIND!=="undefined"&&OKIND==="volunteer")?OSEC_V:((OKIND==="competition")?OSEC_C:OSEC_S);
function fmt(s){
 const L=s.split("\n").map(x=>x.trim()).filter(Boolean);let h="",ul=[];
 const fl=()=>{if(ul.length){h+='<ul class="ol">'+ul.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>';ul=[]}};
 L.forEach(l=>{const m=l.match(/^[-\u2022*]\s+(.*)$/);if(m)ul.push(m[1]);else{fl();h+='<p>'+esc(l)+'</p>'}});
 fl();return h;
}
function rO(i){
 const o=ODATA[i];if(!o)return;
 $("ot2").textContent=bidiTxt(o.title);
 const _dm=domOf(o.url),_lg=OLOGO[_dm];
 const _mk='<div style="display:flex;align-items:center;gap:10px;margin:2px 0 14px"><span class="ologo" data-l="'+esc((o.org||"?")[0])+'" style="width:46px;height:46px;border-radius:12px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;overflow:hidden;font-weight:800;color:var(--brand);flex:0 0 46px"><img src="'+(_lg?"i/logos/"+_lg:"https://www.google.com/s2/favicons?domain="+esc(_dm)+"&sz=128")+'" alt="" style="width:34px;height:34px;object-fit:contain"></span><span style="font-weight:700;color:var(--brand);font-size:14px;line-height:1.4">'+bidi(o.org||"")+'</span></div>';
 const row=(k,v)=>v?'<div class="orow"><b>'+k+'</b><span>'+bidi(v)+'</span></div>':"";
 const lang=o.lang?(OLANG[o.lang]||o.lang):"";
 let h=_mk+row("الجهة",o.org)+row("الدولة",o.country)+row(OKEYA==="level"?"الدرجة":"المكان",o[OKEYA])+((typeof OKIND!=="undefined"&&OKIND==="volunteer")?row("نمط التطوع",o.mode):((typeof OKIND!=="undefined"&&OKIND==="competition")?row("النمط",o.mode):""))+(OKEYB==="country"||OKEYB==="field"?"":row(OKEYB==="funding"?"التمويل":"المجال",o[OKEYB]))+(OKEYA==="level"?row("المجال",o.field):row("المجال",o.field))+row("اللغة",lang)+(o.opens_at?row("يفتح",dfm(o.opens_at)):"")+(o.deadline?row("يغلق",dfm(o.deadline)):"")+((typeof OKIND!=="undefined"&&OKIND==="scholarship")?[["مدة الدراسة",o.duration],["السن",o.age],["شرط اللغة",o.lang_req],["عدد المنح",o.awards]].map(p=>row(p[0],p[1]||"غير مذكور")).join(""):"");
 const _st=oStatus(o),_vf=oVerify(o),_up=oUpdated(o);h+=row("حالة الفرصة",_st.txt)+row("درجة التحقق",_vf.txt)+row("آخر تحديث",_up?dfm(_up):"");
 OSEC.forEach(([k,t])=>{var v=(o[k]==null?"":String(o[k])).trim();if(v){h+='<div class="osec"><h4>'+t+'</h4>'+fmt(v)+'</div>'}else if(k==="coverage"||k==="conditions"||k==="documents"){h+='<div class="osec"><h4>'+t+'</h4><p style="margin:0;color:#6B7186">غير مذكور في المصدر الرسمي</p></div>'}});
 if(o.sources&&String(o.sources).trim()){h+='<p class="onote">المصادر الرسمية'+(o.verified_at?' (آخر مراجعة '+dfm(o.verified_at)+')':'')+':<br>'+String(o.sources).split("\n").map(x=>x.trim()).filter(Boolean).map(u=>/^https?:\/\//.test(u)?'<a href="'+esc(u)+'" target="_blank" rel="noopener" style="color:var(--brand);word-break:break-all">'+esc(u.replace(/^https?:\/\//,"").slice(0,70))+'</a>':esc(u)).join("<br>")+'</p>'}
 h+='<p class="onote">تأكد من كل معلومة من الموقع الرسمي قبل التقديم، لأن الشروط والمواعيد والمبالغ ممكن تتغير.</p>';
 h+='<a class="obtn" style="margin-top:16px" href="'+esc(o.url)+'" target="_blank" rel="noopener">التقديم عبر الرابط الرسمي \u2190</a>';
 $("ob").innerHTML=h;$("ob").querySelectorAll(".ologo img").forEach(function(im){var bad=function(){var p=im.parentNode;im.remove();if(p&&!p.textContent.trim())p.textContent=p.dataset.l||"?"};im.onerror=bad;im.onload=function(){if(im.naturalWidth<=16)bad()}});$("ov").classList.add("on");document.body.style.overflow="hidden";
}
function closeO(){$("ov").classList.remove("on");document.body.style.overflow=""}
document.addEventListener("click",e=>{
 if(e.target.closest("[data-d]")){e.preventDefault();openO(+e.target.closest("[data-d]").dataset.d);return}
 if(e.target.id==="ov"||e.target.closest("#ox")){closeO();return}
 const c=e.target.closest("#out .ocard");
 if(c&&!e.target.closest("a,button"))openO(+c.dataset.i);
});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;closeO();const ow=document.getElementById("osel");if(ow){ow.classList.remove("open");const bb=document.getElementById("oselb");if(bb)bb.setAttribute("aria-expanded","false")}});
document.addEventListener("click",e=>{const a=e.target.closest("a.obtn[href]");if(!a)return;const inM=!!a.closest("#ov");const t=inM?$("ot2").textContent:(a.closest(".ocard")||document).querySelector("h3").textContent;athLog(OKIND==="volunteer"?"volunteer":(OKIND==="competition"?"competition":"scholarship"),inM?"details":"card",t)},true);
if($("mn"))$("mn").onclick=()=>$("dd").classList.toggle("on");
oload();

function openO(i){
 const o=ODATA[i];if(!o)return;rO(i);
 if(o._f)return;
 fetch(OCFG.URL+"/rest/v1/opportunities?id=eq."+encodeURIComponent(o.id)+"&select=*",{headers:{apikey:OCFG.KEY}}).then(r=>r.ok?r.json():null).then(a=>{
  if(!a||!a[0])return;Object.assign(o,a[0]);o._f=1;
  if($("ov").classList.contains("on")&&$("ot2").textContent===o.title){const sc=document.querySelector("#ov .omc");const t=sc?sc.scrollTop:0;rO(i);if(sc)sc.scrollTop=t}
 }).catch(()=>{});
}

/* deep link: /scholarships?id=<row id> opens that item's panel */
(function(){try{
 var m=location.search.match(/[?&]id=([^&]+)/);if(!m)return;
 var id=decodeURIComponent(m[1]),tries=0;
 var t=setInterval(function(){tries++;
  if(typeof ODATA!=="undefined"&&ODATA&&ODATA.length){
   clearInterval(t);
   for(var k=0;k<ODATA.length;k++){if(String(ODATA[k].id)===id){if(typeof openO==="function")openO(k);break}}
  }else if(tries>60){clearInterval(t)}
 },250);
}catch(e){}})();
