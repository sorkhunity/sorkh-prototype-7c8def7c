import React, { useState } from 'react';
import { subscriptionPlans } from '../data/mockData';
import { Check, Shield, Sparkles, X, CreditCard, Lock, CheckCircle2 } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (planId: string) => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose, onSelectPlan }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-5xl w-full p-6 sm:p-8 shadow-2xl relative space-y-8 animate-in fade-in zoom-in duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-6 left-6 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
          aria-label="بستن"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0EA5E9]/10 text-[#0EA5E9] rounded-full text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>تعرفه‌های اشتراکی ماهیانه اسکیت‌لاین</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A]">
            انتخاب بهترین پلن آموزشی برای آریا و خانواده
          </h2>
          <p className="text-sm text-gray-600">
            دسترسی به ویدیوهای تعادل در پارک ناژوان، گزارش‌های هفتگی سارا (مادر) و پشتیبانی مربیان رسمی.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {subscriptionPlans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-6 flex flex-col justify-between border transition-all ${
                plan.popular
                  ? 'border-[#0EA5E9] bg-gradient-to-b from-[#0EA5E9]/5 to-white shadow-lg relative ring-2 ring-[#0EA5E9]'
                  : 'border-gray-200 bg-white shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 right-6 bg-[#0EA5E9] text-white text-xs font-extrabold px-3 py-1 rounded-full shadow">
                  پیشنهاد ویژه خانواده
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-extrabold text-[#1E3A8A]">{plan.name}</h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A]">{(plan.price ?? 0).toLocaleString()}</span>
                    <span className="text-xs text-gray-500">تومان / ماهیانه</span>
                  </div>
                </div>

                <ul className="space-y-3 pt-4 border-t border-gray-100 text-xs sm:text-sm text-gray-700">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#0EA5E9] flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => {
                    onSelectPlan?.(plan.id);
                    onClose?.();
                  }}
                  className={`w-full py-3 rounded-2xl font-extrabold text-sm transition-all shadow ${
                    plan.popular
                      ? 'bg-[#1E3A8A] text-white hover:bg-[#1E3A8A]/90'
                      : 'bg-gray-100 text-[#1E3A8A] hover:bg-gray-200'
                  }`}
                >
                  انتخاب و پرداخت اشتراک
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlanId: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, selectedPlanId }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cvv2, setCvv2] = useState('');
  const [error, setError] = useState('');

  const plan = subscriptionPlans.find((p) => p.id === selectedPlanId) || subscriptionPlans[1];

  if (!isOpen) return null;

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (cardNumber.length < 16 || cvv2.length < 3) {
      setError('لطفا اطلاعات کارت بانکی معتبر وارد کنید.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative space-y-6 animate-in fade-in zoom-in duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-6 left-6 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
          aria-label="بستن"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center space-y-4 py-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-extrabold text-[#1E3A8A]">پرداخت با موفقیت انجام شد!</h3>
            <p className="text-xs text-gray-600">
              اشتراک {plan.name} برای آریا فعال گردید. اکنون می‌توانید از تمامی امکانات و ویدیوهای ناژوان لذت ببرید.
            </p>
            <button
              onClick={onClose}
              className="w-full py-3 bg-[#1E3A8A] text-white rounded-2xl font-extrabold text-sm shadow hover:bg-[#1E3A8A]/90 transition-all"
            >
              بازگشت به داشبورد
            </button>
          </div>
        ) : (
          <form onSubmit={handlePayment} className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#0EA5E9] bg-[#0EA5E9]/10 px-3 py-1 rounded-full">
                درگاه پرداخت امن بانکی
              </span>
              <h2 className="text-xl font-extrabold text-[#1E3A8A] pt-2">خرید {plan.name}</h2>
              <p className="text-xs text-gray-500">مبلغ قابل پرداخت: <strong className="text-[#1E3A8A]">{plan.priceLabel}</strong></p>
            </div>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">شماره کارت ۱۶ رقمی</label>
                <div className="relative">
                  <input
                    type="text"
                    maxLength={16}
                    placeholder="6037-9971-xxxx-xxxx"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#0EA5E9]"
                    required
                  />
                  <CreditCard className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">CVV2</label>
                  <input
                    type="password"
                    maxLength={4}
                    placeholder="رمز دوم"
                    value={cvv2}
                    onChange={(e) => setCvv2(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#0EA5E9]"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">تاریخ انقضا</label>
                  <input
                    type="text"
                    maxLength={5}
                    placeholder="ماه / سال"
                    className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#0EA5E9]"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#1E3A8A] text-white rounded-2xl font-extrabold text-sm shadow hover:bg-[#1E3A8A]/90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Lock className="w-4 h-4" />
              <span>{loading ? 'در حال اتصال به بانکی...' : 'تایید و پرداخت نهایی'}</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
