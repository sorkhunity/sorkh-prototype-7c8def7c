import React, { useState } from 'react';
import { initialProgressReport, initialProfiles } from '../data/mockData';
import { Award, Flame, Shield, CheckCircle2, TrendingUp, Calendar, User, Phone, MapPin, BookOpen, Star, Sparkles, Heart } from 'lucide-react';

interface StudentDashboardProps {
  onOpenCatalog: () => void;
  onOpenQuiz: () => void;
  onOpenPlayer: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onOpenCatalog, onOpenQuiz, onOpenPlayer }) => {
  const profile = initialProfiles[0]; // Arya

  return (
    <div className="py-8 bg-[#F1F5F9] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Profile Banner */}
        <div className="bg-gradient-to-r from-[#1E3A8A] to-[#0EA5E9] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute -left-10 -bottom-10 w-60 h-60 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex items-center gap-5">
            <div className="relative">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-4 border-white/30 shadow-lg"
              />
              <div className="absolute -bottom-2 -right-2 bg-amber-400 text-[#1E3A8A] font-extrabold text-xs px-2.5 py-1 rounded-full shadow">
                سطح ۱۲
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="bg-white/20 text-[#F1F5F9] px-3 py-0.5 rounded-full text-xs font-bold">
                  هنرجوی اسکیت‌لاین (اصفهان ناژوان)
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">{profile.name}</h1>
              <p className="text-xs sm:text-sm text-[#F1F5F9]/80">
                هدف: یادگیری حرکات نمایشی و غلبه بر ترس از زمین خوردن در پیست.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
            <div className="text-center px-3">
              <div className="flex items-center justify-center gap-1 text-amber-300 font-extrabold text-xl">
                <Award className="w-5 h-5 fill-amber-300" />
                <span>{profile.points}</span>
              </div>
              <span className="text-xs text-[#F1F5F9]/80">امتیاز کل</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="text-center px-3">
              <div className="flex items-center justify-center gap-1 text-rose-300 font-extrabold text-xl">
                <Flame className="w-5 h-5 fill-rose-300" />
                <span>{profile.streakDays} روز</span>
              </div>
              <span className="text-xs text-[#F1F5F9]/80">رگه تمرین (Streak)</span>
            </div>
          </div>
        </div>

        {/* Quick Action Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div 
            onClick={onOpenPlayer}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200 hover:border-[#0EA5E9] hover:shadow-md transition-all cursor-pointer space-y-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#0EA5E9]/10 text-[#0EA5E9] flex items-center justify-center group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors">
              <BookOpen className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-lg text-[#1E3A8A]">ادامه درس فعلی</h3>
              <p className="text-xs text-gray-500">تعادل مقدماتی و ایستادن صحیح در پارک ناژوان</p>
            </div>
            <div className="flex items-center justify-between pt-2 text-xs font-bold text-[#0EA5E9]">
              <span>ورود به پلیر ویدیوئی</span>
              <span>←</span>
            </div>
          </div>

          <div 
            onClick={onOpenCatalog}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200 hover:border-[#0EA5E9] hover:shadow-md transition-all cursor-pointer space-y-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors">
              <Star className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-lg text-[#1E3A8A]">کاتالوگ دوره‌ها</h3>
              <p className="text-xs text-gray-500">مشاهده دوره‌های جدید سر خوردن، ترمز و حرکات نمایشی</p>
            </div>
            <div className="flex items-center justify-between pt-2 text-xs font-bold text-amber-600">
              <span>مشاهده همه دوره‌ها</span>
              <span>←</span>
            </div>
          </div>

          <div 
            onClick={onOpenQuiz}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200 hover:border-[#0EA5E9] hover:shadow-md transition-all cursor-pointer space-y-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-lg text-[#1E3A8A]">آزمون تعیین سطح</h3>
              <p className="text-xs text-gray-500">سنجش آمادگی و دریافت برنامه اختصاصی پیشرفت</p>
            </div>
            <div className="flex items-center justify-between pt-2 text-xs font-bold text-emerald-600">
              <span>شروع آزمون ۵ سوالی</span>
              <span>←</span>
            </div>
          </div>

        </div>

        {/* Progress & Safety Badge Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#1E3A8A]">گزارش پیشرفت هفتگی آریا</h3>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                تایید شده توسط سارا (مادر)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 text-center space-y-1">
                <span className="text-xs text-gray-500">زمان تمرین این هفته</span>
                <p className="text-2xl font-extrabold text-[#1E3A8A]">۱۸۰ دقیقه</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 text-center space-y-1">
                <span className="text-xs text-gray-500">امتیاز تعادل و ایستادن</span>
                <p className="text-2xl font-extrabold text-[#0EA5E9]">۸۵٪</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 text-center space-y-1">
                <span className="text-xs text-gray-500">رعایت ایمنی و تجهیزات</span>
                <p className="text-2xl font-extrabold text-emerald-600">۹۸٪</p>
              </div>
            </div>

            <div className="bg-sky-50 border border-[#0EA5E9]/20 rounded-2xl p-4 space-y-2">
              <h4 className="text-sm font-bold text-[#1E3A8A]">یادداشت مربی در پیست ناژوان:</h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                «آریا این هفته پیشرفت چشمگیری در تعادل پاها داشت. ترس او از زمین خوردن در محوطه ناژوان کاملاً برطرف شده و با اعتمادبه‌نفس تمرین می‌کند.»
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-[#1E3A8A]">نشان‌های ایمنی</h3>
                  <p className="text-xs text-gray-500">افتخارات کسب‌شده توسط آریا</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-amber-400 text-[#1E3A8A] flex items-center justify-center font-extrabold">🏆</div>
                  <div>
                    <h4 className="text-sm font-bold text-[#1E3A8A]">قهرمان تعادل ناژوان</h4>
                    <p className="text-xs text-gray-500">تکمیل ماژول اول بدون افتادن</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-extrabold">🛡️</div>
                  <div>
                    <h4 className="text-sm font-bold text-[#1E3A8A]">نگهبان ایمنی تجهیزات</h4>
                    <p className="text-xs text-gray-500">استفاده ۱۰۰٪ از کلاه و زانوبند</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 text-xs text-gray-500 text-center">
              <span>اشتراک فعال: نقره‌ای (ویژه خانواده)</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export const ParentDashboard: React.FC = () => {
  const parent = initialProfiles[1]; // Sara
  const report = initialProgressReport;

  return (
    <div className="py-8 bg-[#F1F5F9] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Parent Header */}
        <div className="bg-[#1E3A8A] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-[#0EA5E9]/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex items-center gap-5">
            <img
              src={parent.avatar}
              alt={parent.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-4 border-[#0EA5E9]/50 shadow-lg"
            />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="bg-[#0EA5E9] text-white px-3 py-0.5 rounded-full text-xs font-bold">
                  داشبورد نظارت والدین | سارا (مادر آریا)
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">مدیریت ایمنی و پیشرفت تحصیلی آریا</h1>
              <p className="text-xs sm:text-sm text-[#F1F5F9]/80">
                خیال راحت از ایمنی فرزند در پیست ناژوان اصفهان با گزارش‌های هفتگی و تایید مربیان.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
            <div className="text-center px-4">
              <span className="block text-2xl font-extrabold text-[#0EA5E9]">نقره‌ای</span>
              <span className="text-xs text-[#F1F5F9]/80">پلن اشتراک خانواده</span>
            </div>
          </div>
        </div>

        {/* Weekly Report Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-gray-100 gap-4">
            <div>
              <span className="text-xs font-bold text-[#0EA5E9] bg-[#0EA5E9]/10 px-3 py-1 rounded-full">
                {report.weekRange}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] mt-1">
                گزارش جامع پیشرفت و ایمنی آریا
              </h2>
            </div>
            <button className="px-4 py-2 bg-[#1E3A8A] text-white rounded-xl text-xs font-extrabold hover:bg-[#1E3A8A]/90 transition-all flex items-center gap-2">
              <span>دانلود گزارش PDF</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-1">
              <span className="text-xs text-gray-500">زمان تمرین هفتگی</span>
              <p className="text-2xl font-extrabold text-[#1E3A8A]">{report.totalPracticeMinutes} دقیقه</p>
              <span className="text-xs text-emerald-600 font-bold">+۲۰٪ نسبت به هفته قبل</span>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-1">
              <span className="text-xs text-gray-500">امتیاز تعادل و پایداری</span>
              <p className="text-2xl font-extrabold text-[#0EA5E9]">{report.balanceScore} از ۱۰۰</p>
              <span className="text-xs text-[#0EA5E9] font-bold">وضعیت عالی</span>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-1">
              <span className="text-xs text-gray-500">رعایت پروتکل ایمنی</span>
              <p className="text-2xl font-extrabold text-emerald-600">{report.safetyCompliance}٪</p>
              <span className="text-xs text-emerald-600 font-bold">کلاه و زانوبند کامل</span>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-1">
              <span className="text-xs text-gray-500">ماژول‌های تکمیل‌شده</span>
              <p className="text-2xl font-extrabold text-[#1E3A8A]">{report.completedModules} درس</p>
              <span className="text-xs text-gray-500">در حال تمرین درس ۴</span>
            </div>
          </div>

          {/* Instructor Feedback Box */}
          <div className="bg-sky-50 border border-[#0EA5E9]/30 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#0EA5E9]" />
              <h4 className="text-base font-bold text-[#1E3A8A]">تاییدیه و ارزیابی مربی ارشد پیست ناژوان</h4>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {report.instructorNote}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-700 font-bold pt-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{report.safetyStatus}</span>
            </div>
          </div>

        </div>

        {/* Parent Reassurance & Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 space-y-4">
            <h3 className="text-lg font-extrabold text-[#1E3A8A]">راهنمای آرامش خاطر والدین</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              نگرانی از آسیب‌های جسمی و بی‌هدفی تمرینات در اسکیت‌لاین با نظارت گام‌به‌گام مربیان رسمی فدراسیون و سیستم امتیازدهی ایمنی حل شده است. آریا در محیطی کاملاً ایزوله و استاندارد در پارک ناژوان تمرین می‌کند.
            </p>
            <div className="space-y-2 pt-2 text-xs text-gray-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0EA5E9]" />
                <span>بیمه ورزشی کامل برای تمامی هنرجویان</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0EA5E9]" />
                <span>گزارش تصویری و ویدیوئی روزانه برای مادران</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 space-y-4">
            <h3 className="text-lg font-extrabold text-[#1E3A8A]">ارتباط مستقیم با پشتیبانی اصفهان</h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-200">
                <MapPin className="w-5 h-5 text-[#0EA5E9]" />
                <span>اصفهان، بلوار ملت، ورودی پارک ناژوان، ایستگاه اسکیت‌لاین</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-200">
                <Phone className="w-5 h-5 text-[#0EA5E9]" />
                <span>شماره تماس مدیریت: ۰۳۱-۳۶۲۸۰۰۰۰</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
