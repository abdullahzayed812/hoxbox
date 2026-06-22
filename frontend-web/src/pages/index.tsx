import React from 'react';
import { useTheme, ThemeSelector } from '../contexts/ThemeContext';

export const LandingPage: React.FC = () => {
  const { colors, theme } = useTheme();
  
  return (
    <div 
      className="min-h-screen text-white font-sans flex flex-col selection:bg-cyan-500 selection:text-black"
      style={{ backgroundColor: colors.background }}
    >
      {/* Sleek Navigation Bar */}
      <nav className="max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between border-b" style={{ borderColor: colors.surface }}>
        <div className="flex items-center space-x-3">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center text-black font-black text-xl shadow-lg"
            style={{ backgroundColor: colors.primary, boxShadow: `0 10px 15px -3px ${colors.primary}40` }}
          >
            H
          </div>
          <span 
            className="text-2xl font-black tracking-wider text-transparent bg-clip-text"
            style={{ backgroundImage: `linear-gradient(to right, ${colors.primary}, ${colors.accent})` }}
          >
            HOXBOX
          </span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-bold" style={{ color: colors.textSecondary }}>
          <a href="#features" className="hover:opacity-80 transition-opacity" style={{ color: colors.textSecondary }}>المميزات</a>
          <a href="/privacy" className="hover:opacity-80 transition-opacity" style={{ color: colors.textSecondary }}>سياسة الخصوصية</a>
          <a href="/terms" className="hover:opacity-80 transition-opacity" style={{ color: colors.textSecondary }}>الشروط والأحكام</a>
        </div>
        
        {/* Theme Selector */}
        <ThemeSelector />
        
        <a 
          href="#download" 
          className="px-5 py-2.5 text-black font-extrabold rounded-xl text-sm transition-all shadow-md"
          style={{ backgroundColor: colors.primary }}
        >
          تحميل التطبيق
        </a>
      </nav>

      {/* Hero Section Container */}
      <header className="max-w-7xl mx-auto w-full px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-6 text-center lg:text-left">
          <span 
            className="text-xs px-4 py-1.5 rounded-full font-bold uppercase tracking-widest border"
            style={{ 
              backgroundColor: `${colors.primary}1A`,
              color: colors.primary, 
              borderColor: `${colors.primary}33` 
            }}
          >
            ثورة الدراما القصيرة والمشاهدة العمودية
          </span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight" style={{ color: colors.textPrimary }}>
            شاهد مسلسلاتك المفضلة <br />
            <span 
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: `linear-gradient(to right, ${colors.primary}, ${colors.accent})` }}
            >
              واكسب مكافآت حقيقية
            </span>
          </h1>
          <p className="text-lg max-w-2xl leading-relaxed" style={{ color: colors.textSecondary }}>
            منصة HOXBOX تعيد هيكلة الترفيه! مسلسلات بمظهر عمودي 9:16 ذات جودة سينمائية تدعم التبديل السلس بين الحلقات، بالإضافة لنظام كسب آمن ومحفظة ذكية تدعم التخصيص التام (Boy / Girl / Femboy).
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4" id="download">
            <a 
              href="/dist/hoxbox.apk" 
              className="flex items-center justify-center space-x-3 px-8 py-4 border rounded-2xl transition-all"
              style={{ backgroundColor: colors.surface, borderColor: colors.border }}
            >
              <span className="text-2xl">🤖</span>
              <div className="text-left">
                <p className="text-[10px] uppercase font-black" style={{ color: colors.textMuted }}>تحميل لنظام</p>
                <p className="text-sm font-extrabold" style={{ color: colors.textPrimary }}>Android Build (APK)</p>
              </div>
            </a>
            
            <a 
              href="https://apps.apple.com/app/hoxbox" 
              className="flex items-center justify-center space-x-3 px-8 py-4 border rounded-2xl transition-all"
              style={{ backgroundColor: colors.surface, borderColor: colors.border }}
            >
              <span className="text-2xl">🍏</span>
              <div className="text-left">
                <p className="text-[10px] uppercase font-black" style={{ color: colors.textMuted }}>تحميل لنظام</p>
                <p className="text-sm font-extrabold" style={{ color: colors.textPrimary }}>iOS App Store Ready</p>
              </div>
            </a>
          </div>
        </div>

        {/* Floating Mock Preview Card */}
        <div className="flex-1 w-full max-w-sm relative">
          <div 
            className="absolute inset-0 blur-3xl rounded-full" 
            style={{ backgroundColor: `${colors.primary}1A` }}
          />
          <div 
            className="relative border p-4 rounded-[40px] shadow-2xl"
            style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          >
            <div className="bg-black w-full aspect-[9/16] rounded-[32px] overflow-hidden relative flex flex-col justify-between p-6">
              <div className="flex items-center justify-between z-10">
                <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold" style={{ color: colors.textPrimary }}>حلقة 4</span>
                <span 
                  className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest"
                  style={{ backgroundColor: colors.primary, color: '#000' }}
                >
                  مباشر
                </span>
              </div>
              
              {/* Play symbol mockup */}
              <div 
                className="self-center w-16 h-16 rounded-full flex items-center justify-center border shadow-lg"
                style={{ 
                  backgroundColor: `${colors.primary}40`,
                  borderColor: `${colors.primary}66`,
                  boxShadow: `0 0 20px ${colors.primary}33`
                }}
              >
                <span className="text-2xl font-black" style={{ color: colors.primary }}>▶</span>
              </div>

              <div className="space-y-3 z-10 text-right">
                <h3 className="font-extrabold text-sm" style={{ color: colors.primary }}>عاصفة الانتقام الصامت</h3>
                <p className="text-xs" style={{ color: colors.textSecondary }}>الحلقة 4 تم فتحها مجاناً بمشاهدة الإعلان بقوة الأمان الرقمي.</p>
                <div className="w-full h-1 rounded-full overflow-hidden" style={{ backgroundColor: colors.surface }}>
                  <div className="h-full" style={{ width: '80%', backgroundColor: colors.primary }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Feature Section */}
      <section className="border-y py-16" id="features" style={{ backgroundColor: `${colors.surface}66`, borderColor: colors.surface }}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border p-8 rounded-2xl space-y-4" style={{ backgroundColor: `${colors.surface}99`, borderColor: colors.border }}>
            <div className="text-3xl">🛡️</div>
            <h3 className="text-xl font-bold" style={{ color: colors.textPrimary }}>دستور أمني صارم</h3>
            <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
              تشفير الدفاتر بالكامل عبر خوادمنا مع آليات الحماية من تكرار تسجيل الجلسات ومعايير التحقق من تخطي الإعلانات (Anti-Cheat Validation) لضمان بيئة آمنة للجميع.
            </p>
          </div>
          <div className="border p-8 rounded-2xl space-y-4" style={{ backgroundColor: `${colors.surface}99`, borderColor: colors.border }}>
            <div className="text-3xl">🎨</div>
            <h3 className="text-xl font-bold" style={{ color: colors.textPrimary }}>محرك تخصيص الألوان</h3>
            <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
              اختر مظهرك المفضل فورياً من ثلاثة قوالب جذابة ومتناسقة صممت خصيصاً للتطبيق: مظهر الولد (Boy)، البنت (Girl)، ومظهر الفمبوي الساحر (Femboy).
            </p>
          </div>
          <div className="border p-8 rounded-2xl space-y-4" style={{ backgroundColor: `${colors.surface}99`, borderColor: colors.border }}>
            <div className="text-3xl">🪙</div>
            <h3 className="text-xl font-bold" style={{ color: colors.textPrimary }}>نظام الكسب والتدفق الآلي</h3>
            <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
              نظام متكامل يتيح مشاهدة المحتوى بنقرة واحدة وتجميع الكوينز من الإعلانات اليومية لفتح الحلقات المميزة دون دفع أي اشتراك مالي على المنصة.
            </p>
          </div>
        </div>
      </section>

      {/* Public Footer */}
      <footer className="mt-auto border-t py-10 text-center text-xs" style={{ borderColor: colors.surface, backgroundColor: colors.background, color: colors.textMuted }}>
        <p>© 2026 HOXBOX Network Ltd. كافة الحقوق محفوظة.</p>
        <div className="flex justify-center space-x-6 mt-4">
          <a href="/privacy" className="hover:opacity-80 transition-opacity" style={{ color: colors.primary }}>سياسة الخصوصية</a>
          <span>•</span>
          <a href="/terms" className="hover:opacity-80 transition-opacity" style={{ color: colors.primary }}>الشروط والأحكام</a>
        </div>
      </footer>
    </div>
  );
};
export default LandingPage;
