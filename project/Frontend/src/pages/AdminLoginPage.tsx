import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, CheckCircle, AlertCircle, Shield } from 'lucide-react';
import { authService, LoginData } from '../services/authService';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState<LoginData>({
    email: '',
    password: '',
    password_confirmation: ''
  });

  const [errors, setErrors] = useState<Partial<LoginData>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name as keyof LoginData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<LoginData> = {};

    if (!formData.email.trim()) {
      newErrors.email = 'البريد الإلكتروني مطلوب';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }

    if (!formData.password) {
      newErrors.password = 'كلمة المرور مطلوبة';
    }

    if (!formData.password_confirmation) {
      newErrors.password_confirmation = 'تأكيد كلمة المرور مطلوب';
    } else if (formData.password !== formData.password_confirmation) {
      newErrors.password_confirmation = 'كلمة المرور غير متطابقة';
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
      const result = await authService.loginAdmin(formData);

      if (result.success && result.token) {
        setMessage({ type: 'success', text: result.message });
        setTimeout(() => {
          navigate('/admin-dashboard-edryjan-2024');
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
    <div className="min-h-screen bg-gradient-to-br from-navy to-charcoal flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-sage/10 p-4 rounded-full">
              <Shield size={48} className="text-sage" />
            </div>
          </div>
          <div className="flex justify-center mb-6">
            <img
              src="/edryjan logo.svg"
              alt="Edryjan Logo"
              className="h-20 w-auto object-contain"
            />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">لوحة تحكم المسؤول</h2>
          <p className="text-gray-300">تسجيل دخول المسؤول</p>
        </div>

        {message && (
          <div className={`p-4 rounded-lg flex items-center ${
            message.type === 'success'
              ? 'bg-sage/20 text-sage border border-sage/30'
              : 'bg-coral/20 text-coral border border-coral/30'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle size={20} className="mr-2" />
            ) : (
              <AlertCircle size={20} className="mr-2" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        <form className="space-y-6 bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-2">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Mail size={20} className="text-gray-400" />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full pr-10 px-4 py-3 bg-white/10 border ${
                  errors.email ? 'border-coral' : 'border-white/20'
                } rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent transition-all`}
                placeholder="admin@edryjan.com"
              />
            </div>
            {errors.email && <p className="mt-1 text-sm text-coral">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-2">
              كلمة المرور
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Lock size={20} className="text-gray-400" />
              </div>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleInputChange}
                className={`w-full pr-10 pl-10 px-4 py-3 bg-white/10 border ${
                  errors.password ? 'border-coral' : 'border-white/20'
                } rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent transition-all`}
                placeholder="أدخل كلمة المرور"
              />
              <button
                type="button"
                className="absolute inset-y-0 left-0 pl-3 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={20} className="text-gray-400 hover:text-white transition-colors" />
                ) : (
                  <Eye size={20} className="text-gray-400 hover:text-white transition-colors" />
                )}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-coral">{errors.password}</p>}
          </div>

          <div>
            <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-200 mb-2">
              تأكيد كلمة المرور
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Lock size={20} className="text-gray-400" />
              </div>
              <input
                id="password_confirmation"
                name="password_confirmation"
                type="password"
                value={formData.password_confirmation}
                onChange={handleInputChange}
                className={`w-full pr-10 px-4 py-3 bg-white/10 border ${
                  errors.password_confirmation ? 'border-coral' : 'border-white/20'
                } rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent transition-all`}
                placeholder="أعد إدخال كلمة المرور"
              />
            </div>
            {errors.password_confirmation && <p className="mt-1 text-sm text-coral">{errors.password_confirmation}</p>}
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-sage hover:bg-sage/90 text-white font-bold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  جاري تسجيل الدخول...
                </div>
              ) : (
                'تسجيل الدخول'
              )}
            </button>
          </div>

          <div className="text-center">
            <Link to="/login" className="text-gray-300 hover:text-white text-sm transition-colors">
              العودة إلى تسجيل الدخول العادي
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginPage;
