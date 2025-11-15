# دليل استخدام API Services

## إعداد المشروع

### 1. تحديث رابط الـ API
قم بتحديث الملف `.env` وأضف رابط الـ API الخاص بك:

```env
VITE_API_URL=https://your-api-domain.com/api
```

### 2. استيراد الخدمات
```typescript
import { userService } from './services/userService';
import { adminService } from './services/adminService';
import { authService } from './services/authService';
```

---

## Authentication APIs

### تسجيل مستخدم عادي
```typescript
const result = await authService.register({
  name: "أحمد",
  email: "user@example.com",
  password: "12345678",
  password_confirmation: "12345678",
  phone: "+20111203725"
});
```

### تسجيل دخول مستخدم عادي
```typescript
const result = await authService.login({
  email: "user@example.com",
  password: "12345678",
  password_confirmation: "12345678"
});
```

### تسجيل مسؤول (Admin)
```typescript
const result = await authService.registerAdmin({
  name: "ahmad",
  email: "edryjan.creatives@gmail.com",
  password: "edryjan2024",
  password_confirmation: "edryjan2024"
});
```

### تسجيل دخول مسؤول (Admin)
```typescript
const result = await authService.loginAdmin({
  email: "edryjan.creatives@gmail.com",
  password: "edryjan2024",
  password_confirmation: "edryjan2024"
});
```

---

## User APIs

### 1. الحصول على جميع الدورات
**Endpoint:** `GET /user/courses`

```typescript
const result = await userService.getCourses();
if (result.success) {
  console.log(result.data); // Array of courses
}
```

### 2. الحصول على دورة معينة
**Endpoint:** `GET /user/courses/{id}`

```typescript
const result = await userService.getCourse(1);
if (result.success) {
  console.log(result.data); // Course object
}
```

### 3. الحصول على حلقة معينة
**Endpoint:** `GET /user/episodes/{id}`

```typescript
const result = await userService.getEpisode(2);
if (result.success) {
  console.log(result.data); // Episode object
}
```

### 4. الحصول على التسجيلات
**Endpoint:** `GET /user/enroll`

```typescript
const result = await userService.getEnrollments();
if (result.success) {
  console.log(result.data); // Array of enrollments
}
```

### 5. التسجيل في دورة
**Endpoint:** `POST /user/enroll`

```typescript
const result = await userService.enrollCourse(1);
if (result.success) {
  console.log('تم التسجيل بنجاح');
}
```

### 6. إلغاء التسجيل من دورة
**Endpoint:** `DELETE /user/enroll/{id}`

```typescript
const result = await userService.unenrollCourse(1);
if (result.success) {
  console.log('تم إلغاء التسجيل بنجاح');
}
```

---

## Admin APIs

### الدورات (Courses)

#### 1. الحصول على جميع الدورات
**Endpoint:** `GET /admin/courses`

```typescript
const result = await adminService.getCourses();
if (result.success) {
  console.log(result.data); // Array of courses
}
```

#### 2. الحصول على دورة معينة
**Endpoint:** `GET /admin/courses/{id}`

```typescript
const result = await adminService.getCourse(1);
if (result.success) {
  console.log(result.data); // Course object
}
```

#### 3. إنشاء دورة جديدة
**Endpoint:** `POST /admin/courses`

```typescript
const imageFile = document.getElementById('image-input').files[0];

const result = await adminService.createCourse({
  title: "دورة التصميم الجرافيكي",
  description: "تعلم التصميم من البداية",
  category: "التصميم",
  image: imageFile // اختياري
});

if (result.success) {
  console.log('تم إنشاء الدورة بنجاح', result.data);
}
```

#### 4. تحديث دورة موجودة
**Endpoint:** `POST /admin/courses/{id}` (يستخدم POST لأنه يدعم FormData)

```typescript
const imageFile = document.getElementById('image-input').files[0];

const result = await adminService.updateCourse(1, {
  title: "دورة التصميم الجرافيكي المحدثة",
  description: "وصف محدث",
  category: "التصميم الجرافيكي",
  image: imageFile // اختياري
});

if (result.success) {
  console.log('تم تحديث الدورة بنجاح', result.data);
}
```

#### 5. حذف دورة
**Endpoint:** `DELETE /admin/courses/{id}`

```typescript
const result = await adminService.deleteCourse(6);
if (result.success) {
  console.log('تم حذف الدورة بنجاح');
}
```

---

### الحلقات (Episodes)

#### 1. الحصول على حلقة معينة
**Endpoint:** `GET /admin/episodes/{id}`

```typescript
const result = await adminService.getEpisode(1);
if (result.success) {
  console.log(result.data); // Episode object
}
```

#### 2. إنشاء حلقة جديدة
**Endpoint:** `POST /admin/episodes`

```typescript
const videoFile = document.getElementById('video-input').files[0];

const result = await adminService.createEpisode({
  course_id: 1,
  title: "الحلقة الأولى",
  description: "مقدمة للدورة",
  Video: videoFile // اختياري
});

if (result.success) {
  console.log('تم إنشاء الحلقة بنجاح', result.data);
}
```

#### 3. تحديث حلقة موجودة
**Endpoint:** `POST /admin/episodes/{id}` (يستخدم POST لأنه يدعم FormData)

```typescript
const videoFile = document.getElementById('video-input').files[0];

const result = await adminService.updateEpisode(1, {
  course_id: 1,
  title: "الحلقة الأولى المحدثة",
  description: "وصف محدث",
  Video: videoFile // اختياري
});

if (result.success) {
  console.log('تم تحديث الحلقة بنجاح', result.data);
}
```

#### 4. حذف حلقة
**Endpoint:** `DELETE /admin/episodes/{id}`

```typescript
const result = await adminService.deleteEpisode(1);
if (result.success) {
  console.log('تم حذف الحلقة بنجاح');
}
```

---

### التسجيلات (Enrollments)

#### 1. الحصول على جميع التسجيلات
**Endpoint:** `GET /admin/enroll`

```typescript
const result = await adminService.getEnrollments();
if (result.success) {
  console.log(result.data); // Array of enrollments
}
```

#### 2. الحصول على تسجيل معين
**Endpoint:** `GET /admin/enroll/{id}`

```typescript
const result = await adminService.getEnrollment(2);
if (result.success) {
  console.log(result.data); // Enrollment object
}
```

#### 3. إنشاء تسجيل جديد
**Endpoint:** `POST /admin/enroll`

```typescript
const result = await adminService.createEnrollment({
  course_id: 1,
  user_id: 1,
  payment_status: 'paid' // أو 'unpaid'
});

if (result.success) {
  console.log('تم إنشاء التسجيل بنجاح', result.data);
}
```

#### 4. تحديث تسجيل موجود
**Endpoint:** `POST /admin/enroll/{id}` (يستخدم POST لأنه يدعم FormData)

```typescript
const result = await adminService.updateEnrollment(3, {
  course_id: 1,
  user_id: 1,
  payment_status: 'unpaid' // أو 'paid'
});

if (result.success) {
  console.log('تم تحديث التسجيل بنجاح', result.data);
}
```

#### 5. حذف تسجيل
**Endpoint:** `DELETE /admin/enroll/{id}`

```typescript
const result = await adminService.deleteEnrollment(2);
if (result.success) {
  console.log('تم حذف التسجيل بنجاح');
}
```

---

## أمثلة استخدام في React Components

### مثال: عرض قائمة الدورات

```tsx
import React, { useEffect, useState } from 'react';
import { userService, Course } from '../services/userService';

function CoursesList() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    setLoading(true);
    const result = await userService.getCourses();

    if (result.success) {
      setCourses(result.data || []);
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  const handleEnroll = async (courseId: number) => {
    const result = await userService.enrollCourse(courseId);

    if (result.success) {
      alert('تم التسجيل بنجاح');
    } else {
      alert(result.message);
    }
  };

  if (loading) return <div>جاري التحميل...</div>;
  if (error) return <div>خطأ: {error}</div>;

  return (
    <div>
      <h1>الدورات المتاحة</h1>
      {courses.map(course => (
        <div key={course.id}>
          <h2>{course.title}</h2>
          <p>{course.description}</p>
          <p>الفئة: {course.category}</p>
          <button onClick={() => handleEnroll(course.id)}>
            التسجيل في الدورة
          </button>
        </div>
      ))}
    </div>
  );
}
```

### مثال: لوحة تحكم المسؤول - إنشاء دورة

```tsx
import React, { useState } from 'react';
import { adminService } from '../services/adminService';

function CreateCourseForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: ''
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const result = await adminService.createCourse({
      ...formData,
      image: imageFile || undefined
    });

    if (result.success) {
      alert('تم إنشاء الدورة بنجاح');
      setFormData({ title: '', description: '', category: '' });
      setImageFile(null);
    } else {
      alert(result.message);
    }

    setLoading(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="عنوان الدورة"
        value={formData.title}
        onChange={e => setFormData({ ...formData, title: e.target.value })}
        required
      />

      <textarea
        placeholder="وصف الدورة"
        value={formData.description}
        onChange={e => setFormData({ ...formData, description: e.target.value })}
        required
      />

      <input
        type="text"
        placeholder="الفئة"
        value={formData.category}
        onChange={e => setFormData({ ...formData, category: e.target.value })}
        required
      />

      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
      />

      <button type="submit" disabled={loading}>
        {loading ? 'جاري الإنشاء...' : 'إنشاء دورة'}
      </button>
    </form>
  );
}
```

---

## ملاحظات مهمة

1. **المصادقة (Authentication):**
   - يتم حفظ الـ Token تلقائياً في localStorage بعد التسجيل/تسجيل الدخول
   - يتم إضافة الـ Token تلقائياً في headers لجميع الطلبات التي تحتاج مصادقة

2. **رفع الملفات:**
   - استخدم `FormData` لرفع الصور والفيديوهات
   - الخدمات تتعامل مع FormData تلقائياً

3. **معالجة الأخطاء:**
   - جميع الدوال ترجع `ApiResponse` مع `success: boolean`
   - تحقق دائماً من `result.success` قبل استخدام البيانات

4. **الأمان:**
   - لا تشارك الـ Token الخاص بك
   - استخدم HTTPS في الـ production
   - قم بتحديث `VITE_API_URL` في `.env`
