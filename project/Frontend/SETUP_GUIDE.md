# دليل إعداد المشروع

## المشكلة: "حدث خطأ في الاتصال بالخادم"

هذه المشكلة تحدث لأن المشروع لا يجد رابط API الخاص بالسيرفر.

---

## الحل: تحديث ملف `.env`

### الخطوة 1: افتح ملف `.env`

ستجد في جذر المشروع ملف اسمه `.env`

### الخطوة 2: غيّر قيمة `VITE_API_URL`

**قبل التعديل:**
```env
VITE_API_URL=https://your-backend-domain.com/api
```

**بعد التعديل (ضع رابط السيرفر الحقيقي):**
```env
VITE_API_URL=https://api.edryjan.com/api
```

### أمثلة لعناوين API صحيحة:

1. **إذا كان السيرفر على localhost:**
   ```env
   VITE_API_URL=http://localhost:8000/api
   ```

2. **إذا كان السيرفر على دومين خاص:**
   ```env
   VITE_API_URL=https://api.yourdomain.com/api
   ```

3. **إذا كان السيرفر على IP مباشر:**
   ```env
   VITE_API_URL=http://123.456.789.10/api
   ```

---

## الخطوة 3: أعد تشغيل المشروع

بعد تعديل ملف `.env`، يجب عليك إعادة تشغيل المشروع:

```bash
# أوقف السيرفر الحالي (Ctrl + C)
# ثم شغله من جديد
npm run dev
```

---

## التحقق من أن API يعمل

### 1. تأكد أن السيرفر شغال
افتح رابط API في المتصفح وتأكد أنه يستجيب:
```
https://api.yourdomain.com/api
```

### 2. افتح Console في المتصفح
- اضغط `F12` في المتصفح
- اذهب لتبويب `Console`
- جرب تسجيل الدخول في الموقع
- ستشاهد رسائل توضح ما إذا كان الطلب نجح أم فشل

---

## مشاكل شائعة وحلولها

### 1. خطأ CORS
**الرسالة:** `Access to fetch has been blocked by CORS policy`

**الحل:** تأكد أن السيرفر يسمح بطلبات من الموقع. في Laravel أضف:

```php
// في ملف config/cors.php
return [
    'paths' => ['api/*'],
    'allowed_origins' => ['*'], // أو ضع دومين الموقع
    'allowed_methods' => ['*'],
    'allowed_headers' => ['*'],
];
```

### 2. خطأ 404 Not Found
**المشكلة:** الـ endpoint غير موجود

**الحل:** تأكد أن جميع الـ routes موجودة في السيرفر:
- `/api/login`
- `/api/register`
- `/api/login-admin`
- `/api/register-admin`
- إلخ...

### 3. خطأ Network Error
**المشكلة:** السيرفر مش شغال أو العنوان غلط

**الحل:**
- تأكد أن السيرفر شغال
- تأكد من عنوان API في `.env`
- جرب تفتح رابط API مباشرة في المتصفح

---

## قائمة جميع الـ APIs المطلوبة

تأكد أن السيرفر يحتوي على جميع هذه الـ endpoints:

### Authentication
- `POST /api/register` - تسجيل مستخدم
- `POST /api/login` - تسجيل دخول مستخدم
- `POST /api/register-admin` - تسجيل مسؤول
- `POST /api/login-admin` - تسجيل دخول مسؤول

### User APIs
- `GET /api/user/courses` - قائمة الدورات
- `GET /api/user/courses/{id}` - دورة واحدة
- `GET /api/user/episodes/{id}` - حلقة واحدة
- `GET /api/user/enroll` - تسجيلات المستخدم
- `POST /api/user/enroll` - التسجيل في دورة
- `DELETE /api/user/enroll/{id}` - إلغاء التسجيل

### Admin APIs
- `GET /api/admin/courses` - قائمة الدورات
- `GET /api/admin/courses/{id}` - دورة واحدة
- `POST /api/admin/courses` - إنشاء دورة
- `POST /api/admin/courses/{id}` - تحديث دورة
- `DELETE /api/admin/courses/{id}` - حذف دورة
- `GET /api/admin/episodes/{id}` - حلقة واحدة
- `POST /api/admin/episodes` - إنشاء حلقة
- `POST /api/admin/episodes/{id}` - تحديث حلقة
- `DELETE /api/admin/episodes/{id}` - حذف حلقة
- `GET /api/admin/enroll` - قائمة التسجيلات
- `GET /api/admin/enroll/{id}` - تسجيل واحد
- `POST /api/admin/enroll` - إنشاء تسجيل
- `POST /api/admin/enroll/{id}` - تحديث تسجيل
- `DELETE /api/admin/enroll/{id}` - حذف تسجيل

---

## اختبار الـ API يدوياً

استخدم هذه الأوامر للتأكد أن API يعمل:

### تسجيل مستخدم
```bash
curl --location 'YOUR_API_URL/register' \
--header 'Accept: application/json' \
--form 'name="Test User"' \
--form 'email="test@example.com"' \
--form 'password="12345678"' \
--form 'password_confirmation="12345678"' \
--form 'phone="+20111203725"'
```

### تسجيل دخول
```bash
curl --location 'YOUR_API_URL/login' \
--header 'Accept: application/json' \
--form 'email="test@example.com"' \
--form 'password="12345678"' \
--form 'password_confirmation="12345678"'
```

استبدل `YOUR_API_URL` برابط API الحقيقي الخاص بك.

---

## ملاحظات مهمة

1. **بعد تعديل `.env` يجب إعادة تشغيل المشروع**
2. **تأكد أن السيرفر يعمل على HTTPS في production**
3. **تأكد من إعدادات CORS في السيرفر**
4. **استخدم Console في المتصفح لتتبع الأخطاء**

---

## في حالة استمرار المشكلة

تواصل مع مطور Backend وأعطه:
1. رسالة الخطأ الكاملة من Console
2. رابط API المستخدم
3. الـ endpoint الذي يفشل
4. Screenshot من Network tab في Developer Tools
