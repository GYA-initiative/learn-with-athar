/* أثر — حركة الكروت: دخول متدرّج عند الظهور + عدّ الأرقام + استجابة اللمس */
(function(){
  try{
    var root=document.documentElement;
    if(root.className.indexOf('c2anim')<0){root.className+=' c2anim'}
    var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
    function up(el,dur){
      var to=parseInt(String(el.getAttribute('data-to')||'').replace(/,/g,''),10);
      if(isNaN(to)||to<1){return}
      if(RM){el.textContent=fmt(to);return}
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

    /* ===== دخول الكروت: كل كارت يظهر لمّا يدخل الشاشة، بتتابع بسيط بين الكروت ===== */
    var CIO=null;
    function delayOf(el){
      var d=parseInt(el.style.getPropertyValue('--d')||'0',10);
      if(isNaN(d)||d<0){d=0}
      if(d>8){d=8}
      return d;
    }
    function settle(el){
      var d=delayOf(el);
      setTimeout(function(){el.classList.add('settled')},d*44+720);
    }
    function markIn(el){
      if(el.classList.contains('in')){return}
      el.classList.add('in');
      settle(el);
    }
    if(!RM&&'IntersectionObserver' in window){
      CIO=new IntersectionObserver(function(es){
        for(var i=0;i<es.length;i++){
          var e=es[i];
          if(e.isIntersecting){markIn(e.target);CIO.unobserve(e.target)}
        }
      },{rootMargin:'0px 0px -40px 0px',threshold:.05});
    }
    function scan(){
      var cards=document.querySelectorAll('.c2:not([data-c2w])');
      for(var i=0;i<cards.length;i++){
        var el=cards[i];
        el.setAttribute('data-c2w','1');
        var d=parseInt(el.style.getPropertyValue('--d')||'0',10);
        if(!isNaN(d)&&d>8){el.style.setProperty('--d','8')}
        if(RM||!CIO){markIn(el);continue}
        CIO.observe(el);
      }
    }
    /* شبكة أمان: أي كارت واضح في الشاشة وما ظهرش خلال لحظة، يظهر */
    function rescue(){
      var cards=document.querySelectorAll('.c2:not(.in)');
      var h=window.innerHeight||document.documentElement.clientHeight||0;
      for(var i=0;i<cards.length;i++){
        var r=cards[i].getBoundingClientRect();
        if(r.height>0&&r.top<h&&r.bottom>0){markIn(cards[i])}
      }
    }

    var timer=null;
    function run(){clearSkeleton();prepCnt();prepChips();scan();setTimeout(rescue,400)}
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
    function boot(){skeleton();founderLine();scan();setTimeout(run,120);setTimeout(failsafe,4000)}
    /* لو أي سبب خلّى نظام الظهور ما اشتغلش، الكروت متفضلش مخفية */
    function failsafe(){
      try{
        if(document.querySelector('.c2.in'))return;
        var all=document.querySelectorAll('.c2');
        for(var i=0;i<all.length;i++){all[i].classList.add('in','settled')}
      }catch(e){}
    }
    if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',boot)}else{boot()}
  }catch(e){}
})();
