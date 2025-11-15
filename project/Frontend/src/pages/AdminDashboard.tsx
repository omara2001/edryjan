import { useState, useEffect } from 'react';
import { Users, BookOpen, Plus, Eye, CreditCard as Edit, Trash2, Contrast as DragDropContext, Droplet as Droppable, Cable as Draggable } from 'lucide-react';

interface Video {
  id: string;
  title: string;
  url: string;
  order: number;
}

interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  videos: Video[];
  createdAt: string;
  purchases: number;
}

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [courses, setCourses] = useState<Course[]>([]);
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [totalUsers] = useState(247); // Mock data
  const [totalPurchases] = useState(89); // Mock data

  // Course form state
  const [courseForm, setCourseForm] = useState({
    title: '',
    subtitle: '',
    description: '',
    videos: [] as Video[]
  });

  const [newVideo, setNewVideo] = useState({
    title: '',
    url: ''
  });

  useEffect(() => {
    // Load courses from localStorage
    const savedCourses = localStorage.getItem('admin_courses');
    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'edryjan2024') {
      setIsAuthenticated(true);
    } else {
      alert('كلمة مرور خاطئة');
    }
  };

  const saveCourses = (updatedCourses: Course[]) => {
    setCourses(updatedCourses);
    localStorage.setItem('admin_courses', JSON.stringify(updatedCourses));
  };

  const handleAddVideo = () => {
    if (newVideo.title && newVideo.url) {
      const video: Video = {
        id: Date.now().toString(),
        title: newVideo.title,
        url: newVideo.url,
        order: courseForm.videos.length
      };
      setCourseForm({
        ...courseForm,
        videos: [...courseForm.videos, video]
      });
      setNewVideo({ title: '', url: '' });
    }
  };

  const handleRemoveVideo = (videoId: string) => {
    setCourseForm({
      ...courseForm,
      videos: courseForm.videos.filter(v => v.id !== videoId)
    });
  };

  const handleVideoReorder = (startIndex: number, endIndex: number) => {
    const result = Array.from(courseForm.videos);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    
    // Update order numbers
    const reorderedVideos = result.map((video, index) => ({
      ...video,
      order: index
    }));

    setCourseForm({
      ...courseForm,
      videos: reorderedVideos
    });
  };

  const handleSaveCourse = () => {
    if (!courseForm.title || !courseForm.subtitle || !courseForm.description) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    const course: Course = {
      id: editingCourse?.id || Date.now().toString(),
      title: courseForm.title,
      subtitle: courseForm.subtitle,
      description: courseForm.description,
      videos: courseForm.videos,
      createdAt: editingCourse?.createdAt || new Date().toISOString(),
      purchases: editingCourse?.purchases || 0
    };

    let updatedCourses;
    if (editingCourse) {
      updatedCourses = courses.map(c => c.id === editingCourse.id ? course : c);
    } else {
      updatedCourses = [...courses, course];
    }

    saveCourses(updatedCourses);
    resetForm();
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course);
    setCourseForm({
      title: course.title,
      subtitle: course.subtitle,
      description: course.description,
      videos: course.videos
    });
    setShowAddCourse(true);
  };

  const handleDeleteCourse = (courseId: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الكورس؟')) {
      const updatedCourses = courses.filter(c => c.id !== courseId);
      saveCourses(updatedCourses);
    }
  };

  const resetForm = () => {
    setCourseForm({
      title: '',
      subtitle: '',
      description: '',
      videos: []
    });
    setNewVideo({ title: '', url: '' });
    setShowAddCourse(false);
    setEditingCourse(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">لوحة التحكم الإدارية</h1>
            <p className="text-gray-600">يرجى إدخال كلمة المرور للوصول</p>
          </div>
          
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                كلمة المرور
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="أدخل كلمة المرور"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300"
            >
              دخول
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-800">لوحة التحكم الإدارية - Edryjan</h1>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="text-red-600 hover:text-red-800 font-medium"
            >
              تسجيل الخروج
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users size={24} className="text-blue-600" />
              </div>
              <div className="mr-4">
                <h3 className="text-lg font-semibold text-gray-800">إجمالي المستخدمين</h3>
                <p className="text-3xl font-bold text-blue-600">{totalUsers}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <BookOpen size={24} className="text-green-600" />
              </div>
              <div className="mr-4">
                <h3 className="text-lg font-semibold text-gray-800">مشتريات الكورسات</h3>
                <p className="text-3xl font-bold text-green-600">{totalPurchases}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <BookOpen size={24} className="text-purple-600" />
              </div>
              <div className="mr-4">
                <h3 className="text-lg font-semibold text-gray-800">عدد الكورسات</h3>
                <p className="text-3xl font-bold text-purple-600">{courses.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Course Management */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">إدارة الكورسات</h2>
              <button
                onClick={() => setShowAddCourse(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center"
              >
                <Plus size={20} className="ml-2" />
                إضافة كورس جديد
              </button>
            </div>
          </div>

          {showAddCourse && (
            <div className="p-6 border-b border-gray-200 bg-gray-50">
              <h3 className="text-lg font-semibold mb-4">
                {editingCourse ? 'تعديل الكورس' : 'إضافة كورس جديد'}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    عنوان الكورس الرئيسي *
                  </label>
                  <input
                    type="text"
                    value={courseForm.title}
                    onChange={(e) => setCourseForm({...courseForm, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="أدخل عنوان الكورس"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    العنوان الفرعي *
                  </label>
                  <input
                    type="text"
                    value={courseForm.subtitle}
                    onChange={(e) => setCourseForm({...courseForm, subtitle: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="أدخل العنوان الفرعي"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  وصف الكورس *
                </label>
                <textarea
                  value={courseForm.description}
                  onChange={(e) => setCourseForm({...courseForm, description: e.target.value})}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="أدخل وصف مفصل للكورس"
                />
              </div>

              {/* Video Management */}
              <div className="mb-4">
                <h4 className="text-md font-semibold mb-3">إدارة الفيديوهات</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 p-4 bg-white rounded-lg border">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      عنوان الفيديو
                    </label>
                    <input
                      type="text"
                      value={newVideo.title}
                      onChange={(e) => setNewVideo({...newVideo, title: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      placeholder="أدخل عنوان الفيديو"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رابط الفيديو
                    </label>
                    <input
                      type="url"
                      value={newVideo.url}
                      onChange={(e) => setNewVideo({...newVideo, url: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      placeholder="https://youtube.com/watch?v=..."
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <button
                      type="button"
                      onClick={handleAddVideo}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-300"
                    >
                      إضافة فيديو
                    </button>
                  </div>
                </div>

                {/* Video List */}
                {courseForm.videos.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="font-medium text-gray-700">قائمة الفيديوهات (يمكن إعادة ترتيبها)</h5>
                    {courseForm.videos.map((video, index) => (
                      <div key={video.id} className="flex items-center justify-between p-3 bg-white border rounded-lg">
                        <div className="flex items-center">
                          <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-sm font-medium ml-3">
                            {index + 1}
                          </span>
                          <div>
                            <p className="font-medium">{video.title}</p>
                            <p className="text-sm text-gray-500">{video.url}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemoveVideo(video.id)}
                          className="text-red-600 hover:text-red-800 p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleSaveCourse}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
                >
                  {editingCourse ? 'حفظ التعديلات' : 'حفظ الكورس'}
                </button>
                <button
                  onClick={resetForm}
                  className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors duration-300"
                >
                  إلغاء
                </button>
              </div>
            </div>
          )}

          {/* Courses List */}
          <div className="p-6">
            {courses.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500">لا توجد كورسات حتى الآن</p>
              </div>
            ) : (
              <div className="space-y-4">
                {courses.map((course) => (
                  <div key={course.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-800">{course.title}</h3>
                        <p className="text-gray-600 mb-2">{course.subtitle}</p>
                        <p className="text-sm text-gray-500 mb-2">{course.description}</p>
                        <div className="flex items-center text-sm text-gray-500">
                          <span className="ml-4">الفيديوهات: {course.videos.length}</span>
                          <span className="ml-4">المشتريات: {course.purchases}</span>
                          <span>تاريخ الإنشاء: {new Date(course.createdAt).toLocaleDateString('ar-EG')}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditCourse(course)}
                          className="text-blue-600 hover:text-blue-800 p-2"
                          title="تعديل"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(course.id)}
                          className="text-red-600 hover:text-red-800 p-2"
                          title="حذف"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;