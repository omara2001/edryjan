import { useState, useEffect } from 'react';
import CourseCard from '../components/CourseCard';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseTitle: string;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, courseTitle }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate booking submission
    setTimeout(() => {
      const message = `طلب حجز جديد! 📚
الكورس: ${courseTitle}
رسالة إضافية: ${formData.message || 'لا توجد رسالة إضافية'}`;
      
      window.open(`https://wa.me/201008333092?text=${encodeURIComponent(message)}`, '_blank');
      setIsSubmitting(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-navy/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-strong">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-navy mb-2">حجز الكورس</h3>
          <p className="text-textSecondary">{courseTitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-2">
              رسالة إضافية (اختيارية)
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ message: e.target.value })}
              rows={4}
              className="form-input w-full"
              placeholder="أضف أي ملاحظات أو استفسارات..."
            />
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 border-2 border-lightGray text-textSecondary rounded-lg hover:bg-lightGray transition-colors duration-300"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary flex-1 py-3 px-4 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  جاري الإرسال...
                </div>
              ) : (
                'تأكيد الحجز'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
const CoursesPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleBookCourse = (courseTitle: string) => {
    setSelectedCourse(courseTitle);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="pt-24">
      <section className="section-container">
        <div 
          className={`text-center mb-12 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">دوراتنا التدريبية</h1>
          <p className="text-xl text-textSecondary max-w-3xl mx-auto">
            دورات تدريبية احترافية مصممة لتطوير مهاراتك وتأهيلك لسوق العمل بأحدث التقنيات والأساليب.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <CourseCard
            title="الجرافيك ديزاين من الصفر للاحتراف"
            description="تعلم أساسيات التصميم الجرافيكي وكيفية استخدام برامج التصميم الاحترافية مع دمج أدوات الذكاء الاصطناعي."
            image="https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg"
            link="/courses/graphic-design"
            onBookClick={() => handleBookCourse("كورس الجرافيك ديزاين من الصفر للاحتراف")}
            delay={100}
          />
          
          <CourseCard
            title="التسويق الرقمي"
            description="كورس شامل في التسويق الرقمي يغطي جميع منصات التواصل الاجتماعي وإدارة الحملات الإعلانية وتحسين محركات البحث."
            image="https://images.pexels.com/photos/905163/pexels-photo-905163.jpeg"
            link="/courses"
            isComingSoon={true}
            delay={200}
          />
          
          <CourseCard
            title="إدارة المشاريع الإبداعية"
            description="تعلم كيفية إدارة المشاريع الإبداعية والفرق من البداية حتى التسليم النهائي مع التركيز على التخطيط وإدارة الموارد."
            image="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg"
            link="/courses"
            isComingSoon={true}
            delay={300}
          />
          
          <CourseCard
            title="تصميم واجهات المستخدم UI/UX"
            description="تعلم أساسيات تصميم واجهات المستخدم وتجربة المستخدم من المبادئ الأساسية إلى الممارسات المتقدمة."
            image="https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg"
            link="/courses"
            isComingSoon={true}
            delay={400}
          />
          
          <CourseCard
            title="إدارة حملات وسائل التواصل الاجتماعي"
            description="تعلم كيفية إدارة الحملات الإعلانية على منصات التواصل الاجتماعي المختلفة وتحليل البيانات لتحسين الأداء."
            image="https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg"
            link="/courses"
            isComingSoon={true}
            delay={500}
          />
        </div>
      </section>

      <section className="section-container mt-16">
        <div className="bg-primary-light bg-opacity-10 rounded-lg p-8 fade-in">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4 text-primary">تحتاج كورس مخصص لفريقك؟</h2>
            <p className="text-lg text-textSecondary">
              نقدم دورات تدريبية مخصصة للشركات والمؤسسات حسب احتياجاتهم وأهدافهم.
            </p>
          </div>
          
          <div className="text-center">
            <a
              href="https://wa.me/201008333092"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-primary text-white font-bold rounded-full shadow-lg hover:bg-primary-dark transition-all duration-300 ease-in-out hover:shadow-xl transform hover:-translate-y-1"
            >
              تواصل معنا للتفاصيل
            </a>
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        courseTitle={selectedCourse}
      />
    </div>
  );
};

export default CoursesPage;