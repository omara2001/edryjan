import { useState, useEffect } from 'react';
import { CheckCircle, Calendar, Clock, MapPin, Award, Brain, Palette, Star, MessageSquare, Users } from 'lucide-react';

const CourseFeature: React.FC<{ icon: React.ReactNode; title: string; delay?: number }> = ({ 
  icon, 
  title,
  delay = 0
}) => {
  return (
    <div 
      className="flex items-center bg-white p-4 rounded-lg shadow-sm course-feature fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="text-secondary mr-3">{icon}</div>
      <span className="text-textPrimary font-medium">{title}</span>
    </div>
  );
};

const GraphicDesignCoursePage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    // Set page title
    document.title = "Graphic Design Course - Edryjan";
    
    return () => {
      // Reset title when component unmounts
      const defaultTitleElement = document.querySelector('[data-default]');
      if (defaultTitleElement) {
        document.title = defaultTitleElement.textContent || 'Vite + React + TS';
      }
    };
  }, []);

  const openWhatsapp = () => {
    window.open(`https://wa.me/201008333092?text=${encodeURIComponent('مرحباً، أريد معرفة المزيد عن كورس الجرافيك ديزاين')}`, '_blank');
  };

  const handleBookCourse = () => {
    const message = `طلب حجز كورس الجرافيك ديزاين! 🎨

مرحباً، أريد حجز مكان في كورس الجرافيك ديزاين من الصفر للاحتراف.

يرجى التواصل معي لتأكيد الحجز ومعرفة التفاصيل.`;
    
    window.open(`https://wa.me/201008333092?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="pt-24">
      <section 
        className="relative py-20"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(26, 58, 42, 0.8), rgba(26, 58, 42, 0.9)), url(https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="section-container text-white">
          <div 
            className={`max-w-3xl transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">كورس الجرافيك ديزاين من الصفر للاحتراف</h1>
            <p className="text-xl mb-8">
              تعلم أساسيات التصميم الجرافيكي وكيفية استخدام برامج التصميم الاحترافية مع دمج أدوات الذكاء الاصطناعي.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center">
                <Calendar size={20} className="mr-2" />
                <span>دورات منتظمة على مدار السنة</span>
              </div>
              <div className="flex items-center">
                <Clock size={20} className="mr-2" />
                <span>مدة الكورس: 6 أسابيع</span>
              </div>
              <div className="flex items-center">
                <MapPin size={20} className="mr-2" />
                <span>المكان: بنها، مصر</span>
              </div>
              <div className="flex items-center">
                <Award size={20} className="mr-2" />
                <span>شهادة معتمدة</span>
              </div>
            </div>

            {/* Booking Section */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 mb-8">              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleBookCourse}
                  className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-secondary text-accent font-bold rounded-full shadow-lg hover:bg-secondary-light transition-all duration-300 ease-in-out hover:shadow-xl transform hover:-translate-y-1"
                >
                  <Calendar size={20} className="mr-2" />
                  احجز مكانك الآن
                </button>
                
                <button 
                  onClick={openWhatsapp}
                  className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-green-500 text-white font-bold rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 ease-in-out hover:shadow-xl transform hover:-translate-y-1"
                >
                  <MessageSquare size={20} className="mr-2" />
                  استفسار عبر واتساب
                </button>
              </div>
              
              <div className="text-center mt-4 text-sm opacity-90">
                📞 احجز مكانك الآن قبل امتلاء الأماكن المتاحة
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-bold mb-6 text-primary">بتفكر تبدأ في الجرافيك ديزاين من زمان؟</h2>
            <p className="text-lg text-textSecondary mb-4">
              دي فرصتك! 🥶
            </p>
            <p className="text-lg text-textSecondary mb-4">
              أكيد ضيعت وقت كتير وانت بتفكر ازاي تبدأ وهل تبدأ أصلاً بعد ما الـ AI دخل اللعبة؟
            </p>
            <p className="text-lg text-textSecondary mb-4">
              الإجابة إنك لازم تبدأ! بل إن التعلم دلوقتي بقى أسهل من أي وقت فات لأن بغض النظر عن الجانب الإبداعي في الموضوع — إنك تخلق فكرة مكانتش موجودة وتحولها لواقع بصري —
            </p>
            <p className="text-lg text-textSecondary mb-4">
              أكيد لاحظت إن الطلب على الجرافيك ديزاينرز لسه قوي ومتزايد! 📈
            </p>
            <p className="text-lg text-textSecondary mb-4">
              ده ببساطة لأن أدوات الـ AI مجرد أدوات بتسهل عليك عملية التصميم، يعني دلوقتي تقدر تنتج أكتر وأسهل من أي وقت فات!
            </p>
            <p className="text-lg text-textSecondary mb-4">
              مجال الجرافيك ديزاين واسع جداً وفرصه مالهاش حدود سواء جوه الشركات أو كفريلانسر 💼
            </p>
          </div>
          
          <div className="order-1 lg:order-2 bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold mb-4 text-primary text-center">يعني بعد كورس Edryjan هتتخرج وانت:</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <CheckCircle size={20} className="text-secondary mr-2 flex-shrink-0" />
                <span className="text-textPrimary">اتعلمت الجرافيك من الصفر</span>
              </li>
              <li className="flex items-center">
                <CheckCircle size={20} className="text-secondary mr-2 flex-shrink-0" />
                <span className="text-textPrimary">عارف تشغل أدوات الذكاء الاصطناعي في شغلك</span>
              </li>
              <li className="flex items-center">
                <CheckCircle size={20} className="text-secondary mr-2 flex-shrink-0" />
                <span className="text-textPrimary">قادر تصمم مشاريع حقيقية احترافية</span>
              </li>
              <li className="flex items-center">
                <CheckCircle size={20} className="text-secondary mr-2 flex-shrink-0" />
                <span className="text-textPrimary">عندك بورتفوليو قوي</span>
              </li>
              <li className="flex items-center">
                <CheckCircle size={20} className="text-secondary mr-2 flex-shrink-0" />
                <span className="text-textPrimary">جاهز تبدأ مسيرتك المهنية في التصميم</span>
              </li>
            </ul>
            
            <div className="text-center mt-6">
              <div className="text-2xl font-bold text-secondary">🚀 من الصفر للسما</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-16">
        <div className="section-container">
          <h2 className="text-3xl font-bold mb-8 text-primary text-center">🎯 أثناء الكورس؟</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <CourseFeature 
              icon={<Users size={24} />} 
              title="المجموعة هتكون محدودة جداً عشان نضمن أقصى استفادة وفهم" 
              delay={100}
            />
            
            <CourseFeature 
              icon={<MapPin size={24} />} 
              title="التدريب في قاعة مجهزة احترافياً ومريحة + نت سريع للتطبيق العملي السلس" 
              delay={200}
            />
            
            <CourseFeature 
              icon={<Brain size={24} />} 
              title="قبل التنفيذ هتتعلم ازاي تفكر وتطلع أفكار إبداعية" 
              delay={300}
            />
            
            <CourseFeature 
              icon={<Palette size={24} />} 
              title="هتتعلم أساسيات التصميم بطريقة عملية وأكاديمية" 
              delay={400}
            />
            
            <CourseFeature 
              icon={<Star size={24} />} 
              title="هتتعرف على أحدث أدوات الـ AI وازاي تشغلها في شغلك من غير ما تلغي لمستك" 
              delay={500}
            />
            
            <CourseFeature 
              icon={<MessageSquare size={24} />} 
              title="هيكون فيه متابعة كاملة مع المدرب لتحسين مستواك وحل أي مشكلة تواجهك" 
              delay={600}
            />
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md mt-8 slide-in">
            <div className="flex items-center justify-center text-xl font-bold text-primary mb-4">
              <Star className="text-secondary mr-2" size={24} />
              <span>مميزات إضافية</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start">
                <CheckCircle size={20} className="text-secondary mr-2 mt-1 flex-shrink-0" />
                <p className="text-textPrimary">هتنفذ تاسكات بنفس طريقة شغل الشركات والوكالات الكبيرة</p>
              </div>
              
              <div className="flex items-start">
                <CheckCircle size={20} className="text-secondary mr-2 mt-1 flex-shrink-0" />
                <p className="text-textPrimary">💰 وكل سيشن ليها جايزة لصاحب أحسن تاسك 💰</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container">
        <h2 className="text-3xl font-bold mb-8 text-primary text-center">🎓 بعد الكورس؟</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md fade-in">
            <ul className="space-y-4">
              <li className="flex items-start">
                <CheckCircle size={20} className="text-secondary mr-2 mt-1 flex-shrink-0" />
                <p className="text-textPrimary">هتاخد شهادة إتمام الكورس</p>
              </li>
              
              <li className="flex items-start">
                <CheckCircle size={20} className="text-secondary mr-2 mt-1 flex-shrink-0" />
                <p className="text-textPrimary">هتعرف تفكر بشكل مختلف وتنفذ بإبداع</p>
              </li>
              
              <li className="flex items-start">
                <CheckCircle size={20} className="text-secondary mr-2 mt-1 flex-shrink-0" />
                <p className="text-textPrimary">هتكون متمكن من أساسيات التصميم وأدوات الـ AI</p>
              </li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md fade-in" style={{ animationDelay: '200ms' }}>
            <ul className="space-y-4">
              <li className="flex items-start">
                <CheckCircle size={20} className="text-secondary mr-2 mt-1 flex-shrink-0" />
                <p className="text-textPrimary">هيكون عندك بورتفوليو قوي من خلال التاسكات العملية أثناء الكورس</p>
              </li>
              
              <li className="flex items-start">
                <CheckCircle size={20} className="text-secondary mr-2 mt-1 flex-shrink-0" />
                <p className="text-textPrimary">هتاخد محاضرة مخصصة عن تقديم شغلك وازاي تجيب كلاينت</p>
              </li>
              
              <li className="flex items-start">
                <CheckCircle size={20} className="text-secondary mr-2 mt-1 flex-shrink-0" />
                <p className="text-textPrimary">هيكون عندك سكيل مطلوب فعلاً في السوق ومتزايد يوم عن يوم</p>
              </li>
              
              <li className="flex items-start">
                <CheckCircle size={20} className="text-secondary mr-2 mt-1 flex-shrink-0" />
                <p className="text-textPrimary">وعندك فرصة شغل فور التخرج من عندنا! (أيوة.. شغل حقيقي 😉)</p>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 text-center slide-in">
          <div className="max-w-xl mx-auto bg-primary-light bg-opacity-20 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-4 text-primary">🚨 متضيعش وقت أكتر في التفكير!</h3>
            <p className="text-lg text-textPrimary mb-6">
              ابدأ دلوقتي وخلي الدورة الجاية تكون بدايتك الحقيقية! 💪
            </p>
            <div className="text-xl font-bold text-accent mb-6">
              📞 احجز مكانك قبل ما العدد يكمل
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleBookCourse}
                className="inline-flex items-center px-6 py-3 bg-secondary text-accent font-bold rounded-full shadow-lg hover:bg-secondary-light transition-all duration-300 ease-in-out hover:shadow-xl transform hover:-translate-y-1 pulse"
              >
                <Calendar size={20} className="mr-2" />
                احجز مكانك الآن
              </button>
              
              <button 
                onClick={openWhatsapp}
                className="inline-flex items-center px-6 py-3 bg-green-500 text-white font-bold rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 ease-in-out hover:shadow-xl transform hover:-translate-y-1"
              >
                <MessageSquare size={20} className="mr-2" />
                تواصل للحجز والاستفسار
              </button>
            </div>
            
            <p className="mt-4 text-textSecondary">
              تقدر تبعتلنا رسالة على الصفحة أو على الواتساب: 010 08333092
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GraphicDesignCoursePage;