/**
 * HOXBOX Growth System - Episode Heatmap Analytics
 * Tracks user engagement patterns across video timelines
 */

import React, { useState, useEffect, useMemo } from 'react';

// ============================================
// HEATMAP TYPES
// ============================================

export type HeatLevel = 'cold' | 'warm' | 'hot' | 'very-hot';

export interface HeatmapDataPoint {
    timestamp: number; // seconds into the video
    viewCount: number;
    replayCount: number;
    skipCount: number;
    exitCount: number;
    avgWatchDuration: number;
    level: HeatLevel;
    percentage: number;
}

export interface EpisodeHeatmap {
    episodeId: string;
    dramaId: string;
    duration: number; // total duration in seconds
    dataPoints: HeatmapDataPoint[];
    retentionCurve: number[]; // percentage at each point
    hotSpots: Array<{ start: number; end: number; type: string }>;
    coldSpots: Array<{ start: number; end: number; type: string }>;
    dropOffPoints: Array<{ timestamp: number; percentage: number }>;
    unlockPoints: Array<{ timestamp: number; conversionRate: number }>;
    adPoints: Array<{ timestamp: number; engagementRate: number }>;
    lastUpdated: Date;
}

// ============================================
// HEAT LEVEL CALCULATOR
// ============================================

export function calculateHeatLevel(
    viewCount: number,
    avgWatchDuration: number,
    replayCount: number,
    maxViewCount: number
): HeatLevel {
    const viewScore = viewCount / Math.max(1, maxViewCount);
    const watchScore = avgWatchDuration / 120; // normalized by 2 minutes
    const replayScore = replayCount / 10; // normalized by 10 replays
    
    const totalScore = (viewScore + watchScore + replayScore) / 3;
    
    if (totalScore > 0.75) return 'very-hot';
    if (totalScore > 0.5) return 'hot';
    if (totalScore > 0.25) return 'warm';
    return 'cold';
}

// ============================================
// HEATMAP ANALYTICS SERVICE
// ============================================

export class HeatmapAnalyticsService {
    private heatmaps: Map<string, EpisodeHeatmap> = new Map();

    /**
     * Record a view event for a specific timestamp
     */
    recordView(episodeId: string, timestamp: number, watchDuration: number): void {
        const heatmap = this.getOrCreateHeatmap(episodeId);
        const dataPoint = heatmap.dataPoints.find(d => d.timestamp === timestamp);
        
        if (dataPoint) {
            dataPoint.viewCount++;
            dataPoint.avgWatchDuration = (dataPoint.avgWatchDuration + watchDuration) / 2;
        } else {
            heatmap.dataPoints.push({
                timestamp,
                viewCount: 1,
                replayCount: 0,
                skipCount: 0,
                exitCount: 0,
                avgWatchDuration: watchDuration,
                level: 'cold',
                percentage: 0
            });
        }
        
        this.recalculateHeatLevels(heatmap);
        this.updateRetentionCurve(heatmap);
    }

    /**
     * Record a replay event
     */
    recordReplay(episodeId: string, timestamp: number): void {
        const heatmap = this.getOrCreateHeatmap(episodeId);
        const dataPoint = heatmap.dataPoints.find(d => d.timestamp === timestamp);
        
        if (dataPoint) {
            dataPoint.replayCount++;
        }
        
        this.recalculateHeatLevels(heatmap);
    }

    /**
     * Record a skip event
     */
    recordSkip(episodeId: string, fromTimestamp: number, toTimestamp: number): void {
        const heatmap = this.getOrCreateHeatmap(episodeId);
        
        // Mark skipped section
        heatmap.dataPoints.forEach(dp => {
            if (dp.timestamp >= fromTimestamp && dp.timestamp < toTimestamp) {
                dp.skipCount++;
            }
        });
        
        this.recalculateHeatLevels(heatmap);
    }

    /**
     * Record an exit/drop-off event
     */
    recordExit(episodeId: string, timestamp: number): void {
        const heatmap = this.getOrCreateHeatmap(episodeId);
        const dataPoint = heatmap.dataPoints.find(d => d.timestamp === timestamp);
        
        if (dataPoint) {
            dataPoint.exitCount++;
        }
        
        // Add to drop-off points
        const dropOffPoint = heatmap.dropOffPoints.find(d => d.timestamp === timestamp);
        if (dropOffPoint) {
            dropOffPoint.percentage += 1;
        } else {
            heatmap.dropOffPoints.push({ timestamp, percentage: 1 });
        }
        
        this.recalculateHeatLevels(heatmap);
        this.updateRetentionCurve(heatmap);
    }

    /**
     * Get heatmap for an episode
     */
    getHeatmap(episodeId: string): EpisodeHeatmap | null {
        return this.heatmaps.get(episodeId) || null;
    }

    /**
     * Get hot spots (most replayed moments)
     */
    getHotSpots(episodeId: string): Array<{ start: number; end: number; type: string }> {
        const heatmap = this.heatmaps.get(episodeId);
        if (!heatmap) return [];

        const hotPoints = heatmap.dataPoints
            .filter(d => d.level === 'very-hot' || d.level === 'hot')
            .sort((a, b) => b.replayCount - a.replayCount)
            .slice(0, 5);

        return hotPoints.map(p => ({
            start: Math.max(0, p.timestamp - 5),
            end: p.timestamp + 5,
            type: 'high-engagement'
        }));
    }

    /**
     * Get retention curve data
     */
    getRetentionCurve(episodeId: string): number[] {
        const heatmap = this.heatmaps.get(episodeId);
        if (!heatmap) return [];
        return heatmap.retentionCurve;
    }

    /**
     * Get drop-off analysis
     */
    getDropOffAnalysis(episodeId: string): Array<{ timestamp: number; percentage: number }> {
        const heatmap = this.heatmaps.get(episodeId);
        if (!heatmap) return [];

        return heatmap.dropOffPoints
            .sort((a, b) => b.percentage - a.percentage)
            .slice(0, 3);
    }

    private getOrCreateHeatmap(episodeId: string): EpisodeHeatmap {
        let heatmap = this.heatmaps.get(episodeId);
        if (!heatmap) {
            heatmap = {
                episodeId,
                dramaId: '',
                duration: 180, // 3 minutes default
                dataPoints: [],
                retentionCurve: [],
                hotSpots: [],
                coldSpots: [],
                dropOffPoints: [],
                unlockPoints: [],
                adPoints: [],
                lastUpdated: new Date()
            };
            this.heatmaps.set(episodeId, heatmap);
        }
        return heatmap;
    }

    private recalculateHeatLevels(heatmap: EpisodeHeatmap): void {
        const maxViewCount = Math.max(...heatmap.dataPoints.map(d => d.viewCount), 1);
        
        heatmap.dataPoints.forEach(dp => {
            dp.level = calculateHeatLevel(
                dp.viewCount,
                dp.avgWatchDuration,
                dp.replayCount,
                maxViewCount
            );
        });

        // Update hot/cold spots
        heatmap.hotSpots = this.getHotSpots(heatmap.episodeId);
        heatmap.coldSpots = heatmap.dataPoints
            .filter(d => d.level === 'cold' && d.skipCount > 5)
            .map(p => ({
                start: Math.max(0, p.timestamp - 5),
                end: p.timestamp + 5,
                type: 'low-engagement'
            }));
    }

    private updateRetentionCurve(heatmap: EpisodeHeatmap): void {
        // Calculate retention at each 15-second interval
        const interval = 15;
        const curve: number[] = [];
        let totalViews = 0;

        heatmap.dataPoints.forEach(dp => {
            totalViews += dp.viewCount;
        });

        for (let i = 0; i < heatmap.duration; i += interval) {
            const viewsAtInterval = heatmap.dataPoints
                .filter(d => d.timestamp <= i)
                .reduce((sum, d) => sum + d.viewCount, 0);

            const retention = totalViews > 0 ? (viewsAtInterval / totalViews) * 100 : 0;
            curve.push(Math.round(retention));
        }

        heatmap.retentionCurve = curve;
    }
}

// ============================================
// HEATMAP VISUALIZATION COMPONENT
// ============================================

interface HeatmapVisualizerProps {
    heatmap: EpisodeHeatmap;
    onPointClick?: (timestamp: number) => void;
}

export const HeatmapVisualizer: React.FC<HeatmapVisualizerProps> = ({ 
    heatmap, 
    onPointClick 
}) => {
    const colors = {
        'cold': 'bg-blue-400',
        'warm': 'bg-yellow-400',
        'hot': 'bg-orange-500',
        'very-hot': 'bg-red-500'
    };

    const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="space-y-4">
            {/* Timeline */}
            <div className="relative h-8 bg-gray-800 rounded-lg overflow-hidden">
                <div className="flex h-full">
                    {heatmap.dataPoints.map((point, i) => (
                        <div
                            key={i}
                            className={`flex-1 ${colors[point.level]} opacity-70 hover:opacity-100 cursor-pointer transition-opacity`}
                            style={{ width: '4px', minWidth: '2px' }}
                            onClick={() => onPointClick?.(point.timestamp)}
                            title={`${formatTime(point.timestamp)}: ${point.viewCount} views`}
                        />
                    ))}
                </div>

                {/* Time markers */}
                <div className="flex justify-between mt-1 text-xs text-gray-500">
                    <span>00:00</span>
                    <span>{formatTime(heatmap.duration / 2)}</span>
                    <span>{formatTime(heatmap.duration)}</span>
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-blue-400 rounded" />
                    <span className="text-gray-400">Cold</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-yellow-400 rounded" />
                    <span className="text-gray-400">Warm</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-orange-500 rounded" />
                    <span className="text-gray-400">Hot</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-red-500 rounded" />
                    <span className="text-gray-400">Very Hot</span>
                </div>
            </div>

            {/* Hot Spots */}
            {heatmap.hotSpots.length > 0 && (
                <div className="mt-4">
                    <h4 className="text-sm font-semibold text-green-400 mb-2">🔥 Hot Spots</h4>
                    <div className="space-y-2">
                        {heatmap.hotSpots.map((spot, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm">
                                <span className="text-green-400">⚡</span>
                                <span className="text-gray-300">
                                    {formatTime(spot.start)} - {formatTime(spot.end)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Drop-off Points */}
            {heatmap.dropOffPoints.length > 0 && (
                <div className="mt-4">
                    <h4 className="text-sm font-semibold text-red-400 mb-2">📉 Drop-off Points</h4>
                    <div className="space-y-2">
                        {heatmap.dropOffPoints.slice(0, 3).map((point, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm">
                                <span className="text-red-400">⚠️</span>
                                <span className="text-gray-300">
                                    {formatTime(point.timestamp)} ({point.percentage}% exited)
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

// ============================================
// RETENTION CHART
// ============================================

interface RetentionChartProps {
    data: number[];
}

export const RetentionChart: React.FC<RetentionChartProps> = ({ data }) => {
    const maxValue = Math.max(...data, 100);

    return (
        <div className="relative h-40 w-full">
            {/* Y-axis labels */}
            <div className="absolute left-0 inset-y-0 flex flex-col justify-between text-xs text-gray-500">
                <span>100%</span>
                <span>75%</span>
                <span>50%</span>
                <span>25%</span>
                <span>0%</span>
            </div>

            {/* Chart area */}
            <div className="ml-10 h-full flex items-end gap-1">
                {data.map((value, i) => (
                    <div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t transition-all hover:opacity-80"
                        style={{ height: `${(value / maxValue) * 100}%` }}
                        title={`${value}% retention`}
                    />
                ))}
            </div>

            {/* X-axis labels */}
            <div className="ml-10 flex justify-between mt-2 text-xs text-gray-500">
                <span>0%</span>
                <span>25%</span>
                <span>50%</span>
                <span>75%</span>
                <span>100%</span>
            </div>
        </div>
    );
};

export default {
    HeatmapAnalyticsService,
    HeatmapVisualizer,
    RetentionChart,
    calculateHeatLevel
};