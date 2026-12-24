/* أثر — حركة الكروت: دخول متدرّج عند الظهور + عدّ الأرقام + استجابة اللمس
   الكروت ظاهرة افتراضيًا. الجافاسكريبت هو اللي يخفي كارت لحظة (c2wait) قبل ما يظهره (c2in)،
   وفيه أكتر من شبكة أمان بترجّع كل الكروت ظاهرة لو أي حاجة فشلت. */
(function(){
  try{
    var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    var waiting=[];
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

    /* ===== دخول الكروت ===== */
    function delayOf(el){
      var d=parseInt(el.style.getPropertyValue('--d')||'0',10);
      if(isNaN(d)||d<0){d=0}
      if(d>8){d=8}
      return d;
    }
    function reveal(el,animate){
      if(!el||!el.parentNode)return;
      var d=delayOf(el);
      if(animate){
        el.classList.add('c2in');
        setTimeout(function(){el.classList.add('c2done')},d*44+700);
        setTimeout(function(){el.classList.remove('c2wait','c2in','c2done')},d*44+1500);
      }else{
        el.classList.remove('c2wait','c2in','c2done');
      }
    }
    function inView(el){
      var r=el.getBoundingClientRect();
      var h=window.innerHeight||document.documentElement.clientHeight||0;
      return r.height>0&&r.top<h+60&&r.bottom>-60;
    }
    /* بيمشي على الكروت المخفية: اللي في الشاشة بيظهر، والباقي يستنى السكرول */
    function check(force){
      if(!waiting.length)return;
      var keep=[];
      for(var i=0;i<waiting.length;i++){
        var el=waiting[i];
        if(!el||!el.parentNode||!document.contains(el)){continue}
        if(force||inView(el)){reveal(el,!force)}
        else{keep.push(el)}
      }
      waiting=keep;
    }
    var ticking=false;
    function onScroll(){
      if(ticking)return;
      ticking=true;
      requestAnimationFrame(function(){ticking=false;check()});
    }
    function scan(){
      var cards=document.querySelectorAll('.c2:not([data-c2w])');
      if(!cards.length)return;
      for(var i=0;i<cards.length;i++){
        var el=cards[i];
        el.setAttribute('data-c2w','1');
        var d=parseInt(el.style.getPropertyValue('--d')||'0',10);
        if(!isNaN(d)&&d>8){el.style.setProperty('--d','8')}
        if(RM)continue;                     /* تقليل الحركة: مفيش إخفاء خالص */
        if(!inView(el)){el.classList.add('c2wait');waiting.push(el)}
      }
      check();
      setTimeout(function(){check()},1200);   /* شبكة أمان: اللي في الشاشة يظهر */
      setTimeout(function(){check(true)},7000); /* شبكة أمان أخيرة: كل حاجة تظهر */
    }

    var timer=null;
    function run(){clearSkeleton();prepCnt();prepChips();scan()}
    function schedule(){if(timer)clearTimeout(timer);timer=setTimeout(run,90)}
    var mo=new MutationObserver(function(){schedule()});
    mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll);
    window.addEventListener('orientationchange',onScroll);
    window.addEventListener('load',function(){check();setTimeout(function(){check()},300)});
    window.addEventListener('pageshow',function(){check();setTimeout(function(){check(true)},400)});
    document.addEventListener('visibilitychange',function(){if(!document.hidden){check()}});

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
    function boot(){skeleton();founderLine();scan();setTimeout(run,120);setTimeout(function(){check(true)},7000)}
    if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',boot)}else{boot()}
  }catch(e){}
})();
/* Provider marks (i/logos/map.js): give cards whose provider has no stored mark its real logo. */
(function(){var M=window.LOGOMAP||{};if(M&&Object.keys(M).length){window.OMARK=Object.assign(window.OMARK||{},M);if(window.MARKS)Object.assign(window.MARKS,M);}})();
