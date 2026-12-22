/* ===== مكتبة الفرص — قسم داخل لوحة أثر ===== */
(function(){
  var LIB={
    reviewQueue:function(){return fetch(CFG.URL+'/rest/v1/rpc/opp_review_queue',{method:'POST',headers:{apikey:CFG.KEY,Authorization:'Bearer '+tok,'Content-Type':'application/json'},body:'{}'}).then(function(r){return r.json()})},
    enrich:function(id,details,src){return fetch(CFG.URL+'/rest/v1/rpc/opp_enrich',{method:'POST',headers:{apikey:CFG.KEY,Authorization:'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify({p_id:id,p_details:details,p_source:src})}).then(function(r){return r.json()})},
    review:function(id,action,reason){return fetch(CFG.URL+'/rest/v1/rpc/opp_review',{method:'POST',headers:{apikey:CFG.KEY,Authorization:'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify({p_id:id,p_action:action,p_reason:reason||null,p_points:10})}).then(function(r){return r.json()})},
    publishedCount:function(){return fetch(CFG.URL+'/rest/v1/opp_public?select=id',{headers:{apikey:CFG.KEY,Authorization:'Bearer '+CFG.KEY}}).then(function(r){return r.ok?r.json():null}).then(function(d){return Array.isArray(d)?d.length:null}).catch(function(){return null})}};
  var D={scholarship:[['about','عن المنحة'],['coverage','التغطية والقيمة'],['duration','مدة المنحة'],['awards','عدد الجوائز'],['conditions','الشروط والأهلية'],['docs','الوثائق المطلوبة'],['steps','خطوات التقديم']],
    course:[['about','عن الكورس'],['duration','المدة'],['level','المستوى'],['cost','التكلفة'],['cert','الشهادة'],['syllabus','المحاور'],['enroll','طريقة التسجيل']],
    volunteering:[['about','عن التطوع'],['roles','الأدوار المتاحة'],['hoursWeek','الساعات الأسبوعية'],['conditions','الشروط'],['steps','خطوات الانضمام'],['freeApply','مجاني للتقديم'],['mena','متاح للمصريين والعرب']],
    competition:[['about','عن المسابقة'],['prizes','الجوائز'],['conditions','شروط المشاركة'],['docs','الوثائق'],['steps','خطوات التقديم'],['timeline','مواعيد المراحل']],
    training:[['about','عن التدريب'],['duration','المدة'],['stipend','المكافأة'],['conditions','الشروط'],['steps','خطوات التقديم']],
    forum:[['about','عن المنتدى'],['coverage','التغطية'],['fees','الرسوم'],['steps','خطوات التقديم']]};
  var TL={scholarship:'منحة',course:'كورس',training:'تدريب',competition:'مسابقة',volunteering:'تطوع',forum:'منتدى'};
  var rows=[];
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function build(){
    var tabs=document.querySelector('.tabs');if(!tabs||document.getElementById('t4'))return;
    var b=el('button',null,'مكتبة الفرص');b.id='t4';tabs.appendChild(b);
    var wrap=document.querySelector('#v3').parentNode;
    var v=el('div');v.id='v4';v.style.display='none';
    v.innerHTML='<div class="note">قسم مكتبة الفرص: تُراجع الفرص المقدَّمة هنا، وتُثرى تفاصيلها من المصدر الرسمي قبل النشر. البيانات من قاعدة أثر نفسها.</div>'+
      '<div class="stats" style="grid-template-columns:repeat(2,1fr)"><div class="st"><div><small>في الطابور</small><b id="lq0">0</b></div></div><div class="st a"><div><small>منشورة في المكتبة</small><b id="lq1">0</b></div></div></div>'+
      '<div class="tools"><button class="btn ghost" id="lrf">تحديث</button></div>'+
      '<div class="card"><table><thead><tr><th>النوع</th><th>العنوان</th><th>المُقدِّم</th><th>وسيلة التواصل</th><th class="hm">الجهة</th><th>الحالة</th><th>إجراء</th></tr></thead><tbody id="ltb"></tbody></table></div>';
    wrap.appendChild(v);
    b.addEventListener('click',function(){show()});
    ['t1','t2','t3'].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener('click',hide)});
    document.getElementById('lrf').addEventListener('click',load);
    function hide(){v.style.display='none'}
    function show(){v.style.display='';['v1','v2','v3'].forEach(function(id){var e=document.getElementById(id);if(e)e.style.display='none'});['t1','t2','t3'].forEach(function(id){var e=document.getElementById(id);if(e)e.classList.remove('on')});b.classList.add('on');load()}
  }
  function rowHtml(r){
    return '<tr data-row="'+r.id+'"><td>'+TL[r.type]+'</td><td>'+esc(r.title)+'</td><td>'+esc(r.submitter_name||'')+'</td><td dir="ltr" style="white-space:nowrap">'+esc(r.submitter_contact||'')+'</td><td class="hm">'+esc((r.meta&&(r.meta.org||r.meta.platform))||'')+'</td>'+
      '<td><span class="pill p-new">قيد المراجعة</span></td>'+
      '<td style="white-space:nowrap"><button class="btn ghost" data-lid="'+r.id+'">إثراء</button> '+
      '<button class="btn ok" data-acc="'+r.id+'">قبول</button> '+
      '<button class="btn no" data-rej="'+r.id+'">رفض</button></td></tr>';
  }
  function paint(){
    var tb=document.getElementById('ltb');if(!tb)return;
    document.getElementById('lq0').textContent=rows.length;
    if(!rows.length){tb.innerHTML='<tr><td colspan="5" class="empty">مفيش فرص في الطابور.</td></tr>';return}
    tb.innerHTML=rows.map(rowHtml).join('');
    tb.querySelectorAll('[data-lid]').forEach(function(b){b.addEventListener('click',function(){openEnrich(b.getAttribute('data-lid'))})});
    tb.querySelectorAll('[data-acc]').forEach(function(b){b.addEventListener('click',function(){askAccept(b.getAttribute('data-acc'))})});
    tb.querySelectorAll('[data-rej]').forEach(function(b){b.addEventListener('click',function(){askReject(b.getAttribute('data-rej'))})});
  }
  function load(){
    var tb=document.getElementById('ltb');if(!tb)return;
    tb.innerHTML='<tr><td colspan="5" class="empty">جارٍ التحميل…</td></tr>';
    var lq1=document.getElementById('lq1');
    if(lq1)LIB.publishedCount().then(function(n){if(n!=null)lq1.textContent=n});
    LIB.reviewQueue().then(function(d){
      rows=Array.isArray(d)?d:[];
      paint();
    }).catch(function(e){tb.innerHTML='<tr><td colspan="5" class="empty">تعذّر تحميل الطابور: '+esc(e&&e.message||'')+'</td></tr>'});
  }
  function close(){document.getElementById('md').classList.remove('on')}
  function openModal(html,wire){
    var mb=document.getElementById('mb'),md=document.getElementById('md');
    mb.innerHTML=html;md.classList.add('on');
    if(wire)wire(mb);
  }
  function byId(id){return rows.filter(function(x){return x.id===id})[0]}
  function askAccept(id){
    var r=byId(id);if(!r)return;
    openModal('<h2>قبول الفرصة</h2><div class="row"><span>العنوان</span><b style="max-width:60%;text-align:left">'+esc(r.title)+'</b></div>'+
      '<div class="msg">بالقبول هتظهر الفرصة في المكتبة العامة فورًا، وهتتسجل في رصيد المساهم.</div>'+
      '<div class="acts"><button class="btn ok" id="lok">تأكيد القبول والنشر</button><button class="btn ghost" id="lcancel">إلغاء</button></div><div class="err" id="lerr"></div>',function(mb){
      mb.querySelector('#lcancel').addEventListener('click',close);
      mb.querySelector('#lok').addEventListener('click',function(){
        this.disabled=true;
        LIB.review(id,'approve','').then(function(res){
          if(res&&res.code){mb.querySelector('#lerr').textContent='خطأ: '+(res.message||res.code);return}
          close();load();
        }).catch(function(e){mb.querySelector('#lerr').textContent='تعذّر: '+e.message});
      });
    });
  }
  function askReject(id){
    var r=byId(id);if(!r)return;
    openModal('<h2>رفض الفرصة</h2><div class="row"><span>العنوان</span><b style="max-width:60%;text-align:left">'+esc(r.title)+'</b></div>'+
      '<div class="note" style="margin-top:10px">اكتب سبب الرفض — بيظهر للمساهم في صفحة التتبع.</div>'+
      '<label style="display:block;font-weight:700;font-size:13px;margin:10px 0 4px">سبب الرفض</label>'+
      '<textarea id="lreason" rows="3" style="width:100%;padding:10px;border:1px solid var(--line);border-radius:10px;font:inherit" placeholder="مثال: الرابط لا يفتح / الفرصة منتهية / التفاصيل غير مكتملة"></textarea>'+
      '<div class="acts"><button class="btn no" id="lok">تأكيد الرفض</button><button class="btn ghost" id="lcancel">إلغاء</button></div><div class="err" id="lerr"></div>',function(mb){
      mb.querySelector('#lcancel').addEventListener('click',close);
      mb.querySelector('#lok').addEventListener('click',function(){
        var why=mb.querySelector('#lreason').value.trim();
        if(!why){mb.querySelector('#lerr').textContent='اكتب سبب الرفض الأول.';return}
        this.disabled=true;
        LIB.review(id,'reject',why).then(function(res){
          if(res&&res.code){mb.querySelector('#lerr').textContent='خطأ: '+(res.message||res.code);return}
          close();load();
        }).catch(function(e){mb.querySelector('#lerr').textContent='تعذّر: '+e.message});
      });
    });
  }
  function openEnrich(id){
    var r=byId(id);if(!r)return;
    var fs=D[r.type]||D.scholarship,d=r.details||{};
    openModal('<h2>إثراء: '+esc(r.title)+'</h2><div class="row"><span>النوع</span><b>'+TL[r.type]+'</b></div><div class="row"><span>المصدر</span><a href="'+esc(r.url)+'" target="_blank" rel="noopener">افتح الصفحة الرسمية</a></div>'+
      '<div class="note" style="margin-top:10px">املأ من المصدر الرسمي. أي حقل مش مذكور اكتب فيه: غير مذكور</div>'+
      '<div class="of" id="lof">'+fs.map(function(f){var v=d[f[0]];if(Array.isArray(v))v=v.join('\n');return '<label style="grid-column:1/-1">'+f[1]+'<textarea data-k="'+f[0]+'" rows="2" style="width:100%;padding:9px;border:1px solid var(--line);border-radius:10px;font:inherit">'+esc(v||'')+'</textarea></label>'}).join('')+
      '<label style="grid-column:1/-1">رابط المصدر الرسمي<input id="lsrc" dir="ltr" value="'+esc(r.source_url||r.url)+'"></label></div>'+
      '<div class="acts"><button class="btn" id="lsave">حفظ التحقق</button><button class="btn ok" id="lapp">حفظ وقبول ونشر</button><button class="btn ghost" id="lclose">إغلاق</button></div><div class="err" id="lerr"></div>',function(mb){
      mb.querySelector('#lclose').addEventListener('click',close);
      function collect(){var o={};mb.querySelectorAll('#lof [data-k]').forEach(function(t){var v=t.value.trim();o[t.getAttribute('data-k')]=v.indexOf('\n')>-1?v.split('\n').map(function(s){return s.trim()}).filter(Boolean):v});return o}
      mb.querySelector('#lsave').addEventListener('click',function(){
        LIB.enrich(id,collect(),mb.querySelector('#lsrc').value.trim()).then(function(res){if(res&&res.code){mb.querySelector('#lerr').textContent='خطأ: '+(res.message||res.code);return}close();load()});
      });
      mb.querySelector('#lapp').addEventListener('click',function(){
        LIB.enrich(id,collect(),mb.querySelector('#lsrc').value.trim()).then(function(){return LIB.review(id,'approve','')})
          .then(function(res){if(res&&res.code){mb.querySelector('#lerr').textContent='خطأ: '+(res.message||res.code);return}close();load()});
      });
    });
  }
  build();
})();
