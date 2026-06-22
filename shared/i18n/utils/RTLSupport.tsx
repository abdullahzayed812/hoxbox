/**
 * HOXBOX i18n - RTL Support Utilities
 * Handles RTL layout mirroring for Arabic
 */

import React from 'react';

// ============================================
// RTL UTILITIES
// ============================================

/**
 * Check if current language is RTL
 */
export function isRTL(languageCode: string): boolean {
    return languageCode === 'ar';
}

/**
 * Get flip class for icons (only flip in RTL)
 */
export function getFlipClass(direction: 'ltr' | 'rtl'): string {
    return direction === 'rtl' ? 'flip-rtl' : '';
}

/**
 * Get alignment class based on direction
 */
export function getAlignment(direction: 'ltr' | 'rtl'): 'left' | 'right' {
    return direction === 'rtl' ? 'right' : 'left';
}

/**
 * Get CSS transform for RTL flip
 */
export function getRTLTransform(element: 'icon' | 'button' | 'chevron' | 'arrow'): string {
    return ''; // Apply via CSS classes
}

/**
 * Get margin/padding class that respects RTL
 */
export function getRTLSpacing(direction: 'ltr' | 'rtl', type: 'margin' | 'padding'): {
    start: string;
    end: string;
} {
    if (direction === 'rtl') {
        return {
            start: type === 'margin' ? 'mr' : 'pr',
            end: type === 'margin' ? 'ml' : 'pl'
        };
    }
    return {
        start: type === 'margin' ? 'ml' : 'pl',
        end: type === 'margin' ? 'mr' : 'pr'
    };
}

// ============================================
// RTL STYLES
// ============================================

export const RTL_STYLES = `
/* RTL Support for HOXBOX */

/* Base RTL handling */
[dir="rtl"] {
    direction: rtl;
    text-align: right;
}

[dir="rtl"] body {
    direction: rtl;
}

/* Flip icons in RTL */
[dir="rtl"] .icon-flip-rtl {
    transform: scaleX(-1);
}

/* Alignment adjustments */
[dir="rtl"] .text-start {
    text-align: right;
}

[dir="rtl"] .text-end {
    text-align: left;
}

/* Flex direction flip */
[dir="rtl"] .flex-row {
    flex-direction: row-reverse;
}

/* Justify content flip */
[dir="rtl"] .justify-start {
    justify-content: flex-end;
}

[dir="rtl"] .justify-end {
    justify-content: flex-start;
}

/* Navigation adjustments */
[dir="rtl"] .ml-auto {
    margin-left: 0;
    margin-right: auto;
}

[dir="rtl"] .mr-auto {
    margin-right: 0;
    margin-left: auto;
}

/* Padding adjustments */
[dir="rtl"] .pl-0 { padding-left: 0; padding-right: 0; }
[dir="rtl"] .pl-1 { padding-left: 0; padding-right: 0.25rem; }
[dir="rtl"] .pl-2 { padding-left: 0; padding-right: 0.5rem; }
[dir="rtl"] .pl-3 { padding-left: 0; padding-right: 0.75rem; }
[dir="rtl"] .pl-4 { padding-left: 0; padding-right: 1rem; }
[dir="rtl"] .pl-6 { padding-left: 0; padding-right: 1.5rem; }
[dir="rtl"] .pl-8 { padding-left: 0; padding-right: 2rem; }

[dir="rtl"] .pr-0 { padding-right: 0; padding-left: 0; }
[dir="rtl"] .pr-1 { padding-right: 0; padding-left: 0.25rem; }
[dir="rtl"] .pr-2 { padding-right: 0; padding-left: 0.5rem; }
[dir="rtl"] .pr-3 { padding-right: 0; padding-left: 0.75rem; }
[dir="rtl"] .pr-4 { padding-right: 0; padding-left: 1rem; }
[dir="rtl"] .pr-6 { padding-right: 0; padding-left: 1.5rem; }
[dir-rtl"] .pr-8 { padding-right: 0; padding-left: 2rem; }

/* Margin adjustments */
[dir="rtl"] .ml-0 { margin-left: 0; margin-right: 0; }
[dir="rtl"] .ml-1 { margin-left: 0; margin-right: 0.25rem; }
[dir="rtl"] .ml-2 { margin-left: 0; margin-right: 0.5rem; }
[dir="rtl"] .ml-3 { margin-left: 0; margin-right: 0.75rem; }
[dir="rtl"] .ml-4 { margin-left: 0; margin-right: 1rem; }
[dir="rtl"] .ml-6 { margin-left: 0; margin-right: 1.5rem; }
[dir="rtl"] .ml-8 { margin-left: 0; margin-right: 2rem; }

[dir="rtl"] .mr-0 { margin-right: 0; margin-left: 0; }
[dir="rtl"] .mr-1 { margin-right: 0; margin-left: 0.25rem; }
[dir="rtl"] .mr-2 { margin-right: 0; margin-left: 0.5rem; }
[dir="rtl"] .mr-3 { margin-right: 0; margin-left: 0.75rem; }
[dir="rtl"] .mr-4 { margin-right: 0; margin-left: 1rem; }
[dir="rtl"] .mr-6 { margin-right: 0; margin-left: 1.5rem; }
[dir="rtl"] .mr-8 { margin-right: 0; margin-left: 2rem; }

/* Border radius adjustments */
[dir="rtl"] .rounded-l-lg { border-radius: 0.5rem; border-top-left-radius: 0; border-bottom-left-radius: 0; }
[dir="rtl"] .rounded-r-lg { border-radius: 0.5rem; border-top-right-radius: 0; border-bottom-right-radius: 0; }

/* Scroll indicators */
[dir="rtl"] .scroll-arrow-left { transform: scaleX(-1); }
[dir="rtl"] .scroll-arrow-right { transform: scaleX(-1); }

/* Video player - keep as is (don't flip video controls) */
[dir="rtl"] .video-controls {
    direction: ltr;
}

/* Cards - flip internal layout */
[dir="rtl"] .card-content {
    flex-direction: row-reverse;
}

/* Forms - RTL input alignment */
[dir="rtl"] input, 
[dir="rtl"] textarea {
    text-align: right;
}

/* Tables - maintain readability */
[dir="rtl"] table th,
[dir="rtl"] table td {
    text-align: right;
}

/* Tabs/Navigation */
[dir="rtl"] .nav-item {
    flex-direction: row-reverse;
}

/* Modal positions */
[dir="rtl"] .modal-close {
    left: 1rem;
    right: auto;
}

/* Progress bars - keep direction */
[dir="rtl"] .progress-bar {
    direction: ltr;
}
`;

// ============================================
// RTL COMPONENT WRAPPER
// ============================================

interface RTLSwitchProps {
    children: React.ReactNode;
    className?: string;
}

export const RTLWrapper: React.FC<RTLSwitchProps> = ({ children, className = '' }) => {
    return (
        <>
            <style>{RTL_STYLES}</style>
            <div className={`rtl-aware ${className}`}>
                {children}
            </div>
        </>
    );
};

// ============================================
// ICON FLIP COMPONENT
// ============================================

interface FlipIconProps {
    children: React.ReactNode;
    flip?: boolean;
    className?: string;
}

export const FlipIcon: React.FC<FlipIconProps> = ({ children, flip = false, className = '' }) => {
    return (
        <span className={`inline-flex items-center justify-center ${flip ? 'icon-flip-rtl' : ''} ${className}`}>
            {children}
        </span>
    );
};

// ============================================
// RTL AWARE CONTAINER
// ============================================

interface RTLAwareContainerProps {
    children: React.ReactNode;
    direction: 'ltr' | 'rtl';
    className?: string;
}

export const RTLAwareContainer: React.FC<RTLAwareContainerProps> = ({ 
    children, 
    direction, 
    className = '' 
}) => {
    return (
        <div 
            className={className}
            dir={direction}
            lang={direction === 'rtl' ? 'ar' : 'en'}
        >
            {children}
        </div>
    );
};

// ============================================
// TRANSLATION HOOKS
// ============================================

/**
 * Hook to get direction-based classes
 */
export function useRTLClasses() {
    const isRTL = document.documentElement.dir === 'rtl';
    const direction = isRTL ? 'rtl' : 'ltr';

    return {
        isRTL,
        direction,
        start: isRTL ? 'right' : 'left',
        end: isRTL ? 'left' : 'right',
        textAlign: isRTL ? 'right' : 'left',
        flexDirection: isRTL ? 'row-reverse' : 'row',
        getSpacing: (side: 'start' | 'end', size: number) => {
            const prop = isRTL ? (side === 'start' ? 'mr' : 'ml') : (side === 'start' ? 'ml' : 'mr');
            return `${prop}-${size}`;
        }
    };
}

// ============================================
// EXPORTS
// ============================================

export default {
    isRTL,
    getFlipClass,
    getAlignment,
    getRTLSpacing,
    RTL_STYLES,
    RTLWrapper,
    FlipIcon,
    RTLAwareContainer,
    useRTLClasses
};