const OKIND="volunteer",OKEYA="place",OKEYB="field",OKEYC="mode",OUNIT="فرصة",OGO="شارك الآن",OEMPTY_T="لسه مفيش فرص تطوع منشورة",OEMPTY_P="هنضيف فرص تطوع حقيقية بروابطها الرسمية أول ما تتاح.",OEMPTY_ICON='<path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6.6 5.5 5.5 0 0 1 21.5 12C19 16.4 12 21 12 21z"/>';
(function(){
 ["cnt","fa","fb","fc","out"].forEach(function(id){
  var el=document.getElementById(id);
  if(!el)return;
  if(id==="cnt")el.textContent="";
  else el.innerHTML="";
 });
})();

(function(){
 var pageKind=OKIND;
 try{
  var cacheKey="ath_o_"+pageKind;
  var cached=JSON.parse(localStorage.getItem(cacheKey)||"null");
  if(Array.isArray(cached))localStorage.setItem(cacheKey,JSON.stringify(cached.filter(function(row){return row&&row.kind===pageKind})));
 }catch(e){}
 var nativeFetch=window.fetch.bind(window);
 window.fetch=function(resource,init){
  try{
   var raw=typeof resource==="string"?resource:(resource&&resource.url);
   var url=new URL(raw,location.href);
   if(url.origin==="https://jedjixrybyxhanaqokre.supabase.co"&&url.pathname==="/rest/v1/opportunities"){
    url.searchParams.set("kind","eq."+pageKind);
    resource=typeof resource==="string"?url.toString():new Request(url.toString(),resource);
   }
  }catch(e){}
  return nativeFetch(resource,init);
 };
})();
