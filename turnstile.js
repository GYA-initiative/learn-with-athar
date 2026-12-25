/* ATHAR: Cloudflare Turnstile guard for the public forms.
   Renders the widget next to the submit button, and attaches the token to the
   three public write calls so the database can verify it (see public.turnstile_guard). */
(function () {
  var KEY = "0x4AAAAAAHBRsqe3C5XaihML";

  function token() {
    var i = document.querySelector('input[name="cf-turnstile-response"]');
    return i && i.value ? i.value : "";
  }

  function toast(msg) {
    var d = document.getElementById("ts-toast");
    if (!d) {
      d = document.createElement("div");
      d.id = "ts-toast";
      d.dir = "rtl";
      d.style.cssText =
        "position:fixed;left:0;right:0;bottom:18px;margin:0 auto;max-width:430px;" +
        "background:#3f2a47;color:#f0eada;font-family:Cairo,system-ui,sans-serif;" +
        "font-size:15px;line-height:1.7;padding:14px 18px;border-radius:14px;" +
        "box-shadow:0 8px 24px rgba(0,0,0,.28);z-index:99999;text-align:center;display:none";
      document.body.appendChild(d);
    }
    d.textContent = msg;
    d.style.display = "block";
    clearTimeout(d._t);
    d._t = setTimeout(function () { d.style.display = "none"; }, 8000);
  }

  function render() {
    if (!window.turnstile || document.querySelector(".ts-box")) return;
    var forms = [].slice.call(document.querySelectorAll("form"));
    for (var i = 0; i < forms.length; i++) {
      var f = forms[i];
      if (f.offsetParent === null) continue;
      var b = f.querySelector('button[type="submit"], button:not([type])');
      if (!b) continue;
      var box = document.createElement("div");
      box.className = "ts-box";
      box.style.cssText = "margin:12px 0;display:flex;justify-content:center;min-height:65px";
      f.insertBefore(box, b);
      var inner = document.createElement("div");
      box.appendChild(inner);
      try {
        window.turnstile.render(inner, { sitekey: KEY, language: "ar", theme: "light" });
      } catch (e) {}
      return;
    }
  }

  var s = document.createElement("script");
  s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&hl=ar";
  s.async = true;
  s.defer = true;
  s.onload = function () {
    render();
    setTimeout(render, 1200);
    setTimeout(render, 3000);
  };

  /* pages that build their form later (the library's add-opportunity panel) */
  function later() {
    if (document.querySelector(".ts-box")) return;
    setTimeout(render, 300);
  }
  document.addEventListener("click", later, true);
  try {
    new MutationObserver(function () {
      if (document.querySelector(".ts-box")) return;
      clearTimeout(window._tsT);
      window._tsT = setTimeout(render, 400);
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  document.head.appendChild(s);

  var of = window.fetch;
  window.fetch = function (u, o) {
    var url = typeof u === "string" ? u : (u && u.url) || "";
    if (/rest\/v1\/(feedback|rpc\/submit_volunteer_request|rpc\/opp_submit)/.test(url)) {
      var t = token();
      if (t) {
        o = o || {};
        var h = new Headers(o.headers || {});
        h.set("x-turnstile-token", t);
        o.headers = h;
      }
    }
    return of.call(this, u, o).then(function (r) {
      if (r && (r.status === 400 || r.status === 409 || r.status === 500)) {
        r.clone().text().then(function (txt) {
          if (txt && txt.indexOf("captcha_failed") > -1) {
            toast("لازم تأكد إنك مش روبوت الأول: علّم على المربع اللي فوق زرار الإرسال، وبعدين ابعت تاني.");
          }
        }).catch(function () {});
      }
      return r;
    });
  };
})();
