import React from 'react';
import { ProgressReport, UserProfile } from '../types';
import { ShieldCheck, Award, Flame, Calendar, CheckCircle2, TrendingUp, AlertCircle, Phone, ArrowRight, Sparkles } from 'lucide-react';

interface ParentDashboardProps {
  report: ProgressReport;
  parentProfile: UserProfile;
  onOpenPricing: () => void;
  onBackToStudent: () => void;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({ report = {}, parentProfile = {}, onOpenPricing, onBackToStudent }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Header Banner for Sara */}
      <div className="bg-gradient-to-r from-[#1E3A8A] to-[#0EA5E9] rounded-3xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center gap-5 relative z-10">
          <img
            src="/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg"
            alt={parentProfile.name}
            className="w-20 h-20 md:w-24 md:h-24 rounded-2xl object-cover border-4 border-white/30 shadow-lg"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-white backdrop-blur-sm">
                داشبورد اختصاصی والدین
              </span>
              <span className="text-xs text-slate-200">ناژوان اصفهان</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold">{parentProfile.name}</h1>
            <p className="text-slate-100 text-sm opacity-90">نظارت کامل بر ایمنی، تعادل و پیشرفت هفتگی آریا (۱۲ ساله)</p>
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-10 w-full md:w-auto justify-end">
          <button
            onClick={onBackToStudent}
            className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold text-sm backdrop-blur-md transition-all border border-white/20 flex items-center gap-2"
          >
            <ArrowRight className="w-4 h-4" />
            <span>مشاهده نمای آریا</span>
          </button>
          <button
            onClick={onOpenPricing}
            className="px-6 py-3 bg-white text-[#1E3A8A] hover:bg-slate-100 rounded-2xl font-extrabold text-sm shadow-lg transition-all"
          >
            مدیریت اشتراک خانواده
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#0EA5E9]/10 text-[#0EA5E9] flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-medium text-slate-500">امتیاز تعادل و مهارت</span>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{report.balanceScore}%</div>
            <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 mt-0.5">
              <Sparkles className="w-3.5 h-3.5" /> عالی در پیچ‌های ناژوان
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-medium text-slate-500">رعایت پروتکل ایمنی</span>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{report.safetyCompliance}%</div>
            <span className="text-xs text-slate-500 mt-0.5">استفاده کامل از پد و کلاه</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
            <Flame className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-medium text-slate-500">مجموع زمان تمرین</span>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{report.totalPracticeMinutes} دقیقه</div>
            <span className="text-xs text-slate-500 mt-0.5">این هفته در پارک ناژوان</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
            <Award className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-medium text-slate-500">ماژول‌های تکمیل‌شده</span>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{report.completedModules} از ۶</div>
            <span className="text-xs text-purple-600 font-bold mt-0.5">سطح مقدماتی پیشرفته</span>
          </div>
        </div>
      </div>

      {/* Instructor Report & Safety Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#1E3A8A] text-white rounded-xl">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">گزارش هفتگی مربی اسکیت‌لاین</h3>
                <span className="text-xs text-slate-500">{report.weekRange}</span>
              </div>
            </div>
            <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-xl border border-emerald-200">
              {report.safetyStatus}
            </span>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-2">
              <h4 className="font-bold text-[#1E3A8A] text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#0EA5E9]" /> ارزیابی پیشرفت و وضعیت روحی آریا:
              </h4>
              <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                {report.instructorNote}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/60 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-emerald-900 text-xs">غلبه بر ترس از زمین خوردن</h5>
                  <p className="text-emerald-700 text-xs mt-1">تمرینات تکنیک مهار شوک با موفقیت انجام شد.</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-200/60 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#0EA5E9] flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-[#1E3A8A] text-xs">ایمنی پیست ناژوان</h5>
                  <p className="text-slate-700 text-xs mt-1">تجهیزات حفاظتی استاندارد کامل تایید شد.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Coach Contact & Emergency Protocol */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-6">
          <div className="pb-4 border-b border-slate-100">
            <h3 className="font-extrabold text-slate-900 text-lg">پشتیبانی و ارتباط با مربی</h3>
            <p className="text-xs text-slate-500 mt-1">هماهنگی جلسات تمرینی در پارک ناژوان</p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
              <img
                src="/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg"
                alt="مربی"
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div>
                <h4 className="font-bold text-slate-900 text-sm">استاد سارا رضایی</h4>
                <span className="text-xs text-[#0EA5E9] font-medium">مربی ارشد فدراسیون اسکیت</span>
              </div>
            </div>

            <button
              onClick={() => alert('درخواست مشاوره تلفنی ثبت شد. مربی در ساعات اداری با شما تماس خواهد گرفت.')}
              className="w-full py-3 bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>تماس یا درخواست مشاوره</span>
            </button>
          </div>

          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
              <AlertCircle className="w-4 h-4" />
              <span>نکته ایمنی والدین در ناژوان</span>
            </div>
            <p className="text-amber-900 text-xs leading-relaxed">
              توصیه می‌شود در روزهای بارانی از تمرین در محوطه آسفالت مرطوب خودداری کرده و تمرینات کششی را در خانه انجام دهید.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
