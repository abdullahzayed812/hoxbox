/**
 * HOXBOX BANNER SYSTEM V1
 * Dynamic Hero Banner Management
 */

export interface Banner {
    id: string;
    title: string;
    description: string;
    image: string;
    link?: string;
    type: BannerType;
    priority: number;
    startDate: number;
    endDate: number;
    isActive: boolean;
    worldType: string;
    clickCount: number;
    viewCount: number;
    targetAudience: string;
}

export enum BannerType {
    PROMOTION = 'promotion',
    CAMPAIGN = 'campaign',
    NEWS = 'news',
    FEATURED = 'featured',
    SEASONAL = 'seasonal'
}

export interface BannerConfig {
    autoplay: boolean;
    autoplayInterval: number;
    showIndicators: boolean;
    showArrows: boolean;
    transitionEffect: 'slide' | 'fade' | 'zoom';
    height: string;
}

class BannerSystem {
    private banners: Banner[] = [];
    private config: BannerConfig;
    private currentIndex: number = 0;
    private autoplayTimer: number | null = null;

    constructor() {
        this.loadBanners();
        this.config = {
            autoplay: true,
            autoplayInterval: 5000,
            showIndicators: true,
            showArrows: true,
            transitionEffect: 'slide',
            height: '400px'
        };
    }

    // Load banners from storage (in production, from API)
    private loadBanners(): void {
        const stored = localStorage.getItem('hoxbox_banners');
        this.banners = stored ? JSON.parse(stored) : this.getDefaultBanners();
    }

    // Save banners
    private saveBanners(): void {
        localStorage.setItem('hoxbox_banners', JSON.stringify(this.banners));
    }

    // Default banners for demo
    private getDefaultBanners(): Banner[] {
        return [
            {
                id: 'banner_1',
                title: 'Summer Drama Marathon!',
                description: 'Watch 30+ new dramas this summer',
                image: '/assets/banners/summer.jpg',
                type: BannerType.PROMOTION,
                priority: 1,
                startDate: Date.now(),
                endDate: Date.now() + 30 * 24 * 60 * 60 * 1000,
                isActive: true,
                worldType: 'ALL',
                clickCount: 0,
                viewCount: 0,
                targetAudience: 'all'
            },
            {
                id: 'banner_2',
                title: 'New Action Series',
                description: 'Experience thrilling action dramas',
                image: '/assets/banners/action.jpg',
                type: BannerType.FEATURED,
                priority: 2,
                startDate: Date.now(),
                endDate: Date.now() + 14 * 24 * 60 * 60 * 1000,
                isActive: true,
                worldType: 'BOY',
                clickCount: 0,
                viewCount: 0,
                targetAudience: 'active'
            },
            {
                id: 'banner_3',
                title: 'Romance Collection',
                description: 'Fall in love with new romance series',
                image: '/assets/banners/romance.jpg',
                type: BannerType.CAMPAIGN,
                priority: 3,
                startDate: Date.now(),
                endDate: Date.now() + 21 * 24 * 60 * 60 * 1000,
                isActive: true,
                worldType: 'GIRL',
                clickCount: 0,
                viewCount: 0,
                targetAudience: 'all'
            }
        ];
    }

    // Get active banners
    getActiveBanners(): Banner[] {
        const now = Date.now();
        return this.banners
            .filter(b => 
                b.isActive && 
                now >= b.startDate && 
                now <= b.endDate
            )
            .sort((a, b) => a.priority - b.priority);
    }

    // Get banner by ID
    getBanner(id: string): Banner | undefined {
        return this.banners.find(b => b.id === id);
    }

    // Add banner (Dashboard use)
    addBanner(banner: Omit<Banner, 'id' | 'clickCount' | 'viewCount'>): Banner {
        const newBanner: Banner = {
            ...banner,
            id: `banner_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            clickCount: 0,
            viewCount: 0
        };

        this.banners.push(newBanner);
        this.saveBanners();

        // Dispatch update event
        window.dispatchEvent(new CustomEvent('hoxbox_banners_updated'));

        return newBanner;
    }

    // Update banner
    updateBanner(id: string, updates: Partial<Banner>): void {
        const index = this.banners.findIndex(b => b.id === id);
        if (index !== -1) {
            this.banners[index] = { ...this.banners[index], ...updates };
            this.saveBanners();
            window.dispatchEvent(new CustomEvent('hoxbox_banners_updated'));
        }
    }

    // Delete banner
    deleteBanner(id: string): void {
        this.banners = this.banners.filter(b => b.id !== id);
        this.saveBanners();
        window.dispatchEvent(new CustomEvent('hoxbox_banners_updated'));
    }

    // Toggle banner status
    toggleBanner(id: string): void {
        const banner = this.getBanner(id);
        if (banner) {
            banner.isActive = !banner.isActive;
            this.saveBanners();
            window.dispatchEvent(new CustomEvent('hoxbox_banners_updated'));
        }
    }

    // Reorder banners
    reorderBanners(order: string[]): void {
        order.forEach((id, index) => {
            const banner = this.getBanner(id);
            if (banner) {
                banner.priority = index + 1;
            }
        });
        this.saveBanners();
        window.dispatchEvent(new CustomEvent('hoxbox_banners_updated'));
    }

    // Track impression
    trackImpression(bannerId: string): void {
        const banner = this.getBanner(bannerId);
        if (banner) {
            banner.viewCount++;
            this.saveBanners();
        }
    }

    // Track click
    trackClick(bannerId: string): void {
        const banner = this.getBanner(bannerId);
        if (banner) {
            banner.clickCount++;
            this.saveBanners();
        }
    }

    // Get banner stats
    getBannerStats(): Array<{
        id: string;
        title: string;
        views: number;
        clicks: number;
        ctr: number;
    }> {
        return this.banners.map(b => ({
            id: b.id,
            title: b.title,
            views: b.viewCount,
            clicks: b.clickCount,
            ctr: b.viewCount > 0 ? (b.clickCount / b.viewCount * 100).toFixed(2) + '%' : '0%'
        }));
    }

    // Render banner slider HTML
    renderSlider(containerId: string): void {
        const container = document.getElementById(containerId);
        if (!container) return;

        const activeBanners = this.getActiveBanners();
        
        container.innerHTML = `
            <div class="hox-banner-slider" style="
                position: relative;
                width: 100%;
                height: ${this.config.height};
                overflow: hidden;
                border-radius: 16px;
            ">
                <div class="hox-banner-slides" style="
                    display: flex;
                    transition: transform 0.5s ease;
                ">
                    ${activeBanners.map((banner, index) => `
                        <div class="hox-banner-slide" data-index="${index}" style="
                            min-width: 100%;
                            height: 100%;
                            background: url('${banner.image}') center/cover;
                            position: relative;
                        ">
                            <div style="
                                position: absolute;
                                bottom: 0;
                                left: 0;
                                right: 0;
                                padding: 40px;
                                background: linear-gradient(transparent, rgba(0,0,0,0.8));
                            ">
                                <h2 style="color: white; font-size: 2rem; margin-bottom: 8px;">${banner.title}</h2>
                                <p style="color: rgba(255,255,255,0.8); margin-bottom: 16px;">${banner.description}</p>
                                <button class="hox-banner-cta" style="
                                    padding: 12px 32px;
                                    background: linear-gradient(135deg, #ff6b35, #ff8c42);
                                    border: none;
                                    border-radius: 8px;
                                    color: white;
                                    font-weight: 600;
                                    cursor: pointer;
                                ">Explore</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                ${this.config.showArrows ? `
                    <button class="hox-banner-prev" style="
                        position: absolute;
                        left: 16px;
                        top: 50%;
                        transform: translateY(-50%);
                        width: 48px;
                        height: 48px;
                        border-radius: 50%;
                        background: rgba(255,255,255,0.2);
                        border: none;
                        color: white;
                        font-size: 24px;
                        cursor: pointer;
                        z-index: 10;
                    ">‹</button>
                    <button class="hox-banner-next" style="
                        position: absolute;
                        right: 16px;
                        top: 50%;
                        transform: translateY(-50%);
                        width: 48px;
                        height: 48px;
                        border-radius: 50%;
                        background: rgba(255,255,255,0.2);
                        border: none;
                        color: white;
                        font-size: 24px;
                        cursor: pointer;
                        z-index: 10;
                    ">›</button>
                ` : ''}
                
                ${this.config.showIndicators ? `
                    <div class="hox-banner-indicators" style="
                        position: absolute;
                        bottom: 16px;
                        left: 50%;
                        transform: translateX(-50%);
                        display: flex;
                        gap: 8px;
                    ">
                        ${activeBanners.map((_, index) => `
                            <button class="hox-banner-dot ${index === 0 ? 'active' : ''}" data-index="${index}" style="
                                width: 12px;
                                height: 12px;
                                border-radius: 50%;
                                background: ${index === 0 ? '#ff6b35' : 'rgba(255,255,255,0.5)'};
                                border: none;
                                cursor: pointer;
                            "></button>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
            
            <style>
                .hox-banner-cta:hover {
                    transform: scale(1.05);
                    box-shadow: 0 4px 20px rgba(255, 107, 53, 0.4);
                }
                .hox-banner-prev:hover, .hox-banner-next:hover {
                    background: rgba(255,255,255,0.4);
                }
                .hox-banner-dot.active {
                    background: #ff6b35 !important;
                }
            </style>
        `;

        // Setup controls
        this.setupSliderControls(container);
        
        // Start autoplay
        if (this.config.autoplay) {
            this.startAutoplay();
        }
    }

    // Setup slider controls
    private setupSliderControls(container: HTMLElement): void {
        const prevBtn = container.querySelector('.hox-banner-prev');
        const nextBtn = container.querySelector('.hox-banner-next');
        const dots = container.querySelectorAll('.hox-banner-dot');
        const slides = container.querySelector('.hox-banner-slides') as HTMLElement;

        prevBtn?.addEventListener('click', () => this.prevSlide());
        nextBtn?.addEventListener('click', () => this.nextSlide());
        
        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const index = parseInt((e.target as HTMLElement).dataset.index || '0');
                this.goToSlide(index);
            });
        });
    }

    // Navigation
    nextSlide(): void {
        const activeBanners = this.getActiveBanners();
        this.currentIndex = (this.currentIndex + 1) % activeBanners.length;
        this.updateSlidePosition();
    }

    prevSlide(): void {
        const activeBanners = this.getActiveBanners();
        this.currentIndex = (this.currentIndex - 1 + activeBanners.length) % activeBanners.length;
        this.updateSlidePosition();
    }

    goToSlide(index: number): void {
        this.currentIndex = index;
        this.updateSlidePosition();
    }

    private updateSlidePosition(): void {
        const slides = document.querySelector('.hox-banner-slides') as HTMLElement;
        if (slides) {
            slides.style.transform = `translateX(-${this.currentIndex * 100}%)`;
        }
        
        // Update dots
        const dots = document.querySelectorAll('.hox-banner-dot');
        dots.forEach((dot, index) => {
            (dot as HTMLElement).style.background = index === this.currentIndex ? '#ff6b35' : 'rgba(255,255,255,0.5)';
        });

        // Track impression
        const banners = this.getActiveBanners();
        if (banners[this.currentIndex]) {
            this.trackImpression(banners[this.currentIndex].id);
        }
    }

    // Autoplay
    private startAutoplay(): void {
        if (this.autoplayTimer) {
            clearInterval(this.autoplayTimer);
        }
        this.autoplayTimer = window.setInterval(() => {
            this.nextSlide();
        }, this.config.autoplayInterval);
    }

    stopAutoplay(): void {
        if (this.autoplayTimer) {
            clearInterval(this.autoplayTimer);
            this.autoplayTimer = null;
        }
    }

    // Update config
    updateConfig(config: Partial<BannerConfig>): void {
        this.config = { ...this.config, ...config };
        if (this.config.autoplay) {
            this.startAutoplay();
        }
    }

    // Get all banners (for Dashboard)
    getAllBanners(): Banner[] {
        return [...this.banners];
    }

    // Get config
    getConfig(): BannerConfig {
        return { ...this.config };
    }
}

export const bannerSystem = new BannerSystem();
export default bannerSystem;