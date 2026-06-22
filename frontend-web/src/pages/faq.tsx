// HOXBOX Collapsible Frequently Asked Questions Page
// Location: /frontend-web/src/pages/faq.tsx

import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQPage: React.FC = () => {
  const { colors } = useTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      category: "صيغة المشاهدة والتكاليف",
      question: "هل منصة HOXBOX مجانية بالكامل؟",
      answer: "نعم، المنصة مجانية 100% لجميع المستخدمين. لا يتطلب النظام أي اشتراكات مدفوعة، ولا يوجد نظام شحن نقدي للمحافظ. نموذجنا المالي يعتمد بالكامل وبشكل عادل على الإعلانات فقط."
    },
    {
      category: "صيغة المشاهدة والتكاليف",
      question: "كيف تعمل الكوينات (Coins) داخل التطبيق؟",
      answer: "الكوينات هي عملات رقمية مجانية تماماً تُستخدم لفك تشفير الحلقات الإضافية (من الحلقة ٤ فما فوق). يتم كسب هذه الكوينات تلقائياً بمجرد مشاهدة الإعلانات الممولة ومقاطع المكافآت بالكامل."
    },
    {
      category: "نظام الإعلانات الجبري",
      question: "لماذا تفرض المنصة إعلانات مدتها ٣٠ ثانية بدون زر تخطي؟",
      answer: "حتى يتسنى لنا استئجار وشراء حقوق الدراما الحصرية وعرضها لكم مجاناً بالكامل، يجب أن نضمن للمعلنين شريكاً نزيهاً يشاهد الإعلان الحقيقي كاملاً. بمجرد انتهاء الـ ٣٠ ثانية سيظهر زر 'المتابعة' تلقائياً للاستكمال."
    },
    {
      category: "الأمن والحظر",
      question: "لماذا تم حظر جهازي أو بصمة التشفير الخاصة بي؟",
      answer: "يقف خلف الخادم نظام ذكاء اصطناعي صارم يسجل سرعة طلبات فك القفل والمشاهدات. في حال رصد برامج تخطي الإعلانات، أو محاولات التعديل على رصيد الكوينات، أو تسجيل فك حلقات بمعدلات أسرع من الزمن الطبيعي، يتم حظر بصمة الجهاز نهائياً لحماية أمن المنصة."
    },
    {
      category: "التطبيق والتوافق",
      question: "ما هي الأجهزة المتوافقة مع HOXBOX؟",
      answer: "ندعم تطبيقات الأجهزة الأصلية بالكامل لكل من نظام تشغيل Android (Jetpack Compose) ونظام تشغيل iOS (SwiftUI) للهواتف الذكية بالوضع العمودي المخصص (9:16 Portrait) لراحة تامة أثناء التصفح بيد واحدة."
    }
  ];

  return (
    <div className="min-h-screen {colors.background} text-white font-sans flex flex-col py-16 px-6">
      <div className="max-w-3xl mx-auto w-full space-y-8 {colors.surface} border {colors.border} p-8 rounded-3xl shadow-2xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-cyan-400 flex items-center justify-center text-black font-black text-xl mx-auto shadow-lg shadow-cyan-400/20">
            H
          </div>
          <h2 className="text-3xl font-black">الأسئلة الشائعة والمساعدة (FAQ)</h2>
          <p className="text-xs {colors.textMuted}">إليك كل ما تحتاج لمعرفته حول الأمان وقواعد الإعلانات الجبرية ونظام الكوينات الموجه.</p>
        </div>

        <div className="space-y-4 pt-4">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="{colors.background} border {colors.border}/80 rounded-2xl overflow-hidden transition-all text-right"
              >
                <button 
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-right font-bold text-sm focus:outline-none hover:{colors.surface}/60 transition-all"
                >
                  <span className={`transform transition-transform {colors.primary} ${isOpen ? 'rotate-180' : ''}`}>▼</span>
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <span className="bg-cyan-500/10 {colors.primary} border border-cyan-500/20 text-[9px] px-2.5 py-1 rounded-full font-bold">
                      {item.category}
                    </span>
                    <span className="text-white text-base font-black">{item.question}</span>
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm {colors.textSecondary} leading-relaxed border-t {colors.border}/60">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="pt-6 border-t {colors.border} text-center flex justify-between text-xs {colors.textMuted}">
          <a href="/contact" className="{colors.primary} hover:underline">📩 تواصل مع مهندسي الدعم المباشر</a>
          <a href="/" className="{colors.primary} hover:underline">← العودة للرئيسية</a>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
