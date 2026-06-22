// HOXBOX Copyright Notice & Disclaimer
// Location: /frontend-web/src/pages/copyright.tsx

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const CopyrightPage: React.FC = () => {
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
          <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">الملكية الفكرية</span>
          <h1 className="text-4xl font-black">حقوق الملكية الفكرية وإخلاء المسؤولية</h1>
          <p className="{colors.textMuted}">آخر تحديث: يونيو 2025</p>
        </div>

        <div className="space-y-6 {colors.textSecondary} leading-relaxed">
          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">إشعار حقوق الطبع والنشر</h2>
            <p>© 2025 HOXBOX. جميع الحقوق محفوظة.</p>
            <p className="text-sm {colors.textMuted}">جميع المحتويات الموجودة على منصة HOXBOX — بما في ذلك النصوص والصور والتصاميم والبرامج والشعارات والمسلسلات — هي ملكية حصرية لـ HOXBOX أو مرخصة لها قانونيًا من أصحابها.</p>
          </section>

          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">الاستخدام المحظور</h2>
            <ul className="space-y-2 {colors.textMuted} text-sm list-disc list-inside">
              <li>نسخ أو توزيع أو إعادة نشر أي محتوى دون إذن كتابي مسبق</li>
              <li>استخدام الشعارات أو العلامات التجارية لأغراض تجارية</li>
              <li>إعادة هندسة البرامج أو تفكيكها أو تعديلها</li>
              <li>تنزيل المسلسلات أو مقاطع الفيديو وتوزيعها</li>
            </ul>
          </section>

          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">إخلاء المسؤولية</h2>
            <p className="text-sm {colors.textMuted}">تُقدَّم منصة HOXBOX وجميع محتوياتها "كما هي" دون أي ضمانات صريحة أو ضمنية. لا تتحمل HOXBOX المسؤولية عن:</p>
            <ul className="space-y-2 {colors.textMuted} text-sm list-disc list-inside">
              <li>أي أضرار مباشرة أو غير مباشرة ناتجة عن استخدام المنصة</li>
              <li>انقطاع الخدمة أو الأخطاء التقنية</li>
              <li>محتوى الأطراف الثالثة المُحال إليها عبر روابط في المنصة</li>
              <li>أي خسارة في رصيد الكوينز نتيجة سوء الاستخدام</li>
            </ul>
          </section>

          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">بلاغات انتهاك حقوق الملكية الفكرية</h2>
            <p className="text-sm {colors.textMuted}">إذا اعتقدت أن محتوى على المنصة ينتهك حقوق ملكيتك الفكرية، يرجى التواصل معنا عبر صفحة <a href="/contact" className="{colors.primary} hover:underline">التواصل</a> مع تقديم تفاصيل الانتهاك.</p>
          </section>
        </div>
      </main>

      <footer className="border-t {colors.border} py-8 text-center text-slate-500 text-xs">
        <p>© 2025 HOXBOX. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
};
