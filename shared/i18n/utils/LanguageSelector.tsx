/**
 * HOXBOX i18n - Language Selector Component
 * Beautiful modal for language selection
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useLocale, LANGUAGES, LanguageCode, LanguageConfig } from './LocaleProvider';

// ============================================
// LANGUAGE SELECTOR MODAL
// ============================================

interface LanguageSelectorProps {
    variant?: 'button' | 'dropdown' | 'modal';
    showFlags?: boolean;
    onLanguageChange?: (lang: LanguageCode) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
    variant = 'button',
    showFlags = true,
    onLanguageChange
}) => {
    const { language, setLanguage, t, isRTL } = useLocale();
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (!target.closest('.language-selector-container')) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('click', handleClickOutside);
            return () => document.removeEventListener('click', handleClickOutside);
        }
    }, [isOpen]);

    // Filter languages by search
    const filteredLanguages = useMemo(() => {
        const allLanguages = Object.values(LANGUAGES);
        if (!search) return allLanguages;

        return allLanguages.filter(lang =>
            lang.name.toLowerCase().includes(search.toLowerCase()) ||
            lang.nativeName.toLowerCase().includes(search.toLowerCase())
        );
    }, [search]);

    // Handle language selection
    const handleSelect = (code: LanguageCode) => {
        setLanguage(code);
        onLanguageChange?.(code);
        setIsOpen(false);
        setSearch('');
    };

    const currentLang = LANGUAGES[language];

    // Button variant
    if (variant === 'button') {
        return (
            <div className="language-selector-container relative">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`
                        flex items-center gap-2 px-4 py-2 rounded-xl
                        bg-gray-800 hover:bg-gray-700 text-white
                        transition-all duration-200
                        border border-gray-700 hover:border-gray-600
                    `}
                >
                    {showFlags && <span className="text-xl">{currentLang.flag}</span>}
                    <span className="font-medium">{currentLang.nativeName}</span>
                    <svg className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>

                {isOpen && (
                    <LanguageDropdown 
                        languages={filteredLanguages}
                        currentLang={language}
                        onSelect={handleSelect}
                        search={search}
                        onSearchChange={setSearch}
                        isRTL={isRTL}
                        showFlags={showFlags}
                    />
                )}
            </div>
        );
    }

    // Dropdown variant
    if (variant === 'dropdown') {
        return (
            <div className="language-selector-container relative">
                <select
                    value={language}
                    onChange={(e) => handleSelect(e.target.value as LanguageCode)}
                    className={`
                        appearance-none px-4 py-2 pr-10 rounded-xl
                        bg-gray-800 text-white border border-gray-700
                        focus:outline-none focus:border-primary
                        cursor-pointer
                    `}
                    style={{ 
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='white' viewBox='0 0 24 24'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 0.75rem center',
                        backgroundSize: '1rem'
                    }}
                >
                    {Object.values(LANGUAGES).map(lang => (
                        <option key={lang.code} value={lang.code}>
                            {showFlags ? `${lang.flag} ${lang.nativeName}` : lang.nativeName}
                        </option>
                    ))}
                </select>
            </div>
        );
    }

    // Modal variant
    return (
        <div className="language-selector-container">
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-white transition-all"
            >
                {showFlags && <span className="text-xl">{currentLang.flag}</span>}
                <span className="font-medium">{currentLang.nativeName}</span>
            </button>

            {isOpen && (
                <LanguageModal
                    languages={filteredLanguages}
                    currentLang={language}
                    onSelect={handleSelect}
                    onClose={() => setIsOpen(false)}
                    search={search}
                    onSearchChange={setSearch}
                    isRTL={isRTL}
                    showFlags={showFlags}
                />
            )}
        </div>
    );
};

// ============================================
// LANGUAGE DROPDOWN
// ============================================

interface LanguageDropdownProps {
    languages: LanguageConfig[];
    currentLang: LanguageCode;
    onSelect: (code: LanguageCode) => void;
    search: string;
    onSearchChange: (value: string) => void;
    isRTL: boolean;
    showFlags: boolean;
}

const LanguageDropdown: React.FC<LanguageDropdownProps> = ({
    languages,
    currentLang,
    onSelect,
    search,
    onSearchChange,
    isRTL,
    showFlags
}) => {
    return (
        <div 
            className={`
                absolute top-full mt-2 z-50
                bg-gray-900 rounded-xl shadow-2xl border border-gray-700
                overflow-hidden min-w-[200px]
                ${isRTL ? 'left-0' : 'right-0'}
            `}
            onClick={(e) => e.stopPropagation()}
        >
            {/* Search */}
            <div className="p-2 border-b border-gray-700">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search languages..."
                    className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
            </div>

            {/* Language list */}
            <div className="max-h-[300px] overflow-y-auto">
                {languages.map(lang => (
                    <button
                        key={lang.code}
                        onClick={() => onSelect(lang.code)}
                        className={`
                            w-full flex items-center gap-3 px-4 py-3
                            hover:bg-gray-800 transition-colors
                            ${currentLang === lang.code ? 'bg-gray-800 text-primary' : 'text-white'}
                        `}
                    >
                        {showFlags && <span className="text-xl">{lang.flag}</span>}
                        <div className={`text-left ${isRTL ? 'text-right' : 'text-left'}`}>
                            <div className="font-medium">{lang.nativeName}</div>
                            <div className="text-xs text-gray-400">{lang.name}</div>
                        </div>
                        {currentLang === lang.code && (
                            <span className="ml-auto text-primary">✓</span>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

// ============================================
// LANGUAGE MODAL
// ============================================

interface LanguageModalProps {
    languages: LanguageConfig[];
    currentLang: LanguageCode;
    onSelect: (code: LanguageCode) => void;
    onClose: () => void;
    search: string;
    onSearchChange: (value: string) => void;
    isRTL: boolean;
    showFlags: boolean;
}

const LanguageModal: React.FC<LanguageModalProps> = ({
    languages,
    currentLang,
    onSelect,
    onClose,
    search,
    onSearchChange,
    isRTL,
    showFlags
}) => {
    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
            onClick={onClose}
        >
            <div 
                className="bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden border border-gray-700"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-700">
                    <h2 className="text-lg font-bold text-white">Select Language</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Search */}
                <div className="p-4 border-b border-gray-700">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search languages..."
                        className="w-full px-4 py-3 bg-gray-800 text-white rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>

                {/* Language list */}
                <div className="max-h-[400px] overflow-y-auto p-2">
                    {languages.map(lang => (
                        <button
                            key={lang.code}
                            onClick={() => onSelect(lang.code)}
                            className={`
                                w-full flex items-center gap-4 p-4
                                hover:bg-gray-800 transition-colors rounded-xl
                                ${currentLang === lang.code ? 'bg-gray-800 ring-2 ring-primary' : ''}
                            `}
                        >
                            {showFlags && <span className="text-3xl">{lang.flag}</span>}
                            <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                                <div className="font-bold text-white text-lg">{lang.nativeName}</div>
                                <div className="text-sm text-gray-400">{lang.name}</div>
                            </div>
                            {currentLang === lang.code && (
                                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                                    <span className="text-white text-sm">✓</span>
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

// ============================================
// TRANSLATED TEXT COMPONENT
// ============================================

interface TransProps {
    children: string;
    className?: string;
    style?: React.CSSProperties;
}

export const Trans: React.FC<TransProps> = ({ children, className, style }) => {
    const { t } = useLocale();
    return <span className={className} style={style}>{t(children)}</span>;
};

// ============================================
// THEME-ADAPTED LANGUAGE SELECTOR
// ============================================

interface ThemedLanguageSelectorProps {
    theme?: 'boy' | 'girl' | 'femboy';
    variant?: 'button' | 'dropdown' | 'modal';
}

export const ThemedLanguageSelector: React.FC<ThemedLanguageSelectorProps> = ({
    theme = 'femboy',
    variant = 'button'
}) => {
    const { t } = useLocale();

    const themeColors = {
        boy: { bg: 'bg-blue-600', hover: 'hover:bg-blue-500', ring: 'ring-blue-500' },
        girl: { bg: 'bg-pink-600', hover: 'hover:bg-pink-500', ring: 'ring-pink-500' },
        femboy: { bg: 'bg-purple-600', hover: 'hover:bg-purple-500', ring: 'ring-purple-500' }
    }[theme];

    return (
        <LanguageSelector 
            variant={variant}
            onLanguageChange={() => {}}
        />
    );
};

export default {
    LanguageSelector,
    LanguageModal,
    Trans,
    ThemedLanguageSelector
};