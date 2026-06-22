import React, { useState } from 'react';

interface UserIntelProfile {
  id: string;
  username: string;
  email: string;
  role: string;
  walletCoins: number;
  themeMode: string;
  deviceFingerprint: string;
  createdAt: string;
  ipHistory: string[];
  locations: string[];
  watchHistory: { dramaTitle: string; episodeCount: number; lastWatched: string }[];
  earnedCoins: number;
  spentCoins: number;
  episodesUnlocked: string[];
  riskScore: number;
  riskLevel: 'SECURE' | 'ELEVATED' | 'CRITICAL';
}

interface UserIntelDossierProps {
  users: UserIntelProfile[];
  selectedUser: UserIntelProfile | null;
  onSelectUser: (user: UserIntelProfile | null) => void;
  onModifyBalance: (userId: string, amount: number, type: 'CREDIT' | 'DEBIT', reason: string) => void;
}

export const UserIntelDossier: React.FC<UserIntelDossierProps> = ({ 
  users, 
  selectedUser, 
  onSelectUser, 
  onModifyBalance 
}) => {
  const [search, setSearch] = useState('');
  const [adjustAmount, setAdjustAmount] = useState(1000);
  const [adjustType, setAdjustType] = useState<'CREDIT' | 'DEBIT'>('CREDIT');
  const [reason, setReason] = useState('شحن يدوي معتمد');

  const filtered = users.filter(u => 
    u.username.toLowerCase().includes(search.toLowerCase()) || 
    u.id.includes(search)
  );

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          👤 استخبارات وبصمات الأعضاء (User Dossier 360)
        </h3>
        <p className="text-xs text-slate-400 mt-1">تفتيش سلوكي، كشف الحسابات المتعددة ومعدلات تزييف المشاهدة والأجهزة.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* User Search & Mini lists */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <input 
            type="text" 
            placeholder="البحث بالاسم أو رمز البصمة..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded-xl text-xs text-slate-100"
          />

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filtered.map(u => (
              <div 
                key={u.id}
                onClick={() => onSelectUser(u)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${selectedUser?.id === u.id ? 'bg-cyan-500/10 border-cyan-400' : 'bg-slate-950/60 border-slate-800/40 hover:bg-slate-800'}`}
              >
                <div>
                  <p className="font-extrabold text-xs text-slate-200">{u.username}</p>
                  <span className="text-[10px] text-slate-500 font-mono">{u.id}</span>
                </div>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${u.riskLevel === 'CRITICAL' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-green-500/10 text-green-400 border-green-500/20'}`}>
                  RISK: {u.riskLevel}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected User 360 View */}
        <div className="lg:col-span-2">
          {selectedUser ? (
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6">
              
              {/* Header Profile Info */}
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h4 className="text-base font-black text-slate-100">{selectedUser.username}</h4>
                  <p className="text-xs text-slate-500 font-mono mt-1">{selectedUser.email} • ID: {selectedUser.id}</p>
                </div>
                <div className="text-left font-mono">
                  <span className="text-[10px] text-slate-500 block">DEVICE FINGERPRINT</span>
                  <span className="text-xs text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-bold block">{selectedUser.deviceFingerprint}</span>
                </div>
              </div>

              {/* Stats matrix */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/60">
                  <span className="text-[9px] text-slate-400 font-bold block">رصيد المحفظة النشط</span>
                  <p className="text-lg font-black text-cyan-400 mt-1 font-mono">{selectedUser.walletCoins} 🪙</p>
                  <div className="text-[10px] text-slate-500 mt-2">
                    <div>مكتسب: {selectedUser.earnedCoins} | مصرف: {selectedUser.spentCoins}</div>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/60">
                  <span className="text-[9px] text-slate-400 font-bold block">مجموع الحلقات المفتوحة</span>
                  <p className="text-lg font-black text-amber-500 mt-1 font-mono">{selectedUser.episodesUnlocked.length} حلقة</p>
                  <span className="text-[10px] text-slate-500 block mt-2">عبر مكافأة الإعلانات فقط</span>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/60">
                  <span className="text-[9px] text-slate-400 font-bold block">مدى تقييم الخطورة (Fraud Score)</span>
                  <div className="flex justify-between items-center mt-1">
                    <span className="font-mono font-bold text-red-400 text-lg">{selectedUser.riskScore}%</span>
                    <span className="text-[9px] bg-red-500/10 text-red-400 px-2 py-0.5 rounded border border-red-500/20">{selectedUser.riskLevel}</span>
                  </div>
                </div>
              </div>

              {/* IP Ledger history */}
              <div className="space-y-3">
                <h5 className="text-xs font-black text-slate-300">🗺️ سجل العناوين الجغرافية المستخدمة (Forensic Location History)</h5>
                <div className="space-y-2">
                  {selectedUser.ipHistory.map((ip, i) => (
                    <div key={ip} className="flex justify-between items-center bg-slate-950/70 py-2 px-3.5 rounded-lg border border-slate-800 text-xs">
                      <span className="font-mono text-cyan-400">{ip}</span>
                      <span className="text-slate-400">{selectedUser.locations[i] || 'الشرق الأوسط'}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Manual adjust panel */}
              <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800 space-y-4">
                <h5 className="text-xs font-black text-cyan-400">🪙 التحكم الإداري في عملات المحفظة</h5>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[9px] text-slate-400 mb-1">المبلغ المطلوب</label>
                    <input 
                      type="number"
                      value={adjustAmount}
                      onChange={e => setAdjustAmount(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-850 px-2.5 py-1.5 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-slate-400 mb-1">العملية</label>
                    <select
                      value={adjustType}
                      onChange={e => setAdjustType(e.target.value as any)}
                      className="w-full bg-slate-900 border border-slate-850 px-2.5 py-1.5 rounded-lg text-xs text-slate-300"
                    >
                      <option value="CREDIT">شحن رصيد (+) </option>
                      <option value="DEBIT">خصم رصيد (-)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] text-slate-400 mb-1">السبب الموثق</label>
                    <input 
                      type="text"
                      value={reason}
                      onChange={e => setReason(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-850 px-2.5 py-1.5 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <button 
                  onClick={() => onModifyBalance(selectedUser.id, adjustAmount, adjustType, reason)}
                  className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-black text-xs rounded-lg active:scale-95 transition-transform"
                >
                  حفظ وتوثق التعديل المالي بسجل الإدارة
                </button>
              </div>

            </div>
          ) : (
            <div className="h-full min-h-96 flex flex-col items-center justify-center bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl text-slate-500 font-bold text-xs p-8 text-center">
              <span>👤 الرجاء تصفية واختيار حساب عضو من يسار اللوحة لرؤية سجله الاستخباراتي وفحص أجهزته.</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
