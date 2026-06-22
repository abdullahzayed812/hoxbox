// HOXBOX Independent Enterprise Administrative Command Console
// Location: /frontend-web/src/pages/dashboard.tsx

import React, { useState } from 'react';

interface AuditLog {
  id: string;
  adminId: string;
  action: string;
  details: string;
  timestamp: string;
}

interface User {
  id: string;
  username: string;
  role: string;
  coins: number;
  deviceFingerprint: string;
  status: 'ACTIVE' | 'BANNED';
}

interface Banner {
  id: number;
  title: string;
  mediaUrl: string;
  actionUrl: string;
}

export const AdminDashboard: React.FC = () => {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'ROLES' | 'ADS' | 'BANNERS' | 'AUDIT'>('OVERVIEW');
  
  // Real-time Database stubs & states
  const [users, setUsers] = useState<User[]>([
    { id: 'usr-412', username: 'طارق الأسد', role: 'admin', coins: 15400, deviceFingerprint: 'FP-91a7-44bc', status: 'ACTIVE' },
    { id: 'usr-892', username: 'أحمد غانم', role: 'user', coins: 4900, deviceFingerprint: 'FP-22fb-88dd', status: 'ACTIVE' },
    { id: 'usr-104', username: 'خالد منير', role: 'user', coins: 0, deviceFingerprint: 'FP-75cc-31aa', status: 'BANNED' },
  ]);

  const [banners, setBanners] = useState<Banner[]>([
    { id: 1, title: 'خصومات الشركاء', mediaUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e', actionUrl: '/partners' },
    { id: 2, title: 'إنتاج خريف ٢٠٢٦ للحلقات التفاعلية', mediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe', actionUrl: '/autumn-prod' },
  ]);

  const [adPolicy, setAdPolicy] = useState({
    freeEpisodesCount: 3,
    forcedAdDurationSeconds: 30,
    dailyMaxAdsPerUser: 20,
    adRewardCoins: 150,
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    { id: 'log-1', adminId: 'admin-super', action: 'ROLE_UPDATE', details: 'Promoted user usr-412 to admin', timestamp: '2026-06-03 22:15:30' },
    { id: 'log-2', adminId: 'admin-super', action: 'DEVICE_BAN', details: 'Banned hardware signature FP-75cc-31aa for ad loop exploit', timestamp: '2026-06-03 21:04:15' },
    { id: 'log-3', adminId: 'admin-412', action: 'COINS_ADJUST', details: 'Credited 500 coins to usr-892 (Manual Adjustment)', timestamp: '2026-06-03 19:40:02' },
  ]);

  const [newBanner, setNewBanner] = useState({ title: '', mediaUrl: '', actionUrl: '' });
  const [selectedUserForRole, setSelectedUserForRole] = useState<string | null>(null);

  // Revenue parameters
  const cpmRate = 8.50; // CPM Standard
  const totalAdsServed = 412000;
  const estimatedRevenue = (totalAdsServed * (cpmRate / 1000));

  // Role adjustment function
  const handleRoleChange = (userId: string, newRole: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      adminId: 'admin-super',
      action: 'ROLE_UPDATE',
      details: `Changed role of user ${userId} to ${newRole}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // BAN/UNBAN Fingerprint
  const toggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'ACTIVE' ? 'BANNED' : 'ACTIVE';
        const newLog: AuditLog = {
          id: `log-${Date.now()}`,
          adminId: 'admin-super',
          action: nextStatus === 'BANNED' ? 'DEVICE_BAN' : 'DEVICE_UNBAN',
          details: `${nextStatus === 'BANNED' ? 'Banned' : 'Unbanned'} device fingerprint: ${u.deviceFingerprint}`,
          timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        };
        setAuditLogs(l => [newLog, ...l]);
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  // Add Dynamic Banner
  const addBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (newBanner.title && newBanner.mediaUrl) {
      const bannerItem: Banner = {
        id: Date.now(),
        title: newBanner.title,
        mediaUrl: newBanner.mediaUrl,
        actionUrl: newBanner.actionUrl,
      };
      setBanners(prev => [...prev, bannerItem]);
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        adminId: 'admin-super',
        action: 'BANNER_CREATE',
        details: `Created new promo banner: "${newBanner.title}"`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      };
      setAuditLogs(l => [newLog, ...l]);
      setNewBanner({ title: '', mediaUrl: '', actionUrl: '' });
    }
  };

  // Delete Banner
  const deleteBanner = (id: number) => {
    setBanners(prev => prev.filter(b => b.id !== id));
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      adminId: 'admin-super',
      action: 'BANNER_DELETE',
      details: `Deleted promo banner ID ${id}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
    };
    setAuditLogs(l => [newLog, ...l]);
  };

  // Update Ads parameters
  const updateAdSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      adminId: 'admin-super',
      action: 'AD_POLICY_CHANGE',
      details: `Dynamic Ads policy configured: Max=${adPolicy.dailyMaxAdsPerUser} | SkipSeconds=${adPolicy.forcedAdDurationSeconds}s`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
    };
    setAuditLogs(l => [newLog, ...l]);
    alert('تم حفظ إعدادات خادم الإعلانات وتحديث سياسة الأمان بنجاح!');
  };

  return (
    <div className="min-h-screen {colors.background} text-white font-sans flex flex-col lg:flex-row selection:bg-cyan-500 selection:text-black">
      {/* Sidebar Command Control Panel */}
      <aside className="w-full lg:w-80 {colors.surface} border-b lg:border-b-0 lg:border-l {colors.border} p-6 flex flex-col justify-between">
        <div className="space-y-8">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-10 h-10 rounded-xl bg-cyan-400 flex items-center justify-center text-black font-black text-xl shadow-lg shadow-cyan-400/20">
              H
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                HOXBOX Enterprise
              </h2>
              <span className="text-[9px] {colors.textMuted} block tracking-widest uppercase font-black">Admin Service Command</span>
            </div>
          </div>

          <nav className="space-y-2 text-right">
            <button 
              onClick={() => setActiveTab('OVERVIEW')} 
              className={`w-full px-4 py-3 rounded-xl flex items-center justify-between text-xs font-black transition-all ${activeTab === 'OVERVIEW' ? 'bg-cyan-400 text-black' : 'hover:{colors.surface} {colors.textSecondary}'}`}
            >
              📊 لوحة التحكم والإيرادات
            </button>
            <button 
              onClick={() => setActiveTab('ROLES')} 
              className={`w-full px-4 py-3 rounded-xl flex items-center justify-between text-xs font-black transition-all ${activeTab === 'ROLES' ? 'bg-cyan-400 text-black' : 'hover:{colors.surface} {colors.textSecondary}'}`}
            >
              🔑 الصلاحيات والأدوار (Roles Matrix)
            </button>
            <button 
              onClick={() => setActiveTab('ADS')} 
              className={`w-full px-4 py-3 rounded-xl flex items-center justify-between text-xs font-black transition-all ${activeTab === 'ADS' ? 'bg-cyan-400 text-black' : 'hover:{colors.surface} {colors.textSecondary}'}`}
            >
              📢 إدارة الإعلانات وحظر البصمات
            </button>
            <button 
              onClick={() => setActiveTab('BANNERS')} 
              className={`w-full px-4 py-3 rounded-xl flex items-center justify-between text-xs font-black transition-all ${activeTab === 'BANNERS' ? 'bg-cyan-400 text-black' : 'hover:{colors.surface} {colors.textSecondary}'}`}
            >
              🖼️ إدارة اللافتات والترويج (Banners)
            </button>
            <button 
              onClick={() => setActiveTab('AUDIT')} 
              className={`w-full px-4 py-3 rounded-xl flex items-center justify-between text-xs font-black transition-all ${activeTab === 'AUDIT' ? 'bg-cyan-400 text-black' : 'hover:{colors.surface} {colors.textSecondary}'}`}
            >
              📜 سجلات الفحص والتدقيق (Audit Logs)
            </button>
          </nav>
        </div>

        <div className="pt-6 border-t {colors.border}/80 mt-8 text-center text-[10px] text-slate-500">
          <p>بوابة تحكم مشفرة ومؤمنة بالكامل</p>
          <a href="/" className="{colors.primary} hover:underline block mt-1">← مغادرة لوحة التحكم</a>
        </div>
      </aside>

      {/* Main Board View Box */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto space-y-8">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'OVERVIEW' && (
          <div className="space-y-8 text-right">
            <div>
              <h1 className="text-3xl font-black">تحليلات الأداء والإيرادات الإجمالية</h1>
              <p className="text-xs {colors.textMuted} mt-1">نظرة شاملة على عوائد CPM والمستويات التفاعلية للمحافظ.</p>
            </div>

            {/* Metrics Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-2">
                <span className="text-[10px] {colors.textMuted} block font-black uppercase">عائدات الإعلانات التقديرية</span>
                <p className="text-2xl font-black {colors.primary}">${estimatedRevenue.toLocaleString()} USD</p>
                <p className="text-[9px] text-green-400">● عائد ديناميكي CPM</p>
              </div>
              <div className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-2">
                <span className="text-[10px] {colors.textMuted} block font-black uppercase">معدل الإعلانات المعروضة</span>
                <p className="text-2xl font-black text-white">{totalAdsServed.toLocaleString()}</p>
                <p className="text-[9px] text-slate-500">مشاهدة حرة وغير مخفضة</p>
              </div>
              <div className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-2">
                <span className="text-[10px] {colors.textMuted} block font-black uppercase">معدل التكملة للمسلسلات</span>
                <p className="text-2xl font-black text-white">83.5%</p>
                <p className="text-[9px] text-green-400">تجاوز شرط الـ 80% أمان</p>
              </div>
              <div className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-2">
                <span className="text-[10px] {colors.textMuted} block font-black uppercase">معدل الـ CPM المعتمد</span>
                <p className="text-2xl font-black text-white">${cpmRate.toFixed(2)}</p>
                <p className="text-[9px] text-slate-500">لكل 1,000 ظهور ممول</p>
              </div>
            </div>

            {/* Financial Revenue Graphics Simulator */}
            <div className="{colors.surface} border {colors.border} p-6 rounded-2xl">
              <h3 className="font-extrabold text-sm mb-4">📈 إحصائيات الإيرادات والحملات اليومية (يونيو ٢٠٢٦)</h3>
              <div className="h-48 flex items-end gap-3 pt-6 border-b {colors.border} px-2">
                {[45, 65, 50, 75, 90, 80, 110].map((val, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[9px] {colors.primary} font-mono">${(val * 10).toLocaleString()}</span>
                    <div className="w-full bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-lg shadow-lg shadow-cyan-400/10" style={{ height: `${val}%` }} />
                    <span className="text-[9px] text-slate-500">03/{idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ROLES & PERMISSIONS TAB */}
        {activeTab === 'ROLES' && (
          <div className="space-y-8 text-right">
            <div>
              <h1 className="text-3xl font-black">مصفوفة الصلاحيات والأدوار (Roles Center)</h1>
              <p className="text-xs {colors.textMuted} mt-1">تعديل صلاحيات الجلسات بشكل تناظري فوري وحماية مناصب المدراء.</p>
            </div>

            {/* Role Manager list */}
            <div className="{colors.surface} border {colors.border} rounded-2xl overflow-hidden">
              <div className="grid grid-cols-4 gap-4 p-4 {colors.background} text-xs font-bold border-b {colors.border}">
                <div>الاسم الهيكلي</div>
                <div>البروتوكول المرخص</div>
                <div>بصمة الجهاز</div>
                <div className="text-left">تعديل رتبة الصلاحية</div>
              </div>
              
              <div className="divide-y divide-slate-800/60">
                {users.map(u => (
                  <div key={u.id} className="grid grid-cols-4 gap-4 p-4 text-xs items-center">
                    <div className="font-bold text-white flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${u.role === 'admin' ? 'bg-cyan-400 animate-pulse' : 'bg-slate-600'}`} />
                      {u.username}
                    </div>
                    <div className="font-mono {colors.textSecondary}">
                      <span className="{colors.background} border {colors.border}/80 px-2.5 py-1 rounded-full uppercase tracking-wider text-[9px] font-black">
                        {u.role}
                      </span>
                    </div>
                    <div className="font-mono {colors.textMuted} text-[10px]">{u.deviceFingerprint}</div>
                    <div className="text-left space-x-2">
                      <button 
                        onClick={() => handleRoleChange(u.id, u.role === 'admin' ? 'user' : 'admin')}
                        className="px-3 py-1 bg-cyan-400 hover:bg-cyan-500 text-black font-black text-[9px] rounded-lg transition-all"
                      >
                        {u.role === 'admin' ? 'Demote to User' : 'Promote to Admin'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Permission Control Matrix */}
            <div className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-4">
              <h3 className="font-extrabold text-sm {colors.primary}">🔑 نظام الحماية: سياسات الصلاحيات</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center {colors.background} p-4 rounded-xl text-xs border {colors.border}/60">
                  <span className="text-green-400 font-bold">● تفعيل إجباري</span>
                  <div className="text-right">
                    <p className="font-bold">المشرف العام (SuperAdmin)</p>
                    <p className="text-[10px] {colors.textMuted}">صلاحية تصفير السجلات وإلغاء حظر بصمات الأجهزة.</p>
                  </div>
                </div>
                <div className="flex justify-between items-center {colors.background} p-4 rounded-xl text-xs border {colors.border}/60">
                  <span className="text-green-400 font-bold">● تفعيل إجباري</span>
                  <div className="text-right">
                    <p className="font-bold">باني الإعلانات ومدير المحتوى (Ad Admin)</p>
                    <p className="text-[10px] {colors.textMuted}">إضافة اللافتات الدعائية وتعديل تكاليف الحلقات.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ADS PLACEMENT & FINGERPRINT BAN */}
        {activeTab === 'ADS' && (
          <div className="space-y-8 text-right">
            <div>
              <h1 className="text-3xl font-black">إدارة الإعلانات وحظر الأجهزة والمقاطع</h1>
              <p className="text-xs {colors.textMuted} mt-1">ضبط سياسة الإعلانات الإجبارية وإدراج بصمات الأجهزة المخالفة بلائحة الحظر.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Configure Dynamic Parameters */}
              <form onSubmit={updateAdSettings} className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-4">
                <h3 className="font-extrabold text-sm {colors.primary} border-b {colors.border} pb-2">📢 تحكم خادم الإعلانات</h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold {colors.textMuted} mb-1">الحد الأقصى للإعلانات للمشاهد اليومي</label>
                    <input 
                      type="number" 
                      value={adPolicy.dailyMaxAdsPerUser}
                      onChange={(e) => setAdPolicy({ ...adPolicy, dailyMaxAdsPerUser: parseInt(e.target.value) })}
                      className="w-full {colors.background} border {colors.border} text-xs px-4 py-3 rounded-lg text-left" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold {colors.textMuted} mb-1">مدة الإعلان الإجباري بدون تخطي (بالثانية)</label>
                    <input 
                      type="number" 
                      value={adPolicy.forcedAdDurationSeconds}
                      onChange={(e) => setAdPolicy({ ...adPolicy, forcedAdDurationSeconds: parseInt(e.target.value) })}
                      className="w-full {colors.background} border {colors.border} text-xs px-4 py-3 rounded-lg text-left" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold {colors.textMuted} mb-1">المكافأة المالية المعطاة لكل مشاهدة (ك coins)</label>
                    <input 
                      type="number" 
                      value={adPolicy.adRewardCoins}
                      onChange={(e) => setAdPolicy({ ...adPolicy, adRewardCoins: parseInt(e.target.value) })}
                      className="w-full bg-slate-955 border border-slate-850 text-xs px-4 py-3 rounded-lg text-left" 
                    />
                  </div>
                </div>

                <button type="submit" className="w-full py-3 bg-cyan-400 hover:bg-cyan-500 text-black font-extrabold text-xs rounded-xl transition-all">
                  حفظ وتطبيق سياسة الإعلانات
                </button>
              </form>

              {/* Suspicious Handsets list */}
              <div className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-4">
                <h3 className="font-extrabold text-sm text-red-400 border-b {colors.border} pb-2">🛡️ حراسة أمان الأجهزة وبصمة التشفير</h3>
                
                <div className="space-y-3">
                  {users.map(u => (
                    <div key={u.id} className="flex justify-between items-center {colors.background} p-3.5 rounded-xl text-xs border {colors.border}/50">
                      <button 
                        onClick={() => toggleUserStatus(u.id)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${u.status === 'BANNED' ? 'bg-green-500/15 text-green-400 border border-green-500/30' : 'bg-red-500/15 text-red-400 border border-red-500/30'}`}
                      >
                        {u.status === 'BANNED' ? 'رفع الحظر' : 'حظر الجهاز'}
                      </button>
                      <div className="text-right">
                        <p className="font-bold text-white">{u.username}</p>
                        <p className="text-[9px] text-slate-500 font-mono">FP: {u.deviceFingerprint}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PROMO BANNERS TAB */}
        {activeTab === 'BANNERS' && (
          <div className="space-y-8 text-right">
            <div>
              <h1 className="text-3xl font-black">إدارة الحملات واللافتات (Promotional Banners)</h1>
              <p className="text-xs {colors.textMuted} mt-1">تحديث صور البانرات الترويجية في الصفحة الرئيسية وإضافة أزرار الربط الخارجي.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form to Create dynamic banners */}
              <form onSubmit={addBanner} className="{colors.surface} border {colors.border} p-6 rounded-2xl space-y-4 lg:col-span-1">
                <h3 className="font-extrabold text-sm {colors.primary} pb-2 border-b {colors.border}">🖼️ لافتة ترويجية جديدة</h3>
                
                <div className="space-y-2">
                  <div>
                    <label className="block text-[10px] font-bold {colors.textMuted} mb-1">عنوان الحملة / البانر</label>
                    <input 
                      type="text" 
                      value={newBanner.title}
                      onChange={(e) => setNewBanner({ ...newBanner, title: e.target.value })}
                      placeholder="..." 
                      className="w-full {colors.background} border {colors.border} text-xs px-4 py-3 rounded-lg text-right"
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold {colors.textMuted} mb-1">رابط صورة اللافتة</label>
                    <input 
                      type="url" 
                      value={newBanner.mediaUrl}
                      onChange={(e) => setNewBanner({ ...newBanner, mediaUrl: e.target.value })}
                      placeholder="https://..." 
                      className="w-full {colors.background} border {colors.border} text-xs px-4 py-3 rounded-lg text-left"
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold {colors.textMuted} mb-1">رابط الإجراء التفاعلي (Action URL)</label>
                    <input 
                      type="text" 
                      value={newBanner.actionUrl}
                      onChange={(e) => setNewBanner({ ...newBanner, actionUrl: e.target.value })}
                      placeholder="/drama/..." 
                      className="w-full {colors.background} border {colors.border} text-xs px-4 py-3 rounded-lg text-left" 
                    />
                  </div>
                </div>

                <button type="submit" className="w-full py-3 bg-cyan-400 hover:bg-cyan-500 text-black font-extrabold text-xs rounded-xl transition-all">
                  إرسال وإشهار اللافتة بالواجهة
                </button>
              </form>

              {/* Banners display list */}
              <div className="lg:col-span-2 space-y-4">
                {banners.map(b => (
                  <div key={b.id} className="{colors.surface} border {colors.border} p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
                    <button 
                      onClick={() => deleteBanner(b.id)}
                      className="px-4 py-2 bg-red-500/15 text-red-400 hover:bg-red-500/25 border border-red-500/30 text-[10px] font-black rounded-lg transition-all"
                    >
                      Delete Banner
                    </button>
                    <div className="flex items-center gap-4 text-right">
                      <div>
                        <h4 className="font-extrabold text-sm">{b.title}</h4>
                        <p className="text-[10px] text-slate-500 font-mono">Action: {b.actionUrl}</p>
                      </div>
                      <img src={b.mediaUrl} alt={b.title} className="w-24 h-16 object-cover rounded-xl border {colors.border}" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* AUDIT LOG EVENTS TAB */}
        {activeTab === 'AUDIT' && (
          <div className="space-y-8 text-right">
            <div>
              <h1 className="text-3xl font-black">حراسة المنصة وسجل العمليات الإدارية (Audit logs)</h1>
              <p className="text-xs {colors.textMuted} mt-1">سجل كامل يتتبع حركات المدراء لمكافحة استغلال صلاحيات الشحن للمحافظ الرقمية.</p>
            </div>

            <div className="{colors.surface} border {colors.border} rounded-2xl overflow-hidden">
              <div className="grid grid-cols-4 gap-4 p-4 {colors.background} text-xs font-bold border-b {colors.border}">
                <div>المدير</div>
                <div>العملية الإشرافية</div>
                <div>وصف الإجراء</div>
                <div className="text-left">التاريخ والدقائق</div>
              </div>

              <div className="divide-y divide-slate-800/60 font-mono">
                {auditLogs.map(log => (
                  <div key={log.id} className="grid grid-cols-4 gap-4 p-4 text-[11px] items-center text-right">
                    <div className="{colors.primary} font-bold">{log.adminId}</div>
                    <div>
                      <span className="{colors.background} border {colors.border}/80 px-2 py-0.5 rounded text-[9px] font-black {colors.textSecondary}">
                        {log.action}
                      </span>
                    </div>
                    <div className="{colors.textSecondary} font-sans text-xs">{log.details}</div>
                    <div className="text-left text-slate-500 text-[10px]">{log.timestamp}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default AdminDashboard;
