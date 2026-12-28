/* بوابة الفرسان — إعدادات السيرفر والأنظمة
   نفس مشروع Firebase بتاع نظام المطاعم، عشان الجلسة تتشارك بين الأنظمة كلها
   على نفس الدومين ah890364-cloud.github.io من غير تسجيل دخول تاني. */
window.FURSAN_HUB = {
  firebase: {
    apiKey: "AIzaSyDANyJa44xjIdjTXd3HtVWOkS9K_FmVHsI",
    authDomain: "fursan-restaurant.firebaseapp.com",
    projectId: "fursan-restaurant",
    storageBucket: "fursan-restaurant.firebasestorage.app",
    messagingSenderId: "553726757366",
    appId: "1:553726757366:web:bfffae858f274605d51fd7"
  },

  /* ---------- تحقق رقم الموبايل ----------
     mode: 'off'  = مفيش كود (الوضع الحالي)
           'wa'   = كود على واتساب عن طريق الوركر
     endpoint: عنوان الوركر بعد ما يترفع على Cloudflare
     waNumber: رقم واتساب الأعمال بالصيغة الدولية من غير + */
  otp: {
    mode: 'off',
    endpoint: '',
    waNumber: '201021332453'
  },

  /* لينك كل نظام — غيّر اللينك هنا وبس لو اتغير */
  systems: {
    restaurant: {
      name: "نظام المطاعم",
      url: "https://ah890364-cloud.github.io/fursan-restaurant-system/",
      status: "live",
      gate: "restaurant"
    },
    clinic: {
      name: "نظام العيادات",
      url: "https://ah890364-cloud.github.io/fursan-clinic-system/",
      status: "live",
      gate: "clinic"
    },
    monitor: {
      name: "نظام المراقبة",
      url: "https://ah890364-cloud.github.io/fursan-restaurant-system/?v=team",
      status: "live",
      gate: "restaurant"
    }
  }
};
