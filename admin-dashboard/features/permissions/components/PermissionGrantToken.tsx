import React, { useState } from 'react';

export const PermissionGrantToken: React.FC = () => {
  const [tokenName, setTokenName] = useState('');
  const [scopes, setScopes] = useState<string[]>([]);
  const [generated, setGenerated] = useState('');

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenName) return;
    const randomHex = Array.from({ length: 4 }).map(() => Math.floor(Math.random() * 65536).toString(16).padStart(4, '0')).join('-');
    setGenerated(`hoxbox_live_token_0x_${randomHex}`);
  };

  const availableScopes = ['ANALYTICS_READ', 'DRAMA_WRITE', 'COINS_ADJUST', 'AUDIT_DOWNLOAD', 'DEVICE_BAN_WRITE'];

  const toggleScope = (scope: string) => {
    setScopes(prev => prev.includes(scope) ? prev.filter(s => s !== scope) : [...prev, scope]);
  };

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          🔑 توليد وفحص مفاتيح الوصول الرقمية (API Tokens Generator)
        </h3>
        <p className="text-xs text-slate-400 mt-1">توليد أكواد وتوكيلات وصول خارجية مشفرة ومقيدة بصلاحيات دقيقة للربط من منصات ثنائية.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Token creation form */}
        <form onSubmit={handleGenerate} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-cyan-400 border-b border-slate-800 pb-2">🔑 ترخيص مفتاح وصول جديد</h4>
          
          <div className="space-y-3.5">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">رمز وتسمية التوكيل</label>
              <input 
                type="text"
                value={tokenName}
                onChange={e => setTokenName(e.target.value)}
                placeholder="مثال: hoxbox-analyst-external..."
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-xl text-xs text-right text-slate-100"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-slate-400 mb-1">الصلاحيات الملحقة (Scopes)</label>
              <div className="flex flex-wrap gap-1">
                {availableScopes.map(sc => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => toggleScope(sc)}
                    className={`px-2 py-1 text-[9px] font-mono rounded ${scopes.includes(sc) ? 'bg-cyan-400 text-black font-bold' : 'bg-slate-950 text-slate-500 border border-slate-800'}`}
                  >
                    {sc}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-2.5 bg-cyan-400 text-black hover:bg-cyan-500 font-extrabold text-xs rounded-xl"
          >
            توليد كود التوكيل المشفر
          </button>
        </form>

        {/* Results / generated box */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-black text-slate-300 border-b border-slate-800 pb-2">🔑 التخويل والمفاتيح المصدرة</h4>
            
            {generated ? (
              <div className="mt-4 space-y-3">
                <span className="text-[10px] text-slate-400 font-extrabold">مفتاح بروتوكول Bearer API Token:</span>
                <div className="w-full bg-slate-950 font-mono text-[10px] text-green-400 p-3.5 rounded-xl border border-slate-800 break-all select-all">
                  {generated}
                </div>
                <div className="text-[10px] text-yellow-500 font-bold">
                  ⚠️ ينتهي مفعول هذا التوكيل تلقائياً في حالة تصفيره من المشرف العام.
                </div>
              </div>
            ) : (
              <div className="mt-8 text-center text-xs text-slate-500 font-bold border border-dashed border-slate-800 rounded-xl p-8">
                قم بملء حقول الترخيص باليسار وتوليد التوكيل لرؤية الهيكل المشفر هنا.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
