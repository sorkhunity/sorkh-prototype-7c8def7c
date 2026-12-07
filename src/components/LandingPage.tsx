import React, { useState } from 'react';
import { 
  Sparkles, Award, ShieldCheck, Play, UserCheck, CheckCircle2, 
  ArrowLeft, Star, Heart, Flame, Compass, ChevronLeft
} from 'lucide-react';

interface LandingPageProps {
  onStartQuiz: () => void;
  onExploreCatalog: () => void;
  onOpenPricing: () => void;
  onSelectPersona: (persona: 'arya' | 'sara') => void;
  currentPersona: 'arya' | 'sara';
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartQuiz, onExploreCatalog, onOpenPricing, onSelectPersona, currentPersona }) => {
  const [activeTab, setActiveTab] = useState<'arya' | 'sara'>(currentPersona);

  const handlePersonaSwitch = (p: 'arya' | 'sara') => {
    setActiveTab(p);
    onSelectPersona?.(p);
  };

  return (
    <div className="min-h-dvh bg-[#F1F5F9] text-[#1E3A8A]">
      
      {/* Persona Context Banner for Prototype Demo */}
      <div className="bg-[#1E3A8A] text-white py-2 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-[#0EA5E9] text-white px-2 py-0.5 rounded font-bold text-[11px]">حالت نمایشی پرسونا:</span>
            <span>در حال مشاهده پلتفرم از دید <strong className="text-[#0EA5E9]">{activeTab === 'arya' ? 'آریا (هنرجوی ۱۲ ساله - یادگیری حرکات)' : 'سارا (مادر آریا - نظارت بر ایمنی و پیشرفت)'}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handlePersonaSwitch('arya')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${activeTab === 'arya' ? 'bg-[#0EA5E9] text-white shadow' : 'bg-white/10 hover:bg-white/20 text-white'}`}
            >
              نقش آریا (هنرجو)
            </button>
            <button 
              onClick={() => handlePersonaSwitch('sara')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${activeTab === 'sara' ? 'bg-[#0EA5E9] text-white shadow' : 'bg-white/10 hover:bg-white/20 text-white'}`}
            >
              نقش سارا (والدین)
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section with Image */}
      <section className="relative bg-[#1E3A8A] text-white overflow-hidden py-16 lg:py-24">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#0EA5E9_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-start">
              <div className="inline-flex items-center gap-2 bg-[#0EA5E9]/20 text-[#0EA5E9] px-3.5 py-1.5 rounded-full text-sm font-semibold border border-[#0EA5E9]/30">
                <Sparkles className="w-4 h-4 text-[#0EA5E9]" />
                <span>بازی‌وارسازی و آموزش گام‌به‌گام اسکیت در اصفهان</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
                پَرواز در پارک ناژوان؛ <br />
                <span className="text-[#0EA5E9]">آموزش حرفه‌ای و ایمن اسکیت</span> برای کودکان و نوجوانان
              </h1>

              <p className="text-lg text-[#F1F5F9]/90 max-w-2xl leading-relaxed">
                دیگر نگران زمین خوردن یا خجالت کشیدن در پارک نباشید! آریا (۱۲ ساله) با دوره‌های تعادل و نمایشی اسکیت‌لاین با خیال راحت یاد می‌گیرد، و سارا (مادر آریا) پیشرفت ایمنی او را لحظه‌به‌لحظه رصد می‌کند.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={onStartQuiz}
                  className="bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-3 text-base group"
                >
                  <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                  <span>شروع آزمون تعیین سطح هوشمند</span>
                </button>
                <button
                  onClick={onExploreCatalog}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold px-7 py-4 rounded-xl transition-all flex items-center gap-2 text-base"
                >
                  <span>مشاهده کاتالوگ دوره‌ها</span>
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </div>

              {/* Trust stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
                <div>
                  <div className="text-2xl lg:text-3xl font-extrabold text-[#0EA5E9]">۴ تا ۱۶ سال</div>
                  <div className="text-xs text-[#F1F5F9]/70 mt-1">گروه سنی هدف</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-extrabold text-[#0EA5E9]">پارک ناژوان</div>
                  <div className="text-xs text-[#F1F5F9]/70 mt-1">پاتوق تمرینی ایمن اصفهان</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-extrabold text-[#0EA5E9]">۵۰۰+ امتیاز</div>
                  <div className="text-xs text-[#F1F5F9]/70 mt-1">پاداش و نشان ایمنی</div>
                </div>
              </div>
            </div>

            {/* Hero Image Showcase */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-2 bg-[#0EA5E9]/30 rounded-3xl blur-xl"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#0EA5E9]/40 bg-white">
                  <img 
                    src="/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg" 
                    alt="آموزش اسکیت اسکیت‌لاین در اصفهان" 
                    className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1E3A8A] via-[#1E3A8A]/70 to-transparent p-6 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-[#0EA5E9] text-white text-[11px] px-2 py-0.5 rounded font-bold">دوره ویژه</span>
                      <span className="text-xs text-[#F1F5F9]">تعادل مقدماتی در ناژوان</span>
                    </div>
                    <p className="text-sm font-bold text-white">آموزش گام‌به‌گام با ویدیوهای اختصاصی مربیان برتر اصفهان</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Personas Highlight Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <h2 className="text-3xl font-extrabold text-[#1E3A8A]">طراحی شده برای آریا و سارا</h2>
            <p className="text-gray-600">
              ما دغدغه‌های هنرجویان و والدین را به خوبی درک کرده‌ایم و بهترین تجربه آموزشی را فراهم کرده‌ایم.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Arya Persona Card */}
            <div className="bg-[#F1F5F9] p-8 rounded-2xl border-2 border-[#1E3A8A]/10 hover:border-[#0EA5E9] transition-all space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#1E3A8A] text-white flex items-center justify-center font-bold text-xl shadow">
                  آ
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1E3A8A]">آریا، ۱۲ ساله (هنرجو)</h3>
                  <p className="text-sm text-[#0EA5E9] font-medium">هدف: یادگیری حرکات نمایشی و تسلط بر اسکیت</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                آریا دوست دارد بدون ترس از زمین خوردن در مقابل دوستانش در پارک ناژوان اصفهان حرکات نمایشی انجام دهد. با چالش‌های امتیازی و نشان‌های انگیزشی، هر روز انگیزه بیشتری برای تمرین پیدا می‌کند.
              </p>
              <div className="pt-2 flex items-center gap-3 text-xs text-[#1E3A8A] font-semibold">
                <span className="bg-white px-3 py-1.5 rounded-lg border border-[#1E3A8A]/10 shadow-sm">۵۰۰ امتیاز کسب شده</span>
                <span className="bg-white px-3 py-1.5 rounded-lg border border-[#1E3A8A]/10 shadow-sm">نشان ایمنی فعال</span>
              </div>
            </div>

            {/* Sara Persona Card */}
            <div className="bg-[#F1F5F9] p-8 rounded-2xl border-2 border-[#1E3A8A]/10 hover:border-[#0EA5E9] transition-all space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#0EA5E9] text-white flex items-center justify-center font-bold text-xl shadow">
                  س
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1E3A8A]">سارا، مادر آریا (خریدار و ناظر)</h3>
                  <p className="text-sm text-[#0EA5E9] font-medium">هدف: نظارت بر ایمنی، سلامت و پیشرفت فرزند</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                سارا نگران آسیب‌های جسمی و بی‌هدفی تمرینات فرزندش است. داشبورد والدین اسکیت‌لاین گزارش هفتگی ۷۰ درصدی پیشرفت تمرینات را با نمودارهای دقیق و وضعیت ایمنی تجهیزات به او نشان می‌دهد.
              </p>
              <div className="pt-2 flex items-center gap-3 text-xs text-[#1E3A8A] font-semibold">
                <span className="bg-white px-3 py-1.5 rounded-lg border border-[#1E3A8A]/10 shadow-sm">گزارش هفتگی ۷۰٪</span>
                <span className="bg-white px-3 py-1.5 rounded-lg border border-[#1E3A8A]/10 shadow-sm">تاییدیه ایمنی ناژوان</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Course Highlights & Features */}
      <section className="py-16 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <h2 className="text-3xl font-extrabold text-[#1E3A8A]">چرا اسکیت‌لاین بهترین انتخاب است؟</h2>
            <p className="text-gray-600">
              ترکیبی از استانداردهای آموزشی فدراسیون، بازی‌وارسازی سرگرم‌کننده و آرامش خاطر خانواده‌ها.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#0EA5E9]/10 text-[#0EA5E9] flex items-center justify-center font-bold text-xl">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A8A]">ایمنی صددرصد تضمینی</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                آموزش اصولی بستن کلاه، مچ‌بند و زانوبند پیش از شروع هر حرکت؛ تمرین امن در پیست‌های مسطح پارک ناژوان.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A] flex items-center justify-center font-bold text-xl">
                <Flame className="w-6 h-6 text-[#1E3A8A]" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A8A]">بازی‌وارسازی و رگه‌ها (Streaks)</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                کسب امتیاز با تماشای ویدیوها، انجام چک‌لیست تمرین روزانه و دریافت نشان‌های افتخار که بچه‌ها عاشق آن هستند.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#0EA5E9]/10 text-[#0EA5E9] flex items-center justify-center font-bold text-xl">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A8A]">داشبورد اختصاصی والدین</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                گزارش هفتگی پیشرفت، زمان‌های تمرین و نظارت مستقیم سارا و سایر والدین بر روند یادگیری فرزندان.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing Banner */}
      <section className="py-16 bg-[#1E3A8A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#0EA5E9]/20 text-[#0EA5E9] px-4 py-1.5 rounded-full text-sm font-bold border border-[#0EA5E9]/30">
            <Sparkles className="w-4 h-4" />
            <span>پلن‌های اشتراک ماهیانه اقتصادی</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold">آماده شروع سفر اسکیت‌سواری آریا هستید؟</h2>
          <p className="text-[#F1F5F9]/80 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            از پلن برنزی (۱۵۰ هزار تومان) تا پلن طلایی ویژه حرفه‌ای‌ها (۷۰۰ هزار تومان)، مناسب با نیاز فرزندتان انتخاب کنید.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenPricing}
              className="bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all text-base"
            >
              مشاهده تعرفه‌ها و خرید اشتراک
            </button>
            <button
              onClick={onStartQuiz}
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl transition-all text-base border border-white/20"
            >
              تعیین سطح رایگان (۵ سوالی)
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
