/**
 * HOXBOX Rating System - Dashboard Intelligence Center
 * Admin dashboard for rating analytics and fraud monitoring
 */

import React, { useState } from 'react';

interface DashboardProps {
    theme?: 'boy' | 'girl' | 'femboy';
}

const themeConfig = {
    boy: { bg: 'bg-slate-900', card: 'bg-slate-800', primary: 'text-blue-500', accent: '#00D4FF' },
    girl: { bg: 'bg-pink-950', card: 'bg-pink-900', primary: 'text-pink-500', accent: '#FF69B4' },
    femboy: { bg: 'bg-purple-950', card: 'bg-purple-900', primary: 'text-purple-500', accent: '#C084FC' }
};

export const RatingIntelligenceCenter: React.FC<DashboardProps> = ({ theme = 'femboy' }) => {
    const config = themeConfig[theme];
    const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'fraud' | 'top-rated'>('overview');

    return (
        <div className={`min-h-screen ${config.bg} p-6`}>
            <div className="mb-6">
                <h1 className={`text-2xl font-bold ${config.primary}`}>🎯 Rating Intelligence Center</h1>
                <p className="text-gray-400">Real-time rating analytics and fraud monitoring</p>
            </div>

            <div className="flex gap-4 mb-6 border-b border-gray-700">
                {[
                    { key: 'overview', label: 'Overview', icon: '📊' },
                    { key: 'analytics', label: 'Analytics', icon: '📈' },
                    { key: 'fraud', label: 'Fraud Center', icon: '🔒' },
                    { key: 'top-rated', label: 'Top Rated', icon: '🏆' }
                ].map(tab => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key as any)}
                        className={`px-4 py-2 flex items-center gap-2 border-b-2 ${activeTab === tab.key ? config.primary : 'text-gray-500 border-transparent'}`}
                    >
                        <span>{tab.icon}</span>{tab.label}
                    </button>
                ))}
            </div>

            {activeTab === 'overview' && <OverviewTab config={config} />}
            {activeTab === 'analytics' && <AnalyticsTab config={config} />}
            {activeTab === 'fraud' && <FraudTab config={config} />}
            {activeTab === 'top-rated' && <TopRatedTab config={config} />}
        </div>
    );
};

const OverviewTab: React.FC<{ config: any }> = ({ config }) => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-4 grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard title="Total Ratings" value="125,847" trend="+12.5%" icon="⭐" config={config} />
            <StatCard title="Unique Users" value="45,231" trend="+8.2%" icon="👤" config={config} />
            <StatCard title="Avg Rating" value="4.2" trend="+0.3" icon="📊" config={config} />
            <StatCard title="Fraud Blocked" value="1,247" trend="-15.3%" icon="🔒" config={config} danger />
        </div>

        <div className={`col-span-2 ${config.card} rounded-xl p-6`}>
            <h3 className={`text-lg font-bold ${config.primary} mb-4`}>Theme Engagement</h3>
            <div className="space-y-4">
                <ThemeBar theme="Boy Mode" percentage={35} icon="⚡" color="#2563EB" />
                <ThemeBar theme="Girl Mode" percentage={42} icon="💖" color="#EC4899" />
                <ThemeBar theme="Femboy Mode" percentage={23} icon="💎" color="#8B5CF6" />
            </div>
        </div>

        <div className={`${config.card} rounded-xl p-6`}>
            <h3 className={`text-lg font-bold ${config.primary} mb-4`}>Rating Distribution</h3>
            {[5, 4, 3, 2, 1].map(rating => (
                <div key={rating} className="flex items-center gap-2 mb-2">
                    <span className="w-8">{rating}★</span>
                    <div className="flex-1 bg-gray-700 rounded-full h-4"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.random() * 40 + 10}%` }} /></div>
                    <span className="text-gray-400 text-sm w-12">{Math.floor(Math.random() * 40 + 10)}%</span>
                </div>
            ))}
        </div>
    </div>
);

const AnalyticsTab: React.FC<{ config: any }> = ({ config }) => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`col-span-3 ${config.card} rounded-xl p-6`}>
            <h3 className={`text-lg font-bold ${config.primary} mb-4`}>Rating Velocity (Last 7 Days)</h3>
            <div className="h-64 flex items-end gap-2">
                {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="flex-1 rounded-t" style={{ height: `${Math.random() * 80 + 20}%`, background: config.accent }} />
                ))}
            </div>
            <div className="flex justify-between mt-2 text-gray-500 text-sm">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => <span key={day}>{day}</span>)}
            </div>
        </div>
        <div className={`${config.card} rounded-xl p-6`}>
            <h3 className={`text-lg font-bold ${config.primary} mb-4`}>Peak Hours</h3>
            <div className="space-y-3">
                <div className="flex justify-between"><span className="text-gray-300">20:00 - 22:00</span><span className={config.primary}>2,847</span></div>
                <div className="flex justify-between"><span className="text-gray-300">18:00 - 20:00</span><span className={config.primary}>2,103</span></div>
                <div className="flex justify-between"><span className="text-gray-300">14:00 - 16:00</span><span className={config.primary}>1,521</span></div>
            </div>
        </div>
        <div className={`${config.card} rounded-xl p-6`}>
            <h3 className={`text-lg font-bold ${config.primary} mb-4`}>Watch → Rate</h3>
            <div className="text-center">
                <div className={`text-5xl font-bold ${config.primary}`}>23.5%</div>
                <p className="text-gray-400 mt-2">conversion rate</p>
            </div>
        </div>
    </div>
);

const FraudTab: React.FC<{ config: any }> = ({ config }) => (
    <div className={`${config.card} rounded-xl p-6`}>
        <h3 className={`text-lg font-bold ${config.primary} mb-4`}>Recent Fraud Alerts</h3>
        <div className="space-y-3">
            {[
                { type: 'Rapid Fire', severity: 'high', user: 'user_7x9k2', time: '2 min ago' },
                { type: 'IP Farm', severity: 'critical', user: 'user_3m5n8', time: '15 min ago' },
                { type: 'Device Farm', severity: 'high', user: 'user_9k2l4', time: '1 hour ago' },
                { type: 'Suspicious Pattern', severity: 'low', user: 'user_2p8q1', time: '2 hours ago' }
            ].map((alert, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${alert.severity === 'critical' ? 'bg-red-500' : alert.severity === 'high' ? 'bg-orange-500' : 'bg-yellow-500'}`}>{alert.severity.toUpperCase()}</span>
                        <span className="text-gray-300">{alert.type}</span>
                        <span className="text-gray-500 text-sm">{alert.user}</span>
                    </div>
                    <button className="px-3 py-1 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30">Review</button>
                </div>
            ))}
        </div>
    </div>
);

const TopRatedTab: React.FC<{ config: any }> = ({ config }) => (
    <div className={`${config.card} rounded-xl p-6`}>
        <h3 className={`text-lg font-bold ${config.primary} mb-4`}>Top Rated Dramas</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
                { title: 'مسلسل الحب الأول', rating: 4.9, count: 15420, theme: 'femboy' },
                { title: 'عودة الانتقام', rating: 4.8, count: 12847, theme: 'boy' },
                { title: 'حكاية قلبي', rating: 4.7, count: 11203, theme: 'girl' },
                { title: 'الظل المضيء', rating: 4.6, count: 9871, theme: 'femboy' }
            ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 bg-gray-800/50 rounded-xl">
                    <div className="w-12 h-16 bg-gray-700 rounded-lg flex items-center justify-center font-bold">{i + 1}</div>
                    <div>
                        <h4 className="font-bold text-white">{item.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                            <span>{item.theme === 'boy' ? '⚡' : item.theme === 'girl' ? '💖' : '💎'}</span>
                            <span className={config.primary}>{item.rating}</span>
                            <span className="text-gray-500 text-sm">({item.count.toLocaleString()})</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const StatCard: React.FC<any> = ({ title, value, trend, icon, config, danger }) => (
    <div className={`${config.card} rounded-xl p-4`}>
        <div className="flex items-center justify-between">
            <span className="text-2xl">{icon}</span>
            <span className={`text-xs px-2 py-1 rounded ${danger ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>{trend}</span>
        </div>
        <div className={`text-2xl font-bold mt-2 ${config.primary}`}>{value}</div>
        <div className="text-gray-400 text-sm">{title}</div>
    </div>
);

const ThemeBar: React.FC<{ theme: string; percentage: number; icon: string; color: string }> = ({ theme, percentage, icon, color }) => (
    <div>
        <div className="flex justify-between mb-1"><span className="text-gray-300">{icon} {theme}</span><span style={{ color }}>{percentage}%</span></div>
        <div className="bg-gray-700 rounded-full h-4"><div className="h-full rounded-full" style={{ width: `${percentage}%`, background: color }} /></div>
    </div>
);

export default RatingIntelligenceCenter;