import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { StudentDashboard } from './components/StudentDashboard';
import { ParentDashboard } from './components/ParentDashboard';
import { CourseCatalog } from './components/CourseCatalog';
import { LevelQuiz } from './components/LevelQuiz';
import { LessonPlayer } from './components/LessonPlayer';
import { PricingModal } from './components/PricingModal';
import { Footer } from './components/Footer';
import { initialProfiles, coursesList, lessonsList, quizQuestionsList, progressReportData } from './data/mockData';
import { UserProfile, Course, Lesson, QuizQuestion } from './types';
import { db } from './lib/db'; // global db mock if needed

export function App() {
  const [profiles, setProfiles] = useState<UserProfile[]>(initialProfiles);
  const [activeProfileId, setActiveProfileId] = useState<string>('arya-12');
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'dashboard' | 'parent' | 'quiz'>('home');
  const [currentPersona, setCurrentPersona] = useState<'arya' | 'sara'>('arya');
  
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [isPricingOpen, setIsPricingOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const currentProfile = profiles.find(p => p.id === activeProfileId) || profiles[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSwitchProfile = (id: string) => {
    setActiveProfileId(id);
    const prof = profiles.find(p => p.id === id);
    if (prof) {
      if (prof.role === 'student') {
        setCurrentPersona('arya');
        setActiveTab('dashboard');
        showToast(`حساب کاربری به ${prof.name} (هنرجو) تغییر یافت`);
      } else {
        setCurrentPersona('sara');
        setActiveTab('parent');
        showToast(`حساب کاربری به ${prof.name} (والدین) تغییر یافت`);
      }
    }
  };

  const handleSelectPersona = (persona: 'arya' | 'sara') => {
    setCurrentPersona(persona);
    if (persona === 'arya') {
      const studentProf = profiles.find(p => p.role === 'student') || profiles[0];
      setActiveProfileId(studentProf.id);
      setActiveTab('dashboard');
      showToast('نمای آریا (هنرجوی ۱۲ ساله) فعال شد');
    } else {
      const parentProf = profiles.find(p => p.role === 'parent') || profiles[1];
      setActiveProfileId(parentProf.id);
      setActiveTab('parent');
      showToast('نمای سارا (والدین و ناظر) فعال شد');
    }
  };

  const handleCompleteQuiz = (score: number, level: string) => {
    setProfiles(prev => prev.map(p => {
      if (p.id === activeProfileId) {
        return {
          ...p,
          level: level,
          points: p.points + score
        };
      }
      return p;
    }));
    setIsQuizOpen(false);
    showToast(`آزمون تعیین سطح با موفقیت انجام شد! امتیاز جدید: +${score}`);
  };

  const handleCompleteLesson = (lessonId: string) => {
    setProfiles(prev => prev.map(p => {
      if (p.id === activeProfileId) {
        if (!p.completedLessons.includes(lessonId)) {
          return {
            ...p,
            points: p.points + 50,
            streakDays: p.streakDays + 1,
            completedLessons: [...p.completedLessons, lessonId]
          };
        }
      }
      return p;
    }));
    showToast('درس تکمیل شد! +۵۰ امتیاز و یک روز استریک اضافه شد.');
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#F1F5F9] text-[#1E3A8A] font-sans selection:bg-[#0EA5E9] selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#1E3A8A] text-white px-6 py-3 rounded-2xl shadow-2xl border border-[#0EA5E9]/50 flex items-center gap-3 text-sm animate-bounce">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9] animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Navbar with exact props required */}
      <Navbar
        profiles={profiles}
        currentProfile={currentProfile}
        onSwitchProfile={handleSwitchProfile}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenPricing={() => setIsPricingOpen(true)}
      />

      {/* Main App Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {selectedCourseId ? (
          <LessonPlayer
            course={coursesList.find(c => c.id === selectedCourseId) || coursesList[0]}
            lessons={lessonsList.filter(l => l.courseId === selectedCourseId)}
            currentProfile={currentProfile}
            onCompleteLesson={handleCompleteLesson}
            onBack={() => setSelectedCourseId(null)}
            onOpenPricing={() => setIsPricingOpen(true)}
          />
        ) : isQuizOpen ? (
          <LevelQuiz
            questions={quizQuestionsList}
            onCompleteQuiz={handleCompleteQuiz}
            onClose={() => setIsQuizOpen(false)}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <LandingPage
                onStartQuiz={() => setIsQuizOpen(true)}
                onExploreCatalog={() => setActiveTab('catalog')}
                onOpenPricing={() => setIsPricingOpen(true)}
                onSelectPersona={handleSelectPersona}
                currentPersona={currentPersona}
              />
            )}

            {activeTab === 'quiz' && (
              <LevelQuiz
                questions={quizQuestionsList}
                onCompleteQuiz={handleCompleteQuiz}
                onClose={() => setActiveTab('home')}
              />
            )}

            {activeTab === 'catalog' && (
              <CourseCatalog
                courses={coursesList}
                currentProfile={currentProfile}
                onOpenPlayer={(id) => setSelectedCourseId(id)}
                onOpenPricing={() => setIsPricingOpen(true)}
              />
            )}

            {activeTab === 'dashboard' && (
              <StudentDashboard
                currentProfile={currentProfile}
                courses={coursesList}
                onOpenCatalog={() => setActiveTab('catalog')}
                onOpenQuiz={() => setIsQuizOpen(true)}
                onOpenPlayer={(id) => setSelectedCourseId(id)}
              />
            )}

            {activeTab === 'parent' && (
              <ParentDashboard
                progressReport={progressReportData}
                currentProfile={currentProfile}
                onOpenPricing={() => setIsPricingOpen(true)}
                onBackToStudent={() => setActiveTab('dashboard')}
              />
            )}
          </>
        )}
      </main>

      {/* Pricing Modal */}
      {isPricingOpen && (
        <PricingModal
          currentProfile={currentProfile}
          onClose={() => setIsPricingOpen(false)}
          onSelectPlan={(planId) => {
            setProfiles(prev => prev.map(p => {
              if (p.id === activeProfileId) {
                return { ...p, activePlan: planId };
              }
              return p;
            }));
            setIsPricingOpen(false);
            showToast(`اشتراک ${planId} با موفقیت فعال شد!`);
          }}
        />
      )}

      <Footer />
    </div>
  );
}
export default App;
