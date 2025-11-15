import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, LogOut } from 'lucide-react';
import { authService } from '../services/authService';
import Logo from './Logo';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsAuthenticated(authService.isAuthenticated());
  }, [location.pathname]);

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    window.location.href = '/';
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed w-full z-50 bg-black py-1 sm:py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-10 sm:h-12">
          <div className="flex items-center">
            <Link to="/" className="flex items-center group">
              <Logo className="h-7 sm:h-9 w-auto transition-transform duration-300 group-hover:scale-105" />
              <span className="mr-2 text-base sm:text-lg font-bold text-white transition-colors duration-300 edryjan-logo-text">
                Edryjan
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-reverse space-x-4 lg:space-x-6">
            <Link
              to="/"
              className={`nav-link text-sm lg:text-base font-medium transition-colors duration-300 text-white hover:text-coral ${location.pathname === '/' ? 'active' : ''}`}
            >
              الرئيسية
            </Link>
            <Link
              to="/courses"
              className={`nav-link text-sm lg:text-base font-medium transition-colors duration-300 text-white hover:text-coral ${location.pathname === '/courses' ? 'active' : ''}`}
            >
              الدورات التدريبية
            </Link>
            <a
              href="tel:0100-833-3092"
              className="flex items-center px-2 lg:px-3 py-1.5 rounded-full font-medium transition-all duration-300 transform hover:scale-105 bg-white text-black hover:bg-coral hover:text-white text-xs lg:text-sm"
            >
              <Phone size={14} className="ml-1" />
              <span className="hidden lg:inline">0100 833 3092</span>
              <span className="lg:hidden">اتصل</span>
            </a>
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="flex items-center px-2 lg:px-3 py-1.5 rounded-full font-medium transition-all duration-300 transform hover:scale-105 bg-coral text-white hover:bg-coral-dark text-xs lg:text-sm"
              >
                <LogOut size={14} className="ml-1" />
                <span className="hidden lg:inline">تسجيل الخروج</span>
                <span className="lg:hidden">خروج</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="flex items-center px-2 lg:px-3 py-1.5 rounded-full font-medium transition-all duration-300 transform hover:scale-105 bg-sage text-white hover:bg-sage/80 text-xs lg:text-sm"
              >
                <span>تسجيل الدخول</span>
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="p-1.5 rounded-md transition-colors duration-300 text-white hover:bg-white/10"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-strong absolute top-full right-0 left-0 border-t border-lightGray">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className={`block py-3 px-4 rounded-lg text-base font-medium transition-colors duration-300 ${
                location.pathname === '/' 
                  ? 'bg-navy text-white' 
                  : 'text-navy hover:bg-lightGray hover:text-coral'
              }`}
            >
              الرئيسية
            </Link>
            <Link
              to="/courses"
              className={`block py-3 px-4 rounded-lg text-base font-medium transition-colors duration-300 ${
                location.pathname === '/courses' 
                  ? 'bg-navy text-white' 
                  : 'text-navy hover:bg-lightGray hover:text-coral'
              }`}
            >
              الدورات التدريبية
            </Link>
            <a
              href="tel:0100-833-3092"
              className="flex items-center py-3 px-4 text-white bg-coral rounded-lg text-base font-medium hover:bg-coral-dark transition-colors duration-300"
            >
              <Phone size={18} className="ml-2" />
              <span>0100 833 3092</span>
            </a>
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="flex items-center py-3 px-4 text-white bg-coral rounded-lg text-base font-medium hover:bg-coral-dark transition-colors duration-300 w-full"
              >
                <LogOut size={18} className="ml-2" />
                <span>تسجيل الخروج</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="flex items-center py-3 px-4 text-white bg-sage rounded-lg text-base font-medium hover:bg-sage/80 transition-colors duration-300"
              >
                <span>تسجيل الدخول</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;