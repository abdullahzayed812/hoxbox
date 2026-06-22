import React, { useState } from 'react';

interface User {
  id: string;
  username: string;
  role: string;
  coins: number;
  deviceFingerprint: string;
  status: 'ACTIVE' | 'BANNED';
}

interface RolesPrivilegesMatrixProps {
  users: User[];
  onRoleChange: (userId: string, targetRole: string) => void;
}

export const RolesPrivilegesMatrix: React.FC<RolesPrivilegesMatrixProps> = ({
  users,
  onRoleChange
}) => {
  const [rolePermissions, setRolePermissions] = useState<Record<string, string[]>>({
    'admin': ['ACCESS_AUDIT', 'MINT_COINS', 'BAN_DEVICE', 'BANNER_MANAGE', 'AD_POLICY_SET'],
    'user': ['PLAY_EPISODE', 'CLAIM_AD_REWARD', 'SWITCH_VIEW_MODE']
  });

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div>
        <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          🔑 مصفوفة الأدوار والصلاحيات العنقودية (Roles & Privileges Matrix)
        </h3>
        <p className="text-xs text-slate-400 mt-1">تعديل رتب الإشراف في النظام وتعيين الصلاحيات المتاحة والمغلقة لكل فئة مستخدم.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* User Roles management list */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-slate-300 border-b border-slate-800 pb-2">👥 قائمة رتب الحسابات الفعالة</h4>
          
          <div className="space-y-3">
            {users.map(u => (
              <div key={u.id} className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex justify-between items-center text-xs">
                <div>
                  <button 
                    onClick={() => onRoleChange(u.id, u.role === 'admin' ? 'user' : 'admin')}
                    className="px-3.5 py-1.5 bg-cyan-400 hover:bg-cyan-500 text-black font-extrabold text-[10px] rounded-lg transition-colors"
                  >
                    {u.role === 'admin' ? 'عزل إلى رتبة مستخدم' : 'ترقية إلى رتبة مدير'}
                  </button>
                </div>

                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-850 flex items-center justify-center font-bold text-cyan-400 font-mono">
                    {u.username.substring(0, 1)}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-100">{u.username}</h5>
                    <span className="text-[10px] text-slate-500 font-mono">دورك الحالي: {u.role.toUpperCase()} • {u.deviceFingerprint}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Permissions specifications */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <h4 className="text-xs font-black text-cyan-400 border-b border-slate-800 pb-2">🔑 الهيكل التفصيلي للرتب الإشرافية</h4>
          
          <div className="space-y-4">
            {Object.entries(rolePermissions).map(([role, list]) => (
              <div key={role} className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2">
                <span className="font-bold text-xs text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                  فئة: {role.toUpperCase()}
                </span>
                <div className="flex flex-wrap gap-1">
                  {list.map(perm => (
                    <span key={perm} className="text-[9px] font-mono bg-slate-900 border border-slate-800 text-slate-400 rounded-md px-1.5 py-0.5">
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
