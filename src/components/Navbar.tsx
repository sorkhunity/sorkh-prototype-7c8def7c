import OrganizationServices from "./OrganizationServices";
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { initialProfiles } from '../data/mockData';
import { Award, ShieldCheck, User, Users, Menu, X, Sparkles, ShoppingCart, BookOpen } from 'lucide-react';

interface NavbarProps {
  currentProfile: UserProfile;
  onSwitchProfile: (profile: UserProfile) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenPricing: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentProfile = {}, onSwitchProfile, activeTab = [], setActiveTab, onOpenPricing }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#1E3A8A] text-white shadow-md border-b border-[#0EA5E9]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab?.('landing')}>
            <div className="w-12 h-12 rounded-2xl bg-[#0EA5E9] flex items-center justify-center shadow-lg border-2 border-white/20">
              <Sparkles className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="text-xl font-extrabold tracking-tight flex items-center gap-2">
                اسکیت‌لاین <span className="text-xs bg-[#0EA5E9] text-white px-2 py-0.5 rounded-full font-normal">اصفهان ناژوان</span>
              </div>
              <p className="text-xs text-[#F1F5F9]/80">آموزش بازی‌وارسازی‌شده اسکیت کودکان</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#1E3A8A]/90 p-1.5 rounded-full border border-white/10">
            <button
              onClick={() => setActiveTab?.('home')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === 'home' ? 'bg-[#0EA5E9] text-white shadow' : 'text-[#F1F5F9] hover:bg-white/10'
              }`}
            >
              صفحه فرود
            </button>
            <button
              onClick={() => setActiveTab?.('catalog')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === 'catalog' ? 'bg-[#0EA5E9] text-white shadow' : 'text-[#F1F5F9] hover:bg-white/10'
              }`}
            >
              کاتالوگ دوره‌ها
            </button>
            <button
              onClick={() => setActiveTab?.('quiz')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === 'quiz' ? 'bg-[#0EA5E9] text-white shadow' : 'text-[#F1F5F9] hover:bg-white/10'
              }`}
            >
              تعیین سطح هوشمند
            </button>
            <button
              onClick={() => setActiveTab?.(currentProfile.role === 'student' ? 'dashboard' : 'parent')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === 'dashboard' || activeTab === 'parent' ? 'bg-[#0EA5E9] text-white shadow' : 'text-[#F1F5F9] hover:bg-white/10'
              }`}
            >
              {currentProfile.role === 'student' ? 'داشبورد آریا (هنرجو)' : 'داشبورد سارا (والدین)'}
            </button>
          </nav>

          {/* Right Action / Persona Switcher */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Persona Switcher Dropdown / Pills */}
            <div className="bg-[#1E3A8A]/80 border border-white/20 rounded-xl p-1 flex items-center gap-1">
              <span className="text-xs px-2 text-[#F1F5F9]/70">پرسونا:</span>
              {initialProfiles.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onSwitchProfile?.(p);
                    setActiveTab?.(p.role === 'student' ? 'student-dash' : 'parent-dash');
                  }}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                    currentProfile.id === p.id
                      ? 'bg-[#0EA5E9] text-white shadow-sm'
                      : 'text-[#F1F5F9] hover:bg-white/10'
                  }`}
                >
                  <img src={p.avatar} alt={p.name} className="w-5 h-5 rounded-full object-cover border border-white" />
                  {p.name.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Pricing Button */}
            <button
              onClick={onOpenPricing}
              className="bg-[#F1F5F9] text-[#1E3A8A] hover:bg-white font-bold px-4 py-2 rounded-xl text-sm transition-all shadow-md flex items-center gap-2"
            >
              <ShoppingCart className="w-4 h-4 text-[#0EA5E9]" />
              خرید اشتراک
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all"
              aria-label="منوی موبایل"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1E3A8A] border-t border-white/10 px-4 pt-4 pb-6 space-y-3 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <img src={currentProfile.avatar} alt="" className="w-10 h-10 rounded-full border-2 border-[#0EA5E9]" />
              <div>
                <p className="text-sm font-bold">{currentProfile.name}</p>
                <p className="text-xs text-[#0EA5E9]">
                  {currentProfile.role === 'student' ? 'امتیاز: ۵۰۰ | رگه: ۷ روز' : 'ناظر پیشرفت هفتگی'}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                const next = currentProfile.id === 'arya-01' ? initialProfiles[1] : initialProfiles[0];
                onSwitchProfile?.(next);
              }}
              className="text-xs bg-[#0EA5E9] px-3 py-1.5 rounded-lg text-white font-medium"
            >
              تغییر پرسونا
            </button>
          </div>

          <div className="space-y-1">
            <button
              onClick={() => { setActiveTab?.('landing'); setMobileMenuOpen(false); }}
              className="w-full text-start px-4 py-2.5 rounded-xl text-sm hover:bg-white/10 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#0EA5E9]" /> صفحه فرود
            </button>
            <button
              onClick={() => { setActiveTab?.('catalog'); setMobileMenuOpen(false); }}
              className="w-full text-start px-4 py-2.5 rounded-xl text-sm hover:bg-white/10 flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-[#0EA5E9]" /> کاتالوگ دوره‌ها
            </button>
            <button
              onClick={() => { setActiveTab?.('quiz'); setMobileMenuOpen(false); }}
              className="w-full text-start px-4 py-2.5 rounded-xl text-sm hover:bg-white/10 flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-[#0EA5E9]" /> تعیین سطح هوشمند
            </button>
            <button
              onClick={() => { setActiveTab?.(currentProfile.role === 'student' ? 'student-dash' : 'parent-dash'); setMobileMenuOpen(false); }}
              className="w-full text-start px-4 py-2.5 rounded-xl text-sm hover:bg-white/10 flex items-center gap-2"
            >
              <User className="w-4 h-4 text-[#0EA5E9]" /> {currentProfile.role === 'student' ? 'داشبورد آریا' : 'داشبورد سارا'}
            </button>
            <button
              onClick={() => { onOpenPricing?.(); setMobileMenuOpen(false); }}
              className="w-full text-start px-4 py-2.5 rounded-xl text-sm bg-[#0EA5E9] text-white flex items-center gap-2 font-bold justify-center"
            >
              <ShoppingCart className="w-4 h-4" /> خرید اشتراک (برنزی، نقره‌ای، طلایی)
            </button>
          </div>
        </div>
      )}
    <OrganizationServices business={"پلتفرم آموزش اسکیت برای کودکان، نوجوانان"} />
</header>
  );
};
