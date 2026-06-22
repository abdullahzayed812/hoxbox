/**
 * HOXBOX Dashboard Widgets
 * Split from dashboard.tsx for better maintainability
 */

import React, { useState, useEffect } from 'react';

// ============================================
// KPI CARD WIDGET
// ============================================

interface KPICardProps {
    title: string;
    value: number | string;
    change?: number;
    icon?: string;
    color?: string;
}

export const KPICard: React.FC<KPICardProps> = ({ title, value, change, icon = '📊', color = '#00D4FF' }) => {
    return (
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-gray-400 text-sm">{title}</p>
                    <p className="text-2xl font-bold text-white mt-1">{value}</p>
                    {change !== undefined && (
                        <p className={`text-xs mt-2 ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {change >= 0 ? '↑' : '↓'} {Math.abs(change).toFixed(1)}%
                        </p>
                    )}
                </div>
                {icon && <span className="text-2xl">{icon}</span>}
            </div>
        </div>
    );
};

// ============================================
// MINI CHART WIDGET
// ============================================

interface MiniChartProps {
    data: number[];
    color?: string;
    height?: number;
}

export const MiniChart: React.FC<MiniChartProps> = ({ data, color = '#00D4FF', height = 60 }) => {
    const max = Math.max(...data, 1);
    
    return (
        <div className="flex items-end gap-1" style={{ height }}>
            {data.map((value, i) => (
                <div
                    key={i}
                    className="flex-1 rounded-t"
                    style={{
                        height: `${(value / max) * 100}%`,
                        background: color,
                        opacity: 0.4 + (i / data.length) * 0.6
                    }}
                />
            ))}
        </div>
    );
};

// ============================================
// LIVE COUNTER WIDGET
// ============================================

interface LiveCounterProps {
    label: string;
    value: number;
    unit?: string;
    icon?: string;
    color?: string;
}

export const LiveCounter: React.FC<LiveCounterProps> = ({ label, value, unit = '', icon = '👥', color = '#00D4FF' }) => {
    const [displayValue, setDisplayValue] = useState(value);

    useEffect(() => {
        setDisplayValue(v => {
            const diff = value - v;
            if (Math.abs(diff) < 2) return value;
            return v + Math.sign(diff) * Math.ceil(Math.abs(diff) * 0.1);
        });
    }, [value]);

    return (
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${color}20` }}>
                    <span className="text-xl">{icon}</span>
                </div>
                <div>
                    <p className="text-2xl font-bold" style={{ color }}>{displayValue.toLocaleString()}{unit}</p>
                    <p className="text-gray-400 text-sm">{label}</p>
                </div>
            </div>
        </div>
    );
};

// ============================================
// STATS GRID WIDGET
// ============================================

interface StatsGridProps {
    stats: Array<{ label: string; value: string | number; icon?: string }>;
    columns?: number;
}

export const StatsGrid: React.FC<StatsGridProps> = ({ stats, columns = 4 }) => {
    return (
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
            {stats.map((stat, i) => (
                <div key={i} className="bg-gray-900 rounded-lg p-3 text-center">
                    {stat.icon && <div className="text-2xl mb-1">{stat.icon}</div>}
                    <p className="text-xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-gray-400">{stat.label}</p>
                </div>
            ))}
        </div>
    );
};

// ============================================
// PROGRESS BAR WIDGET
// ============================================

interface ProgressBarProps {
    label: string;
    value: number;
    max: number;
    color?: string;
    showPercentage?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ label, value, max, color = '#00D4FF', showPercentage = true }) => {
    const percentage = (value / max) * 100;
    
    return (
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
            <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400 text-sm">{label}</span>
                {showPercentage && <span className="text-white font-bold">{percentage.toFixed(1)}%</span>}
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${percentage}%`, background: color }} />
            </div>
        </div>
    );
};

// ============================================
// EXPORTS
// ============================================

export default { KPICard, MiniChart, LiveCounter, StatsGrid, ProgressBar };