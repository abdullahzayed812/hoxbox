/**
 * HOXBOX Shared Element Navigation System
 * Netflix/TikTok/Discord-style transitions
 */

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

// ============================================
// TYPES
// ============================================

export interface SharedElementData {
    id: string;
    rect: DOMRect;
    src: string;
    alt: string;
}

export interface TransitionConfig {
    duration: number;
    easing: string;
    scale?: boolean;
    rotate?: boolean;
    blur?: boolean;
}

export interface NavigationContextValue {
    registerElement: (id: string, element: HTMLElement) => void;
    unregisterElement: (id: string) => void;
    getElementData: (id: string) => SharedElementData | null;
    startTransition: (fromId: string, toId: string) => Promise<void>;
    currentTransition: string | null;
    isTransitioning: boolean;
}

// ============================================
// CONTEXT
// ============================================

const SharedNavigationContext = createContext<NavigationContextValue>({
    registerElement: () => {},
    unregisterElement: () => {},
    getElementData: () => null,
    startTransition: async () => {},
    currentTransition: null,
    isTransitioning: false
});

// ============================================
// PROVIDER
// ============================================

export const SharedNavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [elements, setElements] = useState<Map<string, HTMLElement>>(new Map());
    const [currentTransition, setCurrentTransition] = useState<string | null>(null);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const registerElement = useCallback((id: string, element: HTMLElement) => {
        setElements(prev => new Map(prev).set(id, element));
    }, []);

    const unregisterElement = useCallback((id: string) => {
        setElements(prev => {
            const next = new Map(prev);
            next.delete(id);
            return next;
        });
    }, []);

    const getElementData = useCallback((id: string): SharedElementData | null => {
        const element = elements.get(id);
        if (!element) return null;

        const rect = element.getBoundingClientRect();
        const img = element.querySelector('img') || element;

        return {
            id,
            rect,
            src: (img as HTMLImageElement).src || '',
            alt: (img as HTMLImageElement).alt || id
        };
    }, [elements]);

    const startTransition = useCallback(async (fromId: string, toId: string): Promise<void> => {
        const from = elements.get(fromId);
        const to = elements.get(toId);

        if (!from || !to) return;

        setIsTransitioning(true);
        setCurrentTransition(fromId);

        // Calculate positions
        const fromRect = from.getBoundingClientRect();
        const toRect = to.getBoundingClientRect();

        // Trigger animation
        from.style.transition = 'all 400ms cubic-bezier(0.34, 1.56, 0.64, 1)';
        from.style.transform = `translate(${toRect.left - fromRect.left}px, ${toRect.top - fromRect.top}px) scale(${toRect.width / fromRect.width})`;

        await new Promise(resolve => setTimeout(resolve, 400));

        setIsTransitioning(false);
        setCurrentTransition(null);

        from.style.transition = '';
        from.style.transform = '';
    }, [elements]);

    return (
        <SharedNavigationContext.Provider
            value={{ registerElement, unregisterElement, getElementData, startTransition, currentTransition, isTransitioning }}
        >
            {children}
        </SharedNavigationContext.Provider>
    );
};

// ============================================
// HOOK
// ============================================

export const useSharedNavigation = () => useContext(SharedNavigationContext);

// ============================================
// SHARED ELEMENT HOOK (Component-level)
// ============================================

export const useSharedElement = (id: string) => {
    const ref = useRef<HTMLDivElement>(null);
    const { registerElement, unregisterElement } = useSharedNavigation();

    React.useEffect(() => {
        if (ref.current) {
            registerElement(id, ref.current);
        }
        return () => unregisterElement(id);
    }, [id, registerElement, unregisterElement]);

    return ref;
};

// ============================================
// TRANSITION TYPES
// ============================================

export const TRANSITION_TYPES = {
    fade: { duration: 300, easing: 'ease-out' },
    scale: { duration: 400, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
    slide: { duration: 350, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    morph: { duration: 500, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    flip: { duration: 600, easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)' },
    zoom: { duration: 400, easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)' }
};

// ============================================
// SHARED IMAGE COMPONENT
// ============================================

interface SharedImageProps {
    id: string;
    src: string;
    alt: string;
    className?: string;
    style?: React.CSSProperties;
    onClick?: () => void;
    priority?: 'high' | 'low';
}

export const SharedImage: React.FC<SharedImageProps> = ({
    id,
    src,
    alt,
    className = '',
    style = {},
    onClick,
    priority = 'low'
}) => {
    const ref = useSharedElement(id);
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState(false);

    return (
        <div
            ref={ref}
            className={`shared-image ${className}`}
            style={{
                ...style,
                overflow: 'hidden',
                borderRadius: 'inherit'
            }}
            onClick={onClick}
            data-shared-id={id}
        >
            {!loaded && !error && (
                <div className="absolute inset-0 bg-gray-800 animate-pulse" />
            )}
            {error ? (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-gray-500">
                    <span>Image failed</span>
                </div>
            ) : (
                <img
                    src={src}
                    alt={alt}
                    loading={priority === 'high' ? 'eager' : 'lazy'}
                    onLoad={() => setLoaded(true)}
                    onError={() => setError(true)}
                    className="w-full h-full object-cover transition-opacity duration-300"
                    style={{ opacity: loaded ? 1 : 0 }}
                />
            )}
        </div>
    );
};

// ============================================
// SHARED CARD COMPONENT (Drama/Movie)
// ============================================

interface SharedCardProps {
    id: string;
    image: string;
    title: string;
    subtitle?: string;
    onClick?: () => void;
    world?: 'boy' | 'girl' | 'femboy';
    size?: 'small' | 'medium' | 'large';
}

export const SharedCard: React.FC<SharedCardProps> = ({
    id,
    image,
    title,
    subtitle,
    onClick,
    world = 'femboy',
    size = 'medium'
}) => {
    const ref = useSharedElement(id);
    
    const worldColors = {
        boy: { primary: '#00D4FF', glow: 'rgba(0, 212, 255, 0.3)' },
        girl: { primary: '#FF69B4', glow: 'rgba(255, 105, 180, 0.3)' },
        femboy: { primary: '#C084FC', glow: 'rgba(192, 132, 252, 0.3)' }
    }[world];

    const sizes = {
        small: { width: 120, height: 180 },
        medium: { width: 160, height: 240 },
        large: { width: 200, height: 300 }
    };

    return (
        <div
            ref={ref}
            className="relative cursor-pointer group"
            style={{
                width: sizes[size].width,
                height: sizes[size].height,
                borderRadius: 16,
                overflow: 'hidden'
            }}
            onClick={onClick}
            data-shared-id={id}
        >
            {/* Image */}
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Gradient overlay */}
            <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
            />

            {/* Glow on hover */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                    boxShadow: `0 0 30px ${worldColors.glow}, inset 0 0 30px ${worldColors.glow}`
                }}
            />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-white font-bold text-sm truncate">{title}</h3>
                {subtitle && (
                    <p className="text-gray-400 text-xs truncate">{subtitle}</p>
                )}
            </div>

            {/* Play indicator */}
            <div
                className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ background: worldColors.primary }}
            >
                <span className="text-white text-sm">▶</span>
            </div>
        </div>
    );
};

// ============================================
// PAGE TRANSITION WRAPPER
// ============================================

interface PageTransitionProps {
    children: React.ReactNode;
    type?: keyof typeof TRANSITION_TYPES;
    direction?: 'forward' | 'backward';
}

export const PageTransition: React.FC<PageTransitionProps> = ({
    children,
    type = 'fade',
    direction = 'forward'
}) => {
    const [visible, setVisible] = useState(true);
    const config = TRANSITION_TYPES[type];

    React.useEffect(() => {
        setVisible(false);
        const timer = setTimeout(() => setVisible(true), 50);
        return () => clearTimeout(timer);
    }, []);

    const getTransform = () => {
        switch (type) {
            case 'slide':
                return direction === 'forward' ? 'translateX(20px)' : 'translateX(-20px)';
            case 'scale':
                return 'scale(0.95)';
            case 'zoom':
                return 'scale(1.05)';
            default:
                return 'translateY(10px)';
        }
    };

    return (
        <div
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0) scale(1)' : getTransform(),
                transition: `all ${config.duration}ms ${config.easing}`,
                willChange: 'opacity, transform'
            }}
        >
            {children}
        </div>
    );
};

// ============================================
// EXPORTS
// ============================================

export default {
    SharedNavigationProvider,
    useSharedNavigation,
    useSharedElement,
    SharedImage,
    SharedCard,
    PageTransition,
    TRANSITION_TYPES
};