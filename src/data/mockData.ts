import { Course, Lesson, QuizQuestion, ProgressReport, SubscriptionPlan, UserProfile } from '../types';

export const initialProfiles: UserProfile[] = [
  {
    id: 'arya-01',
    name: 'آریا (هنرجو)',
    role: 'student',
    avatar: '/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg',
    points: 500,
    streakDays: 7,
    completedLessons: ['l-1', 'l-2'],
    activePlan: 'silver',
    level: 'مقدماتی پیشرفته'
  },
  {
    id: 'sara-01',
    name: 'سارا (مادر آریا)',
    role: 'parent',
    avatar: '/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg',
    points: 1200,
    streakDays: 14,
    completedLessons: ['l-1', 'l-2', 'l-3'],
    activePlan: 'silver',
    level: 'ناظر امنیت'
  }
];

export const initialCourses: Course[] = [
  {
    id: 'c-1',
    title: 'تعادل مقدماتی و ایستادن صحیح در پارک ناژوان',
    category: 'beginner',
    level: 'مبتدی (۴ تا ۷ سال)',
    description: 'آموزش گام‌به‌گام نحوه قرارگیری پاها، کنترل مرکز ثقل و غلبه بر ترس از زمین خوردن در پیست ایمن ناژوان.',
    coverImage: '/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg',
    lessonsCount: 6,
    duration: '۴۵ دقیقه',
    rating: 4.9,
    enrolledCount: 342,
    priceTag: 'رایگان در پلن پایه'
  },
  {
    id: 'c-2',
    title: 'سر خوردن نرم (Gliding) و ترمز ایمنی',
    category: 'beginner',
    level: 'مبتدی تا متوسط',
    description: 'یادگیری تکنیک‌های سر خوردن روان روی آسفالت صاف و متوقف شدن مطمئن بدون افتادن.',
    coverImage: '/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg',
    lessonsCount: 8,
    duration: '۶۰ دقیقه',
    rating: 4.8,
    enrolledCount: 289,
    priceTag: 'اشتراکی'
  },
  {
    id: 'c-3',
    title: 'عبور از موانع و دور زدن در پیچ‌ها',
    category: 'intermediate',
    level: 'متوسط (۸ تا ۱۲ سال)',
    description: 'تسلط بر چرخش‌های ملایم، عبور از مانع‌های مخروطی و کنترل سرعت در سراشیبی‌های ملایم.',
    coverImage: '/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg',
    lessonsCount: 10,
    duration: '۹۰ دقیقه',
    rating: 5.0,
    enrolledCount: 198,
    priceTag: 'اشتراکی'
  },
  {
    id: 'c-4',
    title: 'حرکات نمایشی پایه و اسکیت شهری',
    category: 'tricks',
    level: 'پیشرفته (۱۲ تا ۱۶ سال)',
    description: 'مخصوص آریا و نوجوانان جویای هیجان؛ یادگیری پرش‌های کوتاه، اسپین مقدماتی و اسکی‌پارک.',
    coverImage: '/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg',
    lessonsCount: 12,
    duration: '۱۲۰ دقیقه',
    rating: 4.9,
    enrolledCount: 156,
    priceTag: 'طلایی'
  },
  {
    id: 'c-5',
    title: 'پکیج ایمنی والدین و ارگونومی تجهیزات',
    category: 'safety',
    level: 'مخصوص والدین',
    description: 'راهنمای کامل انتخاب کلاه، زانوبند استاندارد، چک کردن بلبرینگ‌ها و پیشگیری از آسیب‌های ورزشی.',
    coverImage: '/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg',
    lessonsCount: 5,
    duration: '۳۵ دقیقه',
    rating: 4.95,
    enrolledCount: 412,
    priceTag: 'رایگان'
  }
];

export const initialLessons: Lesson[] = [
  {
    id: 'l-1',
    courseId: 'c-1',
    title: 'بخش ۱: نحوه بستن صحیح کفش و کلاه ایمنی',
    duration: '۵ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    completed: true,
    description: 'در این درس یاد می‌گیرید چطور قفل‌ها را محکم کنید تا مچ پا در ایمنی کامل باشد.',
    safetyTip: 'همیشه قبل از شروع، بند و ضامن مچ را دو بار چک کنید.'
  },
  {
    id: 'l-2',
    courseId: 'c-1',
    title: 'بخش ۲: وضعیت بدن و حالت پنگوئی برای تعادل',
    duration: '۸ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    completed: true,
    description: 'خم کردن زانوها و آوردن مرکز ثقل به سمت جلو کلید اصلی عدم سقوط است.',
    safetyTip: 'دست‌ها را کمی جلو نگه دارید تا در صورت افتادن روی زانوبند فرود بیایید.'
  },
  {
    id: 'l-3',
    courseId: 'c-1',
    title: 'بخش ۳: گام‌های اولیه در محوطه تخت ناژوان',
    duration: '۱۰ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    completed: false,
    description: 'تمرین راه رفتن به صورت V شکل و برداشتن گام‌های کوچک.',
    safetyTip: 'روی سطوح چمنی حاشیه پیست تمرینات اولیه را امتحان کنید.'
  },
  {
    id: 'l-4',
    courseId: 'c-1',
    title: 'بخش ۴: تکنیک ایمن زمین خوردن (مهار شوک)',
    duration: '۷ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    completed: false,
    description: 'آموختن غلتیدن روی ضربه‌گیرها برای رفع ترس از زمین خوردن در پارک.',
    safetyTip: 'به جای مچ دست روی پد آرنج و زانو فرود بیایید.'
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'وقتی روی اسکیت می‌ایستید، وضعیت زانوهای شما چگونه باید باشد؟',
    options: [
      { text: ' کاملاً صاف و کشیده مثل چوب', score: 0, level: 'مبتدی' },
      { text: ' کمی خم شده به سمت جلو برای تعادل بهتر', score: 10, level: 'مقدماتی پیشرفته' },
      { text: ' نشسته روی زمین', score: 5, level: 'مبتدی' }
    ]
  },
  {
    id: 2,
    question: 'کدام تجهیزات ایمنی در پیست ناژوان اجباری است؟',
    options: [
      { text: ' فقط کلاه ایمنی', score: 5, level: 'مبتدی' },
      { text: ' کلاه، مچ‌بند، زانوبند و آرنج‌بند کامل', score: 10, level: 'حرفه‌ای' },
      { text: ' هیچ‌کدام لازم نیست', score: 0, level: 'مبتدی' }
    ]
  },
  {
    id: 3,
    question: 'اگر حس کردید دارید تعادل خود را از دست می‌دهید، چه کار می‌کنید؟',
    options: [
      { text: ' به عقب خم می‌شوم و دست را پشت می‌گذارم', score: 0, level: 'مبتدی' },
      { text: ' زانوها را خم کرده و بدن را به سمت جلو متمایل می‌کنم', score: 10, level: 'متوسط' },
      { text: ' جیغ می‌کشم و فرار می‌کنم', score: 2, level: 'مبتدی' }
    ]
  },
  {
    id: 4,
    question: 'تا کنون چقدر سابقه اسکیت‌سواری داشته‌اید؟',
    options: [
      { text: ' اصلاً تجربه ندارم و بار اول است', score: 2, level: 'مبتدی' },
      { text: ' چند بار در پارک تمرین کرده‌ام', score: 6, level: 'مقدماتی' },
      { text: ' مسلط هستم و می‌خواهم حرکات نمایشی یاد بگیرم', score: 10, level: 'پیشرفته' }
    ]
  },
  {
    id: 5,
    question: 'هدف اصلی شما از تمرین اسکیت چیست؟',
    options: [
      { text: ' تفریح سالم و رفع ترس از زمین خوردن', score: 5, level: 'مبتدی' },
      { text: ' یادگیری اصولی و اجرای حرکات نمایشی با دوستان', score: 10, level: 'پیشرفته' }
    ]
  }
];

export const initialProgressReport: ProgressReport = {
  id: 'rep-01',
  studentName: 'آریا',
  parentName: 'سارا',
  weekRange: '۱۵ تا ۲۱ مهر (هفته سوم)',
  totalPracticeMinutes: 180,
  balanceScore: 85,
  safetyCompliance: 98,
  completedModules: 4,
  instructorNote: 'آریا این هفته پیشرفت چشمگیری در تعادل پاها داشت. ترس او از زمین خوردن در محوطه ناژوان کاملاً برطرف شده و با اعتمادبه‌نفس تمرین می‌کند.',
  safetyStatus: 'ایمنی عالی - استفاده ۱۰۰٪ از تجهیزات حفاظتی'
};

export const coursesList = initialCourses;
export const lessonsList = initialLessons;
export const quizQuestionsList = quizQuestions;
export const progressReportData = initialProgressReport;

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'bronze',
    name: 'پلن برنزی (پایه)',
    price: 150000,
    priceLabel: '۱۵۰,۰۰۰ تومان / ماهانه',
    features: [
      'دسترسی به دوره‌های مبتدی تعادل',
      'آزمون تعیین سطح هوشمند',
      '۵ درس رایگان ویدیوئی',
      'پشتیبانی ایمنی هفتگی'
    ]
  },
  {
    id: 'silver',
    name: 'پلن نقره‌ای (پیشنهادی خانواده)',
    price: 350000,
    priceLabel: '۳۵۰,۰۰۰ تومان / ماهانه',
    popular: true,
    features: [
      'دسترسی کامل به تمام دوره‌ها و ویدیوها',
      'داشبورد اختصاصی والدین و گزارش پیشرفت',
      'گیم‌پیکیج و امتیازات نامحدود آریا',
      'مشاوره رایگان مربی در پارک ناژوان',
      'تضمین بازگشت وجه تا ۷ روز'
    ]
  },
  {
    id: 'gold',
    name: 'پلن طلایی (ویژه قهرمانان)',
    price: 700000,
    priceLabel: '۷۰۰,۰۰۰ تومان / ماهانه',
    features: [
      'همه امکانات پلن نقره‌ای',
      'مربی خصوصی آنلاین (ماهانه ۲ جلسه)',
      'آموزش تخصصی حرکات نمایشی و اسکی‌پارک',
      'پشتیبانی VIP و ارزیابی اختصاصی سلامت بدنی'
    ]
  }
];
