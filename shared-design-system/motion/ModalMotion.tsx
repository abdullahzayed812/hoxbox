/**
 * HOXBOX Motion Design System - Modal Motion Components
 * Animated modal/dialog components
 */

import React, { useState, useEffect } from 'react';

// ============================================
// MODAL MOTION TYPES
// ============================================

interface ModalMotionProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    variant?: 'slide' | 'scale' | 'fade' | 'flip';
    theme?: 'boy' | 'girl' | 'femboy';
}

interface DrawerMotionProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    position?: 'left' | 'right' | 'top' | 'bottom';
    theme?: 'boy' | 'girl' | 'femboy';
}

interface BottomSheetMotionProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    theme?: 'boy' | 'girl' | 'femboy';
}

// ============================================
// THEME STYLES
// ============================================

const themeStyles = {
    boy: {
        primary: '#2563EB',
        surface: '#1E293B',
        background: 'rgba(15, 23, 42, 0.95)'
    },
    girl: {
        primary: '#EC4899',
        surface: '#831843',
        background: 'rgba(74, 5, 25, 0.95)'
    },
    femboy: {
        primary: '#8B5CF6',
        surface: '#1E1B4B',
        background: 'rgba(15, 10, 31, 0.95)'
    }
};

// ============================================
// MODAL MOTION BASE
// ============================================

export const ModalMotion: React.FC<ModalMotionProps> = ({
    isOpen,
    onClose,
    children,
    variant = 'scale',
    theme = 'femboy'
}) => {
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsAnimating(true);
            document.body.style.overflow = 'hidden';
        } else {
            const timer = setTimeout(() => {
                setIsAnimating(false);
                document.body.style.overflow = 'unset';
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isAnimating && !isOpen) return null;

    const getAnimation = () => {
        switch (variant) {
            case 'slide':
                return isOpen 
                    ? { enter: 'translateY(0)', exit: 'translateY(100%)' }
                    : { enter: 'translateY(100%)', exit: 'translateY(0)' };
            case 'scale':
                return isOpen 
                    ? { enter: 'scale(1) opacity(1)', exit: 'scale(0.8) opacity(0)' }
                    : { enter: 'scale(0.8) opacity(0)', exit: 'scale(1) opacity(1)' };
            case 'fade':
                return isOpen 
                    ? { enter: 'opacity(1)', exit: 'opacity(0)' }
                    : { enter: 'opacity(0)', exit: 'opacity(1)' };
            case 'flip':
                return isOpen 
                    ? { enter: 'rotateY(0)', exit: 'rotateY(90deg)' }
                    : { enter: 'rotateY(90deg)', exit: 'rotateY(0)' };
            default:
                return { enter: 'scale(1)', exit: 'scale(0.8)' };
        }
    };

    const animation = getAnimation();

    return (
        <div className="fixed inset-0 z-50">
            {/* Backdrop */}
            <div
                className="absolute inset-0"
                style={{ background: themeStyles[theme].background }}
                onClick={onClose}
            />

            {/* Modal */}
            <div
                className="relative flex items-center justify-center min-h-screen p-4"
                onClick={onClose}
            >
                <div
                    onClick={(e) => e.stopPropagation()}
                    style={{
                        transform: animation.enter.includes('translateY(0)') ? 'translateY(0)' : 
                                  animation.enter.includes('scale(1)') ? 'scale(1)' : 'none',
                        opacity: animation.enter.includes('opacity(1)') ? 1 : 
                                animation.enter.includes('opacity(0)') ? 0 : 1,
                        transformOrigin: 'center',
                        animation: `modal-${variant}-${isOpen ? 'in' : 'out'} 0.3s ease forwards`
                    }}
                >
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ background: themeStyles[theme].surface }}
                    >
                        <span style={{ color: themeStyles[theme].primary }}>✕</span>
                    </button>
                    
                    {children}
                </div>
            </div>

            <style>{`
                @keyframes modal-scale-in {
                    from { transform: scale(0.8); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                @keyframes modal-scale-out {
                    from { transform: scale(1); opacity: 1; }
                    to { transform: scale(0.8); opacity: 0; }
                }
                @keyframes modal-slide-in {
                    from { transform: translateY(100%); }
                    to { transform: translateY(0); }
                }
                @keyframes modal-slide-out {
                    from { transform: translateY(0); }
                    to { transform: translateY(100%); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// DRAWER MOTION
// ============================================

export const DrawerMotion: React.FC<DrawerMotionProps> = ({
    isOpen,
    onClose,
    children,
    position = 'right',
    theme = 'femboy'
}) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
            document.body.style.overflow = 'hidden';
        } else {
            setTimeout(() => setIsVisible(false), 300);
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    const getTransform = () => {
        if (!isVisible && !isOpen) return 'translateX(100%)';
        if (isOpen) return 'translateX(0)';
        return position === 'left' || position === 'right' 
            ? 'translateX(100%)' 
            : 'translateY(100%)';
    };

    const positionStyles = {
        right: { top: 0, bottom: 0, right: 0, width: '80%', maxWidth: 400 },
        left: { top: 0, bottom: 0, left: 0, width: '80%', maxWidth: 400 },
        top: { top: 0, left: 0, right: 0, height: '50%' },
        bottom: { bottom: 0, left: 0, right: 0, height: '50%' }
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-50">
            <div
                className="absolute inset-0"
                style={{ background: 'rgba(0,0,0,0.5)' }}
                onClick={onClose}
            />
            <div
                className="absolute transition-transform duration-300 ease-out"
                style={{
                    ...positionStyles[position],
                    background: themeStyles[theme].surface,
                    transform: getTransform()
                }}
            >
                <div className="p-4">
                    <button onClick={onClose} className="mb-4">
                        <span style={{ color: themeStyles[theme].primary }}>✕</span>
                    </button>
                    {children}
                </div>
            </div>
        </div>
    );
};

// ============================================
// BOTTOM SHEET MOTION
// ============================================

export const BottomSheetMotion: React.FC<BottomSheetMotionProps> = ({
    isOpen,
    onClose,
    children,
    theme = 'femboy'
}) => {
    const [dragY, setDragY] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    const handleDrag = (e: React.TouchEvent | React.MouseEvent) => {
        if (isDragging) {
            const y = (e as any).touches?.[0]?.clientY || (e as any).clientY;
            setDragY(Math.max(0, y - 100));
        }
    };

    return (
        <DrawerMotion
            isOpen={isOpen}
            onClose={onClose}
            position="bottom"
            theme={theme}
        >
            {/* Drag handle */}
            <div
                className="w-12 h-1 bg-gray-500 rounded-full mx-auto mb-4 cursor-pointer"
                onMouseDown={() => setIsDragging(true)}
                onMouseUp={() => { setIsDragging(false); if (dragY > 100) onClose(); setDragY(0); }}
                onMouseLeave={() => { setIsDragging(false); setDragY(0); }}
                onMouseMove={handleDrag}
                onTouchStart={() => setIsDragging(true)}
                onTouchEnd={() => { setIsDragging(false); if (dragY > 100) onClose(); setDragY(0); }}
                onTouchMove={handleDrag}
            />
            
            <div style={{ transform: `translateY(${dragY}px)` }}>
                {children}
            </div>
        </DrawerMotion>
    );
};

// ============================================
// POPUP MOTION (toast-like)
// ============================================

interface PopupMotionProps {
    message: string;
    type?: 'success' | 'error' | 'info' | 'warning';
    isVisible: boolean;
    onHide: () => void;
    duration?: number;
    theme?: 'boy' | 'girl' | 'femboy';
}

export const PopupMotion: React.FC<PopupMotionProps> = ({
    message,
    type = 'info',
    isVisible,
    onHide,
    duration = 3000,
    theme = 'femboy'
}) => {
    useEffect(() => {
        if (isVisible && duration > 0) {
            const timer = setTimeout(onHide, duration);
            return () => clearTimeout(timer);
        }
    }, [isVisible, duration, onHide]);

    const colors = {
        success: '#22C55E',
        error: '#EF4444',
        info: themeStyles[theme].primary,
        warning: '#EAB308'
    };

    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };

    if (!isVisible) return null;

    return (
        <div
            className="fixed top-4 left-1/2 z-50 px-6 py-3 rounded-xl shadow-lg"
            style={{
                background: themeStyles[theme].surface,
                border: `1px solid ${colors[type]}`,
                color: themeStyles[theme].text,
                transform: 'translateX(-50%)',
                animation: 'popup-slide-in 0.3s ease'
            }}
        >
            <div className="flex items-center gap-3">
                <span style={{ color: colors[type] }}>{icons[type]}</span>
                <span>{message}</span>
            </div>
            
            <style>{`
                @keyframes popup-slide-in {
                    from { transform: translateX(-50%) translateY(-20px); opacity: 0; }
                    to { transform: translateX(-50%) translateY(0); opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default {
    ModalMotion,
    DrawerMotion,
    BottomSheetMotion,
    PopupMotion
};