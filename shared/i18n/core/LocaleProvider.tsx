/**
 * HOXBOX i18n - Core Localization System
 * Enterprise-grade multilingual support
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

// ============================================
// TYPES
// ============================================

export type LanguageCode = 'ar' | 'en' | 'es' | 'fr' | 'ru';
export type Direction = 'ltr' | 'rtl';

export interface LanguageConfig {
    code: LanguageCode;
    name: string;
    nativeName: string;
    flag: string;
    direction: Direction;
    dateFormat: string;
}

export interface TranslationKey {
    key: string;
    ar: string;
    en: string;
    es: string;
    fr: string;
    ru: string;
}

export interface LocaleContextValue {
    language: LanguageCode;
    direction: Direction;
    setLanguage: (lang: LanguageCode) => void;
    t: (key: string, params?: Record<string, string | number>) => string;
    isRTL: boolean;
}

// ============================================
// LANGUAGE CONFIGURATIONS
// ============================================

export const LANGUAGES: Record<LanguageCode, LanguageConfig> = {
    ar: {
        code: 'ar',
        name: 'Arabic',
        nativeName: 'العربية',
        flag: '🇪🇬',
        direction: 'rtl',
        dateFormat: 'DD/MM/YYYY'
    },
    en: {
        code: 'en',
        name: 'English',
        nativeName: 'English',
        flag: '🇺🇸',
        direction: 'ltr',
        dateFormat: 'MM/DD/YYYY'
    },
    es: {
        code: 'es',
        name: 'Spanish',
        nativeName: 'Español',
        flag: '🇪🇸',
        direction: 'ltr',
        dateFormat: 'DD/MM/YYYY'
    },
    fr: {
        code: 'fr',
        name: 'French',
        nativeName: 'Français',
        flag: '🇫🇷',
        direction: 'ltr',
        dateFormat: 'DD/MM/YYYY'
    },
    ru: {
        code: 'ru',
        name: 'Russian',
        nativeName: 'Русский',
        flag: '🇷🇺',
        direction: 'ltr',
        dateFormat: 'DD.MM.YYYY'
    }
};

// ============================================
// TRANSLATIONS
// ============================================

const TRANSLATIONS: Record<string, Record<LanguageCode, string>> = {
    // ============================================
    // AUTHENTICATION
    // ============================================
    'auth.login': { ar: 'تسجيل الدخول', en: 'Login', es: 'Iniciar sesión', fr: 'Connexion', ru: 'Вход' },
    'auth.register': { ar: 'إنشاء حساب', en: 'Register', es: 'Registrarse', fr: "S'inscrire", ru: 'Регистрация' },
    'auth.logout': { ar: 'تسجيل الخروج', en: 'Logout', es: 'Cerrar sesión', fr: 'Déconnexion', ru: 'Выход' },
    'auth.email': { ar: 'البريد الإلكتروني', en: 'Email', es: 'Correo electrónico', fr: 'E-mail', ru: 'Электронная почта' },
    'auth.password': { ar: 'كلمة المرور', en: 'Password', es: 'Contraseña', fr: 'Mot de passe', ru: 'Пароль' },
    'auth.forgot_password': { ar: 'نسيت كلمة المرور؟', en: 'Forgot Password?', es: '¿Olvidaste tu contraseña?', fr: 'Mot de passe oublié ?', ru: 'Забыли пароль?' },
    'auth.reset_password': { ar: 'إعادة تعيين كلمة المرور', en: 'Reset Password', es: 'Restablecer contraseña', fr: 'Réinitialiser le mot de passe', ru: 'Сбросить пароль' },
    'auth.confirm_password': { ar: 'تأكيد كلمة المرور', en: 'Confirm Password', es: 'Confirmar contraseña', fr: 'Confirmer le mot de passe', ru: 'Подтвердите пароль' },
    'auth.login_title': { ar: 'مرحباً بعودتك', en: 'Welcome Back', es: 'Bienvenido de nuevo', fr: 'Bon retour', ru: 'С возвращением' },
    'auth.register_title': { ar: 'إنشاء حساب جديد', en: 'Create Account', es: 'Crear cuenta', fr: "Créer un compte", ru: 'Создать аккаунт' },

    // ============================================
    // NAVIGATION
    // ============================================
    'nav.home': { ar: 'الرئيسية', en: 'Home', es: 'Inicio', fr: 'Accueil', ru: 'Главная' },
    'nav.trending': { ar: 'الأكثر مشاهدة', en: 'Trending', es: 'Tendencias', fr: 'Tendances', ru: 'Популярное' },
    'nav.categories': { ar: 'التصنيفات', en: 'Categories', es: 'Categorías', fr: 'Catégories', ru: 'Категории' },
    'nav.search': { ar: 'البحث', en: 'Search', es: 'Buscar', fr: 'Rechercher', ru: 'Поиск' },
    'nav.wallet': { ar: 'المحفظة', en: 'Wallet', es: 'Billetera', fr: 'Portefeuille', ru: 'Кошелёк' },
    'nav.settings': { ar: 'الإعدادات', en: 'Settings', es: 'Configuración', fr: 'Paramètres', ru: 'Настройки' },
    'nav.profile': { ar: 'الملف الشخصي', en: 'Profile', es: 'Perfil', fr: 'Profil', ru: 'Профиль' },
    'nav.notifications': { ar: 'الإشعارات', en: 'Notifications', es: 'Notificaciones', fr: 'Notifications', ru: 'Уведомления' },

    // ============================================
    // HOME / DRAMA
    // ============================================
    'home.title': { ar: 'اكتشف عالماً من الدراما', en: 'Discover a World of Drama', es: 'Descubre un mundo de drama', fr: 'Découvrez un monde de drame', ru: 'Откройте мир драмы' },
    'home.continue_watching': { ar: 'متابعة المشاهدة', en: 'Continue Watching', es: 'Continuar viendo', fr: 'Continuer à regarder', ru: 'Продолжить просмотр' },
    'home.popular': { ar: 'الأكثر شعبية', en: 'Popular', es: 'Popular', fr: 'Populaire', ru: 'Популярное' },
    'home.new_releases': { ar: 'إصدارات جديدة', en: 'New Releases', es: 'Nuevos lanzamientos', fr: 'Nouveautés', ru: 'Новинки' },
    'home.recommended': { ar: 'موصى به لك', en: 'Recommended for You', es: 'Recomendado para ti', fr: 'Recommandé pour vous', ru: 'Рекомендовано для вас' },

    // ============================================
    // DRAMA DETAILS
    // ============================================
    'drama.episodes': { ar: 'الحلقات', en: 'Episodes', es: 'Episodios', fr: 'Épisodes', ru: 'Эпизоды' },
    'drama.synopsis': { ar: 'القصة', en: 'Synopsis', es: 'Sinopsis', fr: 'Synopsis', ru: 'Синопсис' },
    'drama.cast': { ar: 'الممثلون', en: 'Cast', es: 'Reparto', fr: 'Distribution', ru: 'Актёры' },
    'drama.related': { ar: 'أعمال مشابهة', en: 'Related', es: 'Relacionado', fr: 'Lié', ru: 'Похожее' },
    'drama.unlock': { ar: 'فتح الحلقة', en: 'Unlock Episode', es: 'Desbloquear episodio', fr: 'Déverrouiller', ru: 'Разблокировать' },
    'drama.watch_now': { ar: 'شاهد الآن', en: 'Watch Now', es: 'Ver ahora', fr: 'Regarder maintenant', ru: 'Смотреть сейчас' },

    // ============================================
    // WALLET & COINS
    // ============================================
    'wallet.title': { ar: 'المحفظة', en: 'Wallet', es: 'Billetera', fr: 'Portefeuille', ru: 'Кошелёк' },
    'wallet.balance': { ar: 'الرصيد', en: 'Balance', es: 'Saldo', fr: 'Solde', ru: 'Баланс' },
    'wallet.coins': { ar: 'عملات', en: 'Coins', es: 'Monedas', fr: 'Pièces', ru: 'Монеты' },
    'wallet.buy_coins': { ar: 'شراء عملات', en: 'Buy Coins', es: 'Comprar monedas', fr: 'Acheter des pièces', ru: 'Купить монеты' },
    'wallet.history': { ar: 'السجل', en: 'History', es: 'Historial', fr: 'Historique', ru: 'История' },
    'wallet.recharge': { ar: 'شحن', en: 'Recharge', es: 'Recargar', fr: 'Recharger', ru: 'Пополнить' },

    // ============================================
    // SHOP
    // ============================================
    'shop.title': { ar: 'المتجر', en: 'Shop', es: 'Tienda', fr: 'Boutique', ru: 'Магазин' },
    'shop.frames': { ar: 'إطارات', en: 'Frames', es: 'Marcos', fr: 'Cadres', ru: 'Рамки' },
    'shop.backgrounds': { ar: 'خلفيات', en: 'Backgrounds', es: 'Fondos', fr: 'Arrière-plans', ru: 'Фоны' },
    'shop.badges': { ar: 'شارات', en: 'Badges', es: 'Insignias', fr: 'Badges', ru: 'Значки' },
    'shop.titles': { ar: 'ألقاب', en: 'Titles', es: 'Títulos', fr: 'Titres', ru: 'Титулы' },
    'shop.purchase': { ar: 'شراء', en: 'Purchase', es: 'Comprar', fr: 'Acheter', ru: 'Купить' },
    'shop.price': { ar: 'السعر', en: 'Price', es: 'Precio', fr: 'Prix', ru: 'Цена' },

    // ============================================
    // INVENTORY
    // ============================================
    'inventory.title': { ar: 'المخزن', en: 'Inventory', es: 'Inventario', fr: 'Inventaire', ru: 'Инвентарь' },
    'inventory.owned': { ar: 'مملوك', en: 'Owned', es: 'Propio', fr: 'Possédé', ru: 'Имеется' },
    'inventory.equip': { ar: 'تجهيز', en: 'Equip', es: 'Equipar', fr: 'Équiper', ru: 'Надеть' },
    'inventory.unequip': { ar: 'إلغاء التجهيز', en: 'Unequip', es: 'Desequipar', fr: "Retirer l'équipement", ru: 'Снять' },
    'inventory.apply': { ar: 'تطبيق', en: 'Apply', es: 'Aplicar', fr: 'Appliquer', ru: 'Применить' },

    // ============================================
    // VIDEO PLAYER
    // ============================================
    'player.play': { ar: 'تشغيل', en: 'Play', es: 'Reproducir', fr: 'Lecture', ru: 'Воспроизвести' },
    'player.pause': { ar: 'إيقاف مؤقت', en: 'Pause', es: 'Pausar', fr: 'Pause', ru: 'Пауза' },
    'player.next': { ar: 'التالي', en: 'Next', es: 'Siguiente', fr: 'Suivant', ru: 'Далее' },
    'player.previous': { ar: 'السابق', en: 'Previous', es: 'Anterior', fr: 'Précédent', ru: 'Назад' },
    'player.quality': { ar: 'الجودة', en: 'Quality', es: 'Calidad', fr: 'Qualité', ru: 'Качество' },
    'player.speed': { ar: 'السرعة', en: 'Speed', es: 'Velocidad', fr: 'Vitesse', ru: 'Скорость' },
    'player.fullscreen': { ar: 'ملء الشاشة', en: 'Fullscreen', es: 'Pantalla completa', fr: 'Plein écran', ru: 'Полный экран' },
    'player.exit_fullscreen': { ar: 'الخروج من ملء الشاشة', en: 'Exit Fullscreen', es: 'Salir de pantalla completa', fr: 'Quitter le plein écran', ru: 'Выйти из полного экрана' },

    // ============================================
    // ACHIEVEMENTS
    // ============================================
    'achievements.title': { ar: 'الإنجازات', en: 'Achievements', es: 'Logros', fr: 'Succès', ru: 'Достижения' },
    'achievements.unlocked': { ar: 'مفتوح', en: 'Unlocked', es: 'Desbloqueado', fr: 'Déverrouillé', ru: 'Разблокировано' },
    'achievements.locked': { ar: 'مغلق', en: 'Locked', es: 'Bloqueado', fr: 'Verrouillé', ru: 'Заблокировано' },
    'achievements.progress': { ar: 'التقدم', en: 'Progress', es: 'Progreso', fr: 'Progression', ru: 'Прогресс' },
    'achievements.claim': { ar: 'استلام', en: 'Claim', es: 'Reclamar', fr: 'Réclamer', ru: 'Получить' },

    // ============================================
    // MISSIONS
    // ============================================
    'missions.title': { ar: 'المهام اليومية', en: 'Daily Missions', es: 'Misiones diarias', fr: 'Missions quotidiennes', ru: 'Ежедневные задания' },
    'missions.complete': { ar: 'مكتمل', en: 'Complete', es: 'Completar', fr: 'Terminé', ru: 'Выполнено' },
    'missions.in_progress': { ar: 'قيد التقدم', en: 'In Progress', es: 'En progreso', fr: 'En cours', ru: 'В процессе' },
    'missions.reward': { ar: 'المكافأة', en: 'Reward', es: 'Recompensa', fr: 'Récompense', ru: 'Награда' },

    // ============================================
    // EVENTS
    // ============================================
    'events.title': { ar: 'الأحداث', en: 'Events', es: 'Eventos', fr: 'Événements', ru: 'События' },
    'events.active': { ar: 'نشط', en: 'Active', es: 'Activo', fr: 'Actif', ru: 'Активно' },
    'events.upcoming': { ar: 'قادم', en: 'Upcoming', es: 'Próximo', fr: 'À venir', ru: 'Скоро' },
    'events.ended': { ar: 'انتهى', en: 'Ended', es: 'Terminado', fr: 'Terminé', ru: 'Завершено' },
    'events.join': { ar: 'انضم', en: 'Join', es: 'Unirse', fr: "S'inscrire", ru: 'Присоединиться' },

    // ============================================
    // ERRORS
    // ============================================
    'error.generic': { ar: 'حدث خطأ ما', en: 'Something went wrong', es: 'Algo salió mal', fr: 'Quelque chose a mal tourné', ru: 'Что-то пошло не так' },
    'error.network': { ar: 'خطأ في الاتصال', en: 'Network Error', es: 'Error de red', fr: 'Erreur réseau', ru: 'Ошибка сети' },
    'error.not_found': { ar: 'غير موجود', en: 'Not Found', es: 'No encontrado', fr: 'Non trouvé', ru: 'Не найдено' },
    'error.unauthorized': { ar: 'غير مصرح', en: 'Unauthorized', es: 'No autorizado', fr: 'Non autorisé', ru: 'Не авторизован' },
    'error.session_expired': { ar: 'انتهت الجلسة', en: 'Session Expired', es: 'Sesión expirada', fr: 'Session expirée', ru: 'Сессия истекла' },

    // ============================================
    // BUTTONS
    // ============================================
    'button.submit': { ar: 'إرسال', en: 'Submit', es: 'Enviar', fr: 'Soumettre', ru: 'Отправить' },
    'button.cancel': { ar: 'إلغاء', en: 'Cancel', es: 'Cancelar', fr: 'Annuler', ru: 'Отмена' },
    'button.confirm': { ar: 'تأكيد', en: 'Confirm', es: 'Confirmar', fr: 'Confirmer', ru: 'Подтвердить' },
    'button.close': { ar: 'إغلاق', en: 'Close', es: 'Cerrar', fr: 'Fermer', ru: 'Закрыть' },
    'button.save': { ar: 'حفظ', en: 'Save', es: 'Guardar', fr: 'Sauvegarder', ru: 'Сохранить' },
    'button.delete': { ar: 'حذف', en: 'Delete', es: 'Eliminar', fr: 'Supprimer', ru: 'Удалить' },
    'button.edit': { ar: 'تعديل', en: 'Edit', es: 'Editar', fr: 'Modifier', ru: 'Редактировать' },
    'button.retry': { ar: 'إعادة المحاولة', en: 'Retry', es: 'Reintentar', fr: 'Réessayer', ru: 'Повторить' },

    // ============================================
    // SETTINGS
    // ============================================
    'settings.title': { ar: 'الإعدادات', en: 'Settings', es: 'Configuración', fr: 'Paramètres', ru: 'Настройки' },
    'settings.language': { ar: 'اللغة', en: 'Language', es: 'Idioma', fr: 'Langue', ru: 'Язык' },
    'settings.theme': { ar: 'المظهر', en: 'Theme', es: 'Tema', fr: 'Thème', ru: 'Тема' },
    'settings.notifications': { ar: 'الإشعارات', en: 'Notifications', es: 'Notificaciones', fr: 'Notifications', ru: 'Уведомления' },
    'settings.privacy': { ar: 'الخصوصية', en: 'Privacy', es: 'Privacidad', fr: 'Confidentialité', ru: 'Конфиденциальность' },
    'settings.about': { ar: 'حول', en: 'About', es: 'Acerca de', fr: 'À propos', ru: 'О нас' },

    // ============================================
    // PROFILE
    // ============================================
    'profile.title': { ar: 'الملف الشخصي', en: 'Profile', es: 'Perfil', fr: 'Profil', ru: 'Профиль' },
    'profile.level': { ar: 'المستوى', en: 'Level', es: 'Nivel', fr: 'Niveau', ru: 'Уровень' },
    'profile.xp': { ar: 'النقاط', en: 'XP', es: 'XP', fr: 'XP', ru: 'XP' },
    'profile.watch_time': { ar: 'وقت المشاهدة', en: 'Watch Time', es: 'Tiempo de visualización', fr: 'Temps de visionnage', ru: 'Время просмотра' },
    'profile.edit': { ar: 'تعديل الملف', en: 'Edit Profile', es: 'Editar perfil', fr: 'Modifier le profil', ru: 'Редактировать профиль' },

    // ============================================
    // NOTIFICATIONS
    // ============================================
    'notification.new_episode': { ar: 'حلقة جديدة متاحة الآن', en: 'New episode available now', es: 'Nuevo episodio disponible ahora', fr: 'Nouvel épisode disponible', ru: 'Новый эпизод доступен' },
    'notification.login_reward': { ar: 'لديك مكافأة تسجيل دخول!', en: 'You have a login reward!', es: '¡Tienes una recompensa de inicio de sesión!', fr: 'Vous avez une récompense de connexion !', ru: 'У вас награда за вход!' },
    'notification.mission_complete': { ar: 'تم إكمال مهمة!', en: 'Mission complete!', es: '¡Misión completada!', fr: 'Mission terminée !', ru: 'Задание выполнено!' },
    'notification.achievement_unlocked': { ar: 'تم فتح إنجاز جديد!', en: 'New achievement unlocked!', es: '¡Nuevo logro desbloqueado!', fr: 'Nouveau succès débloqué !', ru: 'Новое достижение разблокировано!' },
    'notification.event_starting': { ar: 'حدث جديد يبدأ قريباً!', en: 'New event starting soon!', es: '¡Nuevo evento comenzando pronto!', fr: 'Nouvel événement bientôt !', ru: 'Скоро начнётся новое событие!' },

    // ============================================
    // DIALOGS
    // ============================================
    'dialog.confirm_delete': { ar: 'هل أنت متأكد من الحذف؟', en: 'Are you sure you want to delete?', es: '¿Estás seguro de que quieres eliminar?', fr: 'Êtes-vous sûr de vouloir supprimer ?', ru: 'Вы уверены, что хотите удалить?' },
    'dialog.confirm_logout': { ar: 'هل أنت متأكد من تسجيل الخروج؟', en: 'Are you sure you want to logout?', es: '¿Estás seguro de que quieres cerrar sesión?', fr: 'Êtes-vous sûr de vouloir vous déconnecter ?', ru: 'Вы уверены, что хотите выйти?' },

    // ============================================
    // COMMON
    // ============================================
    'common.loading': { ar: 'جاري التحميل...', en: 'Loading...', es: 'Cargando...', fr: 'Chargement...', ru: 'Загрузка...' },
    'common.empty': { ar: 'لا توجد بيانات', en: 'No data available', es: 'No hay datos disponibles', fr: 'Pas de données disponibles', ru: 'Нет данных' },
    'common.search': { ar: 'بحث', en: 'Search', es: 'Buscar', fr: 'Rechercher', ru: 'Поиск' },
    'common.filter': { ar: 'تصفية', en: 'Filter', es: 'Filtrar', fr: 'Filtrer', ru: 'Фильтр' },
    'common.sort': { ar: 'ترتيب', en: 'Sort', es: 'Ordenar', fr: 'Trier', ru: 'Сортировка' },
    'common.view_all': { ar: 'عرض الكل', en: 'View All', es: 'Ver todo', fr: 'Tout voir', ru: 'Показать все' },
    'common.back': { ar: 'رجوع', en: 'Back', es: 'Atrás', fr: 'Retour', ru: 'Назад' },
    'common.next': { ar: 'التالي', en: 'Next', es: 'Siguiente', fr: 'Suivant', ru: 'Далее' },

    // ============================================
    // DASHBOARD
    // ============================================
    'dashboard.analytics': { ar: 'التحليلات', en: 'Analytics', es: 'Analíticas', fr: 'Analytiques', ru: 'Аналитика' },
    'dashboard.users': { ar: 'المستخدمين', en: 'Users', es: 'Usuarios', fr: 'Utilisateurs', ru: 'Пользователи' },
    'dashboard.fraud': { ar: 'مركز الاحتيال', en: 'Fraud Center', es: 'Centro de fraude', fr: 'Centre antifraude', ru: 'Антифрод' },
    'dashboard.content': { ar: 'إدارة المحتوى', en: 'Content Management', es: 'Gestión de contenido', fr: 'Gestion de contenu', ru: 'Управление контентом' },
    'dashboard.ads': { ar: 'الإعلانات', en: 'Ads', es: 'Anuncios', fr: 'Publicités', ru: 'Реклама' },
    'dashboard.permissions': { ar: 'الصلاحيات', en: 'Permissions', es: 'Permisos', fr: 'Droits', ru: 'Права' },

    // ============================================
    // WEB / MARKETING
    // ============================================
    'web.hero.title': { ar: 'شاهد أفضل الدراما', en: 'Watch the Best Drama', es: 'Mira el mejor drama', fr: 'Regardez les meilleurs drames', ru: 'Смотрите лучшие драмы' },
    'web.hero.subtitle': { ar: 'افلام و مسلسلات قصيرة بجودة عالية', en: 'Short films and series in high quality', es: 'Películas y series cortas en alta calidad', fr: 'Films et séries courts en haute qualité', ru: 'Короткие фильмы и сериалы в высоком качестве' },
    'web.cta.download': { ar: 'تحميل الآن', en: 'Download Now', es: 'Descargar ahora', fr: 'Télécharger maintenant', ru: 'Скачать сейчас' },
    'web.about.title': { ar: 'من نحن', en: 'About Us', es: 'Sobre nosotros', fr: 'À propos', ru: 'О нас' },
    'web.faq.title': { ar: 'الأسئلة الشائعة', en: 'FAQ', es: 'Preguntas frecuentes', fr: 'FAQ', ru: 'FAQ' },
    'web.contact.title': { ar: 'تواصل معنا', en: 'Contact Us', es: 'Contáctenos', fr: 'Contactez-nous', ru: 'Свяжитесь с нами' },
    'web.terms.title': { ar: 'الشروط والأحكام', en: 'Terms & Conditions', es: 'Términos y condiciones', fr: 'Conditions générales', ru: 'Условия' },
    'web.privacy.title': { ar: 'سياسة الخصوصية', en: 'Privacy Policy', es: 'Política de privacidad', fr: 'Politique de confidentialité', ru: 'Политика конфиденциальности' }
};

// ============================================
// LOCALE CONTEXT
// ============================================

const LocaleContext = createContext<LocaleContextValue>({
    language: 'en',
    direction: 'ltr',
    setLanguage: () => {},
    t: (key: string) => key,
    isRTL: false
});

export const useLocale = () => useContext(LocaleContext);

// ============================================
// LOCALE PROVIDER
// ============================================

interface LocaleProviderProps {
    children: React.ReactNode;
    initialLanguage?: LanguageCode;
}

export const LocaleProvider: React.FC<LocaleProviderProps> = ({ 
    children, 
    initialLanguage = 'en' 
}) => {
    const [language, setLanguageState] = useState<LanguageCode>(initialLanguage);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load saved language from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('hoxbox_language') as LanguageCode;
        if (saved && LANGUAGES[saved]) {
            setLanguageState(saved);
        }
        setIsLoaded(true);
    }, []);

    // Save language to localStorage whenever it changes
    const setLanguage = useCallback((lang: LanguageCode) => {
        setLanguageState(lang);
        localStorage.setItem('hoxbox_language', lang);
        
        // Update document direction for RTL
        document.documentElement.dir = LANGUAGES[lang].direction;
        document.documentElement.lang = lang;
    }, []);

    // Translation function
    const t = useCallback((key: string, params?: Record<string, string | number>): string => {
        const translations = TRANSLATIONS[key];
        if (!translations) return key;

        let text = translations[language] || translations['en'] || key;

        // Replace parameters
        if (params) {
            Object.entries(params).forEach(([k, v]) => {
                text = text.replace(new RegExp(`{${k}}`, 'g'), String(v));
            });
        }

        return text;
    }, [language]);

    const config = LANGUAGES[language];

    const value = useMemo(() => ({
        language,
        direction: config.direction,
        setLanguage,
        t,
        isRTL: config.direction === 'rtl'
    }), [language, config, setLanguage, t]);

    if (!isLoaded) {
        return null; // Or a loading spinner
    }

    return (
        <LocaleContext.Provider value={value}>
            <div dir={config.direction} lang={language} className={config.direction}>
                {children}
            </div>
        </LocaleContext.Provider>
    );
};

export default {
    LocaleProvider,
    useLocale,
    LANGUAGES,
    TRANSLATIONS,
    LanguageCode,
    LanguageConfig
};