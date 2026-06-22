import React, { useState } from 'react';

export const AntiFraudGuard: React.FC = () => {
  const [vpnBlock, setVpnBlock] = useState(true);
  const [emulatorBlock, setEmulatorBlock] = useState(true);
  const [adTries, setAdTries] = useState(4);
  const [fraudScore, setFraudScore] = useState(80);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('تم تعميم وتحديث سياسات الحراسة الأمنية وأنظمة مكافحة غسيل الكوينز بنجاح!');
  };

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">
          🛡️ جدار مكافحة الاحتيال وتزييف الهويات الرقمية (Anti-Fraud Cyber Guard)
        </h3>
        <p className="text-xs text-slate-400 mt-1">المحرك السلوكي المسؤول عن كشف الروبوتات ومزارع الهواتف الوهمية وإفشال التلاعب بمصادقة الجلسات.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Fraud Policy Controls Panel */}
        <form onSubmit={handleSave} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-red-400 border-b border-slate-800 pb-2">🛡️ إعدادات جدار أمان الجلسات والأجهزة</h4>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-850">
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={vpnBlock}
                  onChange={e => setVpnBlock(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-slate-300 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-400" />
              </label>
              <div className="text-right text-xs">
                <span className="font-bold text-slate-200 block">حظر اتصالات VPN / الوكلاء المجهولين</span>
                <span className="text-[10px] text-slate-500">حظر جلب المشاهدات من خوادم مجهولة الهوية الجغرافية.</span>
              </div>
            </div>

            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-850">
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={emulatorBlock}
                  onChange={e => setEmulatorBlock(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-slate-300 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-400" />
              </label>
              <div className="text-right text-xs">
                <span className="font-bold text-slate-200 block">حظر المحاكيات والأنظمة المعدلة (Emulators Block)</span>
                <span className="text-[10px] text-slate-500">منع تشغيل المحاكيات وبرامج تهكير استدعاء الروابط تلقائياً.</span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">الحد الأقصى لمحاولات الإعلانات بالدقيقة (Ad-Velocity Flag)</label>
              <input 
                type="number"
                value={adTries}
                onChange={e => setAdTries(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">مؤشر عتبة التنبيه للاحتيال (Risk score alarm threshold %)</label>
              <input 
                type="number"
                value={fraudScore}
                onChange={e => setFraudScore(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-2.5 bg-rose-500 text-white hover:bg-rose-600 font-extrabold text-xs rounded-xl"
          >
            حفظ سياسة مكافحة الاحتيال وتطبيقها فورا
          </button>
        </form>

        {/* Intelligence Alert System */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-slate-300 border-b border-slate-800 pb-2">🚨 إنذارات الفحص العاجل للبصمات (Threat Intelligence Feed)</h4>
          
          <div className="space-y-2.5 text-xs text-slate-300">
            {[
              { id: 'WARN-40129', desc: 'استدعاء إعلان فائق السرعة من نفس المعرف الرقمي FP_CCF11094', type: 'مزرعة أجهزة', time: 'منذ دقيقة', severity: 'CRITICAL' },
              { id: 'WARN-40130', desc: 'محاولة تفعيل محاكي أندرويد لـ BlueStacks على حساب جديد', type: 'محاكي وهندسة', time: 'منذ ساعة', severity: 'ELEVATED' }
            ].map(w => (
              <div key={w.id} className="bg-slate-950 p-3 rounded-xl border border-slate-850/60 flex justify-between items-center">
                <span className={`text-[9px] px-2 py-0.5 rounded border ${w.severity === 'CRITICAL' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/10'}`}>
                  {w.severity}
                </span>
                <div className="text-right">
                  <span className="font-mono text-[10px] text-slate-500 font-bold block">{w.id} • {w.type}</span>
                  <p className="font-bold text-[11px] text-slate-200 mt-0.5">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
