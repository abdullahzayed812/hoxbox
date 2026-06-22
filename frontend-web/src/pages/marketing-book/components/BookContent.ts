/**
 * HOXBOX Marketing Book Website - Types
 * 
 * Book structure, page content, and configuration types
 */

import { WorldType } from '../../../shared/world-system/types/world.types';

// ============================================
// BOOK PAGES
// ============================================

export type BookPageId = 
  | 'cover'
  | 'what-is-hoxbox'
  | 'free-watching'
  | 'coin-economy'
  | 'boy-world'
  | 'girl-world'
  | 'femboy-world'
  | 'avatar-system'
  | 'theme-shop'
  | 'anti-fraud'
  | 'admin-intelligence'
  | 'download-app'
  | 'final';

export interface BookPage {
  id: BookPageId;
  title: string;
  titleAr: string;
  content: PageContent;
  theme?: WorldType;
  accentColor?: string;
  backgroundGradient?: string;
  showSlogan?: boolean;
  isCover?: boolean;
  isFinal?: boolean;
}

export interface PageContent {
  headline: string;
  headlineAr: string;
  description: string;
  descriptionAr: string;
  imageUrl?: string;
  features?: ContentFeature[];
  cta?: CTAButton;
}

export interface ContentFeature {
  icon: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
}

export interface CTAButton {
  text: string;
  textAr: string;
  action: 'download' | 'learn-more' | 'signup';
}

// ============================================
// SLOGAN SYSTEM
// ============================================

export interface GlobalSlogan {
  enabled: boolean;
  baseText: string;
  variants: SloganVariant;
  displayLocations: DisplayLocation[];
}

export interface SloganVariant {
  boy: SloganText;
  girl: SloganText;
  femboy: SloganText;
}

export interface SloganText {
  line1: string;
  line2: string;
  line3?: string;
}

export type DisplayLocation = 
  | 'android-splash'
  | 'android-login'
  | 'android-register'
  | 'android-profile'
  | 'android-settings'
  | 'ios-splash'
  | 'ios-login'
  | 'ios-register'
  | 'ios-profile'
  | 'ios-settings'
  | 'dashboard-header'
  | 'dashboard-landing'
  | 'website-cover'
  | 'website-download';

// ============================================
// BOOK STATE
// ============================================

export interface BookState {
  currentPage: number;
  totalPages: number;
  isAnimating: boolean;
  direction: 'forward' | 'backward';
  isBookOpen: boolean;
}

export interface BookConfig {
  autoFlip: boolean;
  autoFlipInterval: number;
  enableKeyboardNav: boolean;
  enableSwipeNav: boolean;
  showPageNumbers: boolean;
  enableSoundEffects: boolean;
}

// ============================================
// MOTION TOKENS
// ============================================

export interface MotionTokens {
  duration: {
    instant: number;
    fast: number;
    normal: number;
    slow: number;
    xslow: number;
  };
  easing: {
    standard: string;
    enter: string;
    exit: string;
    bounce: string;
    elastic: string;
  };
  pageFlip: {
    duration: number;
    curve: string;
  };
}

// ============================================
// DEFAULT CONFIGS
// ============================================

export const DEFAULT_SLOGAN: GlobalSlogan = {
  enabled: true,
  baseText: 'FREE WATCHING',
  variants: {
    boy: {
      line1: 'FREE WATCHING',
      line2: 'Watch. Earn. Unlock.'
    },
    girl: {
      line1: 'FREE WATCHING',
      line2: 'Watch Stories,',
      line3: 'Collect Dreams.'
    },
    femboy: {
      line1: 'FREE WATCHING',
      line2: 'Your World.',
      line3: 'Your Style. Your Stories.'
    }
  },
  displayLocations: [
    'website-cover',
    'website-download',
    'android-splash',
    'ios-splash'
  ]
};

export const DEFAULT_BOOK_CONFIG: BookConfig = {
  autoFlip: false,
  autoFlipInterval: 10000,
  enableKeyboardNav: true,
  enableSwipeNav: true,
  showPageNumbers: true,
  enableSoundEffects: false
};

export const DEFAULT_MOTION_TOKENS: MotionTokens = {
  duration: {
    instant: 100,
    fast: 200,
    normal: 300,
    slow: 500,
    xslow: 800
  },
  easing: {
    standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
    enter: 'cubic-bezier(0, 0, 0.2, 1)',
    exit: 'cubic-bezier(0.4, 0, 1, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    elastic: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
  },
  pageFlip: {
    duration: 600,
    curve: 'cubic-bezier(0.4, 0, 0.2, 1)'
  }
};

// ============================================
// BOOK CONTENT
// ============================================

export const BOOK_PAGES: BookPage[] = [
  {
    id: 'cover',
    isCover: true,
    title: 'HOXBOX',
    titleAr: 'هوكس بوكس',
    content: {
      headline: 'Your World of Stories Awaits',
      headlineAr: 'عالم قصصك ينتظرك',
      description: 'Experience the ultimate streaming platform with immersive worlds, collectible avatars, and a thriving economy.',
      descriptionAr: 'اختبر منصة البث النهائية مع عوالم غامرة وافارت قابلة للجمع واقتصاد مزدهر.',
      features: [
        { icon: '🌍', title: '3 Unique Worlds', titleAr: '3 عوالم فريدة', description: 'Boy, Girl, Femboy', descriptionAr: 'صبي، فتاة، فيم بوي' },
        { icon: '🎭', title: 'Custom Avatars', titleAr: 'أفاتار مخصصة', description: 'Express yourself', descriptionAr: 'عبّر عن نفسك' },
        { icon: '🛒', title: 'Theme Shop', titleAr: 'متجر الثيمات', description: 'Collect & Trade', descriptionAr: 'اجمع وتداول' }
      ]
    },
    backgroundGradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    accentColor: '#C084FC',
    showSlogan: true
  },
  {
    id: 'what-is-hoxbox',
    title: 'What is HOXBOX',
    titleAr: 'ما هو هوكس بوكس',
    content: {
      headline: 'Revolutionary Streaming Experience',
      headlineAr: 'تجربة بث ثورية',
      description: 'HOXBOX transforms how you watch content. Choose your world, express yourself with custom avatars, and engage with a vibrant community.',
      descriptionAr: 'يحول هوكس بوكس طريقة مشاهدتك للمحتوى. اختر عالمك، عبّر عن نفسك بأفاتار مخصصة، وانخرط في مجتمع نابض بالحياة.',
      features: [
        { icon: '⚡', title: 'Instant Access', titleAr: 'وصول فوري', description: 'Start watching in seconds', descriptionAr: 'ابدأ المشاهدة في ثوان' },
        { icon: '🎯', title: 'Smart Discovery', titleAr: 'اكتشاف ذكي', description: 'AI-powered recommendations', descriptionAr: 'توصيات مدعومة بالذكاء الاصطناعي' },
        { icon: '🔒', title: 'Secure Platform', titleAr: 'منصة آمنة', description: 'Enterprise-grade security', descriptionAr: 'أمان بمستوى المؤسسات' }
      ]
    },
    accentColor: '#8B5CF6',
    backgroundGradient: 'linear-gradient(135deg, #1a1a2e 0%, #2d1b4e 100%)'
  },
  {
    id: 'free-watching',
    title: 'Free Watching',
    titleAr: 'مشاهدة مجانية',
    content: {
      headline: 'Watch Free, Earn Rewards',
      headlineAr: 'شاهد مجاناً، اكسب مكافآت',
      description: 'Enjoy thousands of hours of content completely free. Watch ads to unlock premium episodes or earn coins through our rewards program.',
      descriptionAr: 'استمتع بآلاف الساعات من المحتوى مجاناً تماماً. شاهد الإعلانات لفتح الحلقات المميزة أو اكسب عملات من خلال برنامج المكافآت.',
      features: [
        { icon: '🎬', title: 'Unlimited Content', titleAr: 'محتوى غير محدود', description: 'Thousands of episodes', descriptionAr: 'آلاف الحلقات' },
        { icon: '🆓', title: '100% Free Tier', titleAr: 'طبقة مجانية 100%', description: 'No credit card needed', descriptionAr: 'لا بطاقة ائتمان مطلوبة' },
        { icon: '📺', title: 'HD Quality', titleAr: 'جودة HD', description: 'Crystal clear streaming', descriptionAr: 'بث بلغة بلوري واضح' }
      ],
      cta: { text: 'Start Watching Free', textAr: 'ابدأ المشاهدة المجانية', action: 'signup' }
    },
    accentColor: '#10B981',
    backgroundGradient: 'linear-gradient(135deg, #064e3b 0%, #047857 100%)'
  },
  {
    id: 'coin-economy',
    title: 'Coin Economy',
    titleAr: 'اقتصاد العملات',
    content: {
      headline: 'Earn, Spend, Thrive',
      headlineAr: 'اكسب، أنفق، ازدهر',
      description: 'Our innovative coin economy lets you earn rewards while watching and spend them on exclusive avatars, frames, and premium content.',
      descriptionAr: 'تيح لك اقتصاد العملات المبتكر كسب المكافآت أثناء المشاهدة وإنفاقها على الأفاتار الحصرية والإطارات والمحتوى المميز.',
      features: [
        { icon: '🪙', title: 'Watch & Earn', titleAr: 'شاهد واكسب', description: 'Get coins while watching', descriptionAr: 'احصل على عملات أثناء المشاهدة' },
        { icon: '🎁', title: 'Daily Rewards', titleAr: 'مكافآت يومية', description: 'Login bonuses', descriptionAr: 'مكافآت تسجيل الدخول' },
        { icon: '🏆', title: 'Achievements', titleAr: 'الإنجازات', description: 'Unlock exclusive rewards', descriptionAr: 'افتح مكافآت حصرية' }
      ]
    },
    accentColor: '#FBBF24',
    backgroundGradient: 'linear-gradient(135deg, #78350f 0%, #d97706 100%)'
  },
  {
    id: 'boy-world',
    title: 'Boy World',
    titleAr: 'عالم الأولاد',
    content: {
      headline: 'Cyber Tech Zone',
      headlineAr: 'منطقة التقنية السيبرانية',
      description: 'Enter the futuristic world of gaming and technology. Sharp edges, neon lights, and competitive energy define the Boy World experience.',
      descriptionAr: 'ادخل العالم المستقبلي للألعاب والتكنولوجيا. الحواف الحادة والأضواء النيون والطاقة التنافسية تحدد تجربة عالم الأولاد.',
      features: [
        { icon: '🎮', title: 'Gaming Style', titleAr: 'أسلوب الألعاب', description: 'Cyberpunk aesthetics', descriptionAr: 'جمالية السايبر بانك' },
        { icon: '⚡', title: 'Tech Avatars', titleAr: 'أفاتار تقنية', description: 'Digital warriors', descriptionAr: 'محاربو الرقمي' },
        { icon: '🔷', title: 'Premium Feel', titleAr: 'إحساس مميز', description: 'Clean & Professional', descriptionAr: 'نظيف ومهني' }
      ]
    },
    theme: 'boy',
    accentColor: '#00D4FF',
    backgroundGradient: 'linear-gradient(135deg, #0c1929 0%, #1e3a5f 100%)'
  },
  {
    id: 'girl-world',
    title: 'Girl World',
    titleAr: 'عالم البنات',
    content: {
      headline: 'Kawaii Paradise',
      headlineAr: 'جنة الكاواي',
      description: 'Welcome to the cutest world imaginable! Soft pastels, sparkles, hearts, and endless kawaii charm await in Girl World.',
      descriptionAr: 'مرحباً في أجمل عالم يمكن تخيله! درجات ناعمة لامعة وشرارات وقلوب وسحر الكاواي اللامحدود في عالم البنات.',
      features: [
        { icon: '💖', title: 'Kawaii Style', titleAr: 'أسلوب الكاواي', description: 'Cute & Adorable', descriptionAr: 'لطيف ورائع' },
        { icon: '🌸', title: 'Soft Pastels', titleAr: 'ألوان ناعمة', description: 'Pink perfection', descriptionAr: 'الكمال الوردي' },
        { icon: '✨', title: 'Dreamy Vibes', titleAr: 'أجواء حلمية', description: 'Magical experience', descriptionAr: 'تجربة سحرية' }
      ]
    },
    theme: 'girl',
    accentColor: '#FF69B4',
    backgroundGradient: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 50%, #f9a8d4 100%)'
  },
  {
    id: 'femboy-world',
    title: 'Femboy World',
    titleAr: 'عالم الفيم بوي',
    content: {
      headline: 'Neko Aesthetic Zone',
      headlineAr: 'منطقة جمالية النيكو',
      description: 'Discover the elegant anime-inspired world of soft dark aesthetics. Purple hues, starry skies, and graceful cat-like charm define Femboy World.',
      descriptionAr: 'اكتشف العالم الملهم من الأنمي الجمالي الداكن الناعم. الظلال الأرجوانية وسماء النجوم وسحر القطة الرشيق يحدد عالم الفيم بوي.',
      features: [
        { icon: '🌙', title: 'Dark Soft', titleAr: 'داكن ناعم', description: 'Anime aesthetic', descriptionAr: 'جمالية الأنمي' },
        { icon: '🐱', title: 'Neko Style', titleAr: 'أسلوب النيكو', description: 'Cat-like grace', descriptionAr: 'رشاقة القط' },
        { icon: '⭐', title: 'Starry Night', titleAr: 'ليلة مرصعة بالنجوم', description: 'Purple dreams', descriptionAr: 'أحلام أرجوانية' }
      ]
    },
    theme: 'femboy',
    accentColor: '#C084FC',
    backgroundGradient: 'linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 50%, #3b2a5e 100%)'
  },
  {
    id: 'avatar-system',
    title: 'Avatar System',
    titleAr: 'نظام الأفاتار',
    content: {
      headline: 'Express Your Identity',
      headlineAr: 'عبّر عن هويتك',
      description: 'Choose from hundreds of unique avatars across all three worlds. Each avatar comes with custom frames, badges, and effects.',
      descriptionAr: 'اختر من بين مئات الأفاتار الفريدة عبر العوالم الثلاثة. يأتي كل أفاتار مع إطارات شارات وتأثيرات مخصصة.',
      features: [
        { icon: '👤', title: 'Hundreds of Avatars', titleAr: 'مئات الأفاتار', description: 'Unique designs', descriptionAr: 'تصاميم فريدة' },
        { icon: '🖼️', title: 'Custom Frames', titleAr: 'إطارات مخصصة', description: 'Stand out', descriptionAr: 'تميز' },
        { icon: '🏅', title: 'Achievement Badges', titleAr: 'شارات الإنجازات', description: 'Show off status', descriptionAr: 'أظهر مكانتك' }
      ],
      cta: { text: 'Browse Avatars', textAr: 'تصفح الأفاتار', action: 'learn-more' }
    },
    accentColor: '#EC4899',
    backgroundGradient: 'linear-gradient(135deg, #831843 0%, #be185d 100%)'
  },
  {
    id: 'theme-shop',
    title: 'Theme Shop',
    titleAr: 'متجر الثيمات',
    content: {
      headline: 'Collect & Trade',
      headlineAr: 'اجمع وتاجر',
      description: 'Visit our marketplace to discover limited edition avatars, seasonal stickers, and exclusive profile decorations.',
      descriptionAr: 'قم بزيارة سوقنا لاكتشاف الأفاتار الإصدارات المحدودة وملصقات المواسم والزينات الحصرية للملف الشخصي.',
      features: [
        { icon: '📦', title: 'Mystery Packs', titleAr: 'حزم غامضة', description: 'Random rewards', descriptionAr: 'مكافآت عشوائية' },
        { icon: '🏷️', title: 'Limited Edition', titleAr: 'إصدار محدود', description: 'Exclusive items', descriptionAr: 'عناصر حصرية' },
        { icon: '🎯', title: 'Collections', titleAr: 'المجموعات', description: 'Complete sets', descriptionAr: 'أكمل المجموعات' }
      ]
    },
    accentColor: '#F59E0B',
    backgroundGradient: 'linear-gradient(135deg, #78350f 0%, #b45309 100%)'
  },
  {
    id: 'anti-fraud',
    title: 'Anti-Fraud',
    titleAr: 'مكافحة الاحتيال',
    content: {
      headline: 'Enterprise Security',
      headlineAr: 'أمان على مستوى المؤسسات',
      description: 'Our advanced AI-powered fraud detection system protects every transaction and ensures fair play for all users.',
      descriptionAr: 'نظام كشف الاحتيال المتقدم المدعوم بالذكاء الاصطناعي يحمي كل معاملة ويضمن اللعب العادل لجميع المستخدمين.',
      features: [
        { icon: '🛡️', title: 'AI Detection', titleAr: 'اكتشاف الذكاء الاصطناعي', description: 'Smart monitoring', descriptionAr: 'مراقبة ذكية' },
        { icon: '🔐', title: 'Secure Transactions', titleAr: 'معاملات آمنة', description: 'Bank-level encryption', descriptionAr: 'تشفير بمستوى البنوك' },
        { icon: '⚖️', title: 'Fair Play', titleAr: 'لعب عادل', description: 'No cheaters', descriptionAr: 'لا غشاشين' }
      ]
    },
    accentColor: '#10B981',
    backgroundGradient: 'linear-gradient(135deg, #022c22 0%, #064e3b 100%)'
  },
  {
    id: 'admin-intelligence',
    title: 'Admin Intelligence',
    titleAr: 'ذكاء الإدارة',
    content: {
      headline: 'Powerful Dashboard',
      headlineAr: 'لوحة تحكم قوية',
      description: 'Content creators and administrators get access to real-time analytics, user management, and comprehensive reporting tools.',
      descriptionAr: 'يحصل صانعو المحتوى والمدعون على وصول إلى التحليلات في الوقت الفعلي وإدارة المستخدمين وأدوات إعداد التقارير الشاملة.',
      features: [
        { icon: '📊', title: 'Real-time Analytics', titleAr: 'تحليلات الوقت الفعلي', description: 'Live data', descriptionAr: 'بيانات مباشرة' },
        { icon: '👥', title: 'User Management', titleAr: 'إدارة المستخدمين', description: 'Full control', descriptionAr: 'تحكم كامل' },
        { icon: '📈', title: 'Revenue Reports', titleAr: 'تقارير الإيرادات', description: 'Track earnings', descriptionAr: 'تتبع الأرباح' }
      ]
    },
    accentColor: '#3B82F6',
    backgroundGradient: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)'
  },
  {
    id: 'download-app',
    title: 'Download App',
    titleAr: 'تحميل التطبيق',
    content: {
      headline: 'Get Started Today',
      headlineAr: 'ابدأ اليوم',
      description: 'Download HOXBOX on your favorite device and start your journey into immersive streaming entertainment.',
      descriptionAr: 'حمّل هوكس بوكس على جهازك المفضل وابدأ رحلتك في ترفيه البث الغامر.',
      features: [
        { icon: '🤖', title: 'Android', titleAr: 'أندرويد', description: 'Google Play Store', descriptionAr: 'متجر جوجل بلاي' },
        { icon: '🍎', title: 'iOS', titleAr: 'آيفون', description: 'App Store', descriptionAr: 'متجر التطبيقات' },
        { icon: '🌐', title: 'Web', titleAr: 'الويب', description: 'Browser access', descriptionAr: 'الوصول عبر المتصفح' }
      ],
      cta: { text: 'Download Now', textAr: 'حمّل الآن', action: 'download' }
    },
    accentColor: '#C084FC',
    backgroundGradient: 'linear-gradient(135deg, #1a1a2e 0%, #2d1b4e 100%)',
    showSlogan: true
  },
  {
    id: 'final',
    isFinal: true,
    title: 'Join HOXBOX',
    titleAr: 'انضم لهوكس بوكس',
    content: {
      headline: 'Your Story Begins Now',
      headlineAr: 'قصتك تبدأ الآن',
      description: 'Join millions of users who have discovered their perfect streaming world. Free to start, endless possibilities.',
      descriptionAr: 'انضم إلى ملايين المستخدمين الذين اكتشفوا عالم البث المثالي لهم. مجاني للبدء، إمكانيات لا نهائية.'
    },
    accentColor: '#C084FC',
    backgroundGradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    showSlogan: true
  }
];

export default BOOK_PAGES;