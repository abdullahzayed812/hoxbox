/**
 * HOXBOX World Login Screens V2
 * Animated Login Screens for Each World
 * 
 * Features:
 * - World-specific themes and colors
 * - Animated form elements
 * - Character interactions
 * - Social login buttons
 * - Validation feedback
 */

import React, { useState, useCallback, useRef } from 'react';
import { WorldType } from './WorldAnimationEngine';
import { LivingButton, SocialButton } from './LivingButtons';
import { AnimatedInput } from './FormElements';

// ============================================
// TYPES
// ============================================

interface LoginScreenProps {
    onLogin?: (credentials: { email: string; password: string }) => void;
    onRegister?: () => void;
    onForgotPassword?: () => void;
    onGuestMode?: () => void;
    world?: WorldType;
}

interface FormFieldProps {
    label: string;
    type?: 'text' | 'email' | 'password';
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    world?: WorldType;
    error?: string;
    success?: boolean;
}

// ============================================
// WORLD CONFIGURATIONS
// ============================================

const WORLD_LOGIN_CONFIG: Record<WorldType, {
    name: string;
    tagline: string;
    characterEmoji: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        glow: string;
        background: string;
        surface: string;
        inputBg: string;
        inputBorder: string;
    };
    animations: {
        inputFocus: string;
        buttonHover: string;
        formAppear: string;
    };
    decorativeElements: string[];
}> = {
    boy: {
        name: 'BOY WORLD',
        tagline: 'مرحباً أيها البطل!',
        characterEmoji: '🦸',
        colors: {
            primary: '#2563EB',
            secondary: '#3B82F6',
            accent: '#00D4FF',
            glow: 'rgba(37, 99, 235, 0.6)',
            background: '#0A0F1A',
            surface: '#1E293B',
            inputBg: '#0F172A',
            inputBorder: 'rgba(37, 99, 235, 0.3)'
        },
        animations: {
            inputFocus: 'cyber-pulse',
            buttonHover: 'electric-charge',
            formAppear: 'slide-up-bounce'
        },
        decorativeElements: ['⚡', '🔥', '💪', '⚔️', '🏆']
    },
    girl: {
        name: 'GIRL WORLD',
        tagline: 'مرحباً يا أميرة!',
        characterEmoji: '👸',
        colors: {
            primary: '#EC4899',
            secondary: '#F472B6',
            accent: '#FF69B4',
            glow: 'rgba(236, 72, 153, 0.6)',
            background: '#1A0512',
            surface: '#831843',
            inputBg: '#2D0A1A',
            inputBorder: 'rgba(236, 72, 153, 0.3)'
        },
        animations: {
            inputFocus: 'heart-glow',
            buttonHover: 'sparkle-burst',
            formAppear: 'float-appear'
        },
        decorativeElements: ['💖', '🌸', '✨', '💕', '🌺']
    },
    femboy: {
        name: 'FEMBOY WORLD',
        tagline: 'مرحباً يا مميز!',
        characterEmoji: '💎',
        colors: {
            primary: '#8B5CF6',
            secondary: '#A78BFA',
            accent: '#C084FC',
            glow: 'rgba(139, 92, 246, 0.6)',
            background: '#0A0514',
            surface: '#1E1B4B',
            inputBg: '#15082A',
            inputBorder: 'rgba(139, 92, 246, 0.3)'
        },
        animations: {
            inputFocus: 'crystal-shine',
            buttonHover: 'glow-expand',
            formAppear: 'fade-scale-in'
        },
        decorativeElements: ['💎', '✨', '🌟', '💜', '🔮']
    }
};

// ============================================
// ANIMATED INPUT COMPONENT
// ============================================

interface AnimatedInputProps {
    label: string;
    type?: 'text' | 'email' | 'password';
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    world?: WorldType;
    error?: string;
    success?: boolean;
    icon?: React.ReactNode;
}

export const AnimatedInput: React.FC<AnimatedInputProps> = ({
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    world = 'femboy',
    error,
    success,
    icon
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const config = WORLD_LOGIN_CONFIG[world];

    return (
        <div
            className={`animated-input-container input-${world}`}
            style={{
                position: 'relative',
                marginBottom: '20px'
            }}
        >
            {/* Label */}
            <label
                style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: isFocused ? config.colors.primary : 'rgba(255,255,255,0.6)',
                    fontSize: '14px',
                    fontWeight: 600,
                    transition: 'color 0.3s ease',
                    transform: isFocused ? 'translateY(0)' : 'none',
                    fontFamily: 'inherit'
                }}
            >
                {label}
            </label>

            {/* Input Wrapper */}
            <div
                className="input-wrapper"
                style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center'
                }}
            >
                {/* Icon */}
                {icon && (
                    <span
                        className="input-icon"
                        style={{
                            position: 'absolute',
                            left: '16px',
                            color: isFocused ? config.colors.primary : 'rgba(255,255,255,0.4)',
                            transition: 'color 0.3s ease',
                            fontSize: '18px',
                            zIndex: 1
                        }}
                    >
                        {icon}
                    </span>
                )}

                {/* Input */}
                <input
                    type={type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className={`animated-input input-field-${world}`}
                    style={{
                        width: '100%',
                        padding: icon ? '16px 16px 16px 48px' : '16px',
                        background: config.colors.inputBg,
                        border: `2px solid ${
                            error ? '#EF4444' :
                            success ? '#22C55E' :
                            isFocused ? config.colors.primary : config.colors.inputBorder
                        }`,
                        borderRadius: '12px',
                        color: '#FFFFFF',
                        fontSize: '16px',
                        outline: 'none',
                        transition: 'all 0.3s ease',
                        boxShadow: isFocused
                            ? `0 0 20px ${error ? 'rgba(239, 68, 68, 0.4)' : success ? 'rgba(34, 197, 94, 0.4)' : config.colors.glow}`
                            : 'none'
                    }}
                />

                {/* Focus Animation */}
                {isFocused && (
                    <div
                        className="focus-ring"
                        style={{
                            position: 'absolute',
                            inset: '-4px',
                            borderRadius: '16px',
                            border: `2px solid ${config.colors.primary}40`,
                            animation: 'focus-ring-pulse 1.5s ease-in-out infinite',
                            pointerEvents: 'none'
                        }}
                    />
                )}
            </div>

            {/* Error/Success Message */}
            {(error || success) && (
                <p
                    style={{
                        marginTop: '8px',
                        fontSize: '12px',
                        color: error ? '#EF4444' : '#22C55E',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        animation: 'shake 0.5s ease-in-out'
                    }}
                >
                    {error || success}
                </p>
            )}

            <style>{`
                @keyframes focus-ring-pulse {
                    0%, 100% { opacity: 0.5; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.02); }
                }
                
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    20%, 60% { transform: translateX(-5px); }
                    40%, 80% { transform: translateX(5px); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// DECORATIVE BACKGROUND
// ============================================

interface DecorativeBackgroundProps {
    world: WorldType;
    intensity?: 'low' | 'medium' | 'high';
}

const DecorativeBackground: React.FC<DecorativeBackgroundProps> = ({
    world,
    intensity = 'medium'
}) => {
    const config = WORLD_LOGIN_CONFIG[world];
    const elements = config.decorativeElements;
    const count = intensity === 'low' ? 5 : intensity === 'medium' ? 10 : 15;

    return (
        <div
            className={`decorative-bg decorative-${world}`}
            style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                pointerEvents: 'none'
            }}
        >
            {/* Floating Elements */}
            {[...Array(count)].map((_, i) => (
                <div
                    key={i}
                    className="floating-element"
                    style={{
                        position: 'absolute',
                        fontSize: `${20 + Math.random() * 30}px`,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        opacity: 0.1 + Math.random() * 0.1,
                        animation: `float-${world} ${5 + Math.random() * 5}s ease-in-out infinite`,
                        animationDelay: `${Math.random() * 2}s`,
                        transform: `rotate(${Math.random() * 30 - 15}deg)`
                    }}
                >
                    {elements[i % elements.length]}
                </div>
            ))}

            {/* Gradient Orbs */}
            <div
                className="gradient-orb orb-1"
                style={{
                    position: 'absolute',
                    width: '300px',
                    height: '300px',
                    background: `radial-gradient(circle, ${config.colors.primary}20 0%, transparent 70%)`,
                    borderRadius: '50%',
                    top: '-100px',
                    right: '-100px',
                    animation: 'orb-pulse 4s ease-in-out infinite'
                }}
            />
            <div
                className="gradient-orb orb-2"
                style={{
                    position: 'absolute',
                    width: '200px',
                    height: '200px',
                    background: `radial-gradient(circle, ${config.colors.accent}15 0%, transparent 70%)`,
                    borderRadius: '50%',
                    bottom: '-50px',
                    left: '-50px',
                    animation: 'orb-pulse 5s ease-in-out infinite reverse'
                }}
            />

            <style>{`
                @keyframes float-boy {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    50% { transform: translateY(-30px) rotate(10deg); }
                }
                
                @keyframes float-girl {
                    0%, 100% { transform: translateY(0) scale(1); }
                    50% { transform: translateY(-20px) scale(1.1); }
                }
                
                @keyframes float-femboy {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(10px, -25px); }
                }
                
                @keyframes orb-pulse {
                    0%, 100% { transform: scale(1); opacity: 0.5; }
                    50% { transform: scale(1.2); opacity: 0.8; }
                }
            `}</style>
        </div>
    );
};

// ============================================
// CHARACTER WELCOME
// ============================================

interface CharacterWelcomeProps {
    world: WorldType;
    tagline?: string;
}

const CharacterWelcome: React.FC<CharacterWelcomeProps> = ({ world, tagline }) => {
    const config = WORLD_LOGIN_CONFIG[world];
    const [isAnimated, setIsAnimated] = useState(false);

    React.useEffect(() => {
        setTimeout(() => setIsAnimated(true), 300);
    }, []);

    return (
        <div
            className={`character-welcome welcome-${world}`}
            style={{
                textAlign: 'center',
                marginBottom: '40px'
            }}
        >
            {/* Character */}
            <div
                className="welcome-character"
                style={{
                    fontSize: '80px',
                    marginBottom: '20px',
                    transform: isAnimated ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.5)',
                    opacity: isAnimated ? 1 : 0,
                    transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    filter: `drop-shadow(0 0 30px ${config.colors.glow})`
                }}
            >
                {config.characterEmoji}
            </div>

            {/* Title */}
            <h1
                className="welcome-title"
                style={{
                    fontSize: '28px',
                    fontWeight: 800,
                    color: config.colors.primary,
                    marginBottom: '8px',
                    transform: isAnimated ? 'translateY(0)' : 'translateY(20px)',
                    opacity: isAnimated ? 1 : 0,
                    transition: 'all 0.6s ease 0.2s',
                    textShadow: `0 0 20px ${config.colors.glow}`
                }}
            >
                HOXBOX
            </h1>

            {/* Tagline */}
            <p
                className="welcome-tagline"
                style={{
                    fontSize: '16px',
                    color: 'rgba(255,255,255,0.7)',
                    transform: isAnimated ? 'translateY(0)' : 'translateY(20px)',
                    opacity: isAnimated ? 1 : 0,
                    transition: 'all 0.6s ease 0.3s'
                }}
            >
                {tagline || config.tagline}
            </p>
        </div>
    );
};

// ============================================
// MAIN LOGIN SCREEN
// ============================================

export const WorldLoginScreen: React.FC<LoginScreenProps> = ({
    onLogin,
    onRegister,
    onForgotPassword,
    onGuestMode,
    world = 'femboy'
}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    const config = WORLD_LOGIN_CONFIG[world];

    const validateForm = useCallback(() => {
        const newErrors: { email?: string; password?: string } = {};

        if (!email) {
            newErrors.email = 'البريد الإلكتروني مطلوب';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'البريد الإلكتروني غير صالح';
        }

        if (!password) {
            newErrors.password = 'كلمة المرور مطلوبة';
        } else if (password.length < 6) {
            newErrors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [email, password]);

    const handleSubmit = useCallback(async () => {
        if (!validateForm()) return;

        setLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            onLogin?.({ email, password });
        } finally {
            setLoading(false);
        }
    }, [validateForm, onLogin, email, password]);

    return (
        <div
            className={`login-screen login-${world}`}
            style={{
                minHeight: '100vh',
                background: `linear-gradient(135deg, ${config.colors.background} 0%, ${config.colors.surface} 100%)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Decorative Background */}
            <DecorativeBackground world={world} intensity="medium" />

            {/* Content */}
            <div
                className="login-content"
                style={{
                    position: 'relative',
                    zIndex: 1,
                    width: '100%',
                    maxWidth: '400px'
                }}
            >
                {/* Character Welcome */}
                <CharacterWelcome world={world} />

                {/* Form */}
                <div
                    className="login-form"
                    style={{
                        background: `${config.colors.surface}80`,
                        backdropFilter: 'blur(20px)',
                        borderRadius: '24px',
                        padding: '32px',
                        border: `1px solid ${config.colors.primary}30`
                    }}
                >
                    {/* Email Input */}
                    <AnimatedInput
                        label="البريد الإلكتروني"
                        type="email"
                        value={email}
                        onChange={setEmail}
                        placeholder="example@email.com"
                        world={world}
                        error={errors.email}
                        icon="📧"
                    />

                    {/* Password Input */}
                    <AnimatedInput
                        label="كلمة المرور"
                        type="password"
                        value={password}
                        onChange={setPassword}
                        placeholder="••••••••"
                        world={world}
                        error={errors.password}
                        icon="🔒"
                    />

                    {/* Forgot Password */}
                    <button
                        onClick={onForgotPassword}
                        className="forgot-password"
                        style={{
                            background: 'none',
                            border: 'none',
                            color: config.colors.primary,
                            fontSize: '14px',
                            cursor: 'pointer',
                            marginBottom: '24px',
                            textDecoration: 'underline',
                            alignSelf: 'flex-end'
                        }}
                    >
                        نسيت كلمة المرور؟
                    </button>

                    {/* Submit Button */}
                    <LivingButton
                        onClick={handleSubmit}
                        variant="primary"
                        size="large"
                        world={world}
                        disabled={loading}
                        showRipple={true}
                        showGlow={true}
                        className="w-full"
                    >
                        {loading ? 'جاري التحميل...' : 'تسجيل الدخول'}
                    </LivingButton>

                    {/* Divider */}
                    <div
                        className="divider"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            margin: '24px 0',
                            color: 'rgba(255,255,255,0.4)',
                            fontSize: '14px'
                        }}
                    >
                        <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.2)' }} />
                        <span style={{ padding: '0 16px' }}>أو</span>
                        <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.2)' }} />
                    </div>

                    {/* Social Login */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <SocialButton type="google" onClick={() => {}} world={world} fullWidth />
                        <SocialButton type="apple" onClick={() => {}} world={world} fullWidth />
                        <SocialButton type="phone" onClick={() => {}} world={world} fullWidth />
                    </div>

                    {/* Register Link */}
                    <p
                        style={{
                            textAlign: 'center',
                            marginTop: '24px',
                            color: 'rgba(255,255,255,0.6)',
                            fontSize: '14px'
                        }}
                    >
                        ليس لديك حساب؟{' '}
                        <button
                            onClick={onRegister}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: config.colors.primary,
                                fontWeight: 700,
                                cursor: 'pointer'
                            }}
                        >
                            إنشاء حساب
                        </button>
                    </p>

                    {/* Guest Mode */}
                    <div style={{ marginTop: '20px', textAlign: 'center' }}>
                        <button
                            onClick={onGuestMode}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'rgba(255,255,255,0.5)',
                                fontSize: '13px',
                                cursor: 'pointer',
                                textDecoration: 'underline'
                            }}
                        >
                            تصفح كضيف
                        </button>
                    </div>
                </div>
            </div>

            {/* World Badge */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    color: config.colors.primary,
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    opacity: 0.5
                }}
            >
                {config.name}
            </div>
        </div>
    );
};

// ============================================
// SEPARATE WORLD LOGIN SCREENS
// ============================================

export const BoyLoginScreen: React.FC<Omit<LoginScreenProps, 'world'>> = (props) => (
    <WorldLoginScreen {...props} world="boy" />
);

export const GirlLoginScreen: React.FC<Omit<LoginScreenProps, 'world'>> = (props) => (
    <WorldLoginScreen {...props} world="girl" />
);

export const FemboyLoginScreen: React.FC<Omit<LoginScreenProps, 'world'>> = (props) => (
    <WorldLoginScreen {...props} world="femboy" />
);

// ============================================
// EXPORTS
// ============================================

export default {
    WorldLoginScreen,
    BoyLoginScreen,
    GirlLoginScreen,
    FemboyLoginScreen,
    AnimatedInput,
    CharacterWelcome,
    DecorativeBackground
};