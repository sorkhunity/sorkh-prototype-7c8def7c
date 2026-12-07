export type UserRole = 'student' | 'parent';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  points: number;
  streakDays: number;
  completedLessons: string[];
  activePlan: 'free' | 'bronze' | 'silver' | 'gold';
  level: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  videoUrl: string;
  completed: boolean;
  description: string;
  safetyTip: string;
}

export interface Course {
  id: string;
  title: string;
  category: 'beginner' | 'intermediate' | 'tricks' | 'safety';
  level: string;
  description: string;
  coverImage: string;
  lessonsCount: number;
  duration: string;
  rating: number;
  enrolledCount: number;
  priceTag: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: { text: string; score: number; level: string }[];
}

export interface ProgressReport {
  id: string;
  studentName: string;
  parentName: string;
  weekRange: string;
  totalPracticeMinutes: number;
  balanceScore: number;
  safetyCompliance: number;
  completedModules: number;
  instructorNote: string;
  safetyStatus: string;
}

export interface SubscriptionPlan {
  id: 'bronze' | 'silver' | 'gold';
  name: string;
  price: number;
  priceLabel: string;
  popular?: boolean;
  features: string[];
}
