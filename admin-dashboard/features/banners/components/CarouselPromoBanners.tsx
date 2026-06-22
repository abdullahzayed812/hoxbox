import React, { useState } from 'react';

interface BannerAd {
  id: string;
  title: string;
  imageUrl: string;
  order: number;
  durationMs: number;
  sponsored: boolean;
  status: 'ACTIVE' | 'DRAFT';
}

interface CarouselPromoBannersProps {
  banners: BannerAd[];
  onCreateBanner: (banner: { title: string; imageUrl: string; durationMs: number; sponsored: boolean }) => void;
  onDeleteBanner: (id: string) => void;
}

export const CarouselPromoBanners: React.FC<CarouselPromoBannersProps> = ({ 
  banners, 
  onCreateBanner, 
  onDeleteBanner 
}) => {
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [durationMs, setDurationMs] = useState(5000);
  const [sponsored, setSponsored] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !imageUrl) return;
    onCreateBanner({ title, imageUrl, durationMs, sponsored });
    setTitle('');
    setImageUrl('');
  };

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          🖼️ لافتات وإعلانات الواجهة الدوارة (Carousel Promo Banners)
        </h3>
        <p className="text-xs text-slate-400 mt-1">إضافة صور دعائية منسقة تظهر في تطبيق الجوال وإلحاقها بوصلات تشعبية تفاعلية.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Banner Addition Form */}
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-cyan-400 border-b border-slate-800 pb-2">🖼️ لافتة ترويجية للمسلسل الشريك</h4>
          
          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">اسم الحملة الترويجية / العنوان</label>
              <input 
                type="text" 
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="مثال: إطلاق مسلسل ربيع الخيانة المثير..."
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-right"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">رابط صورة اللافتة (أبعاد 16:9)</label>
              <input 
                type="url" 
                value={imageUrl}
                onChange={e => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left font-mono"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1">مدة العرض (ميلي ثانية)</label>
                <input 
                  type="number" 
                  value={durationMs}
                  onChange={e => setDurationMs(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left"
                />
              </div>
              <div className="flex items-center justify-center pt-5">
                <label className="flex items-center space-x-1.5 space-x-reverse cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={sponsored}
                    onChange={e => setSponsored(e.target.checked)}
                    className="rounded bg-slate-950 border-slate-800 text-cyan-400 focus:ring-0"
                  />
                  <span className="text-[10px] font-bold text-slate-300">ممول (Sponsored)</span>
                </label>
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-2.5 bg-cyan-400 text-black hover:bg-cyan-500 font-extrabold text-xs rounded-xl"
          >
            إضافة اللافتة وبثها للجوال والويب
          </button>
        </form>

        {/* Existing Promo Banners Grid */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex justify-between items-center bg-slate-950/20">
            <span className="text-[10px] text-slate-500 font-bold">العدد الإجمالي النشط: {banners.length} لافتة</span>
            <h4 className="text-xs font-black text-slate-300">🖼️ الدوارات النشطة حالياً</h4>
          </div>

          <div className="space-y-3">
            {banners.map(b => (
              <div key={b.id} className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
                <button 
                  onClick={() => onDeleteBanner(b.id)}
                  className="px-3 py-1.5 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/30 text-[10px] font-black rounded-lg"
                >
                  حذف البانر
                </button>
                <div className="flex items-center gap-4 text-right">
                  <div>
                    <h5 className="font-extrabold text-xs text-slate-100">{b.title}</h5>
                    <div className="flex space-x-2 space-x-reverse text-[9px] text-slate-500 mt-1">
                      <span>الترتيب: {b.order}</span>
                      <span>•</span>
                      <span>المدة: {b.durationMs}ms</span>
                      {b.sponsored && <span className="text-yellow-400 font-black">● ممول</span>}
                    </div>
                  </div>
                  <img src={b.imageUrl} alt={b.title} className="w-24 h-14 object-cover rounded-xl border border-slate-800" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
