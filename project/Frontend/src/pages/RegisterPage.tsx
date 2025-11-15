import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';
import { authService, RegisterData } from '../services/authService';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  const [formData, setFormData] = useState<RegisterData>({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    phone: ''
  });

  const [errors, setErrors] = useState<Partial<RegisterData>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof RegisterData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<RegisterData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'الاسم مطلوب';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'البريد الإلكتروني مطلوب';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }

    if (!formData.password) {
      newErrors.password = 'كلمة المرور مطلوبة';
    } else if (formData.password.length < 8) {
      newErrors.password = 'كلمة المرور يجب أن تكون 8 أحرف على الأقل';
    }

    if (!formData.password_confirmation) {
      newErrors.password_confirmation = 'تأكيد كلمة المرور مطلوب';
    } else if (formData.password !== formData.password_confirmation) {
      newErrors.password_confirmation = 'كلمة المرور غير متطابقة';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      const result = await authService.register(formData);

      if (result.success && result.token) {
        setMessage({ type: 'success', text: result.message });
        setTimeout(() => {
          navigate('/');
        }, 1000);
      } else if (result.success && !result.token) {
        setMessage({ type: 'error', text: 'لم يتم استلام رمز المصادقة من الخادم' });
      } else {
        setMessage({ type: 'error', text: result.message });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'حدث خطأ غير متوقع' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <img
              src="/edryjan logo.svg"
              alt="Edryjan Logo"
              className="h-24 w-auto object-contain"
            />
          </div>
          <h2 className="text-3xl font-bold text-navy mb-2">إنشاء حساب جديد</h2>
          <p className="text-textSecondary">انضم إلى Edryjan وابدأ رحلتك التعليمية</p>
        </div>

        {message && (
          <div className={`p-4 rounded-lg flex items-center ${
            message.type === 'success' 
              ? 'bg-sage/10 text-sage border border-sage/20' 
              : 'bg-coral/10 text-coral border border-coral/20'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle size={20} className="mr-2" />
            ) : (
              <AlertCircle size={20} className="mr-2" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
              الاسم الكامل
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <User size={20} className="text-textSecondary" />
              </div>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                className={`form-input w-full pr-10 ${errors.name ? 'error' : ''}`}
                placeholder="أدخل اسمك الكامل"
              />
            </div>
            {errors.name && <p className="mt-1 text-sm text-coral">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Mail size={20} className="text-textSecondary" />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`form-input w-full pr-10 ${errors.email ? 'error' : ''}`}
                placeholder="example@email.com"
              />
            </div>
            {errors.email && <p className="mt-1 text-sm text-coral">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">
              رقم الهاتف
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Phone size={20} className="text-textSecondary" />
              </div>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                className={`form-input w-full pr-10 ${errors.phone ? 'error' : ''}`}
                placeholder="+20 111 203 7253"
              />
            </div>
            {errors.phone && <p className="mt-1 text-sm text-coral">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-charcoal mb-2">
              كلمة المرور
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Lock size={20} className="text-textSecondary" />
              </div>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleInputChange}
                className={`form-input w-full pr-10 pl-10 ${errors.password ? 'error' : ''}`}
                placeholder="أدخل كلمة المرور"
              />
              <button
                type="button"
                className="absolute inset-y-0 left-0 pl-3 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={20} className="text-textSecondary hover:text-navy" />
                ) : (
                  <Eye size={20} className="text-textSecondary hover:text-navy" />
                )}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-coral">{errors.password}</p>}
          </div>

          <div>
            <label htmlFor="password_confirmation" className="block text-sm font-medium text-charcoal mb-2">
              تأكيد كلمة المرور
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Lock size={20} className="text-textSecondary" />
              </div>
              <input
                id="password_confirmation"
                name="password_confirmation"
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.password_confirmation}
                onChange={handleInputChange}
                className={`form-input w-full pr-10 pl-10 ${errors.password_confirmation ? 'error' : ''}`}
                placeholder="أعد إدخال كلمة المرور"
              />
              <button
                type="button"
                className="absolute inset-y-0 left-0 pl-3 flex items-center"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} className="text-textSecondary hover:text-navy" />
                ) : (
                  <Eye size={20} className="text-textSecondary hover:text-navy" />
                )}
              </button>
            </div>
            {errors.password_confirmation && <p className="mt-1 text-sm text-coral">{errors.password_confirmation}</p>}
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-3 px-4 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  جاري إنشاء الحساب...
                </div>
              ) : (
                'إنشاء حساب'
              )}
            </button>
          </div>

          <div className="text-center">
            <p className="text-textSecondary">
              لديك حساب بالفعل؟{' '}
              <Link to="/login" className="text-coral hover:text-coral-dark font-medium transition-colors duration-300">
                تسجيل الدخول
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;