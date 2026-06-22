// HOXBOX Support Center & Incidents Ticket Page
// Location: /frontend-web/src/pages/support.tsx

import React, { useState } from 'react';

export const SupportCenterPage: React.FC = () => {
  const { colors } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errorType, setErrorType] = useState('DEVICE_LINK');
  const [description, setDescription] = useState('');
  const [incidentCode, setIncidentCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && description) {
      const generatedCode = `INC-${Math.floor(Math.random() * 90000) + 10000}-${Date.now().toString().slice(-4)}`;
      setIncidentCode(generatedCode);
    }
  };

  return (
    <div className="min-h-screen {colors.background} text-white font-sans flex flex-col py-16 px-6">
      <div className="max-w-2xl mx-auto w-full space-y-8 {colors.surface} border {colors.border} p-8 rounded-3xl shadow-2xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-cyan-400 flex items-center justify-center text-black font-black text-xl mx-auto shadow-lg shadow-cyan-400/20">
            H
          </div>
          <h2 className="text-3xl font-black">مركز الدعم وبلاغات الحظر</h2>
          <p className="text-xs {colors.textMuted}">تحقق من حالة الخادم الفورية أو أرسل بلاغ تظلم مهندس الأمان.</p>
        </div>

        {/* Real-time Status Indicators */}
        <div className="{colors.background} border {colors.border} p-4 rounded-2xl grid grid-cols-3 gap-4 text-center">
          <div>
            <span className="block text-[10px] {colors.textMuted} uppercase font-black mb-1">مركز التحكم</span>
            <p className="text-xs text-green-400 font-bold">● نشط ومستقر</p>
          </div>
          <div>
            <span className="block text-[10px] {colors.textMuted} uppercase font-black mb-1">خوادم JWT</span>
            <p className="text-xs text-green-400 font-bold">● تعمل بكفاءة</p>
          </div>
          <div>
            <span className="block text-[10px] {colors.textMuted} uppercase font-black mb-1">خادم الإعلانات</span>
            <p className="text-xs text-green-400 font-bold">● مستقر بالكامل</p>
          </div>
        </div>

        {incidentCode ? (
          <div className="bg-cyan-500/10 border border-cyan-500/20 {colors.primary} p-6 rounded-2xl text-center space-y-3">
            <h3 className="font-extrabold text-sm">✅ تم إنشاء طلب التظلم والـ Incident بنجاح</h3>
            <p className="text-[11px] {colors.textSecondary}">
              يرجى الاحتفاظ برمز الحادثة لمراجعته مع مهندس العمليات:
            </p>
            <p className="{colors.background} px-4 py-2 rounded-xl inline-block text-white font-mono text-sm tracking-widest border {colors.border}">
              {incidentCode}
            </p>
            <p className="text-[10px] {colors.textMuted} block pt-1">
              سيقوم خبير الأمن بمقارنة السلاسل والمكافآت ببصمة جهازك لإسقاط الحظر مؤقتاً إذا تم التأكد من نزاهة الجلسة.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 text-right">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold {colors.textMuted} mb-1.5">الاسم الكامل</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: طارق الأسد"
                  className="w-full {colors.background} border {colors.border}/80 px-4 py-3 rounded-xl focus:border-cyan-400 focus:outline-none text-xs text-right text-white"
                  required 
                />
              </div>
              <div>
                <label className="block text-xs font-bold {colors.textMuted} mb-1.5">البريد الإلكتروني للرد</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full {colors.background} border {colors.border}/80 px-4 py-3 rounded-xl focus:border-cyan-400 focus:outline-none text-xs font-mono text-left text-white"
                  required 
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold {colors.textMuted} mb-1.5">تصنيف المشكلة</label>
              <select 
                value={errorType}
                onChange={(e) => setErrorType(e.target.value)}
                className="w-full {colors.background} border {colors.border}/80 px-4 py-3 rounded-xl focus:border-cyan-400 focus:outline-none text-xs text-right text-white"
              >
                <option value="DEVICE_LINK">قضايا ربط وتوثيق بصمة الجهاز (Device Binding mismatch)</option>
                <option value="COIN_FAILED">فشل في تسجيل رصيد الكوينات الممنوحة عن الإعلانات</option>
                <option value="IP_BLOCK">حظر عشوائي بسبب برمجيات جدار حماية (IP Blacklist)</option>
                <option value="OTHER">أخرى / استفسارات قانونية شريكة</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold {colors.textMuted} mb-1.5">التفاصيل والخطوات التكرارية للمشكلة (بصمة الجهاز إذا توفرت)</label>
              <textarea 
                rows={3}
                placeholder="صف مشكلتك هنا بوضوح لتسهيل التحقق..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full {colors.background} border {colors.border}/80 px-4 py-3 rounded-xl focus:border-cyan-400 focus:outline-none text-xs text-right leading-relaxed text-white"
                required 
              />
            </div>

            <button type="submit" className="w-full py-3 bg-cyan-400 hover:bg-cyan-500 active:scale-95 text-black font-extrabold text-xs rounded-xl transition-all shadow-md shadow-cyan-400/10">
              إرسال تذكرة الفحص وحالة البلاغ
            </button>
          </form>
        )}

        <div className="pt-4 border-t {colors.border} text-center flex justify-between text-xs {colors.textMuted}">
          <a href="/faq" className="{colors.primary} hover:underline">❓ مراجعة دليل المساعدة والاستفسارات</a>
          <a href="/" className="{colors.primary} hover:underline">← العودة للرئيسية</a>
        </div>
      </div>
    </div>
  );
};

export default SupportCenterPage;
