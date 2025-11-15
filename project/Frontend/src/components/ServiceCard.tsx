import { ReactNode } from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  delay?: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon, delay = 0 }) => {
  return (
    <div 
      className="card p-8 flex flex-col items-center text-center group fade-in hover:shadow-strong"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="p-4 bg-navy/10 rounded-2xl mb-6 group-hover:bg-coral/10 transition-colors duration-300">
        <div className="text-navy group-hover:text-coral transition-colors duration-300">
          {icon}
        </div>
      </div>
      
      <h3 className="text-xl font-bold mb-4 text-navy group-hover:text-coral transition-colors duration-300">
        {title}
      </h3>
      
      <p className="text-textSecondary leading-relaxed group-hover:text-charcoal transition-colors duration-300">
        {description}
      </p>
      
      <div className="mt-6 w-12 h-1 bg-gradient-to-r from-coral to-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};

export default ServiceCard;