import { useState } from 'react';
import { X, CreditCard, Smartphone, DollarSign, Zap, CheckCircle, Shield, Lock } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseTitle: string;
  coursePrice: number;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, courseTitle, coursePrice }) => {
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    vodafoneNumber: '',
    instaPayNumber: ''
  });

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      
      // Send confirmation message via WhatsApp
      const message = `تم الدفع بنجاح! 🎉
الكورس: ${courseTitle}
المبلغ: ${coursePrice} جنيه
طريقة الدفع: ${getPaymentMethodName(selectedMethod)}
الاسم: ${formData.name}
البريد الإلكتروني: ${formData.email}
رقم الهاتف: ${formData.phone}`;
      
      setTimeout(() => {
        window.open(`https://wa.me/201008333092?text=${encodeURIComponent(message)}`, '_blank');
      }, 2000);
    }, 3000);
  };

  const getPaymentMethodName = (method: string) => {
    switch (method) {
      case 'credit': return 'بطاقة ائتمانية';
      case 'vodafone': return 'فودافون كاش';
      case 'paypal': return 'PayPal';
      case 'instapay': return 'InstaPay';
      default: return '';
    }
  };

  const resetModal = () => {
    setSelectedMethod('');
    setPaymentSuccess(false);
    setIsProcessing(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      vodafoneNumber: '',
      instaPayNumber: ''
    });
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  if (paymentSuccess) {
    return (
      <div className="fixed inset-0 bg-navy/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-strong">
          <div className="success-indicator w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-sage" />
          </div>
          <h3 className="text-2xl font-bold text-sage mb-4">تم الدفع بنجاح! 🎉</h3>
          <p className="text-textSecondary mb-6 leading-relaxed">
            شكراً لك! تم تسجيلك في الكورس بنجاح. سيتم التواصل معك قريباً عبر WhatsApp لتأكيد التفاصيل.
          </p>
          <button
            onClick={handleClose}
            className="btn-success w-full py-3 rounded-lg font-bold text-white"
          >
            إغلاق
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-navy/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-strong">
        <div className="p-6 border-b border-lightGray flex justify-between items-center bg-navy-gradient text-white rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-bold">شراء الكورس</h2>
            <div className="flex items-center mt-2 text-white/80">
              <Shield size={16} className="mr-2" />
              <span className="text-sm">دفع آمن ومحمي</span>
            </div>
          </div>
          <button 
            onClick={handleClose} 
            className="text-white/80 hover:text-white transition-colors duration-300 p-2 hover:bg-white/10 rounded-lg"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 p-6 bg-lightGray rounded-xl">
            <h3 className="font-bold text-lg mb-2 text-navy">{courseTitle}</h3>
            <div className="price-display">
              <div className="text-3xl font-bold">{coursePrice} جنيه مصري</div>
              <div className="text-sm opacity-90 mt-1">شامل جميع المواد التعليمية</div>
            </div>
          </div>

          {!selectedMethod ? (
            <div>
              <h3 className="text-xl font-bold mb-6 text-center text-navy">اختر طريقة الدفع المناسبة</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => setSelectedMethod('credit')}
                  className="checkout-step p-6 hover:border-coral hover:shadow-medium transition-all duration-300 group"
                >
                  <div className="flex items-center">
                    <div className="p-3 bg-navy/10 rounded-lg group-hover:bg-coral/10 transition-colors duration-300">
                      <CreditCard size={24} className="text-navy group-hover:text-coral transition-colors duration-300" />
                    </div>
                    <div className="mr-4 text-right">
                      <div className="font-bold text-navy">بطاقة ائتمانية</div>
                      <div className="text-sm text-textSecondary">Visa, MasterCard</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setSelectedMethod('vodafone')}
                  className="checkout-step p-6 hover:border-coral hover:shadow-medium transition-all duration-300 group"
                >
                  <div className="flex items-center">
                    <div className="p-3 bg-red-50 rounded-lg group-hover:bg-red-100 transition-colors duration-300">
                      <Smartphone size={24} className="text-red-600" />
                    </div>
                    <div className="mr-4 text-right">
                      <div className="font-bold text-navy">فودافون كاش</div>
                      <div className="text-sm text-textSecondary">Vodafone Cash</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setSelectedMethod('paypal')}
                  className="checkout-step p-6 hover:border-coral hover:shadow-medium transition-all duration-300 group"
                >
                  <div className="flex items-center">
                    <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors duration-300">
                      <DollarSign size={24} className="text-blue-600" />
                    </div>
                    <div className="mr-4 text-right">
                      <div className="font-bold text-navy">PayPal</div>
                      <div className="text-sm text-textSecondary">الدفع الآمن عبر PayPal</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setSelectedMethod('instapay')}
                  className="checkout-step p-6 hover:border-coral hover:shadow-medium transition-all duration-300 group"
                >
                  <div className="flex items-center">
                    <div className="p-3 bg-purple-50 rounded-lg group-hover:bg-purple-100 transition-colors duration-300">
                      <Zap size={24} className="text-purple-600" />
                    </div>
                    <div className="mr-4 text-right">
                      <div className="font-bold text-navy">InstaPay</div>
                      <div className="text-sm text-textSecondary">الدفع الفوري</div>
                    </div>
                  </div>
                </button>
              </div>
              
              <div className="mt-6 p-4 bg-sage/10 rounded-lg border border-sage/20">
                <div className="flex items-center text-sage">
                  <Lock size={16} className="mr-2" />
                  <span className="text-sm font-medium">جميع المعاملات محمية بتشفير SSL</span>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePayment}>
              <div className="mb-6">
                <button
                  type="button"
                  onClick={() => setSelectedMethod('')}
                  className="text-coral hover:text-coral-dark mb-4 font-medium transition-colors duration-300"
                >
                  ← العودة لاختيار طريقة الدفع
                </button>
                <h3 className="text-xl font-bold mb-4 text-navy">
                  الدفع عبر {getPaymentMethodName(selectedMethod)}
                </h3>
              </div>

              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="form-input w-full"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    البريد الإلكتروني *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="form-input w-full"
                    placeholder="example@email.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-charcoal mb-2">
                  رقم الهاتف *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="form-input w-full"
                  placeholder="01xxxxxxxxx"
                />
              </div>

              {/* Payment Method Specific Fields */}
              {selectedMethod === 'credit' && (
                <div className="mb-6 p-6 bg-lightGray rounded-xl">
                  <h4 className="font-bold mb-4 text-navy flex items-center">
                    <CreditCard size={20} className="mr-2" />
                    بيانات البطاقة الائتمانية
                  </h4>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        رقم البطاقة *
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012 3456"
                        required
                        className="form-input w-full"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          تاريخ الانتهاء *
                        </label>
                        <input
                          type="text"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={handleInputChange}
                          placeholder="MM/YY"
                          required
                          className="form-input w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          CVV *
                        </label>
                        <input
                          type="text"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          placeholder="123"
                          required
                          className="form-input w-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedMethod === 'vodafone' && (
                <div className="mb-6 p-6 bg-red-50 rounded-xl border border-red-100">
                  <h4 className="font-bold mb-4 text-red-800 flex items-center">
                    <Smartphone size={20} className="mr-2" />
                    بيانات فودافون كاش
                  </h4>
                  <div>
                    <label className="block text-sm font-medium text-red-700 mb-2">
                      رقم فودافون كاش *
                    </label>
                    <input
                      type="tel"
                      name="vodafoneNumber"
                      value={formData.vodafoneNumber}
                      onChange={handleInputChange}
                      placeholder="01xxxxxxxxx"
                      required
                      className="form-input w-full"
                    />
                  </div>
                </div>
              )}

              {selectedMethod === 'instapay' && (
                <div className="mb-6 p-6 bg-purple-50 rounded-xl border border-purple-100">
                  <h4 className="font-bold mb-4 text-purple-800 flex items-center">
                    <Zap size={20} className="mr-2" />
                    بيانات InstaPay
                  </h4>
                  <div>
                    <label className="block text-sm font-medium text-purple-700 mb-2">
                      رقم InstaPay *
                    </label>
                    <input
                      type="tel"
                      name="instaPayNumber"
                      value={formData.instaPayNumber}
                      onChange={handleInputChange}
                      placeholder="01xxxxxxxxx"
                      required
                      className="form-input w-full"
                    />
                  </div>
                </div>
              )}

              {selectedMethod === 'paypal' && (
                <div className="mb-6 p-6 bg-blue-50 rounded-xl border border-blue-100">
                  <h4 className="font-bold mb-2 text-blue-800 flex items-center">
                    <DollarSign size={20} className="mr-2" />
                    الدفع عبر PayPal
                  </h4>
                  <p className="text-blue-700">
                    سيتم تحويلك إلى PayPal لإتمام عملية الدفع بشكل آمن.
                  </p>
                </div>
              )}

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 py-3 px-4 border-2 border-lightGray text-textSecondary rounded-lg hover:bg-lightGray transition-colors duration-300"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="btn-primary flex-1 py-3 px-4 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      جاري المعالجة...
                    </div>
                  ) : (
                    `دفع ${coursePrice} جنيه`
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;