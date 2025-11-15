/**
 * أمثلة استخدام الـ API Services
 *
 * هذا الملف يحتوي على أمثلة لكيفية استخدام الخدمات المختلفة
 */

import { userService } from './userService';
import { adminService } from './adminService';

// ============================================
// أمثلة للمستخدم (User APIs)
// ============================================

// 1. الحصول على جميع الدورات
export async function exampleGetAllCourses() {
  const result = await userService.getCourses();
  if (result.success) {
    console.log('الدورات:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 2. الحصول على دورة معينة (بالـ ID)
export async function exampleGetCourse() {
  const result = await userService.getCourse(1);
  if (result.success) {
    console.log('الدورة:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 3. الحصول على حلقة معينة
export async function exampleGetEpisode() {
  const result = await userService.getEpisode(2);
  if (result.success) {
    console.log('الحلقة:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 4. الحصول على التسجيلات الخاصة بالمستخدم
export async function exampleGetEnrollments() {
  const result = await userService.getEnrollments();
  if (result.success) {
    console.log('التسجيلات:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 5. التسجيل في دورة
export async function exampleEnrollCourse() {
  const result = await userService.enrollCourse(1);
  if (result.success) {
    console.log('تم التسجيل بنجاح');
  } else {
    console.error('خطأ:', result.message);
  }
}

// 6. إلغاء التسجيل من دورة
export async function exampleUnenrollCourse() {
  const result = await userService.unenrollCourse(1);
  if (result.success) {
    console.log('تم إلغاء التسجيل بنجاح');
  } else {
    console.error('خطأ:', result.message);
  }
}

// ============================================
// أمثلة للمسؤول (Admin APIs)
// ============================================

// 1. الحصول على جميع الدورات (كمسؤول)
export async function exampleAdminGetAllCourses() {
  const result = await adminService.getCourses();
  if (result.success) {
    console.log('الدورات:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 2. الحصول على دورة معينة (كمسؤول)
export async function exampleAdminGetCourse() {
  const result = await adminService.getCourse(1);
  if (result.success) {
    console.log('الدورة:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 3. إنشاء دورة جديدة
export async function exampleAdminCreateCourse(imageFile: File) {
  const result = await adminService.createCourse({
    title: 'دورة جديدة',
    description: 'وصف الدورة',
    category: 'التصميم',
    image: imageFile
  });
  if (result.success) {
    console.log('تم إنشاء الدورة بنجاح:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 4. تحديث دورة موجودة
export async function exampleAdminUpdateCourse(imageFile?: File) {
  const result = await adminService.updateCourse(1, {
    title: 'دورة محدثة',
    description: 'وصف محدث',
    category: 'التصميم الجرافيكي',
    image: imageFile
  });
  if (result.success) {
    console.log('تم تحديث الدورة بنجاح:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 5. حذف دورة
export async function exampleAdminDeleteCourse() {
  const result = await adminService.deleteCourse(6);
  if (result.success) {
    console.log('تم حذف الدورة بنجاح');
  } else {
    console.error('خطأ:', result.message);
  }
}

// 6. الحصول على حلقة معينة (كمسؤول)
export async function exampleAdminGetEpisode() {
  const result = await adminService.getEpisode(1);
  if (result.success) {
    console.log('الحلقة:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 7. إنشاء حلقة جديدة
export async function exampleAdminCreateEpisode(videoFile: File) {
  const result = await adminService.createEpisode({
    course_id: 1,
    title: 'حلقة جديدة',
    description: 'وصف الحلقة',
    Video: videoFile
  });
  if (result.success) {
    console.log('تم إنشاء الحلقة بنجاح:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 8. تحديث حلقة موجودة
export async function exampleAdminUpdateEpisode(videoFile?: File) {
  const result = await adminService.updateEpisode(1, {
    course_id: 1,
    title: 'حلقة محدثة',
    description: 'وصف محدث',
    Video: videoFile
  });
  if (result.success) {
    console.log('تم تحديث الحلقة بنجاح:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 9. حذف حلقة
export async function exampleAdminDeleteEpisode() {
  const result = await adminService.deleteEpisode(1);
  if (result.success) {
    console.log('تم حذف الحلقة بنجاح');
  } else {
    console.error('خطأ:', result.message);
  }
}

// 10. الحصول على جميع التسجيلات (كمسؤول)
export async function exampleAdminGetAllEnrollments() {
  const result = await adminService.getEnrollments();
  if (result.success) {
    console.log('التسجيلات:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 11. الحصول على تسجيل معين (كمسؤول)
export async function exampleAdminGetEnrollment() {
  const result = await adminService.getEnrollment(2);
  if (result.success) {
    console.log('التسجيل:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 12. إنشاء تسجيل جديد (كمسؤول)
export async function exampleAdminCreateEnrollment() {
  const result = await adminService.createEnrollment({
    course_id: 1,
    user_id: 1,
    payment_status: 'paid'
  });
  if (result.success) {
    console.log('تم إنشاء التسجيل بنجاح:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 13. تحديث تسجيل موجود (كمسؤول)
export async function exampleAdminUpdateEnrollment() {
  const result = await adminService.updateEnrollment(3, {
    course_id: 1,
    user_id: 1,
    payment_status: 'unpaid'
  });
  if (result.success) {
    console.log('تم تحديث التسجيل بنجاح:', result.data);
  } else {
    console.error('خطأ:', result.message);
  }
}

// 14. حذف تسجيل (كمسؤول)
export async function exampleAdminDeleteEnrollment() {
  const result = await adminService.deleteEnrollment(2);
  if (result.success) {
    console.log('تم حذف التسجيل بنجاح');
  } else {
    console.error('خطأ:', result.message);
  }
}

// ============================================
// مثال استخدام في مكون React
// ============================================

/*
import React, { useEffect, useState } from 'react';
import { userService } from './services/userService';

function CoursesComponent() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourses = async () => {
      const result = await userService.getCourses();
      if (result.success) {
        setCourses(result.data);
      }
      setLoading(false);
    };

    loadCourses();
  }, []);

  const handleEnroll = async (courseId) => {
    const result = await userService.enrollCourse(courseId);
    if (result.success) {
      alert('تم التسجيل بنجاح');
    } else {
      alert(result.message);
    }
  };

  if (loading) return <div>جاري التحميل...</div>;

  return (
    <div>
      {courses.map(course => (
        <div key={course.id}>
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <button onClick={() => handleEnroll(course.id)}>
            التسجيل في الدورة
          </button>
        </div>
      ))}
    </div>
  );
}
*/
