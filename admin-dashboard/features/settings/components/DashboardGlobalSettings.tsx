import React from 'react';

type ThemeType = 'NEON_CYAN' | 'CYBER_GOLD' | 'OBSIDIAN_PURPLE' | 'CRIMSON_SHIELD' | 'LIGHT_MODE';

interface DashboardGlobalSettingsProps {
  currentTheme: ThemeType;
  onChangeTheme: (theme: ThemeType) => void;
}

export const DashboardGlobalSettings: React.FC<DashboardGlobalSettingsProps> = ({
  currentTheme,
  onChangeTheme
}) => {
  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          ⚙️ إعدادات الإدارة والتنسيق الجمالي (Dashboard Settings)
        </h3>
        <p className="text-xs text-slate-400 mt-1">تعديل المظاهر الرسومية المتقدمة لغرفة التحكم وربط المودات بالهوية الرسومية الكامنة.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Theme customization Selector */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-cyan-400 border-b border-slate-800 pb-2">🎨 المظهر الرسومي (Dynamic Skin Selector)</h4>
          
          <div className="space-y-2.5">
            {[
              { id: 'NEON_CYAN', label: 'Neon Cyan (المستقبلي الافتراضي)', desc: 'ألوان داكنة مدعومة بطبقة سيان متوهجة للشباب المعاصر' },
              { id: 'CYBER_GOLD', label: 'Cyber Gold (الفاخر بريميم)', desc: 'مظهر معدني ذهبي يوحي بالفخامة وحاملي النجوم' },
              { id: 'OBSIDIAN_PURPLE', label: 'Obsidian Purple (الأرجوان الباستيل)', desc: 'غسق الكوزموس مع لمسات ورد الباستيل لغموض ساحر' },
              { id: 'CRIMSON_SHIELD', label: 'Crimson Shield (جدار الحماية الفدائي)', desc: 'أحمر نافر يعزز معايير المراقبة واصطياد الثغرات' },
              { id: 'LIGHT_MODE', label: 'Light Quartz (الوضع النهاري)', desc: 'مساحات مريحة خالية من التوهج لراحة العين بالنهار' }
            ].map(thm => (
              <div 
                key={thm.id}
                onClick={() => onChangeTheme(thm.id as any)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer text-xs flex justify-between items-center ${currentTheme === thm.id ? 'bg-cyan-400 text-black border-cyan-400' : 'bg-slate-950/60 text-slate-300 border-slate-850 hover:bg-slate-850'}`}
              >
                <div className="text-left font-mono font-bold text-[10px]">
                  {currentTheme === thm.id ? 'ACTIVE' : ''}
                </div>
                <div className="text-right space-y-0.5">
                  <p className="font-bold">{thm.label}</p>
                  <p className={`text-[10px] ${currentTheme === thm.id ? 'text-black/80 font-medium' : 'text-slate-500'}`}>{thm.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global settings docs */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-black text-slate-300 border-b border-slate-800 pb-2">⚙️ إشعارات التحكم وسياسة التطابق الرسومي</h4>
            <div className="mt-4 text-xs text-slate-300 leading-relaxed space-y-3">
              <p>تتم مزامنة أي تغيير في تصميم بوابة التحكم مع **معايير الهوية الموحدة للمجموعة** (Shared Design System) لضمان عدم ظهور تفاوت لوني بين الموقع وتطبيقات الجوال مع مرور الوقت.</p>
              <p className="text-[11px] text-slate-500">تم حظر تعديل الأنماط الهندسية أو تغيير أوزان الخطوط بالكامل لامتثال أمان العلامة ومكافحة الانحراف البصري.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
