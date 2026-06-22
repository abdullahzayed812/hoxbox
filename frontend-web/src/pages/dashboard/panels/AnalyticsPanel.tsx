/**
 * HOXBOX Dashboard - Analytics Panel
 * Clean production-ready component (< 250 lines)
 */

import React, { useState, useEffect } from 'react';

interface KPICardProps {
    title: string;
    value: string | number;
    change?: string;
    trend?: 'up' | 'down' | 'neutral';
    icon?: string;
}

export const KPICard: React.FC<KPICardProps> = ({ title, value, change, trend, icon }) => {
    const trendColors = {
        up: 'text-green-400',
        down: 'text-red-400',
        neutral: 'text-gray-400'
    };

    return (
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-gray-400 text-sm">{title}</p>
                    <p className="text-2xl font-bold text-white mt-1">{value}</p>
                    {change && (
                        <p className={`text-xs mt-2 ${trendColors[trend || 'neutral']}`}>
                            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {change}
                        </p>
                    )}
                </div>
                {icon && <span className="text-2xl">{icon}</span>}
            </div>
        </div>
    );
};

interface ChartDataPoint {
    label: string;
    value: number;
}

interface MiniChartProps {
    data: ChartDataPoint[];
    color?: string;
}

export const MiniChart: React.FC<MiniChartProps> = ({ data, color = '#C084FC' }) => {
    const max = Math.max(...data.map(d => d.value));
    
    return (
        <div className="flex items-end gap-1 h-16">
            {data.map((point, i) => (
                <div
                    key={i}
                    className="flex-1 rounded-t"
                    style={{
                        height: `${(point.value / max) * 100}%`,
                        background: color,
                        opacity: 0.6 + (i / data.length) * 0.4
                    }}
                />
            ))}
        </div>
    );
};

export default { KPICard, MiniChart };