/* أثر — حركة الأرقام (عدّ تصاعدي) للكروت الجديدة */
(function(){
  try{
    var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(RM)return;
    function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
    function up(el,dur){
      var to=parseInt(String(el.getAttribute('data-to')||'').replace(/,/g,''),10);
      if(isNaN(to)||to<1){return}
      var t0=null;
      el.textContent='0';
      function step(t){
        if(t0===null)t0=t;
        var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
        el.textContent=fmt(Math.round(to*e));
        if(k<1){requestAnimationFrame(step)}
        else{el.textContent=fmt(to)}
      }
      requestAnimationFrame(step);
    }
    function prepCnt(){
      var el=document.getElementById('cnt');
      if(!el||el.querySelector('.cu'))return;
      var m=/^([\d,]+)\s*([\s\S]*)$/.exec((el.textContent||'').trim());
      if(!m)return;
      var to=parseInt(m[1].replace(/,/g,''),10);
      if(isNaN(to)||to<1)return;
      el.innerHTML='<b class="cu" data-to="'+to+'">0</b>'+(m[2]?' '+m[2]:'');
      up(el.querySelector('.cu'),650);
    }
    function prepChips(root){
      var nodes=(root||document).querySelectorAll('.chip small, .stat b, .st3 b');
      for(var i=0;i<nodes.length;i++){
        var s=nodes[i];
        if(s.getAttribute('data-to'))continue;
        var t=(s.textContent||'').trim().replace(/,/g,'');
        if(!/^\d+$/.test(t))continue;
        var n=parseInt(t,10);
        if(n<1)continue;
        s.setAttribute('data-to',n);
        up(s,n<1000?600:800);
      }
    }
    function skeleton(){
      var out=document.getElementById('out');
      if(!out)return;
      if(out.querySelector('.ocard,.card,.empty,.skcard'))return;
      for(var k=0;k<4;k++){var d=document.createElement('div');d.className='skcard';out.appendChild(d)}
    }
    function clearSkeleton(){
      var out=document.getElementById('out');
      if(!out)return;
      if(!out.querySelector('.ocard,.card,.empty'))return;
      var sk=out.querySelectorAll('.skcard');
      for(var k=0;k<sk.length;k++){sk[k].parentNode.removeChild(sk[k])}
    }
    var timer=null;
    function run(){clearSkeleton();prepCnt();prepChips()}
    function schedule(){if(timer)clearTimeout(timer);timer=setTimeout(run,90)}
    var mo=new MutationObserver(function(){schedule()});
    mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
    function founderLine(){
      var el=document.querySelector('.fndbar-rl');
      if(!el)return;
      if(!('IntersectionObserver' in window)){el.classList.add('draw');return}
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(e.isIntersecting){e.target.classList.remove('draw');void e.target.offsetWidth;e.target.classList.add('draw')}
          else{e.target.classList.remove('draw')}
        })
      },{threshold:.6});
      io.observe(el);
    }
    function boot(){skeleton();founderLine();setTimeout(run,120)}
    if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',boot)}else{boot()}
  }catch(e){}
})();
