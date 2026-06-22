// HOXBOX Data & Account Deletion Policy
// Location: /frontend-web/src/pages/deletion.tsx

import React, { useState } from 'react';

export const DataDeletionPage: React.FC = () => {
  const { colors } = useTheme();
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
          <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">بيانات المستخدم</span>
          <h1 className="text-4xl font-black">سياسة حذف البيانات والحساب</h1>
          <p className="{colors.textMuted}">آخر تحديث: يونيو 2025</p>
        </div>

        <div className="space-y-6 {colors.textSecondary} leading-relaxed">
          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">١. حقك في حذف البيانات</h2>
            <p>وفقًا لسياسة الخصوصية الخاصة بنا ولوائح حماية البيانات المعمول بها، يحق لك طلب حذف حسابك وجميع بياناتك المرتبطة به في أي وقت.</p>
          </section>

          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">٢. ما يتم حذفه</h2>
            <ul className="space-y-2 {colors.textMuted} text-sm list-disc list-inside">
              <li>بيانات الملف الشخصي (الاسم، البريد الإلكتروني، الصورة)</li>
              <li>سجل المشاهدة والتفضيلات</li>
              <li>رصيد الكوينز والمعاملات</li>
              <li>بصمة الجهاز المرتبطة بالحساب</li>
              <li>جميع البيانات الشخصية المخزنة في قواعد بياناتنا</li>
            </ul>
          </section>

          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-3">
            <h2 className="text-xl font-black text-white">٣. ما قد يُحتفظ به</h2>
            <p className="{colors.textMuted} text-sm">قد نحتفظ ببعض البيانات المجهولة الهوية للأغراض القانونية والإحصائية لمدة لا تتجاوز 90 يومًا بعد الحذف، وفقًا للمتطلبات القانونية المعمول بها.</p>
          </section>

          <section className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-4">
            <h2 className="text-xl font-black text-white">٤. طلب حذف الحساب</h2>
            <p className="text-sm {colors.textMuted}">يمكنك حذف حسابك مباشرة من إعدادات التطبيق، أو عبر النموذج التالي:</p>

            {submitted ? (
              <div className="bg-green-500/10 border border-green-500/30 p-6 rounded-xl text-center space-y-2">
                <div className="text-3xl">✅</div>
                <p className="font-black text-green-400">تم استلام طلبك</p>
                <p className="text-sm {colors.textMuted}">سيتم معالجة طلب الحذف خلال 30 يوم عمل. ستتلقى تأكيدًا على بريدك الإلكتروني.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold {colors.textSecondary} mb-1.5">البريد الإلكتروني المرتبط بالحساب</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    placeholder="example@email.com"
                    className="w-full {colors.background} border {colors.border} text-slate-100 px-4 py-3 rounded-xl text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold {colors.textSecondary} mb-1.5">سبب الحذف (اختياري)</label>
                  <select
                    value={reason}
                    onChange={e => setReason(e.target.value)}
                    className="w-full {colors.background} border {colors.border} text-slate-100 px-4 py-3 rounded-xl text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                  >
                    <option value="">اختر السبب...</option>
                    <option value="privacy">مخاوف الخصوصية</option>
                    <option value="not-using">لا أستخدم التطبيق بعد الآن</option>
                    <option value="switch">التحول لمنصة أخرى</option>
                    <option value="other">سبب آخر</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-rose-500 hover:bg-rose-600 text-white font-extrabold rounded-xl text-sm transition-colors"
                >
                  تقديم طلب حذف الحساب
                </button>
                <p className="text-xs text-slate-500 text-center">هذا الإجراء لا يمكن التراجع عنه. سيتم حذف جميع بياناتك نهائيًا.</p>
              </form>
            )}
          </section>
        </div>
      </main>

      <footer className="border-t {colors.border} py-8 text-center text-slate-500 text-xs">
        <p>© 2025 HOXBOX. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
};
