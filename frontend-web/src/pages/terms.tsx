// HOXBOX Terms & Conditions Page
// Location: /frontend-web/src/pages/terms.tsx

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const TermsAndConditions: React.FC = () => {
  const { colors } = useTheme();
  
  return (
    <div 
      className="min-h-screen text-white font-sans flex flex-col py-16 px-6"
      style={{ backgroundColor: colors.background }}
    >
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center space-x-3 border-b pb-6" style={{ borderColor: colors.surface }}>
          <div 
            className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-black text-lg"
            style={{ backgroundColor: colors.primary }}
          >
            H
          </div>
          <div>
            <h1 
              className="text-2xl font-black text-transparent bg-clip-text"
              style={{ backgroundImage: `linear-gradient(to right, ${colors.primary}, ${colors.accent})` }}
            >
              الشروط والأحكام والسياسات العامة (Terms & Conditions)
            </h1>
            <p className="text-xs font-medium font-mono" style={{ color: colors.textMuted }}>آخر تحديث: يونيو ٢٠٢٦</p>
          </div>
        </div>

        <section className="space-y-4 leading-relaxed text-sm">
          <p style={{ color: colors.textSecondary }}>
            مرحباً بكم في منصة <strong>HOXBOX</strong>. بدخولكم للتطبيق، تسجيل حساب العضوية، أو استخدام نظام الكسب المجاني والمحفظة، فإنكم توافقون مطلقاً ودون شروط على الالتزام بالتالي:
          </p>

          <h3 className="text-lg font-bold pt-4" style={{ color: colors.primary }}>١. سلامة نظام المتابعة والدستور المالي</h3>
          <p style={{ color: colors.textSecondary }}>
            تستند شروط ومكافآت المنصة إلى السلوك التفاعلي العادل لجميع المشاركين:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-4" style={{ color: colors.textSecondary }}>
            <li><strong>قاعدة الـ ٨٠٪ للمشاهدة:</strong> تحتفظ المنصة بحق حظر احتساب الكوينات للجلسة وحجب التفعيل التلقائي إذا قلت نسبة مشاهدة الحلقة عن هذه النسبة القياسية.</li>
            <li><strong>سقف الإعلانات اليومية:</strong> يُسمح للمستخدم بمشاهدة حد أقصى قدره <strong>٢٠ إعلاناً ممولاً يومياً</strong> لكسب العملات وفتح الحلقات المقفلة. محاولة الالتفاف لتخطى هذا السقف قد تؤدي لتعليق فوري للحساب والرموز الرقمية.</li>
            <li><strong>استخدام الروبوتات والبرمجيات الخبيثة:</strong> يمنع استخدام برمجيات المحاكاة وتكرار استلام المكافآت. يقوم كاشف التلاعب بحظر بصمة الجهاز كلياً من لوحة الإدارة عند الكشف عن هجمات Replay أو التلاعب بقيم Nonces.</li>
          </ul>

          <h3 className="text-lg font-bold pt-4" style={{ color: colors.primary }}>٢. القيود التشغيلية على المحافظ والعملات</h3>
          <p style={{ color: colors.textSecondary }}>
            لا تمنح العملات والكوينات المدرجة في التطبيق أي حقوق ملكية مالية خارج المنصة، ولا تمثل أي شكل من أشكال العملات المشفرة القابلة للتداول الخارجي. إنها رموز مخصصة بالكامل للاستهلاك الحصري لفتح الحلقات الفوقية والأوراق الدرامية فقط.
          </p>

          <h3 className="text-lg font-bold pt-4" style={{ color: colors.primary }}>٣. حظر الحسابات وقرار الإدارة</h3>
          <p style={{ color: colors.textSecondary }}>
            تحتفظ إدارة <strong>HOXBOX</strong> بالحق المطلق وبناءً على السلوك الرقمي بمراجعة ومصادرة كليات الكوينات المسجلة في المحافظ وتجميد المعاملات التي تنم عن ثبوت تلاعب بالرموز الأمنية.
          </p>
        </section>

        <div className="pt-8 border-t flex justify-between items-center" style={{ borderColor: colors.surface }}>
          <p className="text-xs" style={{ color: colors.textMuted }}>© ٢٠٢٦ شبكة HOXBOX المحدودة.</p>
          <a 
            href="/" 
            className="px-5 py-2.5 border rounded-xl text-xs font-bold transition-all"
            style={{ 
              backgroundColor: colors.surface, 
              borderColor: colors.border, 
              color: colors.primary 
            }}
          >
            العودة للرئيسية
          </a>
        </div>
      </div>
    </div>
  );
};
export default TermsAndConditions;
