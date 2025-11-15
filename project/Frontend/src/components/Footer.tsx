import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Heart } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center">
              <Logo className="h-12 w-auto" />
              <span className="mr-3 text-2xl font-bold edryjan-logo-text">Edryjan</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              شركة رائدة في التسويق الرقمي تقدم خدمات متنوعة لمساعدة الشركات على النمو، بما في ذلك البرامج التعليمية في التصميم الجرافيكي والتسويق الرقمي لتطوير المهارات ودعم المبتدئين.
            </p>
            <div>
              <h4 className="text-lg font-bold mb-4 text-coral">تابعنا</h4>
              <div className="flex space-x-reverse space-x-4">
                <a 
                  href="https://www.facebook.com/profile.php?id=61555963752569&locale=ar_AR" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 bg-white/10 rounded-lg text-white hover:bg-coral hover:text-white transition-all duration-300 transform hover:scale-110"
                >
                  <Facebook size={20} />
                </a>
                <a 
                  href="https://www.instagram.com/edryjan_?igsh=OW53a3lzNWc1MjRl&utm_source=qr" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 bg-white/10 rounded-lg text-white hover:bg-coral hover:text-white transition-all duration-300 transform hover:scale-110"
                >
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-coral">روابط سريعة</h3>
            <ul className="space-y-4">
              <li>
                <Link 
                  to="/" 
                  className="text-white/80 hover:text-coral transition-colors duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-coral rounded-full ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link 
                  to="/courses" 
                  className="text-white/80 hover:text-coral transition-colors duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-coral rounded-full ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  الدورات التدريبية
                </Link>
              </li>
              <li>
                <Link 
                  to="/courses/graphic-design" 
                  className="text-white/80 hover:text-coral transition-colors duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-coral rounded-full ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  كورس الجرافيك ديزاين
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-coral">معلومات التواصل</h3>
            <ul className="space-y-4">
              <li className="flex items-center group">
                <div className="p-2 bg-white/10 rounded-lg group-hover:bg-coral transition-colors duration-300">
                  <MapPin size={18} className="text-coral group-hover:text-white" />
                </div>
                <div className="mr-3">
                  <div className="text-white/80">بنها، مصر</div>
                  <div className="text-white/80">القاهرة - مدينة نصر</div>
                </div>
              </li>
              <li className="flex items-center group">
                <div className="p-2 bg-white/10 rounded-lg group-hover:bg-coral transition-colors duration-300">
                  <Phone size={18} className="text-coral group-hover:text-white" />
                </div>
                <span className="text-white/80 mr-3">0100 833 3092</span>
              </li>
              <li className="flex items-center group">
                <div className="p-2 bg-white/10 rounded-lg group-hover:bg-coral transition-colors duration-300">
                  <Mail size={18} className="text-coral group-hover:text-white" />
                </div>
                <span className="text-white/80 mr-3">edryjan.creatives@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-center md:text-right mb-4 md:mb-0">
              &copy; {currentYear} Edryjan. جميع الحقوق محفوظة.
            </p>
            <p className="text-white/60 text-center md:text-left flex items-center">
              صُنع بـ <Heart size={16} className="text-coral mx-1" /> في مصر
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;