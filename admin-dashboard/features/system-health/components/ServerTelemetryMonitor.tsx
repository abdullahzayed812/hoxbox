import React from 'react';

interface ServerTelemetryMonitorProps {
  metrics: {
    cpu: number;
    ram: number;
    latency: number;
    onlinePlayers: number;
    countToday: number;
  };
}

export const ServerTelemetryMonitor: React.FC<ServerTelemetryMonitorProps> = ({ metrics }) => {
  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          💻 مركز الصحة ولقطات الأداء الرقمي (Servers Telemetry Monitor)
        </h3>
        <p className="text-xs text-slate-400 mt-1">مراقبة حوسبة المعالجات المضيفة وحالة الاتصال بقواعد البيانات واستجابات بوابات الدفع.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4.5 rounded-xl text-xs space-y-1">
          <span className="text-slate-500 font-bold block">استهلاك المعالج (CPU load)</span>
          <div className="flex justify-between items-center mt-1.5 font-mono">
            <span className="text-cyan-400 font-black text-xl">{metrics.cpu}%</span>
            <span className={`text-[9px] font-bold ${metrics.cpu > 75 ? 'text-red-400 animate-pulse' : 'text-green-400'}`}>
              {metrics.cpu > 75 ? '● OVERLOAD' : '● NOMINAL'}
            </span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden mt-2">
            <div className="bg-cyan-400 h-full rounded-full transition-all duration-300" style={{ width: `${metrics.cpu}%` }} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4.5 rounded-xl text-xs space-y-1">
          <span className="text-slate-500 font-bold block">استهلاك الذاكرة (RAM load)</span>
          <div className="flex justify-between items-center mt-1.5 font-mono">
            <span className="text-cyan-400 font-black text-xl">{metrics.ram}%</span>
            <span className="text-green-400 text-[9px] font-bold">● NOMINAL</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden mt-2">
            <div className="bg-cyan-400 h-full rounded-full transition-all duration-300" style={{ width: `${metrics.ram}%` }} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4.5 rounded-xl text-xs space-y-1">
          <span className="text-slate-500 font-bold block">زمن استجابة الشبكة (Latency)</span>
          <div className="flex justify-between items-center mt-1.5 font-mono">
            <span className="text-cyan-400 font-black text-xl">{metrics.latency}ms</span>
            <span className="text-[9px] text-green-400 font-bold">● FAST API</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden mt-2">
            <div className="bg-cyan-400 h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, (metrics.latency / 250) * 100)}%` }} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4.5 rounded-xl text-xs space-y-1">
          <span className="text-slate-500 font-bold block">المشاهدون المتصلون الآن</span>
          <p className="text-cyan-400 font-black text-xl mt-1 font-mono">{metrics.onlinePlayers} <span className="text-slate-500 text-[10px]">مستخدم</span></p>
          <span className="text-[9px] text-slate-500 font-bold block mt-1">● معدلات ربط نشطة بالخادم</span>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
        <h4 className="text-xs font-black text-slate-300 border-b border-slate-800 pb-2">📂 حالة قنوات الربط وقواعد البيانات (Connection Pool Logs)</h4>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 flex justify-between items-center">
            <span className="text-green-400 font-bold font-mono">YES (14/25)</span>
            <span className="text-slate-400">اتصالات PostgreSQL Pool</span>
          </div>
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 flex justify-between items-center">
            <span className="text-green-400 font-bold font-mono">ACTIVE (100%)</span>
            <span className="text-slate-400">بوابة دفع كوين بيلنجز API</span>
          </div>
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 flex justify-between items-center">
            <span className="text-green-400 font-bold font-mono">NOMINAL</span>
            <span className="text-slate-400">حارس أمان AdMob Server Intersect</span>
          </div>
        </div>
      </div>
    </div>
  );
};
