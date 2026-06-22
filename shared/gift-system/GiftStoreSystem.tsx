/**
 * HOXBOX Gift Store System V3
 * Anime-style gifts & emotes with animated effects
 * 
 * Features:
 * - Animated gift icons with glow effects
 * - Long press to trigger event
 * - Event animation (explosion, celebration)
 * - Character greeting system
 * - Store UI with premium design
 * - Nitro-style aesthetics
 */

import React, { useState, useCallback, useRef, useEffect } from 'react';

// ============================================
// TYPES
// ============================================

export type WorldType = 'classic' | 'boy' | 'girl' | 'femboy';

export interface GiftItem {
    id: string;
    name: string;
    nameAr: string;
    emoji: string;
    price: number;
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
    animation: 'sparkle' | 'explosion' | 'rain' | 'burst' | 'cascade';
    description: string;
    world: WorldType;
}

export interface GiftEvent {
    id: string;
    giftId: string;
    senderId: string;
    senderName: string;
    timestamp: Date;
    animated: boolean;
}

// ============================================
// WORLD COLORS
// ============================================

const WORLD_GIFT_COLORS: Record<WorldType, {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    background: string;
    surface: string;
    rarityColors: {
        common: string;
        rare: string;
        epic: string;
        legendary: string;
    };
}> = {
    classic: {
        primary: '#6366F1',
        secondary: '#8B5CF6',
        accent: '#10B981',
        glow: 'rgba(99, 102, 241, 0.8)',
        background: '#0F172A',
        surface: '#1E293B',
        rarityColors: {
            common: '#94A3B8',
            rare: '#3B82F6',
            epic: '#8B5CF6',
            legendary: '#F59E0B'
        }
    },
    boy: {
        primary: '#FF3D00',
        secondary: '#FFEA00',
        accent: '#00E5FF',
        glow: 'rgba(255, 58, 0, 0.8)',
        background: '#0A0A0F',
        surface: '#1A1A24',
        rarityColors: {
            common: '#94A3B8',
            rare: '#00E5FF',
            epic: '#FF3D00',
            legendary: '#FFEA00'
        }
    },
    girl: {
        primary: '#FF69B4',
        secondary: '#FF9ECB',
        accent: '#FF1493',
        glow: 'rgba(255, 105, 180, 0.8)',
        background: '#1A0512',
        surface: '#831843',
        rarityColors: {
            common: '#F9A8D4',
            rare: '#FF69B4',
            epic: '#FF1493',
            legendary: '#FFD700'
        }
    },
    femboy: {
        primary: '#9B59B6',
        secondary: '#00D4FF',
        accent: '#E91E63',
        glow: 'rgba(155, 89, 182, 0.8)',
        background: '#0F0A1F',
        surface: '#1E1B4B',
        rarityColors: {
            common: '#A78BFA',
            rare: '#00D4FF',
            epic: '#9B59B6',
            legendary: '#E91E63'
        }
    }
};

// ============================================
// SAMPLE GIFTS DATA (أنمي فاخرة)
// ============================================

export const GIFT_CATALOG: GiftItem[] = [
    // BOY WORLD GIFTS
    {
        id: 'boy_spark_bomb',
        name: 'Spark Bomb',
        nameAr: 'قنبلة شرارات',
        emoji: '💥',
        price: 100,
        rarity: 'common',
        animation: 'explosion',
        description: 'انفجار شرارات قوي',
        world: 'boy'
    },
    {
        id: 'boy_thunder_bolt',
        name: 'Thunder Bolt',
        nameAr: 'صاعقة молния',
        emoji: '⚡',
        price: 250,
        rarity: 'rare',
        animation: 'burst',
        description: 'قوة الصاعقة',
        world: 'boy'
    },
    {
        id: 'boy_fire_dragon',
        name: 'Fire Dragon',
        nameAr: 'تنين النار',
        emoji: '🔥',
        price: 500,
        rarity: 'epic',
        animation: 'cascade',
        description: 'سيل ناري من التنين',
        world: 'boy'
    },
    {
        id: 'boy_galaxy_blast',
        name: 'Galaxy Blast',
        nameAr: 'انفجار المجرة',
        emoji: '🌌',
        price: 1000,
        rarity: 'legendary',
        animation: 'explosion',
        description: 'انفجار مجري',
        world: 'boy'
    },

    // GIRL WORLD GIFTS
    {
        id: 'girl_heart_rain',
        name: 'Heart Rain',
        nameAr: 'أمطار القلوب',
        emoji: '💖',
        price: 100,
        rarity: 'common',
        animation: 'rain',
        description: 'أمطار قلوب جميلة',
        world: 'girl'
    },
    {
        id: 'girl_sakura_bloom',
        name: 'Sakura Bloom',
        nameAr: 'زهرة الساكورا',
        emoji: '🌸',
        price: 250,
        rarity: 'rare',
        animation: 'burst',
        description: 'انفجار زهر الساكورا',
        world: 'girl'
    },
    {
        id: 'girl_fairy_wand',
        name: 'Fairy Wand',
        nameAr: 'عصا الجنية',
        emoji: '🪄',
        price: 500,
        rarity: 'epic',
        animation: 'sparkle',
        description: 'أمطار سحرية لامعة',
        world: 'girl'
    },
    {
        id: 'girl_princess_crown',
        name: 'Princess Crown',
        nameAr: 'تاج الأميرة',
        emoji: '👑',
        price: 1000,
        rarity: 'legendary',
        animation: 'cascade',
        description: 'سيل لؤلؤي ملكي',
        world: 'girl'
    },

    // FEMBOY WORLD GIFTS
    {
        id: 'femboy_diamond_rain',
        name: 'Diamond Rain',
        nameAr: 'مطر الألماس',
        emoji: '💎',
        price: 100,
        rarity: 'common',
        animation: 'rain',
        description: 'أمطار كريستال',
        world: 'femboy'
    },
    {
        id: 'femboy_neon_pulse',
        name: 'Neon Pulse',
        nameAr: 'نبض النيون',
        emoji: '💜',
        price: 250,
        rarity: 'rare',
        animation: 'burst',
        description: 'انفجار نيون',
        world: 'femboy'
    },
    {
        id: 'femboy_crystal_prism',
        name: 'Crystal Prism',
        nameAr: 'منشور الكريستال',
        emoji: '🔮',
        price: 500,
        rarity: 'epic',
        animation: 'sparkle',
        description: 'عرض ألوان بريزم',
        world: 'femboy'
    },
    {
        id: 'femboy_stardust_galaxy',
        name: 'Stardust Galaxy',
        nameAr: 'مجرة غبار النجوم',
        emoji: '🌟',
        price: 1000,
        rarity: 'legendary',
        animation: 'cascade',
        description: 'انفجار كوني نجمي',
        world: 'femboy'
    },

    // CLASSIC GIFTS
    {
        id: 'classic_coin_fountain',
        name: 'Coin Fountain',
        nameAr: 'نافورة العملات',
        emoji: '🪙',
        price: 100,
        rarity: 'common',
        animation: 'rain',
        description: 'أمطار عملات ذهبية',
        world: 'classic'
    },
    {
        id: 'classic_gem_shower',
        name: 'Gem Shower',
        nameAr: 'مطر الجواهر',
        emoji: '💠',
        price: 250,
        rarity: 'rare',
        animation: 'burst',
        description: 'انفجار جواهر ثمينة',
        world: 'classic'
    },
    {
        id: 'classic_rocket_blast',
        name: 'Rocket Blast',
        nameAr: 'انفجار الصاروخ',
        emoji: '🚀',
        price: 500,
        rarity: 'epic',
        animation: 'explosion',
        description: 'انفجار الصاروخ',
        world: 'classic'
    },
    {
        id: 'classic_supernova',
        name: 'Supernova',
        nameAr: 'المستعر الأعظم',
        emoji: '💫',
        price: 1000,
        rarity: 'legendary',
        animation: 'cascade',
        description: 'انفجار كوني نهائي',
        world: 'classic'
    }
];

// ============================================
// GIFT ANIMATION HOOKS
// ============================================

interface Particle {
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    rotation: number;
    opacity: number;
}

const useGiftAnimation = (world: WorldType) => {
    const [particles, setParticles] = useState<Particle[]>([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const idRef = useRef(0);

    const config = WORLD_GIFT_COLORS[world];

    const triggerAnimation = useCallback((type: GiftItem['animation'], x: number, y: number) => {
        setIsAnimating(true);
        const particleCount = type === 'cascade' ? 60 : type === 'explosion' ? 50 : 40;
        const newParticles: Particle[] = [];

        for (let i = 0; i < particleCount; i++) {
            const angle = (i / particleCount) * Math.PI * 2;
            const speed = 3 + Math.random() * 6;
            
            newParticles.push({
                id: ++idRef.current,
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - (type === 'rain' ? 8 : 0),
                size: 10 + Math.random() * 20,
                color: type === 'rain' 
                    ? config.rarityColors.common 
                    : type === 'explosion'
                    ? config.rarityColors.epic
                    : type === 'sparkle'
                    ? config.rarityColors.legendary
                    : config.primary,
                rotation: Math.random() * 360,
                opacity: 1
            });
        }

        setParticles(prev => [...prev, ...newParticles]);

        // Animation loop
        let frame = 0;
        const maxFrames = type === 'cascade' ? 150 : 80;
        
        const animate = () => {
            frame++;
            if (frame >= maxFrames) {
                setParticles([]);
                setIsAnimating(false);
                return;
            }

            setParticles(prev => 
                prev.map(p => ({
                    ...p,
                    x: p.x + p.vx,
                    y: p.y + p.vy,
                    vy: p.vy + 0.15,
                    rotation: p.rotation + 8,
                    opacity: p.opacity - 0.012,
                    size: p.size * 0.97
                })).filter(p => p.opacity > 0 && p.y < (typeof window !== 'undefined' ? window.innerHeight : 1000))
            );

            requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
    }, [config]);

    return { particles, isAnimating, triggerAnimation };
};

// ============================================
// GLOW EFFECT COMPONENT
// ============================================

const GlowEffect: React.FC<{
    color: string;
    intensity?: number;
    children: React.ReactNode;
}> = ({ color, intensity = 1, children }) => (
    <div
        style={{
            position: 'relative',
            filter: `drop-shadow(0 0 ${12 * intensity}px ${color})`
        }}
    >
        {children}
    </div>
);

// ============================================
// GIFT CARD COMPONENT
// ============================================

interface GiftCardProps {
    gift: GiftItem;
    world: WorldType;
    onPurchase?: (gift: GiftItem) => void;
    onLongPress?: (gift: GiftItem, x: number, y: number) => void;
    isOwned?: boolean;
}

const GiftCard: React.FC<GiftCardProps> = ({
    gift,
    world,
    onPurchase,
    onLongPress,
    isOwned = false
}) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isPressed, setIsPressed] = useState(false);
    const [pressTimer, setPressTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    
    const config = WORLD_GIFT_COLORS[world];
    const rarityColor = config.rarityColors[gift.rarity];

    const handleMouseDown = () => {
        setIsPressed(true);
        const timer = setTimeout(() => {
            if (cardRef.current) {
                const rect = cardRef.current.getBoundingClientRect();
                onLongPress?.(gift, rect.left + rect.width / 2, rect.top + rect.height / 2);
            }
        }, 600);
        setPressTimer(timer);
    };

    const handleMouseUp = () => {
        setIsPressed(false);
        if (pressTimer) {
            clearTimeout(pressTimer);
            setPressTimer(null);
        }
    };

    return (
        <div
            ref={cardRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsHovered(false); handleMouseUp(); }}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onClick={() => !isPressed && onPurchase?.(gift)}
            className={`gift-card rarity-${gift.rarity}`}
            style={{
                position: 'relative',
                padding: '16px',
                borderRadius: '16px',
                background: `${config.surface}`,
                border: `2px solid ${isHovered ? rarityColor : 'transparent'}`,
                cursor: 'pointer',
                transform: isPressed 
                    ? 'scale(0.95)' 
                    : isHovered 
                    ? 'scale(1.05)' 
                    : 'scale(1)',
                transition: 'all 0.2s ease',
                boxShadow: isHovered 
                    ? `0 0 40px ${rarityColor}80, 0 10px 30px rgba(0,0,0,0.5)` 
                    : '0 4px 15px rgba(0,0,0,0.3)',
                overflow: 'hidden'
            }}
        >
            {/* Animated Glow Background */}
            {isHovered && (
                <div
                    style={{
                        position: 'absolute',
                        top: '-50%',
                        left: '-50%',
                        width: '200%',
                        height: '200%',
                        background: `radial-gradient(circle, ${rarityColor}30 0%, transparent 50%)`,
                        animation: 'glow-rotate 3s linear infinite',
                        pointerEvents: 'none'
                    }}
                />
            )}

            {/* Rarity Badge */}
            <div
                style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    padding: '4px 8px',
                    background: rarityColor,
                    borderRadius: '8px',
                    fontSize: '10px',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                    boxShadow: `0 0 10px ${rarityColor}`
                }}
            >
                {gift.rarity === 'legendary' ? 'أسطوري' : gift.rarity === 'epic' ? 'فاخر' : gift.rarity === 'rare' ? 'نادر' : 'عادي'}
            </div>

            {/* Gift Emoji */}
            <div
                style={{
                    fontSize: '48px',
                    textAlign: 'center',
                    marginBottom: '12px',
                    filter: isHovered ? `drop-shadow(0 0 25px ${rarityColor})` : 'none',
                    animation: isHovered ? 'emoji-bounce 0.5s ease-in-out infinite' : 'none'
                }}
            >
                <GlowEffect color={rarityColor} intensity={isHovered ? 2 : 0.5}>
                    {gift.emoji}
                </GlowEffect>
            </div>

            {/* Gift Name */}
            <h3
                style={{
                    color: '#FFFFFF',
                    fontSize: '14px',
                    fontWeight: 600,
                    textAlign: 'center',
                    marginBottom: '4px'
                }}
            >
                {gift.nameAr}
            </h3>

            {/* Price */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    color: config.accent,
                    fontSize: '16px',
                    fontWeight: 700
                }}
            >
                <span>🪙</span>
                <span>{gift.price}</span>
            </div>

            {/* Owned Badge */}
            {isOwned && (
                <div
                    style={{
                        position: 'absolute',
                        bottom: '8px',
                        left: '8px',
                        padding: '4px 8px',
                        background: '#22C55E',
                        borderRadius: '6px',
                        fontSize: '10px',
                        fontWeight: 600,
                        color: '#FFFFFF'
                    }}
                >
                    ✓ مُلك
                </div>
            )}

            {/* Long Press Indicator */}
            {isPressed && (
                <div
                    style={{
                        position: 'absolute',
                        bottom: '8px',
                        right: '8px',
                        fontSize: '10px',
                        color: 'rgba(255,255,255,0.6)'
                    }}
                >
                    🔒 اضغط مطولاً للحدث
                </div>
            )}

            <style>{`
                @keyframes glow-rotate {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                
                @keyframes emoji-bounce {
                    0%, 100% { transform: scale(1) translateY(0); }
                    50% { transform: scale(1.15) translateY(-8px); }
                }
                
                .gift-card.rarity-legendary {
                    background: linear-gradient(135deg, ${config.surface} 0%, ${rarityColor}20 100%);
                    animation: legendary-pulse 2s ease-in-out infinite;
                }
                
                @keyframes legendary-pulse {
                    0%, 100% { box-shadow: 0 0 20px ${rarityColor}40; }
                    50% { box-shadow: 0 0 40px ${rarityColor}80; }
                }
            `}</style>
        </div>
    );
};

// ============================================
// CHARACTER GREETING SYSTEM
// ============================================

interface CharacterGreetingProps {
    world: WorldType;
    eventType: 'gift_received' | 'celebration' | 'milestone';
    senderName?: string;
    onComplete?: () => void;
}

const CharacterGreeting: React.FC<CharacterGreetingProps> = ({
    world,
    eventType,
    senderName,
    onComplete
}) => {
    const [phase, setPhase] = useState<'enter' | 'greet' | 'celebrate' | 'exit'>('enter');
    const config = WORLD_GIFT_COLORS[world];

    const characterEmoji = {
        classic: '✨',
        boy: '⚡',
        girl: '💖',
        femboy: '💎'
    }[world];

    const greetingText = {
        gift_received: `شكراً ${senderName || 'صديقي'}! 🎁`,
        celebration: '🎉 أحسنت! 🎉',
        milestone: '🌟 إنجاز رائع! 🌟'
    }[eventType];

    useEffect(() => {
        const timers = [
            setTimeout(() => setPhase('greet'), 300),
            setTimeout(() => setPhase('celebrate'), 800),
            setTimeout(() => setPhase('exit'), 2000),
            setTimeout(() => onComplete?.(), 2500)
        ];
        return () => timers.forEach(clearTimeout);
    }, [onComplete]);

    return (
        <div
            style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                pointerEvents: 'none'
            }}
        >
            {/* Character */}
            <div
                style={{
                    fontSize: phase === 'enter' ? '0px' : phase === 'greet' ? '72px' : '96px',
                    transform: `
                        scale(${phase === 'enter' ? 0 : phase === 'celebrate' ? 1.4 : 1})
                        rotate(${phase === 'celebrate' ? 15 : 0}deg)
                    `,
                    opacity: phase === 'exit' ? 0 : 1,
                    transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    filter: `drop-shadow(0 0 50px ${config.glow})`,
                    animation: phase === 'celebrate' ? 'character-dance 0.4s ease-in-out infinite' : 'none'
                }}
            >
                {characterEmoji}
            </div>

            {/* Greeting Text */}
            <div
                style={{
                    marginTop: '24px',
                    padding: '16px 32px',
                    background: `${config.primary}CC`,
                    borderRadius: '24px',
                    color: '#FFFFFF',
                    fontSize: '20px',
                    fontWeight: 700,
                    opacity: phase === 'greet' || phase === 'celebrate' ? 1 : 0,
                    transform: phase === 'celebrate' ? 'scale(1.15)' : 'scale(1)',
                    transition: 'all 0.3s ease',
                    boxShadow: `0 0 40px ${config.glow}`,
                    backdropFilter: 'blur(10px)'
                }}
            >
                {greetingText}
            </div>

            {/* Celebration Particles */}
            {phase === 'celebrate' && (
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        width: '300px',
                        height: '300px',
                        transform: 'translate(-50%, -50%)'
                    }}
                >
                    {[...Array(16)].map((_, i) => (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                fontSize: '24px',
                                left: '50%',
                                top: '50%',
                                animation: `celebrate-particle 1.2s ease-out ${i * 0.08}s forwards`,
                                ['--angle' as string]: `${i * 22.5}deg`
                            }}
                        >
                            {['🎉', '✨', '💫', '⭐', '🌟', '💖', '🔥', '⚡'][i % 8]}
                        </div>
                    ))}
                </div>
            )}

            <style>{`
                @keyframes character-dance {
                    0%, 100% { transform: scale(1.4) rotate(-8deg) translateY(0); }
                    50% { transform: scale(1.5) rotate(8deg) translateY(-15px); }
                }
                
                @keyframes celebrate-particle {
                    0% {
                        transform: translate(-50%, -50%) rotate(var(--angle)) translateY(0) scale(0);
                        opacity: 1;
                    }
                    50% {
                        opacity: 1;
                    }
                    100% {
                        transform: translate(-50%, -50%) rotate(var(--angle)) translateY(-150px) scale(1.5);
                        opacity: 0;
                    }
                }
            `}</style>
        </div>
    );
};

// ============================================
// GIFT STORE MAIN COMPONENT
// ============================================

interface GiftStoreProps {
    world: WorldType;
    userCoins: number;
    onPurchase?: (gift: GiftItem) => void;
    onSendGift?: (gift: GiftItem, recipientId: string) => void;
    onTriggerEvent?: (gift: GiftItem, x: number, y: number) => void;
}

export const GiftStore: React.FC<GiftStoreProps> = ({
    world,
    userCoins,
    onPurchase,
    onSendGift,
    onTriggerEvent
}) => {
    const [selectedCategory, setSelectedCategory] = useState<WorldType | 'all'>('all');
    const [selectedRarity, setSelectedRarity] = useState<string>('all');
    const [showPurchaseModal, setShowPurchaseModal] = useState(false);
    const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
    const [showGreeting, setShowGreeting] = useState(false);
    const [greetingType, setGreetingType] = useState<'gift_received' | 'celebration' | 'milestone'>('gift_received');
    
    const config = WORLD_GIFT_COLORS[world];
    const { particles, triggerAnimation } = useGiftAnimation(world);

    const filteredGifts = GIFT_CATALOG.filter(gift => {
        const matchesWorld = selectedCategory === 'all' || gift.world === selectedCategory;
        const matchesRarity = selectedRarity === 'all' || gift.rarity === selectedRarity;
        return matchesWorld && matchesRarity;
    });

    const handleGiftLongPress = (gift: GiftItem, x: number, y: number) => {
        triggerAnimation(gift.animation, x, y);
        setGreetingType('gift_received');
        setShowGreeting(true);
        onTriggerEvent?.(gift, x, y);
    };

    const handlePurchase = (gift: GiftItem) => {
        setSelectedGift(gift);
        setShowPurchaseModal(true);
    };

    const confirmPurchase = () => {
        if (selectedGift && userCoins >= selectedGift.price) {
            onPurchase?.(selectedGift);
            setShowPurchaseModal(false);
            setSelectedGift(null);
            setGreetingType('celebration');
            setShowGreeting(true);
        }
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                background: config.background,
                padding: '20px',
                paddingBottom: '100px'
            }}
        >
            {/* Header */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '24px'
                }}
            >
                <h1 style={{ color: '#FFFFFF', fontSize: '28px', fontWeight: 700 }}>
                    🎁 متجر الهدايا
                </h1>
                
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 20px',
                        background: `${config.accent}20`,
                        borderRadius: '24px',
                        border: `1px solid ${config.accent}50`,
                        color: config.accent,
                        fontWeight: 700,
                        fontSize: '16px'
                    }}
                >
                    <span>🪙</span>
                    <span>{userCoins.toLocaleString()}</span>
                </div>
            </div>

            {/* Category Filter */}
            <div
                style={{
                    display: 'flex',
                    gap: '10px',
                    marginBottom: '20px',
                    overflowX: 'auto',
                    paddingBottom: '12px'
                }}
            >
                {[
                    { key: 'all', label: '🌟 الكل' },
                    { key: 'classic', label: '📺 كلاسيك' },
                    { key: 'boy', label: '⚡ BOY' },
                    { key: 'girl', label: '💖 GIRL' },
                    { key: 'femboy', label: '💎 FEMBOY' }
                ].map(cat => (
                    <button
                        key={cat.key}
                        onClick={() => setSelectedCategory(cat.key as WorldType | 'all')}
                        style={{
                            padding: '10px 20px',
                            background: selectedCategory === cat.key ? config.primary : `${config.primary}30`,
                            border: 'none',
                            borderRadius: '20px',
                            color: '#FFFFFF',
                            fontSize: '14px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            boxShadow: selectedCategory === cat.key ? `0 0 20px ${config.glow}` : 'none'
                        }}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            {/* Rarity Filter */}
            <div
                style={{
                    display: 'flex',
                    gap: '8px',
                    marginBottom: '24px'
                }}
            >
                {[
                    { key: 'all', label: 'الكل' },
                    { key: 'common', label: 'عادي', color: config.rarityColors.common },
                    { key: 'rare', label: 'نادر', color: config.rarityColors.rare },
                    { key: 'epic', label: 'فاخر', color: config.rarityColors.epic },
                    { key: 'legendary', label: 'أسطوري', color: config.rarityColors.legendary }
                ].map(rarity => (
                    <button
                        key={rarity.key}
                        onClick={() => setSelectedRarity(rarity.key)}
                        style={{
                            padding: '8px 16px',
                            background: selectedRarity === rarity.key 
                                ? (rarity.color || config.primary)
                                : 'transparent',
                            border: `1px solid ${rarity.color || config.primary}50`,
                            borderRadius: '12px',
                            color: '#FFFFFF',
                            fontSize: '12px',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}
                    >
                        {rarity.label}
                    </button>
                ))}
            </div>

            {/* Gift Grid */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                    gap: '16px'
                }}
            >
                {filteredGifts.map(gift => (
                    <GiftCard
                        key={gift.id}
                        gift={gift}
                        world={gift.world}
                        onPurchase={handlePurchase}
                        onLongPress={handleGiftLongPress}
                    />
                ))}
            </div>

            {/* Particles Container */}
            {particles.map(particle => (
                <div
                    key={particle.id}
                    style={{
                        position: 'fixed',
                        left: particle.x,
                        top: particle.y,
                        width: particle.size,
                        height: particle.size,
                        background: particle.color,
                        borderRadius: particle.size > 12 ? '50%' : '2px',
                        opacity: particle.opacity,
                        pointerEvents: 'none',
                        transform: `rotate(${particle.rotation}deg)`,
                        boxShadow: `0 0 15px ${particle.color}`,
                        zIndex: 9998
                    }}
                />
            ))}

            {/* Character Greeting */}
            {showGreeting && (
                <CharacterGreeting
                    world={world}
                    eventType={greetingType}
                    onComplete={() => setShowGreeting(false)}
                />
            )}

            {/* Purchase Modal */}
            {showPurchaseModal && selectedGift && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0,0,0,0.85)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        backdropFilter: 'blur(10px)'
                    }}
                    onClick={() => setShowPurchaseModal(false)}
                >
                    <div
                        style={{
                            background: config.surface,
                            borderRadius: '24px',
                            padding: '32px',
                            maxWidth: '340px',
                            width: '90%',
                            border: `2px solid ${config.rarityColors[selectedGift.rarity]}`,
                            boxShadow: `0 0 60px ${config.glow}`
                        }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div style={{ fontSize: '80px', textAlign: 'center', marginBottom: '20px' }}>
                            <GlowEffect color={config.rarityColors[selectedGift.rarity]} intensity={2}>
                                {selectedGift.emoji}
                            </GlowEffect>
                        </div>
                        
                        <h3 style={{ color: '#FFFFFF', textAlign: 'center', marginBottom: '8px', fontSize: '20px' }}>
                            {selectedGift.nameAr}
                        </h3>
                        
                        <p style={{ color: 'rgba(255,255,255,0.6)', textAlign: 'center', fontSize: '14px', marginBottom: '8px' }}>
                            {selectedGift.description}
                        </p>

                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                margin: '20px 0',
                                color: config.accent,
                                fontSize: '28px',
                                fontWeight: 700
                            }}
                        >
                            <span>🪙</span>
                            <span>{selectedGift.price.toLocaleString()}</span>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button
                                onClick={() => setShowPurchaseModal(false)}
                                style={{
                                    flex: 1,
                                    padding: '14px',
                                    background: 'rgba(255,255,255,0.1)',
                                    border: 'none',
                                    borderRadius: '14px',
                                    color: '#FFFFFF',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    cursor: 'pointer'
                                }}
                            >
                                إلغاء
                            </button>
                            <button
                                onClick={confirmPurchase}
                                disabled={userCoins < selectedGift.price}
                                style={{
                                    flex: 1,
                                    padding: '14px',
                                    background: userCoins >= selectedGift.price ? config.primary : '#444',
                                    border: 'none',
                                    borderRadius: '14px',
                                    color: '#FFFFFF',
                                    fontSize: '14px',
                                    fontWeight: 700,
                                    cursor: userCoins >= selectedGift.price ? 'pointer' : 'not-allowed',
                                    boxShadow: userCoins >= selectedGift.price ? `0 0 20px ${config.glow}` : 'none'
                                }}
                            >
                                {userCoins >= selectedGift.price ? 'شراء الآن' : 'لا تملك كافية'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// ============================================
// EXPORTS
// ============================================

export default {
    GiftStore,
    GIFT_CATALOG,
    CharacterGreeting,
    WORLD_GIFT_COLORS
};