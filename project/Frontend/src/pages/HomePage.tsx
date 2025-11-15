import { BookOpen, Pen, PenTool, Code, Users, Phone, Mail, Globe, MapPin } from 'lucide-react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const openWhatsapp = () => {
    window.open(`https://wa.me/201008333092`, '_blank');
  };

  return (
    <div>
      <Hero
        title="شركة Edryjan للتسويق الرقمي والتدريب"
        subtitle="نساعدك على تطوير مهاراتك في التصميم الجرافيكي من خلال برامجنا التعليمية المتميزة"
        ctaText="تصفح الدورات"
        ctaLink="/courses"
        backgroundImage="https://images.pexels.com/photos/7376/startup-photos.jpg"
      />

      <section className="section-container bg-cream">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">لماذا تختار Edryjan؟</h2>
          <p className="text-xl text-textSecondary max-w-3xl mx-auto">
            شركة رائدة في التسويق الرقمي والتدريب تقدم خدمات متنوعة وبرامج تعليمية في التصميم الجرافيكي لتطوير المهارات ودعم المبتدئين.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard
            title="التصميم الجرافيكي"
            description="نقدم دورات احترافية في التصميم الجرافيكي تجمع بين الأسس الأكاديمية والتطبيق العملي باستخدام أحدث تقنيات الذكاء الاصطناعي."
            icon={<PenTool size={40} />}
            delay={50}
          />
          
          <ServiceCard
            title="خدمات التصميم"
            description="نقدم خدمات تصميم احترافية للشركات والأفراد، تشمل تصميم الهوية البصرية والمواد الإعلانية ومنصات التواصل الاجتماعي."
            icon={<Pen size={40} />}
            delay={100}
          />
          
          <ServiceCard
            title="الاستشارات التسويقية"
            description="نقدم استشارات متخصصة في التسويق الرقمي لمساعدة الشركات على وضع استراتيجيات فعالة لتحقيق أهدافها التسويقية."
            icon={<BookOpen size={40} />}
            delay={150}
          />
        </div>
        
        <div className="mt-12 text-center">
          <Link
            to="/courses"
            className="btn-primary px-8 py-4 rounded-full font-bold text-lg shadow-medium hover:shadow-strong transition-all duration-300 transform hover:scale-105"
          >
            استكشف دوراتنا التدريبية
          </Link>
        </div>
      </section>

      <section className="section-container bg-cream">
        <div className="card p-8 lg:p-12 shadow-strong">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4 text-navy">تواصل معنا</h3>
            <p className="text-lg text-textSecondary max-w-2xl mx-auto">
              نحن هنا للإجابة على جميع استفساراتك. يمكنك التواصل معنا مباشرة عبر WhatsApp.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Contact Information */}
            <div className="bg-lightGray p-6 rounded-xl mb-8">
              <h4 className="text-xl font-bold mb-6 text-navy text-center">معلومات التواصل</h4>
              
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-white rounded-lg shadow-soft">
                  <div className="p-3 bg-navy/10 rounded-lg">
                    <Phone size={24} className="text-navy" />
                  </div>
                  <div className="mr-4">
                    <h5 className="font-bold text-navy">رقم الهاتف</h5>
                    <p className="text-textSecondary">0100 833 3092</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-white rounded-lg shadow-soft">
                  <div className="p-3 bg-coral/10 rounded-lg">
                    <Mail size={24} className="text-coral" />
                  </div>
                  <div className="mr-4">
                    <h5 className="font-bold text-navy">البريد الإلكتروني</h5>
                    <p className="text-textSecondary">edryjan.creatives@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => window.open(`https://wa.me/201008333092`, '_blank')}
              className="whatsapp-btn w-full flex items-center justify-center py-4 px-6 text-white rounded-xl font-bold text-lg shadow-medium hover:shadow-strong transition-all duration-300 transform hover:scale-105"
            >
              <Phone size={24} className="ml-3" />
              تواصل عبر WhatsApp
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;