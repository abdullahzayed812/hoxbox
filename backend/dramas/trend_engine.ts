// HOXBOX Server-side Trend Score Computor
// Location: /backend/functions/trend_engine.ts

export interface DramaTrendMetrics {
  dramaId: number;
  viewsCount: number;
  likesCount: number;
  sharesCount: number;
}

export interface TrendWeights {
  viewsWeight: number;
  likesWeight: number;
  sharesWeight: number;
}

export class TrendEngine {
  // Compute Trend Score dynamically for a drama using custom dynamic coefficients (Phase 7)
  static calculateScore(metrics: DramaTrendMetrics, weights: TrendWeights = { viewsWeight: 1.0, likesWeight: 3.0, sharesWeight: 10.0 }): number {
    const rawScore = 
      (metrics.viewsCount * weights.viewsWeight) + 
      (metrics.likesCount * weights.likesWeight) + 
      (metrics.sharesCount * weights.sharesWeight);
      
    // Apply logarithmic stabilization logic to handle viral video surges smoothly
    const stabilizedScore = Math.log10(Math.max(1, rawScore)) * 100;
    return parseFloat(stabilizedScore.toFixed(2));
  }

  // Sort and Cache top dramas for instant feed retrieval
  static generateCachedFeed(dramas: { drama: DramaTrendMetrics; details: any }[], weights: TrendWeights): Array<any> {
    return dramas
      .map(item => ({
        ...item.details,
        trendScore: this.calculateScore(item.drama, weights)
      }))
      .sort((a, b) => b.trendScore - a.trendScore);
  }
}
