// HOXBOX Enterprise Privacy Policy
// Location: /frontend-web/src/pages/privacy.tsx

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const PrivacyPolicy: React.FC = () => {
  const { colors } = useTheme();
  return (
    <div className="min-h-screen text-white font-sans flex flex-col py-16 px-6" style={{ backgroundColor: colors.background }}>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Upper Heading */}
        <div className="flex items-center space-x-3 border-b pb-6" style={{ borderColor: colors.border }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-black text-lg" style={{ backgroundColor: colors.primary }}>
            H
          </div>
          <div>
            <h1 className="text-2xl font-black" style={{ color: colors.primary }}>
              سياسة الخصوصية وأمان البيانات العالمية (Privacy Policy)
            </h1>
            <p className="text-xs font-medium font-mono" style={{ color: colors.textMuted }}>آخر تحديث: يونيو ٢٠٢٦</p>
          </div>
        </div>

        {/* Dynamic Legal sections */}
        <section className="space-y-4 leading-relaxed text-sm" style={{ color: colors.textSecondary }}>
          <p>
            تلتزم شبكة <strong>HOXBOX</strong> بحماية وخصوصية مستخدميها على جميع منصاتها المحمولة (تطبيق Android و iOS) والموقع العام. تحدد هذه الوثيقة بوضوح المعايير العالية التي نفرضها لرصد وإدارة البيانات الشخصية بموجب اللائحة العامة لحماية البيانات (GDPR) وقوانين مكافحة جرائم المعلومات الرقمية.
          </p>

          <h3 className="text-lg font-bold pt-4" style={{ color: colors.primary }}>١. البيانات التي يتم جمعها آلياً لسلامة الدفتر</h3>
          <p>
            للحفاظ على توازن رصيد الكوينات والتأكد من عدم حدوث أي تلاعب برمجي، يقوم نظام الأمان في الخلفية برصد:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-4" style={{ color: colors.textMuted }}>
            <li><strong>بصمة الجهاز الفريدة (Device Fingerprint ID):</strong> تُشفر وتُربط كودياً بالمعاملات لمنع هجمات التحايل بالشبكات وتكرار الحسابات المزيفة.</li>
            <li><strong>عنوان شبكة الاتصال (IP Address):</strong> يُستعمل لتفعيل فلاتر فحص السرعة ومكافحة التهديدات الرقمية (Velocity Checks).</li>
            <li><strong>سجلات المشاهدة والتحقق (Telemetry Logs):</strong> نقوم بحساب نسبة المتابعة (Ratio) لضمان تجاوز نسبة المشاهدة الـ ٨٠٪ قبل احتساب وتوزيع الكوينات بموجب المخطط المالي.</li>
          </ul>

          <h3 className="text-lg font-bold pt-4" style={{ color: colors.primary }}>٢. حماية البيانات والمعاملات السحابية</h3>
          <p>
            لا تتم مشاركة بصمات الأجهزة أو معلومات النقر مع أي أطراف خارجية أو شبكات إعلانية. ينحصر استخدام البصمات للأغراض الأمنية والتوثيقية للحد من الأنشطة الاحتيالية داخل لوحة التحكم الإدارية.
          </p>

          <h3 className="text-lg font-bold pt-4" style={{ color: colors.primary }}>٣. حقوقك القانونية وحفظ الجلسات</h3>
          <p>
            يمتلك العضو الحق التام في طلب حذف حسابه وسلسلة المعاملات المسجلة له من خوادمنا. يمكنك بكل بساطة تنفيذ خيار "خروج من كافة الأجهزة" لمسح وتصفير كافة تماثلات الهوية فورياً.
          </p>
        </section>

        {/* Footer actions */}
        <div className="pt-8 border-t flex justify-between items-center" style={{ borderColor: colors.border }}>
          <p className="text-xs" style={{ color: colors.textMuted }}>© ٢٠٢٦ شبكة HOXBOX المحدودة.</p>
          <a href="/" className="px-5 py-2.5 rounded-xl text-xs font-bold transition-all" style={{ backgroundColor: colors.surface, borderColor: colors.border, color: colors.primary, borderWidth: 1, borderStyle: 'solid' }}>
            العودة للرئيسية
          </a>
        </div>
      </div>
    </div>
  );
};
export default PrivacyPolicy;
