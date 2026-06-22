/**
 * HOXBOX WORLDS CONFIGURATION V1
 * Core Law #2: Every World Must Be Character-Driven
 */

const HOX_WORLDS = {
    // ============================================
    // HOX BOX CLASSIC - WORLD 4 (Default/Original)
    // ============================================
    CLASSIC: {
        identity: 'Hox Box Classic',
        isDefault: true,
        isNoAnimation: true, // This world has NO special animations

        // Character Controls - DISABLED
        controls: {
            environment: false,
            particles: false,
            transitions: false,
            navigation: false,
            tutorials: false,
            onboarding: false,
            rewards: false,
            celebrations: false,
            achievements: false,
            progression: false
        },

        // Visual Language - BASE BRAND ONLY
        visual: {
            // No special effects - just base brand colors
            energy: 'none',
            storms: 'none',
            surges: 'none',
            arcs: 'none',
            motion: 'standard',
            combat: 'none',

            // Base Brand Colors (Official Platform Identity)
            primary: '#ff6b35',      // HOXBOX Orange
            secondary: '#ff8c42',   // HOXBOX Gold
            accent: '#ffffff',      // White
            background: '#0f0f1a',  // Dark background
            text: '#ffffff',        // White text

            // Standard Gradients (No special effects)
            gradientPrimary: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)',
            gradientSecondary: 'linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 100%)',

            // No Glow Effects
            glowColor: 'transparent',
            particleColor: 'none',
            auraColor: 'transparent'
        },

        // Transition Style - STANDARD (No special effects)
        transition: {
            type: 'standardFade',
            duration: 300, // Fast, simple transition
            effects: ['fade']
        },

        // Character Presence Messages - DISABLED
        presence: {
            welcome: '', // No character message
            intro: '',
            rewards: '',
            achievement: '',
            error: ''
        },

        // Celebration Types - DISABLED
        celebrations: {
            video_complete: 'none',
            episode_complete: 'none',
            season_complete: 'none',
            reward: 'none',
            achievement: 'none'
        },

        // Navigation Guidance - STANDARD
        navigation: {
            style: 'standard',
            tone: 'neutral',
            prefix: ''
        },

        // Performance - MAXIMUM
        performance: {
            animations: false,
            particles: false,
            effects: false,
            aura: false,
            ambient: false,
            weather: false
        },

        // Classic Mode Features
        features: {
            baseBrandOnly: true,
            noWorldEffects: true,
            standardUI: true,
            maximumPerformance: true,
            originalIdentity: true
        }
    },

    // ============================================
    // BOY WORLD - Cyber Hero Anime
    // ============================================
    BOY: {
        identity: 'Cyber Hero Anime',
        
        // Character Controls
        controls: {
            environment: true,
            particles: true,
            transitions: true,
            navigation: true,
            tutorials: true,
            onboarding: true,
            rewards: true,
            celebrations: true,
            achievements: true,
            progression: true
        },

        // Visual Language
        visual: {
            energy: 'electric',
            storms: 'blue',
            surges: 'power',
            arcs: 'lightning',
            motion: 'heroic',
            combat: 'energy',
            
            // Colors
            primary: '#00d4ff',
            secondary: '#0066cc',
            accent: '#00ffff',
            background: '#0a0a1a',
            text: '#ffffff',
            
            // Gradients
            gradientPrimary: 'linear-gradient(135deg, #00d4ff 0%, #0066cc 100%)',
            gradientSecondary: 'linear-gradient(180deg, #0a0a1a 0%, #1a1a3a 100%)',
            
            // Effects
            glowColor: 'rgba(0, 212, 255, 0.5)',
            particleColor: '#00d4ff',
            auraColor: 'rgba(0, 150, 255, 0.3)'
        },

        // Transition Style
        transition: {
            type: 'heroEnergySweep',
            duration: 800,
            effects: ['electric', 'lightning', 'power-surge']
        },

        // Character Presence Messages
        presence: {
            welcome: 'Welcome, Hero!',
            intro: 'Enter the Cyber Realm',
            rewards: 'Hero Power Unlocked!',
            achievement: 'Victory Achieved!',
            error: 'System Malfunction Detected'
        },

        // Celebration Types
        celebrations: {
            video_complete: 'heroEnergyBurst',
            episode_complete: 'heroVictorySweep',
            season_complete: 'legendaryHeroReveal',
            reward: 'powerSurge',
            achievement: 'victoryCelebration'
        },

        // Navigation Guidance
        navigation: {
            style: 'command',
            tone: 'heroic',
            prefix: 'Mission'
        }
    },

    GIRL: {
        identity: 'Fantasy Sakura Princess',

        // Character Controls
        controls: {
            environment: true,
            story: true,
            progression: true,
            guidance: true,
            transitions: true,
            emotional: true
        },

        // Visual Language
        visual: {
            storms: 'sakura',
            flowers: 'floating',
            hearts: 'magical',
            ribbons: 'enchanted',
            aura: 'fantasy',
            energy: 'princess',

            // Colors
            primary: '#ff69b4',
            secondary: '#ffb6c1',
            accent: '#ffc0cb',
            background: '#1a0a15',
            text: '#ffffff',

            // Gradients
            gradientPrimary: 'linear-gradient(135deg, #ff69b4 0%, #ffb6c1 100%)',
            gradientSecondary: 'linear-gradient(180deg, #1a0a15 0%, #2a1a25 100%)',

            // Effects
            glowColor: 'rgba(255, 105, 180, 0.5)',
            particleColor: '#ffb6c1',
            auraColor: 'rgba(255, 182, 193, 0.3)'
        },

        // Transition Style
        transition: {
            type: 'sakuraStormSweep',
            duration: 1000,
            effects: ['petals', 'hearts', 'magic']
        },

        // Character Presence Messages
        presence: {
            welcome: 'Welcome, Princess!',
            intro: 'Enter the Sakura Realm',
            rewards: 'Magical Gift Received!',
            achievement: 'Enchantment Complete!',
            error: 'Magic Disrupted'
        },

        // Celebration Types
        celebrations: {
            video_complete: 'sakuraBlossom',
            episode_complete: 'princessGrace',
            season_complete: 'magicalReveal',
            reward: 'heartGift',
            achievement: 'enchantmentCelebration'
        },

        // Navigation Guidance
        navigation: {
            style: 'gentle',
            tone: 'graceful',
            prefix: 'Dear'
        }
    },

    FEMBOY: {
        identity: 'Neon Neko Cyber Universe',

        // Character Controls
        controls: {
            navigation: true,
            interaction: true,
            reactions: true,
            tutorials: true,
            emotional: true
        },

        // Visual Language
        visual: {
            trails: 'neon',
            energy: 'purple',
            effects: 'holographic',
            paws: 'cyber',
            particles: 'glitch',
            atmosphere: 'neko',

            // Colors
            primary: '#9400d3',
            secondary: '#ff00ff',
            accent: '#da70d6',
            background: '#0d0a1a',
            text: '#ffffff',

            // Gradients
            gradientPrimary: 'linear-gradient(135deg, #9400d3 0%, #ff00ff 100%)',
            gradientSecondary: 'linear-gradient(180deg, #0d0a1a 0%, #1a0a2a 100%)',

            // Effects
            glowColor: 'rgba(148, 0, 211, 0.5)',
            particleColor: '#da70d6',
            auraColor: 'rgba(138, 43, 226, 0.3)'
        },

        // Transition Style
        transition: {
            type: 'neonCatPortalSweep',
            duration: 600,
            effects: ['portal', 'trails', 'glitch']
        },

        // Character Presence Messages
        presence: {
            welcome: 'Nyaa~ Welcome!',
            intro: 'Enter the Neko Realm~',
            rewards: 'Purrfect Gift~!',
            achievement: 'Nyan Achieved!',
            error: 'Glitch Detected~'
        },

        // Celebration Types
        celebrations: {
            video_complete: 'nekoJump',
            episode_complete: 'catDance',
            season_complete: 'ultimateNekoMode',
            reward: 'pawGift',
            achievement: 'nyanCelebration'
        },

        // Navigation Guidance
        navigation: {
            style: 'playful',
            tone: 'cute',
            prefix: 'Nyan'
        }
    }
};

// World Selection Manager
class HOXWorldSelector {
    constructor() {
        this.currentWorld = null;
        this.listeners = [];
    }

    select(worldType) {
        if (!HOX_WORLDS[worldType]) {
            console.error(`World ${worldType} not found`);
            return false;
        }

        this.currentWorld = HOX_WORLDS[worldType];
        this.notify('worldSelected', worldType);
        return true;
    }

    getWorld() {
        return this.currentWorld;
    }

    on(event, callback) {
        this.listeners.push({ event, callback });
    }

    notify(event, data) {
        this.listeners
            .filter(l => l.event === event)
            .forEach(l => l.callback(data));
    }
}

// Export
window.HOX_WORLDS = HOX_WORLDS;
window.HOXWorldSelector = new HOXWorldSelector();