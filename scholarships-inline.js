const OKIND="scholarship",OKEYA="level",OKEYB="country",OUNIT="منحة",OGO="قدّم الآن",OEMPTY_T="لسه مفيش منح منشورة",OEMPTY_P="هنضيف منح حقيقية بمواعيدها وروابطها الرسمية أول ما تتاح.",OEMPTY_ICON='<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 10v6"/>';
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
