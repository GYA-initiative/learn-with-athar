const OKIND="competition",OKEYA="place",OKEYB="field",OKEYC="mode",OUNIT="مسابقة",OGO="اعرف التفاصيل",OEMPTY_T="لسه مفيش مسابقات منشورة",OEMPTY_P="هنضيف مسابقات وهاكاثونات حقيقية بروابطها الرسمية أول ما تتاح.",OEMPTY_ICON='<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4z"/><path d="M17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3"/>';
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
