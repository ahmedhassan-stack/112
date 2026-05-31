# شركة الإبداع للمقاولات — موقع احترافي

## هيكل الملفات

```
construction-website/
├── index.html        ← الصفحة الرئيسية
├── about.html        ← من نحن
├── services.html     ← خدماتنا
├── projects.html     ← مشاريعنا
├── contact.html      ← تواصل معنا
├── quote.html        ← طلب عرض سعر
├── css/
│   ├── style.css       ← نظام التصميم والأنماط الأساسية
│   ├── animations.css  ← الحركات والتأثيرات
│   ├── responsive.css  ← التجاوب مع الشاشات
│   └── pages.css       ← أنماط خاصة بكل صفحة
├── js/
│   ├── config.js       ← إعدادات الشركة والسوشال ميديا
│   ├── main.js         ← الوظائف المشتركة
│   ├── loader.js       ← شاشة التحميل
│   ├── gallery.js      ← معرض المشاريع والـ Lightbox
│   ├── form.js         ← نماذج التواصل وعرض السعر
│   └── animations.js   ← جسيمات وكاروسيل وموازٍ
└── README.md
```

## تخصيص معلومات الشركة

افتح ملف `js/config.js` وعدّل القيم:

```javascript
const COMPANY_CONFIG = {
  whatsapp: "966XXXXXXXXX",      // رقم الواتساب بدون +
  phone: "+966XXXXXXXXX",        // رقم الهاتف
  email: "info@yourcompany.com", // البريد الإلكتروني
  address: "العنوان الكامل",      // عنوان الشركة
  companyName: "اسم شركتك",      // اسم الشركة بالعربية
  // ... باقي الحقول
};
```

## استبدال الصور

جميع الصور محملة من Unsplash. لاستبدالها:
1. ارفع صورك إلى مجلد `assets/`
2. استبدل روابط `https://images.unsplash.com/...` بمسارات محلية مثل `assets/your-image.jpg`

## الرفع على GitHub Pages

1. أنشئ repository جديداً على GitHub
2. ارفع جميع الملفات
3. اذهب إلى Settings → Pages
4. اختر Branch: main، Folder: / (root)
5. سيكون الموقع متاحاً على: `https://username.github.io/repo-name/`

## الرفع على أي استضافة

1. ارفع جميع الملفات عبر FTP أو cPanel
2. تأكد أن `index.html` في المجلد الرئيسي
3. الموقع يعمل مباشرة بدون أي إعداد إضافي

## توافق المتصفحات

- Chrome / Edge: ✅ كامل
- Firefox: ✅ كامل  
- Safari: ✅ كامل (مع بعض القيود على backdrop-filter)
- Mobile: ✅ متجاوب بالكامل

## الميزات

- ✅ RTL كامل (يمين لليسار)
- ✅ متجاوب مع جميع الشاشات
- ✅ شاشة تحميل متحركة
- ✅ جسيمات متحركة في الـ Hero
- ✅ معرض مشاريع مع فلترة وـ Lightbox
- ✅ نموذج متعدد الخطوات مع واتساب
- ✅ مؤشر مخصص للـ Desktop
- ✅ تأثيرات Glass Morphism وـ Chrome
- ✅ عدادات متحركة
- ✅ كاروسيل آراء العملاء
- ✅ زر واتساب عائم مع نبضة
- ✅ فريق مع تأثير Flip
- ✅ FAQ Accordion
