/**
 * HOXBOX i18n - Main Export
 * Enterprise-grade multilingual localization system
 */

// Core
export { 
    LocaleProvider, 
    useLocale, 
    LANGUAGES, 
    TRANSLATIONS,
    LanguageCode,
    LanguageConfig 
} from './core/LocaleProvider';

// Utilities
export { 
    LanguageSelector, 
    LanguageModal,
    Trans,
    ThemedLanguageSelector 
} from './utils/LanguageSelector';

export { 
    isRTL, 
    getFlipClass, 
    getAlignment, 
    RTL_STYLES,
    RTLWrapper,
    FlipIcon,
    RTLAwareContainer,
    useRTLClasses
} from './utils/RTLSupport';

// Version
export const i18nVersion = '1.0.0';

// Supported languages count
export const supportedLanguages = Object.keys(LANGUAGES).length;

export default {
    version: i18nVersion,
    supportedLanguages,
    languages: ['ar', 'en', 'es', 'fr', 'ru'],
    modules: [
        'LocaleProvider',
        'LanguageSelector',
        'Trans',
        'RTLSupport'
    ]
};