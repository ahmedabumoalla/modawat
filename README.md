# تجربة مداواة التفاعلية — النسخة النهائية للمؤتمر

منصة عربية RTL مصممة أولًا لشاشة iPad أفقية، تحول مجمع مداواة إلى تجربة استكشاف سينمائية تعتمد على صورة الموقع الجوية الحقيقية وصور المرافق الأصلية.

## ما تحتويه التجربة

- خريطة 2.5D للمجمع مع المستشفى والمطاعم والمجمع الرياضي
- سبعة مرافق داخل المستشفى وتسعة تخصصات طبية
- مطعم حلم ومطعم الحديقة وريحان وجبنة
- كرة القدم وكرة السلة والبادل
- معارض لمسية RTL مع صور مصغرة ووضع ملء الشاشة
- عرض تلقائي للمؤتمر يتوقف فور لمس الشاشة
- وضع معايرة للعلامات عبر `?calibrate=1`
- PWA وSerwist للعمل دون اتصال في نسخة الإنتاج

## التشغيل

```powershell
npm install
npm run dev
```

افتح:

```text
http://localhost:3000
```

المعايرة:

```text
http://localhost:3000/?calibrate=1
```

## التحقق قبل التسليم

```powershell
npm run lint
npm run typecheck
npm run build
```

أو شغّل:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\verify-phase2.ps1
```

## المحتوى والصور

- الصور موزعة داخل `public/assets` حسب المرفق والوجهة
- جميع صور العرض محسنة بصيغة WebP وبحد أقصى 2200 بكسل
- الفهرس الكامل موجود في `docs/ASSET_CATALOG.md`
- أرشيف مقهى 19 جاهز داخل `public/assets/restaurants/cafe-19` لكنه غير ظاهر في القائمة الأساسية حتى اعتماد إضافته
- المحتوى الطبي التعريفي يبقى محايدًا إلى أن تعتمد إدارة المستشفى النصوص النهائية

## ملفات التسليم

- `docs/PHASE_TWO_REPORT.md`
- `docs/ASSET_CATALOG.md`
- `docs/CONTENT_APPROVAL.md`
- `docs/KIOSK_DEPLOYMENT.md`
- `docs/PERFORMANCE.md`
- `docs/BUILD_REPORT.md`
