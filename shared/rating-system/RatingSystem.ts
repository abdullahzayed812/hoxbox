/**
 * HOXBOX RATING SYSTEM V1
 * World-aware dynamic rating with badges
 */

export interface RatingConfig {
    maxStars: number;
    allowHalf: boolean;
    worldSpecific: boolean;
}

export interface RatingStyle {
    // Bronze (Low popularity)
    bronze: {
        color: string;
        glow: string;
        animation: string;
    };
    // Silver (Good popularity)
    silver: {
        color: string;
        glow: string;
        animation: string;
    };
    // Gold (High popularity)
    gold: {
        color: string;
        glow: string;
        animation: string;
    };
    // Trending (Very high)
    trending: {
        color: string;
        glow: string;
        animation: string;
    };
}

export interface ContentRating {
    seriesId: string;
    averageRating: number;
    totalRatings: number;
    distribution: Record<number, number>;
    badge: RatingBadge;
    style: keyof RatingStyle;
}

export enum RatingBadge {
    BRONZE = 'bronze',
    SILVER = 'silver',
    GOLD = 'gold',
    TRENDING = 'trending',
    HOT = 'hot',
    POPULAR = 'popular',
    TOP_RATED = 'top_rated'
}

class RatingSystem {
    private ratings: Map<string, ContentRating> = new Map();
    private userRatings: Map<string, number> = new Map();
    private currentWorld: string = 'CLASSIC';

    constructor() {
        this.loadRatings();
    }

    // World-specific styles
    private getWorldStyles(): Record<string, RatingStyle> {
        return {
            CLASSIC: {
                bronze: { color: '#cd7f32', glow: 'none', animation: 'none' },
                silver: { color: '#c0c0c0', glow: 'none', animation: 'none' },
                gold: { color: '#ffd700', glow: 'none', animation: 'pulse 2s infinite' },
                trending: { color: '#ff6b35', glow: '0 0 10px #ff6b35', animation: 'glow 1s infinite' }
            },
            BOY: {
                bronze: { color: '#00d4ff', glow: '0 0 5px #00d4ff', animation: 'none' },
                silver: { color: '#00a8cc', glow: '0 0 10px #00a8cc', animation: 'none' },
                gold: { color: '#00ffff', glow: '0 0 15px #00ffff', animation: 'electric 1s infinite' },
                trending: { color: '#0066ff', glow: '0 0 20px #0066ff', animation: 'hero-glow 0.5s infinite' }
            },
            GIRL: {
                bronze: { color: '#ffb6c1', glow: '0 0 5px #ffb6c1', animation: 'none' },
                silver: { color: '#ff69b4', glow: '0 0 10px #ff69b4', animation: 'none' },
                gold: { color: '#ff1493', glow: '0 0 15px #ff1493', animation: 'magic 2s infinite' },
                trending: { color: '#ff69b4', glow: '0 0 25px #ff69b4', animation: 'sakura-pulse 1s infinite' }
            },
            FEMBOY: {
                bronze: { color: '#9400d3', glow: '0 0 5px #9400d3', animation: 'none' },
                silver: { color: '#8a2be2', glow: '0 0 10px #8a2be2', animation: 'none' },
                gold: { color: '#ff00ff', glow: '0 0 15px #ff00ff', animation: 'neon 1s infinite' },
                trending: { color: '#ff00ff', glow: '0 0 30px #ff00ff', animation: 'neon-glitch 0.5s infinite' }
            }
        };
    }

    // Load ratings from storage
    private loadRatings(): void {
        const stored = localStorage.getItem('hoxbox_ratings');
        if (stored) {
            try {
                const data = JSON.parse(stored);
                Object.entries(data).forEach(([key, value]) => {
                    this.ratings.set(key, value as ContentRating);
                });
            } catch (e) {
                console.error('Failed to load ratings:', e);
            }
        }
        
        // Load user ratings
        const userStored = localStorage.getItem('hoxbox_user_ratings');
        if (userStored) {
            try {
                const userData = JSON.parse(userStored);
                Object.entries(userData).forEach(([key, value]) => {
                    this.userRatings.set(key, value as number);
                });
            } catch (e) {
                console.error('Failed to load user ratings:', e);
            }
        }
    }

    // Save ratings
    private saveRatings(): void {
        const data: Record<string, ContentRating> = {};
        this.ratings.forEach((value, key) => {
            data[key] = value;
        });
        localStorage.setItem('hoxbox_ratings', JSON.stringify(data));
        
        // Save user ratings
        const userData: Record<string, number> = {};
        this.userRatings.forEach((value, key) => {
            userData[key] = value;
        });
        localStorage.setItem('hoxbox_user_ratings', JSON.stringify(userData));
    }

    // Set world type
    setWorld(worldType: string): void {
        this.currentWorld = worldType;
    }

    // Determine badge based on rating and popularity
    private determineBadge(rating: ContentRating): RatingBadge {
        if (rating.totalRatings > 5000 && rating.averageRating >= 4.5) {
            return RatingBadge.TOP_RATED;
        }
        if (rating.averageRating >= 4.0 && rating.totalRatings > 1000) {
            return RatingBadge.TRENDING;
        }
        if (rating.averageRating >= 3.5 && rating.totalRatings > 500) {
            return RatingBadge.HOT;
        }
        if (rating.averageRating >= 3.0 && rating.totalRatings > 100) {
            return RatingBadge.POPULAR;
        }
        if (rating.averageRating >= 2.5) {
            return RatingBadge.SILVER;
        }
        return RatingBadge.BRONZE;
    }

    // Determine style based on badge
    private determineStyle(badge: RatingBadge): keyof RatingStyle {
        switch (badge) {
            case RatingBadge.TRENDING:
            case RatingBadge.HOT:
            case RatingBadge.TOP_RATED:
                return 'trending';
            case RatingBadge.GOLD:
            case RatingBadge.POPULAR:
                return 'gold';
            case RatingBadge.SILVER:
                return 'silver';
            default:
                return 'bronze';
        }
    }

    // Submit rating
    submitRating(seriesId: string, rating: number): ContentRating {
        // Validate rating
        rating = Math.max(1, Math.min(5, rating));
        
        // Update distribution
        let contentRating = this.ratings.get(seriesId);
        
        if (!contentRating) {
            contentRating = {
                seriesId,
                averageRating: 0,
                totalRatings: 0,
                distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
                badge: RatingBadge.BRONZE,
                style: 'bronze'
            };
        }

        // Update distribution
        contentRating.distribution[rating] = (contentRating.distribution[rating] || 0) + 1;
        contentRating.totalRatings++;

        // Calculate new average
        let totalScore = 0;
        let totalCount = 0;
        for (let i = 1; i <= 5; i++) {
            totalScore += i * (contentRating.distribution[i] || 0);
            totalCount += contentRating.distribution[i] || 0;
        }
        contentRating.averageRating = totalCount > 0 ? totalScore / totalCount : 0;

        // Update badge and style
        contentRating.badge = this.determineBadge(contentRating);
        contentRating.style = this.determineStyle(contentRating.badge);

        this.ratings.set(seriesId, contentRating);
        this.userRatings.set(seriesId, rating);
        this.saveRatings();

        // Dispatch event
        window.dispatchEvent(new CustomEvent('hoxbox_rating_updated', {
            detail: { seriesId, rating: contentRating }
        }));

        return contentRating;
    }

    // Get content rating
    getRating(seriesId: string): ContentRating | undefined {
        return this.ratings.get(seriesId);
    }

    // Get user's rating for content
    getUserRating(seriesId: string): number {
        return this.userRatings.get(seriesId) || 0;
    }

    // Get rating with world-specific style
    getStyledRating(seriesId: string): {
        rating: ContentRating | undefined;
        style: RatingStyle[keyof RatingStyle];
        worldStyles: RatingStyle;
    } {
        const rating = this.ratings.get(seriesId);
        const worldStyles = this.getWorldStyles()[this.currentWorld] || this.getWorldStyles().CLASSIC;
        const style = rating ? worldStyles[rating.style] : worldStyles.bronze;

        return { rating, style, worldStyles };
    }

    // Render rating component HTML
    renderRatingComponent(seriesId: string, containerId: string): void {
        const container = document.getElementById(containerId);
        if (!container) return;

        const { rating, style, worldStyles } = this.getStyledRating(seriesId);
        const userRating = this.getUserRating(seriesId);

        container.innerHTML = `
            <div class="hox-rating-container" data-series="${seriesId}" style="
                display: flex;
                align-items: center;
                gap: 8px;
            ">
                <div class="hox-stars" style="
                    display: flex;
                    gap: 4px;
                ">
                    ${[1, 2, 3, 4, 5].map(star => `
                        <button class="hox-star" data-value="${star}" style="
                            width: 32px;
                            height: 32px;
                            background: none;
                            border: none;
                            cursor: pointer;
                            font-size: 24px;
                            color: ${star <= (userRating || rating?.averageRating || 0) ? style.color : '#333'};
                            ${star <= (userRating || rating?.averageRating || 0) ? `text-shadow: ${style.glow}` : ''};
                            transition: all 0.2s ease;
                        ">★</button>
                    `).join('')}
                </div>
                
                <div class="hox-rating-info" style="
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                ">
                    <span class="hox-rating-value" style="
                        font-size: 18px;
                        font-weight: 700;
                        color: ${style.color};
                        ${style.animation ? `animation: ${style.animation}` : ''};
                    ">${rating?.averageRating.toFixed(1) || '0.0'}</span>
                    <span class="hox-rating-count" style="
                        font-size: 12px;
                        color: rgba(255,255,255,0.6);
                    ">${rating?.totalRatings || 0} ratings</span>
                </div>
                
                ${rating?.badge ? `
                    <div class="hox-rating-badge" style="
                        padding: 4px 12px;
                        border-radius: 20px;
                        font-size: 12px;
                        font-weight: 600;
                        color: white;
                        background: ${this.getBadgeColor(rating.badge)};
                        ${this.getBadgeAnimation(rating.badge)};
                    ">${this.getBadgeLabel(rating.badge)}</div>
                ` : ''}
            </div>
            
            <style>
                .hox-star:hover {
                    transform: scale(1.2);
                    color: ${style.color};
                }
            </style>
        `;

        // Add click handlers
        const stars = container.querySelectorAll('.hox-star');
        stars.forEach(star => {
            star.addEventListener('click', () => {
                const value = parseInt((star as HTMLElement).dataset.value || '0');
                this.submitRating(seriesId, value);
                this.renderRatingComponent(seriesId, containerId);
            });
        });
    }

    // Get badge color
    private getBadgeColor(badge: RatingBadge): string {
        const colors: Record<RatingBadge, string> = {
            [RatingBadge.BRONZE]: '#cd7f32',
            [RatingBadge.SILVER]: '#c0c0c0',
            [RatingBadge.GOLD]: '#ffd700',
            [RatingBadge.TRENDING]: '#ff6b35',
            [RatingBadge.HOT]: '#ff4500',
            [RatingBadge.POPULAR]: '#00d4aa',
            [RatingBadge.TOP_RATED]: '#ff1493'
        };
        return colors[badge] || colors[RatingBadge.BRONZE];
    }

    // Get badge label
    private getBadgeLabel(badge: RatingBadge): string {
        const labels: Record<RatingBadge, string> = {
            [RatingBadge.BRONZE]: 'Bronze',
            [RatingBadge.SILVER]: 'Silver',
            [RatingBadge.GOLD]: 'Gold',
            [RatingBadge.TRENDING]: '🔥 Trending',
            [RatingBadge.HOT]: '⚡ Hot',
            [RatingBadge.POPULAR]: '⭐ Popular',
            [RatingBadge.TOP_RATED]: '👑 Top Rated'
        };
        return labels[badge] || 'Bronze';
    }

    // Get badge animation
    private getBadgeAnimation(badge: RatingBadge): string {
        if (badge === RatingBadge.TRENDING || badge === RatingBadge.HOT) {
            return 'animation: badge-pulse 1s infinite;';
        }
        if (badge === RatingBadge.TOP_RATED) {
            return 'animation: badge-shine 2s infinite;';
        }
        return '';
    }

    // Get top rated content
    getTopRated(limit: number = 10): Array<{ seriesId: string; rating: ContentRating }> {
        const all = Array.from(this.ratings.entries())
            .map(([id, rating]) => ({ seriesId: id, rating }))
            .filter(r => r.rating.totalRatings >= 10)
            .sort((a, b) => b.rating.averageRating - a.rating.averageRating);
        
        return all.slice(0, limit);
    }
}

export const ratingSystem = new RatingSystem();
export default ratingSystem;