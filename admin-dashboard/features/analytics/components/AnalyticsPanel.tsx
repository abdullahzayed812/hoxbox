import React, { useState } from 'react';

export const AnalyticsPanel: React.FC = () => {
  const [retentionPeriod, setRetentionPeriod] = useState<'D7' | 'D30' | 'D90'>('D30');
  
  const weeklyData = [
    { label: 'الأسبوع ١', userRetention: '100%', watchTime: '45m', bounce: '12%' },
    { label: 'الأسبوع ٢', userRetention: '84.2%', watchTime: '41m', bounce: '14%' },
    { label: 'الأسبوع ٣', userRetention: '79.0%', watchTime: '38m', bounce: '15%' },
    { label: 'الأسبوع ٤', userRetention: '73.5%', watchTime: '35m', bounce: '18%' }
  ];

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          📊 تحليلات الاستخدام والمشاهدة المتطورة (Analytics Suite)
        </h3>
        <p className="text-xs text-slate-400 mt-1">مركز ذكاء المنصة لمراقبة الاحتفاظ بالمستخدمين، فترات المشاهدة ومعدلات التململ الجغرافي.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Geographic & Device breakdown */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-slate-300 border-b border-slate-800 pb-2 uppercase tracking-wider">📍 التوزيع الجغرافي النشط</h4>
          <div className="space-y-3">
            {[
              { country: 'المملكة العربية السعودية', percentage: '68%', users: '12,400', signal: 'bg-cyan-400' },
              { country: 'الإمارات العربية المتحدة', percentage: '18%', users: '3,280', signal: 'bg-emerald-400' },
              { country: 'الكويت وباقي الخليج', percentage: '14%', users: '2,540', signal: 'bg-purple-400' }
            ].map(item => (
              <div key={item.country} className="text-xs space-y-1.5">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-mono text-slate-400">{item.users} ({item.percentage})</span>
                  <span className="text-slate-200 font-bold">{item.country}</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div className={`${item.signal} h-full rounded-full`} style={{ width: item.percentage }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Retention / Cohort Grid */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <div className="flex space-x-1.5 space-x-reverse">
              {(['D7', 'D30', 'D90'] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setRetentionPeriod(p)}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded ${retentionPeriod === p ? 'bg-cyan-400 text-black' : 'bg-slate-950 text-slate-400 hover:bg-slate-800'}`}
                >
                  {p}
                </button>
              ))}
            </div>
            <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider">📈 معدل الاحتفاظ بالمشاهد الفوري (Cohort Decay)</h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="text-slate-500 font-bold border-b border-slate-800">
                  <th className="pb-2">المجموعة الزمنية</th>
                  <th className="pb-2">نسبة البقاء</th>
                  <th className="pb-2">متوسط المشاهدة اليومي</th>
                  <th className="pb-2">معدل الخروج المفاجئ (Drop-Off)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {weeklyData.map(row => (
                  <tr key={row.label}>
                    <td className="py-2.5 font-bold text-slate-200">{row.label}</td>
                    <td className="py-2.5 font-mono text-cyan-400 font-bold">{row.userRetention}</td>
                    <td className="py-2.5 font-mono text-slate-300">{row.watchTime}</td>
                    <td className="py-2.5 font-mono text-rose-500 font-bold">{row.bounce}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Heatmap simulator */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3">
        <h4 className="text-xs font-black text-slate-300">🔥 كثافة نشاط المستخدمين على مدار الأسبوع (Live Interactive Heatmap)</h4>
        <div className="grid grid-cols-24 gap-1">
          {Array.from({ length: 7 }).map((_, rIdx) => {
            const dayNames = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
            return (
              <div key={rIdx} className="flex items-center space-x-1.5 space-x-reverse">
                <span className="text-[9px] text-slate-500 w-10 text-left font-bold">{dayNames[rIdx]}</span>
                <div className="flex-1 grid grid-cols-12 gap-1">
                  {Array.from({ length: 12 }).map((_, cIdx) => {
                    // Random temperature colors
                    const levels = ['bg-slate-950', 'bg-cyan-950/40', 'bg-cyan-900/60', 'bg-cyan-600/80', 'bg-cyan-400', 'bg-teal-400'];
                    const chosenLevel = levels[Math.floor(Math.random() * levels.length)];
                    return (
                      <div 
                        key={cIdx} 
                        className={`h-4 rounded-sm ${chosenLevel} transition-all hover:scale-125 border border-slate-800/20`}
                        title={`Hour ${cIdx * 2}: Activity Level`}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-end space-x-3 space-x-reverse text-[9px] text-slate-500 font-bold border-t border-slate-800/40 pt-2">
          <span>خامل جداً 🟦</span>
          <span>●</span>
          <span>متوسط النشاط 🩵</span>
          <span>●</span>
          <span>ذروة الاتصال ⚡</span>
        </div>
      </div>
    </div>
  );
};
