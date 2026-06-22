// HOXBOX Corporate About Page
// Location: /frontend-web/src/pages/about.tsx

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const AboutUsPage: React.FC = () => {
  const { colors } = useTheme();
  return (
    <div className="min-h-screen {colors.background} text-white font-sans flex flex-col py-16 px-6">
      <div className="max-w-3xl mx-auto w-full space-y-12 {colors.surface} border {colors.border} p-8 rounded-3xl shadow-2xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-cyan-400 flex items-center justify-center text-black font-black text-xl mx-auto shadow-lg shadow-cyan-400/20">
            H
          </div>
          <h2 className="text-3xl font-black">قصتنا ودستور منصة HOXBOX</h2>
          <p className="text-xs {colors.textMuted}">الترفيه العمودي الحصري والأكثر حماية ومصداقية للأجهزة المحمولة.</p>
        </div>

        <div className="space-y-8 text-right leading-relaxed">
          {/* Section 1 */}
          <div className="space-y-3">
            <h3 className="text-xl font-black {colors.primary}">🎬 من نحن؟</h3>
            <p className="text-sm {colors.textSecondary}">
              تأسست HOXBOX كفكرة ريادية لإنهاء عصر الاشتراكات الشهرية المزعجة والمدفوعات المتتالية لمشاهدة الأفلام والدراما القصيرة. نحن نؤمن بأن كل فرد له الحق الكامل في الاستمتاع بالمسلسلات الحصرية من الهواتف الذكية مجانًا تمامًا دون الحاجة للبطاقات البنكية.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h3 className="text-xl font-black {colors.primary}">📱 التصميم العمودي (Portrait 9:16 First)</h3>
            <p className="text-sm {colors.textSecondary}">
              جميع عروضنا مصممة ومصورة خصيصًا بالوضع العمودي الكامل (Portrait 9:16). نمنع تمامًا تدوير مقاطع الفيديو لنوفر لك تجربة مشاهدة سينمائية فريدة بيد واحدة، مع مرونة تامة في التنقل والوصول إلى كافة التفاصيل دون جهد.
            </p>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <h3 className="text-xl font-black {colors.primary}">🛡️ دستور منصة HOXBOX للأمان والمصداقية</h3>
            <p className="text-sm {colors.textSecondary}">
              إن أمان المحافظ الرقمية للكوينات وصحة الإعلانات المكتملة يمثلان عصب الحياة للمنصة. لذا نلتزم بالمعايير التالية:
            </p>
            <ul className="text-sm {colors.textMuted} list-disc list-inside space-y-2.5 pr-4">
              <li>المحافظ الرقمية مشفرة محلياً وخادمياً بواسطة بصمات التشفير Hardware dynamic binding.</li>
              <li>التحقق التلقائي والدقيق من إتمام 80%+ من المشاهدة قبل توثيق وزيادة رصيد محافظ الكوينات.</li>
              <li>منع أي محاولة للتلاعب أو تخطي الإعدادات الترويجية عبر نظام الدفاع الذكي وعزل الأجهزة المشبوهة تلقائياً.</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t {colors.border} text-center flex justify-between text-xs {colors.textMuted}">
          <a href="/faq" className="{colors.primary} hover:underline">❓ مراجعة الأسئلة الشائعة والمساعدة</a>
          <a href="/" className="{colors.primary} hover:underline">← العودة للرئيسية</a>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
