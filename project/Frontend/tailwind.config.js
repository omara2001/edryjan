/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        black: '#000000',
        navy: {
          DEFAULT: '#1E3D59',
          light: '#2A4F73',
          dark: '#152E42',
        },
        coral: {
          DEFAULT: '#FF6B6B',
          light: '#FF8E8E',
          dark: '#E55555',
        },
        white: '#FFFFFF',
        cream: '#FFFEF7',
        charcoal: '#2C3E50',
        
        // Secondary Colors
        sage: {
          DEFAULT: '#17B890',
          light: '#3FC5A3',
          dark: '#129B7A',
        },
        gold: {
          DEFAULT: '#FFB400',
          light: '#FFC533',
          dark: '#E6A200',
        },
        lightGray: '#F5F5F5',
        
        // Legacy colors for backward compatibility
        primary: {
          DEFAULT: '#1E3D59',
          light: '#2A4F73',
          dark: '#152E42',
        },
        secondary: {
          DEFAULT: '#FF6B6B',
          light: '#FF8E8E',
          dark: '#E55555',
        },
        accent: '#2C3E50',
        textPrimary: '#2C3E50',
        textSecondary: '#6B7280',
      },
      fontFamily: {
        almarai: ['Almarai', 'sans-serif'],
        kleyn: ['Kleyn', 'Almarai', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in forwards',
        'slide-in': 'slideIn 0.8s ease-out forwards',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-gentle': 'pulseGentle 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: 0, transform: 'translateX(30px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        pulseGentle: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'strong': '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 2px 10px -2px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
};