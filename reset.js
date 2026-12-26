'use strict';
const AUTH = "https://jedjixrybyxhanaqokre.supabase.co/auth/v1";
const PUBLIC_API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZGppeHJ5Ynl4aGFuYXFva3JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MDI4NTYsImV4cCI6MjExMTI3ODg1Nn0.cDuijI1dkCsTh5ycPHUPCugEI1_4xQxCko-uhGBEVJs";
const form = document.getElementById('reset-form');
const status = document.getElementById('status');
const returnLink = document.getElementById('return-link');
const accountEmail = document.getElementById('account-email');
const password = document.getElementById('new-pass');
const confirmation = document.getElementById('confirm-pass');
const submit = form.querySelector('button');
const fragment = new URLSearchParams(location.hash.slice(1));
let token = fragment.get('type') === 'recovery' ? fragment.get('access_token') : null;
const linkError = fragment.has('error') || new URLSearchParams(location.search).has('error');
fragment.delete('access_token');
fragment.delete('refresh_token');
if (location.hash || location.search) history.replaceState(null, '', '/reset');
const expiredText = 'رابط الاستعادة غير صالح أو انتهت مدته. اطلب رابط جديد وافتحه من الإيميل.';
function end(message) {
  token = null;
  form.reset();
  form.hidden = true;
  status.textContent = message;
  returnLink.hidden = false;
}
function auth(path, method, body) {
  return fetch(AUTH + path, {
    method,
    credentials: 'omit',
    cache: 'no-store',
    redirect: 'error',
    headers: {'apikey': PUBLIC_API_KEY, 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json'},
    body: body ? JSON.stringify(body) : undefined,
  });
}
async function start() {
  if (linkError || !token) return end(expiredText);
  let email;
  try {
    const response = await auth('/user', 'GET');
    if (response.status === 401 || response.status === 403) return end(expiredText);
    if (!response.ok) throw new Error();
    email = (await response.json()).email;
    if (!email) return end(expiredText);
  } catch {
    return end('اتعذر التحقق من الرابط دلوقتي. جرّب تفتح الرابط من الإيميل تاني.');
  }
  status.textContent = 'اكتب إيميل حسابك عشان تتأكد إنك بتغيّر كلمة السر للحساب الصح.';
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (accountEmail.value.trim().toLowerCase() !== email.toLowerCase()) {
      status.textContent = 'الإيميل اللي كتبته مش هو الحساب المرتبط بالرابط.';
      accountEmail.focus();
      return;
    }
    if (password.value !== confirmation.value) {
      status.textContent = 'كلمتا السر مش متطابقتين. اكتبهم تاني.';
      confirmation.focus();
      return;
    }
    submit.disabled = true;
    status.textContent = 'جاري حفظ كلمة السر…';
    try {
      const response = await auth('/user', 'PUT', {password: password.value});
      if (response.status === 401 || response.status === 403) return end(expiredText);
      if (!response.ok) {
        const failure = await response.json().catch(() => ({}));
        status.textContent = ['weak_password', 'same_password'].includes(failure.code)
          ? 'اختار كلمة سر أقوى ومختلفة عن القديمة.'
          : 'مقدرناش نحفظ كلمة السر دلوقتي. جرّب تاني.';
        return;
      }
      const revoke = auth('/logout?scope=local', 'POST').catch(() => {});
      end('تم تغيير كلمة السر. ارجع للوحة الإدارة وسجّل دخولك بكلمة السر الجديدة.');
      await revoke;
    } catch {
      status.textContent = 'الاتصال انقطع. جرّب تاني أو سجّل الدخول للتأكد إن التغيير تم.';
    } finally {
      submit.disabled = false;
    }
  });
  form.hidden = false;
}
start();
