import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <img
      src="/EDR-logo-green.png"
      alt="Edryjan Logo"
      className={`${className} object-contain`}
    />
  );
};

export default Logo;