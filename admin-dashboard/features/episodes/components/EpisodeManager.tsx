import React, { useState } from 'react';
import { EpisodeDTO, DramaDTO } from '../../../../shared/api_contracts';

interface EpisodeManagerProps {
  dramas: (DramaDTO & { episodes: EpisodeDTO[] })[];
  selectedDramaId: number | null;
  onCreateEpisode: (dramaId: number, name: { title: string; videoUrl: string; durationSeconds: number; isLocked: boolean }) => void;
  onDeleteEpisode: (dramaId: number, episodeId: number) => void;
}

export const EpisodeManager: React.FC<EpisodeManagerProps> = ({
  dramas,
  selectedDramaId,
  onCreateEpisode,
  onDeleteEpisode
}) => {
  const [title, setTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [durationSeconds, setDurationSeconds] = useState(120);
  const [isLocked, setIsLocked] = useState(true);

  const selectedDrama = dramas.find(d => d.id === selectedDramaId);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDramaId || !title || !videoUrl) return;
    onCreateEpisode(selectedDramaId, { title, videoUrl, durationSeconds, isLocked });
    setTitle('');
    setVideoUrl('');
  };

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          🎞️ إدارة فصول وحلقات المحتوى (Episode Manager Control)
        </h3>
        <p className="text-xs text-slate-400 mt-1">شحن مسار الحلقات، ضبط قيود المشاهدة (Locked) وإحالة الفيديوهات إلى صيغ البث الفعال.</p>
      </div>

      {selectedDrama ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Add episode form */}
          <form onSubmit={handleCreate} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
            <h4 className="text-xs font-black text-cyan-400 border-b border-slate-800 pb-2">🎞️ إلحاق حلقة للمسلسل: {selectedDrama.title}</h4>
            
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1">اسم/عنوان الحلقة الفرعي</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="مثال: المواجهة الحاسمة خلف كواليس العقد..."
                  className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-right"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1">رابط المقطع / الفيديو (HLS/MP4 API Feed)</label>
                <input 
                  type="url" 
                  value={videoUrl}
                  onChange={e => setVideoUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1">المدة (بالثواني)</label>
                  <input 
                    type="number" 
                    value={durationSeconds}
                    onChange={e => setDurationSeconds(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left"
                  />
                </div>
                <div className="flex items-center justify-center pt-5">
                  <label className="flex items-center space-x-1.5 space-x-reverse cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={isLocked}
                      onChange={e => setIsLocked(e.target.checked)}
                      className="rounded bg-slate-950 border-slate-800 text-cyan-400 focus:ring-0"
                    />
                    <span className="text-[10px] font-bold text-slate-300">مغلقة بقفل (إعلاني)</span>
                  </label>
                </div>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-2.5 bg-cyan-400 text-black hover:bg-cyan-500 font-extrabold text-xs rounded-xl"
            >
              نشر الحلقة وبدء البث المباشر
            </button>
          </form>

          {/* Episode List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex justify-between items-center bg-slate-950/20">
              <span className="text-[10px] text-slate-400 font-mono">مسلسل ID: {selectedDrama.id}</span>
              <h4 className="text-xs font-black text-slate-300">🎞️ الحلقات المرفوعة حالياً ({selectedDrama.episodes.length} حلقة)</h4>
            </div>

            <div className="space-y-2.5">
              {selectedDrama.episodes.length === 0 ? (
                <div className="text-center py-12 text-slate-500 border border-dashed border-slate-800 rounded-2xl text-xs font-bold">
                  لا توجد حلقات مدرجة لهذا المسلسل حالياً. استخدم النموذج المالي لرفع أول حلقة.
                </div>
              ) : (
                selectedDrama.episodes.map(ep => (
                  <div key={ep.id} className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl flex justify-between items-center text-xs text-right hover:border-slate-700 transition-colors">
                    <button 
                      onClick={() => onDeleteEpisode(selectedDrama.id, ep.id!)}
                      className="px-2.5 py-1 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20 text-[9px] font-bold rounded"
                    >
                      حذف الحلقة
                    </button>
                    <div>
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <span className="w-5 h-5 rounded bg-slate-950 flex items-center justify-center text-[10px] font-mono font-bold text-cyan-400">
                          {ep.episodeIndex}
                        </span>
                        <p className="font-bold text-slate-200">{ep.title}</p>
                      </div>
                      <div className="flex space-x-3 space-x-reverse text-[9px] text-slate-500 mt-1.5 mr-7">
                        <span>المدة: {ep.durationSeconds} ثانية</span>
                        <span>•</span>
                        <span>رابط البث: <span className="font-mono text-[8px] text-slate-600">{ep.videoUrl.substring(0, 45)}...</span></span>
                        <span>•</span>
                        {ep.isLocked ? (
                          <span className="text-amber-500 font-bold">🔒 مقفلة (يتطلب إعلان)</span>
                        ) : (
                          <span className="text-green-500 font-bold">● مفتوحة مجاناً</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      ) : (
        <div className="min-h-72 border border-dashed border-slate-800 bg-slate-900/30 rounded-2xl flex flex-col justify-center items-center text-center p-8 text-slate-500 font-bold text-xs">
          <span>🎞️ الرجاء تصفية واختيار أحد المسلسلات من تبويب "مسلسلات" أولاً لإلحاق أو إدارة الحلقات الخاصة به.</span>
        </div>
      )}
    </div>
  );
};
