import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage?: string;
}

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  ctaText,
  ctaLink,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative h-screen flex items-center overflow-hidden bg-black">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-32 h-32 bg-coral/10 rounded-full blur-xl animate-pulse-gentle"></div>
        <div className="absolute bottom-32 left-32 w-48 h-48 bg-sage/10 rounded-full blur-xl animate-pulse-gentle" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-gold/10 rounded-full blur-xl animate-pulse-gentle" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 text-white relative z-10">
        <div className="max-w-4xl">
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="block text-white font-bold">{title.split(' ').slice(0, 2).join(' ')}</span>
            <span className="block bg-gradient-to-r from-coral to-gold bg-clip-text text-transparent">
              {title.split(' ').slice(2).join(' ')}
            </span>
          </h1>
          
          {/* Location */}
          <div
            className={`text-base sm:text-lg md:text-xl mb-4 text-gold font-medium transition-all duration-1000 ease-out delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            📍 بنها - القاهرة (مدينة نصر)
          </div>
          
          <p
            className={`text-lg sm:text-xl md:text-2xl mb-8 leading-relaxed text-white/90 transition-all duration-1000 ease-out delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {subtitle}
          </p>
          
          <div
            className={`flex justify-center sm:justify-start transition-all duration-1000 ease-out delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Link
              to={ctaLink}
              className="btn-secondary inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-strong hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
            >
              <span>{ctaText}</span>
              <ArrowLeft className="mr-2 transition-transform duration-300 group-hover:-translate-x-1" size={20} />
            </Link>
          </div>
          
          {/* Trust indicators */}
          <div
            className={`mt-8 sm:mt-12 flex flex-wrap justify-center sm:justify-start items-center gap-4 sm:gap-8 text-white/70 transition-all duration-1000 ease-out delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="flex items-center text-sm sm:text-base">
              <div className="w-2 h-2 bg-sage rounded-full ml-2"></div>
              <span>أكثر من 500 طالب</span>
            </div>
            <div className="flex items-center text-sm sm:text-base">
              <div className="w-2 h-2 bg-gold rounded-full ml-2"></div>
              <span>شهادات معتمدة</span>
            </div>
            <div className="flex items-center text-sm sm:text-base">
              <div className="w-2 h-2 bg-coral rounded-full ml-2"></div>
              <span>فرص عمل حقيقية</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

// Fix for ArrowLeft import
const ArrowLeft = ({ className, size }: { className?: string; size?: number }) => (
  <ArrowRight className={className} size={size} style={{ transform: 'scaleX(-1)' }} />
);

export default Hero;