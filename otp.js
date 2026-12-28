/* ==========================================================================
   الفرسان — تحقق رقم الموبايل
   ملف واحد بيتحكم في طريقة التحقق. الوضع الافتراضي: مقفول (من غير كود).

   الإعدادات من cloud-config.js → FURSAN_HUB.otp:
     mode:     'off' | 'wa'
     endpoint: عنوان الوركر (Cloudflare) — مطلوب لو mode = 'wa'
     waNumber: رقم واتساب الأعمال بالصيغة الدولية من غير +

   الوضع 'off'  : مفيش كود خالص. التسجيل بيفتح على طول.
   الوضع 'wa'   : العميل يبعت رسالة من رقمه على واتساب، والوركر يرد عليه
                  بكود جوه نافذة الـ٢٤ ساعة، والموقع يتأكد من الكود.

   عشان نفعّل التحقق بعدين: غيّر mode لـ'wa' وحط endpoint. مفيش أي تعديل تاني.
   ========================================================================== */
(function () {
  'use strict';

  var HUB = window.FURSAN_HUB || {};
  var CFG = HUB.otp || {};
  var MODE = String(CFG.mode || 'off');
  var ENDPOINT = String(CFG.endpoint || '').replace(/\/+$/, '');
  var WA_NUMBER = String(CFG.waNumber || '').replace(/\D/g, '');

  function live() { return MODE === 'wa' && !!ENDPOINT; }

  function post(path, data) {
    return fetch(ENDPOINT + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data || {})
    }).then(function (r) {
      return r.json().catch(function () { return {}; });
    });
  }

  /* بيبدأ التحقق. بيرجع {mode:'off'} لو التحقق مقفول، أو {mode:'wa', token, waLink}. */
  function start(phone) {
    if (!live()) return Promise.resolve({ mode: 'off' });
    return post('/start', { phone: phone }).then(function (j) {
      if (!j || !j.token) return { mode: 'off' };
      return { mode: 'wa', token: j.token, waLink: j.waLink || '' };
    });
  }

  /* بيتأكد من الكود. لو التحقق مقفول بيرجع true على طول. */
  function check(phone, token, code) {
    if (!live()) return Promise.resolve(true);
    return post('/verify', { phone: phone, token: token, code: code }).then(function (j) {
      return !!(j && j.ok);
    });
  }

  window.FURSAN_OTP = {
    mode: function () { return live() ? 'wa' : 'off'; },
    start: start,
    check: check,
    waNumber: WA_NUMBER
  };
})();
