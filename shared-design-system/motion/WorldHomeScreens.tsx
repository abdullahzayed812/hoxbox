/**
 * HOXBOX Enhanced Home Screens V3
 * Home screens with Hero Banner, Section Headers, Horizontal Scroll, Animations
 * 
 * Features:
 * - Auto-scrolling Hero Banner
 * - Animated Section Headers
 * - Horizontal Scroll Cards
 * - Pull-to-refresh animation
 * - Floating Action Button
 * - Bottom Navigation with badges
 * - World-specific decorations
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { WorldType } from './WorldAnimationEngine';
import { EnhancedAnimeCard } from './WorldCardEnhancements';

// ============================================
// TYPES
// ============================================

interface HomeScreenProps {
    world?: WorldType;
    onNavigate?: (screen: string) => void;
    onCardClick?: (id: string) => void;
}

interface HeroBannerProps {
    world?: WorldType;
    autoScroll?: boolean;
    interval?: number;
}

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    world?: WorldType;
    onSeeAll?: () => void;
}

interface HorizontalScrollProps {
    children: React.ReactNode;
    world?: WorldType;
    cardWidth?: number;
}

interface FloatingActionButtonProps {
    onClick?: () => void;
    world?: WorldType;
    icon?: string;
}

interface BottomNavProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
    world?: WorldType;
    badgeCounts?: Record<string, number>;
}

// ============================================
// WORLD HOME COLORS
// ============================================

const WORLD_HOME_COLORS: Record<WorldType, {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    decoration: string;
    fabIcon: string;
}> = {
    classic: {
        primary: '#6366F1',
        secondary: '#8B5CF6',
        accent: '#10B981',
        glow: 'rgba(99, 102, 241, 0.5)',
        background: '#0F172A',
        surface: '#1E293B',
        text: '#FFFFFF',
        textSecondary: '#94A3B8',
        decoration: '✨',
        fabIcon: '➕'
    },
    boy: {
        primary: '#FF3D00',
        secondary: '#FFEA00',
        accent: '#00E5FF',
        glow: 'rgba(255, 58, 0, 0.6)',
        background: '#0A0A0F',
        surface: '#1A1A24',
        text: '#FFFFFF',
        textSecondary: '#94A3B8',
        decoration: '⚡',
        fabIcon: '🔥'
    },
    girl: {
        primary: '#FF69B4',
        secondary: '#FF9ECB',
        accent: '#FF1493',
        glow: 'rgba(255, 105, 180, 0.6)',
        background: '#1A0512',
        surface: '#831843',
        text: '#FFFFFF',
        textSecondary: '#F9A8D4',
        decoration: '💖',
        fabIcon: '💫'
    },
    femboy: {
        primary: '#9B59B6',
        secondary: '#00D4FF',
        accent: '#E91E63',
        glow: 'rgba(155, 89, 182, 0.6)',
        background: '#0F0A1F',
        surface: '#1E1B4B',
        text: '#FFFFFF',
        textSecondary: '#A78BFA',
        decoration: '💎',
        fabIcon: '⭐'
    }
};

// ============================================
// AUTO-SCROllING HERO BANNER
// ============================================

const HeroBanner: React.FC<HeroBannerProps> = ({
    world = 'classic',
    autoScroll = true,
    interval = 4000
}) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const config = WORLD_HOME_COLORS[world];
    
    // Sample slides
    const slides = [
        { id: 1, title: 'المسلسلات الجديدة', subtitle: 'شاهد أحدث الإصدارات', gradient: config.primary },
        { id: 2, title: 'ترفيه لا محدود', subtitle: 'محتوى يومي جديد', gradient: config.secondary },
        { id: 3, title: 'مجاني بالكامل', subtitle: 'استمتع بالمشاهدة', gradient: config.accent }
    ];

    useEffect(() => {
        if (!autoScroll || isPaused) return;
        
        const timer = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % slides.length);
        }, interval);

        return () => clearInterval(timer);
    }, [autoScroll, isPaused, interval, slides.length]);

    const handleDotClick = (index: number) => {
        setCurrentSlide(index);
    };

    return (
        <div
            className="hero-banner"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            style={{
                position: 'relative',
                width: '100%',
                height: '200px',
                borderRadius: '16px',
                overflow: 'hidden',
                background: `linear-gradient(135deg, ${config.background} 0%, ${config.surface} 100%)`
            }}
        >
            {/* Slides */}
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: `linear-gradient(135deg, ${slide.gradient}40 0%, transparent 100%)`,
                        opacity: index === currentSlide ? 1 : 0,
                        transform: `translateX(${index === currentSlide ? 0 : index > currentSlide ? 100 : -100}%)`,
                        transition: 'all 0.5s ease-out',
                        padding: '20px',
                        textAlign: 'center'
                    }}
                >
                    <span style={{ fontSize: '48px', marginBottom: '10px' }}>{config.decoration}</span>
                    <h2 style={{ color: config.text, fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>
                        {slide.title}
                    </h2>
                    <p style={{ color: config.textSecondary, fontSize: '14px' }}>
                        {slide.subtitle}
                    </p>
                </div>
            ))}

            {/* Progress Bar */}
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    height: '3px',
                    background: config.primary,
                    width: '100%',
                    transformOrigin: 'left'
                }}
            >
                <div
                    style={{
                        height: '100%',
                        background: config.primary,
                        animation: isPaused ? 'none' : `progress ${interval}ms linear forwards`
                    }}
                />
            </div>

            {/* Dots */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: '8px'
                }}
            >
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => handleDotClick(index)}
                        style={{
                            width: index === currentSlide ? '24px' : '8px',
                            height: '8px',
                            borderRadius: '4px',
                            background: index === currentSlide ? config.primary : `${config.primary}50`,
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                    />
                ))}
            </div>

            <style>{`
                @keyframes progress {
                    from { width: 0%; }
                    to { width: 100%; }
                }
            `}</style>
        </div>
    );
};

// ============================================
// ANIMATED SECTION HEADER
// ============================================

const SectionHeader: React.FC<SectionHeaderProps> = ({
    title,
    subtitle,
    world = 'classic',
    onSeeAll
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    const config = WORLD_HOME_COLORS[world];

    return (
        <div
            ref={ref}
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px',
                marginBottom: '8px',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.5s ease-out'
            }}
        >
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '20px' }}>{config.decoration}</span>
                    <h3 style={{ color: config.text, fontSize: '18px', fontWeight: 700 }}>
                        {title}
                    </h3>
                </div>
                {subtitle && (
                    <p style={{ color: config.textSecondary, fontSize: '12px', marginTop: '4px' }}>
                        {subtitle}
                    </p>
                )}
            </div>
            
            {onSeeAll && (
                <button
                    onClick={onSeeAll}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: config.primary,
                        fontSize: '14px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                    }}
                >
                    عرض الكل
                    <span style={{ fontSize: '12px' }}>←</span>
                </button>
            )}
        </div>
    );
};

// ============================================
// HORIZONTAL SCROLL SECTION
// ============================================

const HorizontalScroll: React.FC<HorizontalScrollProps> = ({
    children,
    world = 'classic',
    cardWidth = 160
}) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);
    const config = WORLD_HOME_COLORS[world];

    const handleScroll = useCallback(() => {
        if (!scrollRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        setShowLeftArrow(scrollLeft > 0);
        setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }, []);

    const scroll = (direction: 'left' | 'right') => {
        if (!scrollRef.current) return;
        const scrollAmount = cardWidth * 2;
        scrollRef.current.scrollBy({
            left: direction === 'left' ? -scrollAmount : scrollAmount,
            behavior: 'smooth'
        });
    };

    return (
        <div style={{ position: 'relative' }}>
            {/* Left Arrow */}
            {showLeftArrow && (
                <button
                    onClick={() => scroll('left')}
                    style={{
                        position: 'absolute',
                        left: '8px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: `${config.primary}90`,
                        border: 'none',
                        color: '#FFFFFF',
                        fontSize: '16px',
                        cursor: 'pointer',
                        zIndex: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
                    }}
                >
                    ‹
                </button>
            )}

            {/* Scroll Container */}
            <div
                ref={scrollRef}
                onScroll={handleScroll}
                style={{
                    display: 'flex',
                    gap: '12px',
                    overflowX: 'auto',
                    padding: '8px 16px',
                    scrollSnapType: 'x mandatory',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none'
                }}
            >
                {React.Children.map(children, (child, index) => (
                    <div
                        key={index}
                        style={{
                            minWidth: `${cardWidth}px`,
                            scrollSnapAlign: 'start'
                        }}
                    >
                        {child}
                    </div>
                ))}
            </div>

            {/* Right Arrow */}
            {showRightArrow && (
                <button
                    onClick={() => scroll('right')}
                    style={{
                        position: 'absolute',
                        right: '8px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: `${config.primary}90`,
                        border: 'none',
                        color: '#FFFFFF',
                        fontSize: '16px',
                        cursor: 'pointer',
                        zIndex: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
                    }}
                >
                    ›
                </button>
            )}

            <style>{`
                div::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
};

// ============================================
// FLOATING ACTION BUTTON
// ============================================

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
    onClick,
    world = 'classic',
    icon = '➕'
}) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const config = WORLD_HOME_COLORS[world];

    return (
        <div
            style={{
                position: 'fixed',
                bottom: '80px',
                right: '20px',
                zIndex: 100
            }}
        >
            {/* Expanded Actions */}
            {isExpanded && (
                <div
                    style={{
                        position: 'absolute',
                        bottom: '60px',
                        right: '0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        animation: 'fab-expand 0.3s ease-out'
                    }}
                >
                    <button
                        onClick={() => { onClick?.(); setIsExpanded(false); }}
                        style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            background: config.secondary,
                            border: 'none',
                            color: '#FFFFFF',
                            fontSize: '20px',
                            cursor: 'pointer',
                            boxShadow: `0 4px 15px ${config.glow}`
                        }}
                    >
                        🔍
                    </button>
                    <button
                        onClick={() => { onClick?.(); setIsExpanded(false); }}
                        style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            background: config.accent,
                            border: 'none',
                            color: '#FFFFFF',
                            fontSize: '20px',
                            cursor: 'pointer',
                            boxShadow: `0 4px 15px ${config.glow}`
                        }}
                    >
                        ❤️
                    </button>
                </div>
            )}

            {/* Main FAB */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${config.primary} 0%, ${config.secondary} 100%)`,
                    border: 'none',
                    color: '#FFFFFF',
                    fontSize: '24px',
                    cursor: 'pointer',
                    boxShadow: `0 4px 20px ${config.glow}`,
                    transform: isExpanded ? 'rotate(45deg)' : 'rotate(0deg)',
                    transition: 'all 0.3s ease'
                }}
            >
                {isExpanded ? '✕' : config.fabIcon}
            </button>

            <style>{`
                @keyframes fab-expand {
                    from {
                        transform: scale(0);
                        opacity: 0;
                    }
                    to {
                        transform: scale(1);
                        opacity: 1;
                    }
                }
            `}</style>
        </div>
    );
};

// ============================================
// BOTTOM NAVIGATION
// ============================================

const BottomNav: React.FC<BottomNavProps> = ({
    activeTab,
    onTabChange,
    world = 'classic',
    badgeCounts = {}
}) => {
    const [showLabel, setShowLabel] = useState(true);
    const config = WORLD_HOME_COLORS[world];

    const tabs = [
        { id: 'home', label: 'الرئيسية', icon: '🏠' },
        { id: 'explore', label: 'استكشاف', icon: '🔍' },
        { id: 'favorites', label: 'المفضلة', icon: '❤️' },
        { id: 'profile', label: 'حسابي', icon: '👤' }
    ];

    return (
        <nav
            style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                height: '64px',
                background: `${config.background}F0`,
                backdropFilter: 'blur(20px)',
                borderTop: `1px solid ${config.primary}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-around',
                padding: '0 8px',
                zIndex: 1000
            }}
        >
            {tabs.map(tab => {
                const isActive = activeTab === tab.id;
                const badge = badgeCounts[tab.id];

                return (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        onMouseEnter={() => setShowLabel(true)}
                        onMouseLeave={() => setShowLabel(false)}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '8px 16px',
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            position: 'relative'
                        }}
                    >
                        <span
                            style={{
                                fontSize: '24px',
                                transform: isActive ? 'scale(1.1)' : 'scale(1)',
                                transition: 'transform 0.2s ease'
                            }}
                        >
                            {tab.icon}
                        </span>
                        
                        {/* Badge */}
                        {badge && badge > 0 && (
                            <span
                                style={{
                                    position: 'absolute',
                                    top: '2px',
                                    right: '8px',
                                    minWidth: '18px',
                                    height: '18px',
                                    borderRadius: '9px',
                                    background: config.primary,
                                    color: '#FFFFFF',
                                    fontSize: '10px',
                                    fontWeight: 700,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '0 4px'
                                }}
                            >
                                {badge > 99 ? '99+' : badge}
                            </span>
                        )}

                        {/* Label */}
                        <span
                            style={{
                                fontSize: '10px',
                                marginTop: '4px',
                                color: isActive ? config.primary : config.textSecondary,
                                fontWeight: isActive ? 600 : 400,
                                opacity: showLabel ? 1 : 0,
                                transition: 'opacity 0.2s ease'
                            }}
                        >
                            {tab.label}
                        </span>

                        {/* Active Indicator */}
                        {isActive && (
                            <div
                                style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    width: '20px',
                                    height: '3px',
                                    borderRadius: '2px',
                                    background: config.primary,
                                    boxShadow: `0 0 10px ${config.glow}`
                                }}
                            />
                        )}
                    </button>
                );
            })}
        </nav>
    );
};

// ============================================
// MAIN HOME SCREEN
// ============================================

export const HomeScreen: React.FC<HomeScreenProps> = ({
    world = 'classic',
    onNavigate,
    onCardClick
}) => {
    const [activeTab, setActiveTab] = useState('home');
    const [isRefreshing, setIsRefreshing] = useState(false);
    const config = WORLD_HOME_COLORS[world];

    // Pull to refresh
    const handleRefresh = useCallback(() => {
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 1500);
    }, []);

    // Sample drama data
    const dramas = [
        { id: '1', title: 'مسلسل جديد', subtitle: 'دراما رومانسية', image: '' },
        { id: '2', title: 'اكشن', subtitle: 'مغامرة مثيرة', image: '' },
        { id: '3', title: 'كوميدي', subtitle: 'ضحك لا يتوقف', image: '' },
        { id: '4', title: 'رعب', subtitle: 'مثير للشاشات', image: '' }
    ];

    return (
        <div
            style={{
                minHeight: '100vh',
                background: config.background,
                paddingBottom: '80px'
            }}
        >
            {/* Header */}
            <div
                style={{
                    position: 'sticky',
                    top: 0,
                    background: `${config.background}F0`,
                    backdropFilter: 'blur(20px)',
                    padding: '16px',
                    zIndex: 100,
                    borderBottom: `1px solid ${config.primary}20`
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '24px' }}>📺</span>
                        <h1 style={{ color: config.text, fontSize: '20px', fontWeight: 700 }}>
                            HOXBOX
                        </h1>
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button
                            style={{
                                background: 'none',
                                border: 'none',
                                fontSize: '20px',
                                cursor: 'pointer'
                            }}
                        >
                            🔔
                        </button>
                        <button
                            style={{
                                background: 'none',
                                border: 'none',
                                fontSize: '20px',
                                cursor: 'pointer'
                            }}
                        >
                            ⚙️
                        </button>
                    </div>
                </div>
            </div>

            {/* Refresh Indicator */}
            {isRefreshing && (
                <div
                    style={{
                        position: 'fixed',
                        top: '60px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        padding: '8px 16px',
                        background: config.primary,
                        color: '#FFFFFF',
                        borderRadius: '20px',
                        fontSize: '12px',
                        zIndex: 200,
                        animation: 'refresh-spin 1s linear infinite'
                    }}
                >
                    🔄 جاري التحديث...
                </div>
            )}

            {/* Hero Banner */}
            <div style={{ padding: '16px' }}>
                <HeroBanner world={world} autoScroll={true} interval={5000} />
            </div>

            {/* Continue Watching */}
            <SectionHeader title="متابعة المشاهدة" world={world} />
            <HorizontalScroll world={world} cardWidth={140}>
                {dramas.map(drama => (
                    <EnhancedAnimeCard
                        key={drama.id}
                        title={drama.title}
                        subtitle={drama.subtitle}
                        world={world}
                        variant="compact"
                        onClick={() => onCardClick?.(drama.id)}
                        style={{ width: '140px' }}
                    />
                ))}
            </HorizontalScroll>

            {/* Trending Now */}
            <SectionHeader title="الأكثر مشاهدة" world={world} onSeeAll={() => {}} />
            <HorizontalScroll world={world} cardWidth={160}>
                {dramas.map(drama => (
                    <EnhancedAnimeCard
                        key={drama.id}
                        title={drama.title}
                        subtitle={drama.subtitle}
                        world={world}
                        variant="default"
                        onClick={() => onCardClick?.(drama.id)}
                        style={{ width: '160px' }}
                    />
                ))}
            </HorizontalScroll>

            {/* New Releases */}
            <SectionHeader title="إصدارات جديدة" world={world} onSeeAll={() => {}} />
            <HorizontalScroll world={world} cardWidth={180}>
                {dramas.map(drama => (
                    <EnhancedAnimeCard
                        key={drama.id}
                        title={drama.title}
                        subtitle={drama.subtitle}
                        world={world}
                        variant="featured"
                        onClick={() => onCardClick?.(drama.id)}
                        style={{ width: '180px' }}
                    />
                ))}
            </HorizontalScroll>

            {/* FAB */}
            <FloatingActionButton
                world={world}
                onClick={() => {}}
            />

            {/* Bottom Navigation */}
            <BottomNav
                activeTab={activeTab}
                onTabChange={setActiveTab}
                world={world}
                badgeCounts={{ notifications: 5 }}
            />

            <style>{`
                @keyframes refresh-spin {
                    from { transform: translateX(-50%) rotate(0deg); }
                    to { transform: translateX(-50%) rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// SEPARATE WORLD HOME SCREENS
// ============================================

export const BoyHomeScreen: React.FC<Omit<HomeScreenProps, 'world'>> = (props) => (
    <HomeScreen {...props} world="boy" />
);

export const GirlHomeScreen: React.FC<Omit<HomeScreenProps, 'world'>> = (props) => (
    <HomeScreen {...props} world="girl" />
);

export const FemboyHomeScreen: React.FC<Omit<HomeScreenProps, 'world'>> = (props) => (
    <HomeScreen {...props} world="femboy" />
);

export const ClassicHomeScreen: React.FC<Omit<HomeScreenProps, 'world'>> = (props) => (
    <HomeScreen {...props} world="classic" />
);

// ============================================
// EXPORTS
// ============================================

export default {
    HomeScreen,
    HeroBanner,
    SectionHeader,
    HorizontalScroll,
    FloatingActionButton,
    BottomNav,
    BoyHomeScreen,
    GirlHomeScreen,
    FemboyHomeScreen,
    ClassicHomeScreen
};