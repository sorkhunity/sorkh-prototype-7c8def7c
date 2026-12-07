import React, { useState } from 'react';
import { Course, UserProfile } from '../types';
import { Search, Filter, Play, Star, Users, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface CourseCatalogProps {
  courses: Course[];
  currentProfile: UserProfile;
  onOpenPlayer: (courseId: string) => void;
  onOpenPricing: () => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({ courses = [], currentProfile = {}, onOpenPlayer, onOpenPricing }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-16 animate-fadeIn">
      {/* Header Banner */}
      <div 
        className="rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl"
        style={{ backgroundColor: '#1E3A8A' }}
      >
        <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url('/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg')` }} />
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0EA5E9]/30 text-white text-xs font-medium border border-[#0EA5E9]/50 backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-[#0EA5E9]" />
            پیست اختصاصی ناژوان اصفهان • گام‌به‌گام و استاندارد
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">کاتالوگ دوره‌های آموزشی اسکیت‌لاین</h1>
          <p className="text-slate-200 text-base md:text-lg leading-relaxed">
            از تعادل اولیه در پارک ناژوان تا حرکات نمایشی پیشرفته. با خیال راحت و با نظارت کامل والدین مهارت بیاموزید.
          </p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {[
            { id: 'all', label: 'همه دوره‌ها' },
            { id: 'beginner', label: 'تعادل و مبتدی' },
            { id: 'intermediate', label: 'پیچ و موانع' },
            { id: 'tricks', label: 'حرکات نمایشی' },
            { id: 'safety', label: 'ایمنی والدین' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#1E3A8A] text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="جستجوی دوره، تکنیک، ناژوان..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] text-sm text-slate-800"
          />
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200 p-8">
          <Filter className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800 mb-1">دوره‌ای یافت نشد</h3>
          <p className="text-sm text-slate-500 mb-6">با عبارت جستجوی دیگری تلاش کنید یا فیلتر را تغییر دهید.</p>
          <button
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="px-6 py-2.5 bg-[#1E3A8A] text-white rounded-xl text-sm font-medium hover:bg-[#1E3A8A]/90 transition-all"
          >
            مشاهده همه دوره‌ها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={course.coverImage}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute top-3 right-3 bg-[#1E3A8A]/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  {course.level}
                </div>
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#0EA5E9]" />
                  {course.duration}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#0EA5E9]">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#0EA5E9]" />
                      {course.rating} ({course.enrolledCount} هنرجو)
                    </span>
                    <span className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md">
                      {course.lessonsCount} درس ویدیوئی
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1E3A8A] transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block">وضعیت دسترسی</span>
                    <span className="text-sm font-bold text-[#1E3A8A]">{course.priceTag}</span>
                  </div>

                  <button
                    onClick={() => {
                      if (currentProfile.activePlan === 'free' && course.priceTag.includes('طلایی')) {
                        onOpenPricing?.();
                      } else {
                        onOpenPlayer?.(course.id);
                      }
                    }}
                    className="flex items-center gap-2 px-4 py-2.5 bg-[#1E3A8A] text-white rounded-xl text-sm font-bold hover:bg-[#1E3A8A]/90 shadow-md transition-all active:scale-95"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    شروع یادگیری
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
