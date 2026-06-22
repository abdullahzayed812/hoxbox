/**
 * HOXBOX CHARACTER = UNIVERSE ENGINE V1
 * Core Law #1: Character IS the Universe
 */

class HOXCharacterUniverse {
    constructor() {
        this.worlds = {
            CLASSIC: new ClassicWorld(),
            BOY: new BoyWorld(),
            GIRL: new GirlWorld(),
            FEMBOY: new FemboyWorld()
        };
        this.currentWorld = null;
        this.isInitialized = false;
    }

    init(worldType) {
        if (!this.worlds[worldType]) {
            console.error(`World ${worldType} not found`);
            return false;
        }
        
        // Destroy previous world if exists
        if (this.currentWorld && this.currentWorld.destroy) {
            this.currentWorld.destroy();
        }
        
        this.currentWorld = this.worlds[worldType];
        this.currentWorld.initialize();
        this.isInitialized = true;
        
        console.log(`[HOXCharacterUniverse] Initialized: ${worldType}`);
        if (worldType === 'CLASSIC') {
            console.log('[HOXCharacterUniverse] Classic Mode: All animations DISABLED');
        }
        
        return true;
    }

    // CORE LAW #3: Character drives user journey
    guide(action, data = {}) {
        if (!this.isInitialized) return;
        this.currentWorld[action]?.(data);
    }

    // CORE LAW #4: Character-controlled transitions
    transition(from, to, callback) {
        if (!this.currentWorld) return;
        this.currentWorld.initiateTransition(from, to, callback);
    }
    
    // Get current world type
    getCurrentWorld() {
        return this.currentWorld?.identity || 'Unknown';
    }
    
    // Check if classic mode
    isClassicMode() {
        return this.currentWorld instanceof ClassicWorld;
    }
}

class ClassicWorld {
    constructor() {
        this.identity = 'Hox Box Classic';
        this.isNoAnimation = true;
        this.visualLanguage = {
            energy: 'none',
            storms: 'none',
            surges: 'none',
            arcs: 'none',
            motion: 'standard',
            combat: 'none'
        };
    }

    initialize() {
        // NO ambient system - maximum performance
        // NO particle system - clean UI
        // NO aura system - just base brand
    }

    // CLASSIC TRANSITIONS - STANDARD FADE ONLY
    initiateTransition(from, to, callback) {
        this.standardFade(callback);
    }

    standardFade(callback) {
        // Simple, fast fade transition
        const overlay = document.createElement('div');
        overlay.className = 'hox-classic-fade';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: #0f0f1a;
            z-index: 99999;
            opacity: 0;
            transition: opacity 0.15s ease;
        `;
        document.body.appendChild(overlay);
        
        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
            setTimeout(() => {
                overlay.style.opacity = '0';
                setTimeout(() => {
                    overlay.remove();
                    callback?.();
                }, 150);
            }, 150);
        });
    }

    // NO CHARACTER PRESENCE - CLASSIC MODE
    welcome(data) {
        // No character message in classic mode
    }

    introduce(data) {
        // No introduction in classic mode
    }

    celebrate(data) {
        // No celebration effects in classic mode
    }

    // NO LIVING ENVIRONMENT - PURE PERFORMANCE
    createAmbientSystem() {
        // Disabled - no ambient particles
    }

    createParticleSystem() {
        // Disabled - no particles
    }

    createAuraSystem() {
        // Disabled - no aura
    }

    showHeroPresence(message, type) {
        // Disabled - no presence messages
    }

    heroCelebration(type) {
        // Disabled - no celebrations
    }

    // Performance optimization
    destroy() {
        // Clean up any lingering elements
        const elements = document.querySelectorAll('.hox-classic-*');
        elements.forEach(el => el.remove());
    }
}

class BoyWorld {
    constructor() {
        this.identity = 'Cyber Hero Anime';
        this.visualLanguage = {
            energy: 'electric',
            storms: 'blue',
            surges: 'power',
            arcs: 'lightning',
            motion: 'heroic',
            combat: 'energy'
        };
    }

    initialize() {
        this.createAmbientSystem();
        this.createParticleSystem();
        this.createAuraSystem();
    }

    // BOY WORLD TRANSITIONS
    initiateTransition(from, to, callback) {
        // Hero Energy Sweep
        this.heroEnergySweep(from, to, callback);
    }

    heroEnergySweep(from, to, callback) {
        const overlay = document.createElement('div');
        overlay.className = 'hox-hero-energy-overlay';
        document.body.appendChild(overlay);

        // Energy wave animation
        overlay.animate([
            { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
            { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' },
            { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => {
            overlay.remove();
            callback?.();
        };
    }

    // USER JOURNEY GUIDANCE
    welcome(data) {
        this.showHeroPresence('Welcome, Hero!', 'blue-electric');
    }

    introduce(data) {
        this.showHeroPresence('Enter the Cyber Realm', 'power-surge');
    }

    celebrate(data) {
        this.heroCelebration(data.type);
    }

    // LIVING ENVIRONMENT
    createAmbientSystem() {
        // Blue storm ambient particles
        const ambient = document.createElement('div');
        ambient.id = 'hox-boy-ambient';
        ambient.innerHTML = `
            <div class="ambient-particles">
                ${Array(20).fill().map(() => '<div class="particle electric"></div>').join('')}
            </div>
        `;
        document.body.appendChild(ambient);
    }

    createParticleSystem() {
        // Lightning arcs and power surges
    }

    createAuraSystem() {
        // Hero aura that pulses with user interaction
    }

    showHeroPresence(message, type) {
        const presence = document.createElement('div');
        presence.className = `hox-hero-presence ${type}`;
        presence.innerHTML = `<span class="hero-text">${message}</span>`;
        document.body.appendChild(presence);
        setTimeout(() => presence.remove(), 2000);
    }

    heroCelebration(type) {
        // Unique celebration based on achievement type
    }
}

class GirlWorld {
    constructor() {
        this.identity = 'Fantasy Sakura Princess';
        this.visualLanguage = {
            storms: 'sakura',
            flowers: 'floating',
            hearts: 'magical',
            ribbons: 'enchanted',
            aura: 'fantasy',
            energy: 'princess'
        };
    }

    initialize() {
        this.createAmbientSystem();
        this.createParticleSystem();
        this.createAuraSystem();
    }

    // GIRL WORLD TRANSITIONS
    initiateTransition(from, to, callback) {
        // Sakura Storm Sweep
        this.sakuraStormSweep(from, to, callback);
    }

    sakuraStormSweep(from, to, callback) {
        const overlay = document.createElement('div');
        overlay.className = 'hox-sakura-overlay';
        document.body.appendChild(overlay);

        // Create falling sakura petals
        for (let i = 0; i < 50; i++) {
            const petal = document.createElement('div');
            petal.className = 'sakura-petal';
            petal.style.cssText = `
                left: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 0.5}s;
            `;
            overlay.appendChild(petal);
        }

        setTimeout(() => {
            overlay.remove();
            callback?.();
        }, 1000);
    }

    // USER JOURNEY GUIDANCE
    welcome(data) {
        this.showPrincessPresence('Welcome, Princess!', 'pink-sakura');
    }

    introduce(data) {
        this.showPrincessPresence('Enter the Sakura Realm', 'magical');
    }

    celebrate(data) {
        this.princessCelebration(data.type);
    }

    createAmbientSystem() {
        const ambient = document.createElement('div');
        ambient.id = 'hox-girl-ambient';
        ambient.innerHTML = `
            <div class="ambient-flowers">
                ${Array(15).fill().map(() => '<div class="floating-flower"></div>').join('')}
            </div>
        `;
        document.body.appendChild(ambient);
    }

    showPrincessPresence(message, type) {
        const presence = document.createElement('div');
        presence.className = `hox-princess-presence ${type}`;
        presence.innerHTML = `<span class="princess-text">${message}</span>`;
        document.body.appendChild(presence);
        setTimeout(() => presence.remove(), 2000);
    }

    princessCelebration(type) {
        // Unique celebration with hearts and ribbons
    }
}

class FemboyWorld {
    constructor() {
        this.identity = 'Neon Neko Cyber Universe';
        this.visualLanguage = {
            trails: 'neon',
            energy: 'purple',
            effects: 'holographic',
            paws: 'cyber',
            particles: 'glitch',
            atmosphere: 'neko'
        };
    }

    initialize() {
        this.createAmbientSystem();
        this.createParticleSystem();
        this.createAuraSystem();
    }

    // FEMBOY WORLD TRANSITIONS
    initiateTransition(from, to, callback) {
        // Neon Cat Portal Sweep
        this.neonCatPortalSweep(from, to, callback);
    }

    neonCatPortalSweep(from, to, callback) {
        const overlay = document.createElement('div');
        overlay.className = 'hox-neko-overlay';
        document.body.appendChild(overlay);

        // Create portal effect with neko energy
        overlay.animate([
            { opacity: 0, transform: 'scale(0.8)' },
            { opacity: 1, transform: 'scale(1.1)' },
            { opacity: 1, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(1.2)' }
        ], {
            duration: 600,
            easing: 'ease-in-out'
        }).onfinish = () => {
            overlay.remove();
            callback?.();
        };
    }

    // USER JOURNEY GUIDANCE
    welcome(data) {
        this.showNekoPresence('Nyaa~ Welcome!', 'purple-neon');
    }

    introduce(data) {
        this.showNekoPresence('Enter the Neko Realm~', 'holographic');
    }

    celebrate(data) {
        this.nekoCelebration(data.type);
    }

    createAmbientSystem() {
        const ambient = document.createElement('div');
        ambient.id = 'hox-femboy-ambient';
        ambient.innerHTML = `
            <div class="ambient-glitch">
                ${Array(25).fill().map(() => '<div class="glitch-particle"></div>').join('')}
            </div>
        `;
        document.body.appendChild(ambient);
    }

    showNekoPresence(message, type) {
        const presence = document.createElement('div');
        presence.className = `hox-neko-presence ${type}`;
        presence.innerHTML = `<span class="neko-text">${message}</span>`;
        document.body.appendChild(presence);
        setTimeout(() => presence.remove(), 2000);
    }

    nekoCelebration(type) {
        // Unique celebration with neon trails and cyber paws
    }
}

// Export singleton instance
window.HOXCharacterUniverse = new HOXCharacterUniverse();