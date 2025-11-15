# قائمة شاملة بجميع الـ APIs المتاحة

## Authentication APIs

| Method | Endpoint | الوصف | Parameters |
|--------|----------|--------|-----------|
| POST | `/register` | تسجيل مستخدم عادي | name, email, password, password_confirmation, phone |
| POST | `/login` | تسجيل دخول مستخدم عادي | email, password, password_confirmation |
| POST | `/register-admin` | تسجيل مسؤول | name, email, password, password_confirmation |
| POST | `/login-admin` | تسجيل دخول مسؤول | email, password, password_confirmation |

---

## User APIs

### الدورات (Courses)
| Method | Endpoint | الوصف | Parameters |
|--------|----------|--------|-----------|
| GET | `/user/courses` | الحصول على جميع الدورات | - |
| GET | `/user/courses/{id}` | الحصول على دورة معينة | id |

### الحلقات (Episodes)
| Method | Endpoint | الوصف | Parameters |
|--------|----------|--------|-----------|
| GET | `/user/episodes/{id}` | الحصول على حلقة معينة | id |

### التسجيلات (Enrollments)
| Method | Endpoint | الوصف | Parameters |
|--------|----------|--------|-----------|
| GET | `/user/enroll` | الحصول على تسجيلات المستخدم | - |
| POST | `/user/enroll` | التسجيل في دورة | course_id |
| DELETE | `/user/enroll/{id}` | إلغاء التسجيل من دورة | id |

---

## Admin APIs

### الدورات (Courses)
| Method | Endpoint | الوصف | Parameters |
|--------|----------|--------|-----------|
| GET | `/admin/courses` | الحصول على جميع الدورات | - |
| GET | `/admin/courses/{id}` | الحصول على دورة معينة | id |
| POST | `/admin/courses` | إنشاء دورة جديدة | title, description, category, image (optional) |
| POST | `/admin/courses/{id}` | تحديث دورة موجودة | title, description, category, image (optional) |
| DELETE | `/admin/courses/{id}` | حذف دورة | id |

### الحلقات (Episodes)
| Method | Endpoint | الوصف | Parameters |
|--------|----------|--------|-----------|
| GET | `/admin/episodes/{id}` | الحصول على حلقة معينة | id |
| POST | `/admin/episodes` | إنشاء حلقة جديدة | course_id, title, description, Video (optional) |
| POST | `/admin/episodes/{id}` | تحديث حلقة موجودة | course_id, title, description, Video (optional) |
| DELETE | `/admin/episodes/{id}` | حذف حلقة | id |

### التسجيلات (Enrollments)
| Method | Endpoint | الوصف | Parameters |
|--------|----------|--------|-----------|
| GET | `/admin/enroll` | الحصول على جميع التسجيلات | - |
| GET | `/admin/enroll/{id}` | الحصول على تسجيل معين | id |
| POST | `/admin/enroll` | إنشاء تسجيل جديد | course_id, user_id, payment_status |
| POST | `/admin/enroll/{id}` | تحديث تسجيل موجود | course_id, user_id, payment_status |
| DELETE | `/admin/enroll/{id}` | حذف تسجيل | id |

---

## ملاحظات

### حالات الدفع (Payment Status)
- `paid` - مدفوع
- `unpaid` - غير مدفوع

### المصادقة (Authentication)
- جميع APIs تحتاج إلى Token ماعدا:
  - `/register`
  - `/login`
  - `/register-admin`
  - `/login-admin`

### رفع الملفات
- **الصور**: يتم رفعها في حقل `image` لإنشاء/تحديث الدورات
- **الفيديوهات**: يتم رفعها في حقل `Video` لإنشاء/تحديث الحلقات

### الـ Headers المطلوبة
```
Accept: application/json
Authorization: Bearer {token}  // للطلبات التي تحتاج مصادقة
```

### استجابة API القياسية
```json
{
  "success": true/false,
  "message": "رسالة التوضيح",
  "data": { ... }
}
```
