import React, { useState } from 'react';
import { QuizQuestion, UserProfile } from '../types';
import { Award, CheckCircle, ArrowRight, RefreshCcw, Sparkles, ShieldAlert } from 'lucide-react';

interface LevelQuizProps {
  questions: QuizQuestion[];
  currentProfile: UserProfile;
  onCompleteQuiz: (levelName: string, earnedPoints: number) => void;
  onClose: () => void;
}

export const LevelQuiz: React.FC<LevelQuizProps> = ({ questions = [], onCompleteQuiz, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [resultLevel, setResultLevel] = useState('');
  const [earnedPoints, setEarnedPoints] = useState(0);

  const handleSelectOption = (score: number, level: string) => {
    const nextAnswers = [...selectedAnswers, score];
    setSelectedAnswers(nextAnswers);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Calculate final score
      const totalScore = nextAnswers.reduce((a, b) => a + b, 0);
      let calculatedLevel = 'مبتدی (۴ تا ۷ سال)';
      let points = 150;

      if (totalScore >= 35) {
        calculatedLevel = 'پیشرفته و حرکات نمایشی (۱۲ تا ۱۶ سال)';
        points = 350;
      } else if (totalScore >= 20) {
        calculatedLevel = 'متوسط و عبور از موانع (۸ تا ۱۲ سال)';
        points = 250;
      }

      setResultLevel(calculatedLevel);
      setEarnedPoints(points);
      setQuizFinished(true);
      onCompleteQuiz?.(calculatedLevel, points);
    }
  };

  const currentQ = questions[currentIndex];
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8 animate-fadeIn">
      {/* Quiz Header */}
      <div className="bg-[#1E3A8A] text-white p-6 md:p-8 relative">
        <div className="flex items-center justify-between mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0EA5E9]/30 text-white text-xs font-bold border border-[#0EA5E9]/40">
            <Sparkles className="w-3.5 h-3.5 text-[#0EA5E9]" />
            آزمون تعیین سطح هوشمند اسکیت‌لاین
          </div>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white text-sm font-medium transition-colors"
          >
            بازگشت
          </button>
        </div>
        <h2 className="text-2xl font-extrabold">یافتن مسیر مناسب برای آریا در پارک ناژوان</h2>
        <p className="text-slate-200 text-sm mt-1">به ۵ سوال ساده پاسخ دهید تا بهترین سطح آموزشی پیشنهاد شود.</p>
        
        {!quizFinished && (
          <div className="mt-6">
            <div className="flex justify-between text-xs text-slate-300 mb-2 font-medium">
              <span>سوال {currentIndex + 1} از {questions.length}</span>
              <span>{Math.round(progressPercent)}٪ تکمیل شده</span>
            </div>
            <div className="w-full bg-slate-800/60 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#0EA5E9] h-full transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Quiz Body */}
      <div className="p-6 md:p-8">
        {!quizFinished ? (
          <div className="space-y-6">
            <h3 className="text-lg md:text-xl font-bold text-slate-900 leading-snug">
              {currentQ.question}
            </h3>

            <div className="space-y-3">
              {currentQ.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(option.score, option.level)}
                  className="w-full text-right p-4 rounded-2xl border-2 border-slate-100 hover:border-[#0EA5E9] hover:bg-[#0EA5E9]/5 transition-all text-slate-800 font-medium text-sm md:text-base flex items-center justify-between group shadow-sm"
                >
                  <span>{option.text}</span>
                  <div className="w-6 h-6 rounded-full border-2 border-slate-300 group-hover:border-[#0EA5E9] group-hover:bg-[#0EA5E9] flex items-center justify-center transition-all flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 group-hover:opacity-100" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-8 space-y-6 animate-fadeIn">
            <div className="w-20 h-20 bg-[#0EA5E9]/10 rounded-full flex items-center justify-center mx-auto text-[#0EA5E9] shadow-inner">
              <Award className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-slate-900">تعیین سطح با موفقیت انجام شد!</h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                بر اساس پاسخ‌های شما، سطح مناسب برای تمرینات آریا تعیین گردید.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 max-w-md mx-auto space-y-3 text-right">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 text-sm">سطح پیشنهادی:</span>
                <span className="font-bold text-[#1E3A8A] text-sm bg-[#1E3A8A]/10 px-3 py-1 rounded-lg">
                  {resultLevel}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 text-sm">پاداش ورود به سطح:</span>
                <span className="font-extrabold text-emerald-600 text-sm flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  +{earnedPoints} امتیاز
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <button
                onClick={onClose}
                className="px-8 py-3.5 bg-[#1E3A8A] text-white rounded-xl font-bold hover:bg-[#1E3A8A]/90 shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>شروع دوره‌های این سطح</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setCurrentIndex(0);
                  setSelectedAnswers([]);
                  setQuizFinished(false);
                }}
                className="px-6 py-3.5 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
              >
                <RefreshCcw className="w-4 h-4" />
                <span>تکرار آزمون</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
