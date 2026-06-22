// HOXBOX Contact Us Page
// Location: /frontend-web/src/pages/contact.tsx

import React, { useState } from 'react';

export const ContactUs: React.FC = () => {
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && message) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen {colors.background} text-white font-sans flex flex-col py-16 px-6">
      <div className="max-w-xl mx-auto w-full space-y-8 {colors.surface} border {colors.border} p-8 rounded-3xl shadow-2xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-cyan-400 flex items-center justify-center text-black font-black text-xl mx-auto shadow-lg shadow-cyan-400/20">
            H
          </div>
          <h2 className="text-2xl font-black">الدعم الفني والاتصال المؤسسي</h2>
          <p className="text-xs {colors.textMuted}">فريق HOXBOX متاح للإجابة على استفسارات الأمان وقضايا الحظر.</p>
        </div>

        {submitted ? (
          <div className="bg-cyan-500/10 border border-cyan-500/20 {colors.primary} p-6 rounded-2xl text-center font-bold text-sm space-y-2">
            <p>✅ تم إرسال رسالتك وقضيتك بنجاح!</p>
            <p className="text-xs {colors.textMuted}">سيقوم مهندس الأمن بالمراجعة والرد على بريدك الإلكتروني خلال ٢٤ ساعة.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 text-right">
            <div>
              <label className="block text-xs font-bold {colors.textMuted} mb-2">عنوان البريد الإلكتروني</label>
              <input 
                type="email" 
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full {colors.background} border {colors.border}/80 px-4 py-3 rounded-xl focus:border-cyan-400 focus:outline-none text-sm font-mono text-left"
                required 
              />
            </div>
            <div>
              <label className="block text-xs font-bold {colors.textMuted} mb-2">تفاصيل الطلب أو القضية المطروحة</label>
              <textarea 
                rows={4}
                placeholder="اكتب رسالتك بالتفصيل هنا..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full {colors.background} border {colors.border}/80 px-4 py-3 rounded-xl focus:border-cyan-400 focus:outline-none text-sm text-right leading-relaxed"
                required 
              />
            </div>
            <button type="submit" className="w-full py-3 bg-cyan-400 hover:bg-cyan-500 active:scale-95 text-black font-extrabold text-sm rounded-xl transition-all shadow-md shadow-cyan-400/10">
              إرسال الطلب لغرفة التحكم
            </button>
          </form>
        )}

        <div className="pt-4 border-t {colors.border} text-center">
          <a href="/" className="text-xs {colors.primary} hover:underline">← العودة للصفحة الرئيسية</a>
        </div>
      </div>
    </div>
  );
};
export default ContactUs;
