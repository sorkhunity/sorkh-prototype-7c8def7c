import React from 'react';
import { Sparkles, Shield, MapPin, Heart, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E3A8A] text-white pt-12 pb-8 border-t border-[#0EA5E9]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0EA5E9] flex items-center justify-center text-white shadow">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold tracking-tight">اسکیت‌لاین | Skate Line</span>
            </div>
            <p className="text-sm text-[#F1F5F9]/80 leading-relaxed">
              اولین پلتفرم آموزش گام‌به‌گام و بازی‌وارسازی‌شده اسکیت برای کودکان و نوجوانان (۴ تا ۱۶ ساله) با تمرکز تخصصی بر پارک ناژوان اصفهان.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#0EA5E9] bg-white/5 p-2.5 rounded-xl border border-white/10 w-fit">
              <Shield className="w-4 h-4" />
              <span>مورد تایید مربیان فدراسیون و والدین اصفهانی</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-base font-bold text-[#0EA5E9]">دسترسی سریع</h4>
            <ul className="space-y-2 text-sm text-[#F1F5F9]/90">
              <li><a href="#landing" className="hover:text-[#0EA5E9] transition-colors">صفحه فرود و معرفی</a></li>
              <li><a href="#catalog" className="hover:text-[#0EA5E9] transition-colors">کاتالوگ دوره‌های تعادل و نمایشی</a></li>
              <li><a href="#quiz" className="hover:text-[#0EA5E9] transition-colors">آزمون تعیین سطح هوشمند</a></li>
              <li><a href="#pricing" className="hover:text-[#0EA5E9] transition-colors">تعرفه‌ها و اشتراک‌های ماهیانه</a></li>
            </ul>
          </div>

          {/* Parent Reassurance */}
          <div className="space-y-3">
            <h4 className="text-base font-bold text-[#0EA5E9]">اطمینان خاطر والدین</h4>
            <p className="text-sm text-[#F1F5F9]/80 leading-relaxed">
              سارا (مادر آریا) و هزاران والد دیگر در اصفهان می‌توانند به صورت لحظه‌ای پیشرفت، تست ایمنی تجهیزات و رتبه‌بندی فرزند خود را رصد کنند.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#F1F5F9]/70">
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
              <span>تمرین ایمن در مسیرهای اختصاصی ناژوان</span>
            </div>
          </div>

          {/* Contact / Location */}
          <div className="space-y-3">
            <h4 className="text-base font-bold text-[#0EA5E9]">تماس و پشتیبانی</h4>
            <div className="space-y-2 text-sm text-[#F1F5F9]/90">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0EA5E9]" />
                <span>اصفهان، پارک ناژوان، ایستگاه آموزش اسکیت‌لاین</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0EA5E9]" />
                <span>۰۳۱-۳۶۲۸۰۰۰۰ (پشتیبانی روزهای زوج)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0EA5E9]" />
                <span>support@skateline.ir</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F1F5F9]/70 gap-4">
          <p>© ۱۴۰۳ اسکیت‌لاین (Skate Line). تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer">قوانین و مقررات ایمنی</span>
            <span className="hover:text-white cursor-pointer">حریم خصوصی کاربران</span>
            <span className="hover:text-white cursor-pointer">سوالات متداول</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
