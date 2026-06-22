// HOXBOX Community Guidelines
// Location: /frontend-web/src/pages/guidelines.tsx

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const CommunityGuidelines: React.FC = () => {
  const { colors } = useTheme();
  return (
    <div className="min-h-screen {colors.background} text-white font-sans" dir="rtl">
      <nav className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between border-b {colors.border}">
        <a href="/" className="flex items-center space-x-3 space-x-reverse">
          <div className="w-8 h-8 rounded-lg bg-cyan-400 flex items-center justify-center text-black font-black text-lg">H</div>
          <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">HOXBOX</span>
        </a>
        <a href="/" className="text-sm {colors.textMuted} hover:{colors.primary} transition-colors font-bold">← الرئيسية</a>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-16 space-y-10">
        <div className="space-y-3">
          <span className="text-xs font-bold {colors.primary} uppercase tracking-widest">مبادئ المجتمع</span>
          <h1 className="text-4xl font-black">إرشادات المجتمع</h1>
          <p className="{colors.textMuted}">آخر تحديث: يونيو 2025</p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8 {colors.textSecondary} leading-relaxed">
          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">١. الاستخدام المقبول</h2>
            <p>HOXBOX منصة ترفيهية عائلية تضم مجتمعًا متنوعًا. يُتوقع من كل مستخدم احترام الآخرين والامتثال لهذه الإرشادات بالكامل.</p>
          </section>

          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">٢. المحتوى المحظور</h2>
            <ul className="space-y-2 {colors.textMuted} text-sm list-disc list-inside">
              <li>المحتوى الذي يروج للعنف أو الكراهية أو التمييز</li>
              <li>المحتوى الجنسي الصريح أو المسيء</li>
              <li>محتوى ينتهك حقوق الملكية الفكرية</li>
              <li>معلومات مضللة أو خادعة</li>
              <li>أي محتوى يتعلق بالقاصرين بطريقة غير ملائمة</li>
            </ul>
          </section>

          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">٣. نظام الكوينز والمكافآت</h2>
            <p>يُحظر أي محاولة للتلاعب بنظام الكوينز أو المشاهدات أو المكافآت. أي تصرف مشبوه سيؤدي إلى تعليق الحساب فورًا.</p>
          </section>

          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">٤. الإبلاغ والإنفاذ</h2>
            <p>يمكن الإبلاغ عن أي انتهاك للإرشادات عبر صفحة <a href="/support" className="{colors.primary} hover:underline">الدعم</a>. نتعامل مع كل بلاغ بجدية تامة ونتخذ الإجراءات المناسبة بما يشمل الإيقاف المؤقت أو الدائم.</p>
          </section>

          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">٥. التحديثات</h2>
            <p>نحتفظ بحق تحديث هذه الإرشادات في أي وقت. الاستمرار في استخدام التطبيق يعني قبول الإرشادات المحدثة.</p>
          </section>
        </div>
      </main>

      <footer className="border-t {colors.border} py-8 text-center text-slate-500 text-xs">
        <p>© 2025 HOXBOX. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
};
