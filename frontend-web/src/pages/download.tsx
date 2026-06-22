// HOXBOX Client App Downloads Catalog
// Location: /frontend-web/src/pages/download.tsx

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const DownloadCenter: React.FC = () => {
  const { colors } = useTheme();
  return (
    <div className="min-h-screen {colors.background} text-white font-sans flex flex-col py-16 px-6">
      <div className="max-w-4xl mx-auto space-y-12 w-full">
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-cyan-400 flex items-center justify-center font-black text-black text-2xl mx-auto shadow-lg shadow-cyan-400/20">
            H
          </div>
          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            مركز تحميل حزم التطبيق الرسمية
          </h1>
          <p className="text-sm {colors.textMuted} max-w-lg mx-auto">
            احصل على أحدث نسخة مستقرة ومأمنة بالكامل من تطبيق HOXBOX لمشاهدة مسلسلاتك الرأسية المفضلة.
          </p>
        </div>

        {/* Operating Systems grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Android download */}
          <div className="{colors.surface} border {colors.border} p-8 rounded-3xl space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                Android Package
              </span>
              <h3 className="text-xl font-black">تحميل نسخة الملف الحزمى الـ APK</h3>
              <p className="text-xs {colors.textMuted} leading-relaxed">
                ملف حماية مستقل ومناسب لجميع الهواتف برابط تنزيل مباشر سريع. متكامل تماماً مع فلاتر حماية الأجهزة لمنع التلاعب بالأعطال الإعلانية.
              </p>
              <ul className="text-xs text-slate-500 space-y-1">
                <li>• الإصدار: v4.8.1 (مستقر)</li>
                <li>• الحجم الكلى: ٤٢.٥ ميجابايت</li>
                <li>• يتطلب: Android 8.0 فما فوق</li>
              </ul>
            </div>
            <button className="w-full py-3 bg-cyan-400 hover:bg-cyan-500 text-black font-extrabold text-xs rounded-xl transition-all shadow-lg shadow-cyan-400/10">
              تحميل ملف الـ APK الأصيل فوراً
            </button>
          </div>

          {/* iOS download */}
          <div className="{colors.surface} border {colors.border} p-8 rounded-3xl space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                iOS Platform (SwiftUI)
              </span>
              <h3 className="text-xl font-black">تحميل نسخة الـ IPA لـ iPhone</h3>
              <p className="text-xs {colors.textMuted} leading-relaxed">
                نسخة مخصصة بالكامل مخرجة بلغة Swift مع تكامل مذهل وواجهة لمس ذكية وتحديث تلقائى للتبديل والواجهات الملونة.
              </p>
              <ul className="text-xs text-slate-500 space-y-1">
                <li>• الإصدار: v1.0.2 (التسجيل الأول)</li>
                <li>• الحجم الكلى: ٣٥.٨ ميجابايت</li>
                <li>• يتطلب: iOS 15.0 فما فوق</li>
              </ul>
            </div>
            <button className="w-full py-3 bg-cyan-400 hover:bg-cyan-500 text-black font-extrabold text-xs rounded-xl transition-all shadow-lg shadow-cyan-400/10">
              تحميل نسخة الـ TestFlight / IPA
            </button>
          </div>
        </div>

        <div className="pt-6 border-t {colors.border} text-center">
          <a href="/" className="text-xs {colors.primary} hover:underline">← العودة للصفحة الرئيسية للمنصة</a>
        </div>
      </div>
    </div>
  );
};
export default DownloadCenter;
