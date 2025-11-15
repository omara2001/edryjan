import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Star } from 'lucide-react';

interface CourseCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  isComingSoon?: boolean;
  delay?: number;
  onBookClick?: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({
  title,
  description,
  image,
  link,
  isComingSoon = false,
  delay = 0,
  onBookClick,
}) => {
  return (
    <div
      className="card fade-in overflow-hidden group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {isComingSoon && (
          <div className="absolute inset-0 bg-navy/80 flex items-center justify-center backdrop-blur-sm">
            <div className="bg-coral text-white text-lg font-bold px-6 py-3 rounded-full shadow-lg">
              <Star size={20} className="inline mr-2" />
              قريباً
            </div>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold mb-3 text-navy group-hover:text-coral transition-colors duration-300">
          {title}
        </h3>
        <p className="text-textSecondary mb-6 leading-relaxed">
          {description}
        </p>
        
        <div className="flex flex-col gap-3">
          {!isComingSoon ? (
            <>
              <Link
                to={link}
                className="inline-flex items-center justify-center text-navy hover:text-coral font-medium transition-all duration-300 py-2 px-4 rounded-lg hover:bg-lightGray group/link"
              >
                <span>تعرف على التفاصيل</span>
                <ArrowRight size={18} className="ml-2 transition-transform duration-300 group-hover/link:translate-x-1" />
              </Link>
              
              {onBookClick && (
                <button
                  onClick={onBookClick}
                  className="btn-secondary inline-flex items-center justify-center px-6 py-3 rounded-lg font-bold text-white shadow-medium hover:shadow-strong transition-all duration-300 transform hover:scale-105"
                >
                  <Calendar size={18} className="mr-2" />
                  احجز الآن
                </button>
              )}
            </>
          ) : (
            <div className="text-center p-4 bg-lightGray rounded-lg">
              <p className="text-textSecondary italic mb-2">
                سجل اهتمامك ليتم إشعارك عند توفر الكورس
              </p>
              <button className="text-coral hover:text-coral-dark font-medium transition-colors duration-300">
                إشعرني عند التوفر
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;