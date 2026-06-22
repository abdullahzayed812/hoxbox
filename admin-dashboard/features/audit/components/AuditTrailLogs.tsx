import React, { useState } from 'react';

interface AuditLog {
  id: string;
  adminId: string;
  action: string;
  details: string;
  timestamp: string;
}

interface AuditTrailLogsProps {
  logs: AuditLog[];
}

export const AuditTrailLogs: React.FC<AuditTrailLogsProps> = ({ logs }) => {
  const [filterAction, setFilterAction] = useState<string>('ALL');

  const availableActions = ['ALL', 'ROLE_UPDATE', 'DEVICE_BAN', 'DEVICE_UNBAN', 'COINS_ADJUST', 'BANNER_CREATE', 'BANNER_DELETE', 'AD_POLICY_CHANGE'];
  const filtered = logs.filter(l => filterAction === 'ALL' || l.action === filterAction);

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          📜 سجل المراجعة والتصرفات الإدارية (Audit logs Trace)
        </h3>
        <p className="text-xs text-slate-400 mt-1">سجل تراكمي آمن مشفر يحمي مسار تصرفات المشرفين لتفادي الإفراط بالتخويل والكوينات اليدوية.</p>
      </div>

      <div className="flex items-center space-x-2 space-x-reverse text-xs">
        <span className="text-slate-400 font-bold">فلترة حسب العملية:</span>
        <div className="flex flex-wrap gap-1.5">
          {availableActions.map(act => (
            <button
              key={act}
              onClick={() => setFilterAction(act)}
              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all ${filterAction === act ? 'bg-cyan-400 text-black border-cyan-400' : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'}`}
            >
              {act}
            </button>
          ))}
        </div>
      </div>

      {/* Main logs display list */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="bg-slate-950 text-slate-500 font-bold border-b border-slate-800">
              <th className="p-4">رقم السجل</th>
              <th className="p-4">الهوية الإدارية</th>
              <th className="p-4">النوع الهيكلي</th>
              <th className="p-4">الملخص التفصيلي للمراجعة</th>
              <th className="p-4 text-left">التاريخ والدقائق</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 font-mono">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-500 font-bold text-xs font-sans">
                  لا توجد إجراءات مسجلة مطابقة للفلاتر حالياً.
                </td>
              </tr>
            ) : (
              filtered.map(log => (
                <tr key={log.id} className="hover:bg-slate-850/20 transition-all font-mono text-[11px] text-slate-300">
                  <td className="p-4 text-cyan-400 font-bold">{log.id}</td>
                  <td className="p-4 text-slate-200">{log.adminId}</td>
                  <td className="p-4">
                    <span className="bg-slate-950 border border-slate-800 px-2.5 py-1 rounded text-[9px] font-black text-slate-400">
                      {log.action}
                    </span>
                  </td>
                  <td className="p-4 font-sans text-slate-300 text-xs">{log.details}</td>
                  <td className="p-4 text-left text-slate-500 font-mono text-[10px]">{log.timestamp}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
