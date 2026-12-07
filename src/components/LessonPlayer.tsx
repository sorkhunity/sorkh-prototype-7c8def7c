import React, { useState } from 'react';
import { Lesson, Course, UserProfile } from '../types';
import { Play, CheckCircle2, ShieldCheck, Flame, ArrowLeft, ArrowRight, Award, Sparkles, BookOpen } from 'lucide-react';

interface LessonPlayerProps {
  course: Course;
  lessons: Lesson[];
  currentProfile: UserProfile;
  onCompleteLesson: (lessonId: string) => void;
  onBack: () => void;
  onOpenPricing: () => void;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({ course = {}, lessons = [], currentProfile = {}, onCompleteLesson, onBack, onOpenPricing }) => {
  const [activeLessonId, setActiveLessonId] = useState<string>(lessons[0]?.id || '');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [showSuccessToast, setShowSuccessToast] = useState<boolean>(false);

  const activeLesson = lessons.find((l) => l.id === activeLessonId) || lessons[0];
  const completedCount = lessons.filter((l) => currentProfile.completedLessons.includes(l.id) || l.completed).length;
  const progressPercent = Math.round((completedCount / lessons.length) * 100);

  const handleMarkComplete = (id: string) => {
    onCompleteLesson?.(id);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 animate-fadeIn">
      {/* Toast Notification */}
      {showSuccessToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce">
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <span className="font-bold text-sm">آفرین آریا! درس با موفقیت تکمیل شد و +۵۰ امتیاز گرفتی.</span>
        </div>
      )}

      {/* Top Header Navigation */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            aria-label="بازگشت به کاتالوگ"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#0EA5E9] mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{course.level}</span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900">{course.title}</h1>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500 fill-amber-500 animate-pulse" />
            <span className="font-extrabold text-slate-800">{currentProfile.streakDays} روز</span>
            <span className="text-xs text-slate-500">رگه تمرین</span>
          </div>
          <div className="w-px h-6 bg-slate-300" />
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#0EA5E9]" />
            <span className="font-extrabold text-slate-800">{currentProfile.points}</span>
            <span className="text-xs text-slate-500">امتیاز</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Video Player + Playlist Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Video & Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Video Container */}
          <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative aspect-video flex items-center justify-center group">
            <img
              src={course.coverImage}
              alt={activeLesson.title}
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
            
            {/* Simulation Video Controls / Overlay */}
            <div className="relative z-10 text-center space-y-4 p-6">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 rounded-full bg-[#0EA5E9] text-white flex items-center justify-center mx-auto shadow-xl hover:scale-110 hover:bg-[#0EA5E9]/90 transition-all cursor-pointer"
                aria-label="پخش ویدیو"
              >
                <Play className="w-8 h-8 fill-white ms-1" />
              </button>
              <div>
                <span className="inline-block bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full mb-2 font-medium">
                  {activeLesson.duration} | ویدیو آموزشی پارک ناژوان
                </span>
                <h3 className="text-white text-lg md:text-xl font-bold">{activeLesson.title}</h3>
              </div>
            </div>

            {/* Bottom video bar */}
            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between text-white text-xs z-20">
              <div className="flex items-center gap-3">
                <span className="font-mono">۰۱:۴۵ / {activeLesson.duration}</span>
                <div className="w-32 md:w-64 bg-white/20 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#0EA5E9] h-full w-1/3 rounded-full" />
                </div>
              </div>
              <span className="text-[#0EA5E9] font-bold">کیفیت HD</span>
            </div>
          </div>

          {/* Lesson Info & Safety Box */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">{activeLesson.title}</h2>
                <p className="text-slate-600 text-sm mt-1 leading-relaxed">{activeLesson.description}</p>
              </div>
              <button
                onClick={() => handleMarkComplete(activeLesson.id)}
                className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 flex-shrink-0 ${
                  currentProfile.completedLessons.includes(activeLesson.id) || activeLesson.completed
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-[#1E3A8A] text-white hover:bg-[#1E3A8A]/90 shadow-lg'
                }`}
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>{currentProfile.completedLessons.includes(activeLesson.id) || activeLesson.completed ? 'تکمیل شده' : 'تکمیل درس و دریافت امتیاز'}</span>
              </button>
            </div>

            {/* Safety Tip Box for Sara (Parent) & Arya (Student) */}
            <div className="bg-[#0EA5E9]/10 border border-[#0EA5E9]/30 rounded-2xl p-5 flex items-start gap-4">
              <div className="p-3 bg-[#0EA5E9] text-white rounded-xl shadow-md flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-[#1E3A8A] text-sm md:text-base">نکته ایمنی مربی برای پیست ناژوان</h4>
                <p className="text-slate-700 text-sm leading-relaxed">{activeLesson.safetyTip}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Playlist Sidebar */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-6 h-fit">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-slate-900">سرفصل‌های دوره</h3>
              <p className="text-xs text-slate-500 mt-0.5">{completedCount} از {lessons.length} درس تکمیل شده</p>
            </div>
            <div className="text-xs font-bold text-[#1E3A8A] bg-[#1E3A8A]/10 px-3 py-1 rounded-full">
              {progressPercent}%
            </div>
          </div>

          <div className="space-y-2.5">
            {lessons.map((lesson, idx) => {
              const isSelected = lesson.id === activeLessonId;
              const isCompleted = currentProfile.completedLessons.includes(lesson.id) || lesson.completed;

              return (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={`w-full text-right p-4 rounded-2xl transition-all flex items-start gap-3 border ${
                    isSelected
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-md'
                      : 'bg-slate-50 hover:bg-slate-100/80 text-slate-800 border-slate-200/80'
                  }`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5 ${
                    isCompleted
                      ? 'bg-emerald-500 text-white'
                      : isSelected
                      ? 'bg-white text-[#1E3A8A]'
                      : 'bg-slate-200 text-slate-700'
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-bold text-sm truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                      {lesson.title}
                    </h4>
                    <span className={`text-xs mt-1 block ${isSelected ? 'text-slate-200' : 'text-slate-500'}`}>
                      {lesson.duration}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100">
            <button
              onClick={onOpenPricing}
              className="w-full py-3 bg-gradient-to-r from-[#1E3A8A] to-[#0EA5E9] text-white font-bold rounded-xl shadow-md hover:opacity-95 transition-all text-sm text-center block"
            >
              ارتقا به پلن کامل طلایی
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
