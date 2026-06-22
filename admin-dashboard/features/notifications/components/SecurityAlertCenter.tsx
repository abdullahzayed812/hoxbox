import React, { useState } from 'react';

export const SecurityAlertCenter: React.FC = () => {
  const [channels, setChannels] = useState({
    pushNotifications: true,
    emailAlerts: true,
    telegramSecBot: false
  });

  const alerts = [
    { id: 'AL-109', title: 'تحديث سياسة إعلانات خادم التطبيق', user: 'admin', date: 'منذ ١٢ دقيقة' },
    { id: 'AL-108', title: 'حظر بصمة جهاز وهواتف usr-104 لوجود ممارسات مكررة', user: 'system', date: 'منذ ٢ ساعة' }
  ];

  const handleToggle = (channel: keyof typeof channels) => {
    setChannels(prev => ({ ...prev, [channel]: !prev[channel] }));
  };

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          🔔 مركز الإخطارات وتنبيهات الأمان (Security Alert Center)
        </h3>
        <p className="text-xs text-slate-400 mt-1">ضبط تنبيهات النظام وبث الإشعارات العاجلة لجوال المشرفين لمراقبة التهديدات الفورية.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Toggle channels */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-slate-300 border-b border-slate-800 pb-2">🔔 تفعيل قنوات الإرسال الموثقة</h4>
          
          <div className="space-y-4">
            {[
              { id: 'pushNotifications', label: 'إشعارات الـ Push المباشرة بجهاز الجوال', desc: 'إرسال التنبيهات إلى هاتف المشرف حال حدوث عمليات مشبوهة.' },
              { id: 'emailAlerts', label: 'تقارير البريد الرقمية اليومية للعمليات المالي', desc: 'تزويد البريد بسجلات التدقيق الأمني بشكل تجميعي.' },
              { id: 'telegramSecBot', label: 'ربط البوت الفوري لتيليجرام (Telegram SecBot)', desc: 'إشعار فوري بحالة الخادم وجدار الحماية.' }
            ].map(channel => (
              <div key={channel.id} className="flex justify-between items-center bg-slate-950 p-3.5 rounded-xl border border-slate-850/65">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={channels[channel.id as keyof typeof channels]}
                    onChange={() => handleToggle(channel.id as any)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-cyan-400 after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-slate-300 after:rounded-full after:h-4 after:w-4 after:transition-all" />
                </label>
                <div className="text-right text-xs">
                  <span className="font-bold text-slate-200 block">{channel.label}</span>
                  <p className="text-[10px] text-slate-500 mt-0.5">{channel.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Historic Alerts */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
          <h4 className="text-xs font-black text-rose-400 border-b border-slate-800 pb-2">🔔 تنبيهات النظام الحرعة (Security Alerts Feed)</h4>
          <div className="space-y-2.5 text-xs text-slate-300">
            {alerts.map(al => (
              <div key={al.id} className="bg-slate-950 p-3 rounded-xl border border-slate-850 flex justify-between items-center text-right">
                <span className="font-mono text-[10px] text-slate-500 font-bold">{al.date}</span>
                <div>
                  <span className="font-mono text-[9px] text-cyan-400 font-bold bg-cyan-950/40 border border-cyan-900 px-1 py-0.5 rounded">
                    {al.id} • {al.user.toUpperCase()}
                  </span>
                  <p className="font-bold text-[11px] text-slate-200 mt-1">{al.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
