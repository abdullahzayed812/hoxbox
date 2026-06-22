import React, { useState } from 'react';
import { DramaDTO, EpisodeDTO } from '../../../../shared/api_contracts';

interface DramasProductionCenterProps {
  dramas: (DramaDTO & { episodes: EpisodeDTO[] })[];
  selectedDramaId: number | null;
  onSelectDrama: (id: number | null) => void;
  onCreateDrama: (drama: { title: string; coverUrl: string; description: string; category: 'دراما' | 'رومانسي' | 'أكشن' | 'كوميدي' }) => void;
  onDeleteDrama: (id: number) => void;
}

export const DramasProductionCenter: React.FC<DramasProductionCenterProps> = ({
  dramas,
  selectedDramaId,
  onSelectDrama,
  onCreateDrama,
  onDeleteDrama
}) => {
  const [title, setTitle] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'دراما' | 'رومانسي' | 'أكشن' | 'كوميدي'>('دراما');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    onCreateDrama({ title, coverUrl, description, category });
    setTitle('');
    setCoverUrl('');
    setDescription('');
  };

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          🎬 ورشة الإنتاج وإصدار المسلسلات (Dramas Workshop)
        </h3>
        <p className="text-xs text-slate-400 mt-1">تعديل ملفات التعريف للمسلسلات، تحديث الملصقات الترويجية وتصنيف التبويبات الفنية.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Creation Form */}
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-cyan-400 border-b border-slate-800 pb-2">🎬 ابتكار وإصدار مسلسل جديد</h4>
          
          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">اسم الرواية / المسلسل التلفزيوني</label>
              <input 
                type="text" 
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="مثال: الميراث الأخير المتبقي..."
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-right"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">رابط ملصق الإعلان (Poster Ratio 3:4)</label>
              <input 
                type="url" 
                value={coverUrl}
                onChange={e => setCoverUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">ملخص القصة السينمائية (Synopsis)</label>
              <textarea 
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="..."
                rows={3}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs text-right"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">التصنيف الفني الرئيسي</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-slate-400"
              >
                <option value="دراما">دراما تراجيدية</option>
                <option value="رومانسي">رومانسية عاطفية</option>
                <option value="أكشن">أكشن ومطاردات</option>
                <option value="كوميدي">كوميديا ساخرة</option>
              </select>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-2.5 bg-cyan-400 text-black hover:bg-cyan-500 font-extrabold text-xs rounded-xl"
          >
            نشر السلسلة بالواجهة
          </button>
        </form>

        {/* Existing Dramas Lists */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex justify-between items-center bg-slate-950/20">
            <span className="text-[10px] text-slate-500 font-bold">الإنتاج الكلي: {dramas.length} عمل فني</span>
            <h4 className="text-xs font-black text-slate-300">🍿 قائمة الأعمال الفنية الفعالة</h4>
          </div>

          <div className="space-y-3">
            {dramas.map(dName => (
              <div 
                key={dName.id}
                onClick={() => onSelectDrama(dName.id)}
                className={`bg-slate-900 border p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between cursor-pointer transition-all ${selectedDramaId === dName.id ? 'border-cyan-400 shadow-cyan-400/5' : 'border-slate-800 hover:border-slate-700'}`}
              >
                <div className="flex gap-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onDeleteDrama(dName.id); }}
                    className="px-2.5 py-1.5 bg-rose-500/10 text-rose-400 hover:bg-rose-500/25 border border-rose-500/20 text-[9px] font-black rounded-lg"
                  >
                    حذف كلي
                  </button>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <div>
                    <h5 className="font-extrabold text-xs text-slate-100">{dName.title}</h5>
                    <p className="text-[10px] text-slate-500 mt-1 line-clamp-1 max-w-sm">{dName.description}</p>
                    <div className="flex space-x-3 space-x-reverse text-[9px] text-cyan-400 font-bold mt-2">
                      <span className="bg-cyan-500/10 px-2 py-0.5 rounded">{dName.category}</span>
                      <span>•</span>
                      <span className="text-slate-400 font-mono">{dName.episodes.length} حلقة مدرجة</span>
                      <span>•</span>
                      <span className="text-slate-400 font-mono">شوهد {dName.viewsCount.toLocaleString()} مرة</span>
                    </div>
                  </div>
                  <img src={dName.coverUrl} alt={dName.title} className="w-14 h-20 object-cover rounded-xl border border-slate-800" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
