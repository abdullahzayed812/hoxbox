import React, { useState } from 'react';

export const AdNetworksConfig: React.FC = () => {
  const [skipTimer, setSkipTimer] = useState<number>(30);
  const [maxAdPerDay, setMaxAdPerDay] = useState<number>(20);
  const [admobId, setAdmobId] = useState('ca-app-pub-3940256099942544/1033173712');
  const [applovinZone, setApplovinZone] = useState('max-zone-f8a410');

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('تم تعميم سياسة الإعلانات الإجبارية القسرية على خوادم الاتصال بنجاح.');
  };

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          📢 سياسة الإعلانات الإجبارية وشبكات التسييل (Forced Ads System)
        </h3>
        <p className="text-xs text-slate-400 mt-1">المصدر الوحيد لتبرير تكلفة تشغيل المنصة: إعلانات إجبارية قسرية في الحلقات المتقدمة.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Ad policy parameters control */}
        <form onSubmit={onSave} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-cyan-400 border-b border-slate-800 pb-2">🎯 ثوابت نظام الإعلانات الإجبارية (Forced Ads Rules)</h4>
          
          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">الحد اليوم الأقصى للإعلانات للمستخدم الواحد (Max 20)</label>
              <input 
                type="number"
                value={maxAdPerDay}
                onChange={e => setMaxAdPerDay(Math.min(20, Number(e.target.value)))}
                max={20}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left"
              />
              <span className="text-[9px] text-yellow-500 block mt-1">● تم تقييد الحد الأقصى للمشاهدات اليومية بـ 20 إعلان حماية للتسييل والشبكات</span>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">عداد التخطي المغلق للفيديو الإجباري (ثانية)</label>
              <input 
                type="number"
                value={skipTimer}
                disabled
                className="w-full bg-slate-950/50 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left text-slate-500"
              />
              <span className="text-[9px] text-red-400 block mt-1">🔒 مغلق بقوة القانون: 30 ثانية بدون إمكانية التخطي للحلقة 4 فما فوق</span>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">رابط المعرف الإعلاني AdMob App Placement</label>
              <input 
                type="text"
                value={admobId}
                onChange={e => setAdmobId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left font-mono"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">معالج الحوسبة AppLovin MAX Zone Parameter</label>
              <input 
                type="text"
                value={applovinZone}
                onChange={e => setApplovinZone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left font-mono"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-2.5 bg-cyan-400 text-black hover:bg-cyan-500 font-extrabold text-xs rounded-xl"
          >
            حفظ وإرسال سياسة الإعلانات
          </button>
        </form>

        {/* Forced Ads Architecture visual display */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-rose-400 border-b border-slate-800 pb-2">🛡️ هيكلية نظام الإعلانات وحظر الدفع (Ad-Only Doctrine)</h4>

          <div className="space-y-3">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-xs">
              <span className="font-bold text-green-400">الحلقات ١ و ٢ و ٣: مجانية وخالية من الإعلانات</span>
              <p className="text-[11px] text-slate-500 mt-1">توفير تجربة تشويق أولية خالية من المتاعب لترقية التفاعل ومعدلات التبادل.</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-xs">
              <span className="font-bold text-yellow-500">من الحلقة ٤ فما فوق: إعلان فيديو إجباري ٣٠ ثانية</span>
              <p className="text-[11px] text-slate-500 mt-1">تعطيل زر التخطي (Skip) بشكل كامل للـ 30 ثانية الأولى. يظهر زر "استمرار" تلقائياً بعد الفراغ من الإعلان.</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-rose-500/10 text-xs">
              <span className="font-bold text-rose-400">لا وجود لأنظمة النقود، الاشتراكات أو البطاقات المالية</span>
              <p className="text-[11px] text-slate-500 mt-1">HOXBOX تضمن مجانية كاملة 100% للمشاهد مقابل استهلاك الإعلانات فقط.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
