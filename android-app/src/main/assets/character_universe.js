/**
 * HOXBOX ANDROID - CHARACTER UNIVERSE INTEGRATION V1
 * Core Law #1-10 Implementation
 */

(function() {
    'use strict';

    const HOXCharacter = {
        world: null,
        initialized: false,

        init: function(worldType) {
            this.world = worldType;
            this.initialized = true;
            this.setupEnvironment();
            this.setupTransitions();
            this.setupNavigation();
            this.setupRewards();
            this.setupCelebrations();
            console.log('[HOXCharacter] Initialized for ' + worldType);
        },

        setupEnvironment: function() {
            this.createAmbientParticles();
            this.createAtmosphere();
            this.createWeather();
            this.createAura();
        },

        createAmbientParticles: function() {
            const container = document.createElement('div');
            container.id = 'hox-ambient-particles';
            container.innerHTML = this.getParticleHTML();
            document.body.appendChild(container);
        },

        getParticleHTML: function() {
            const configs = {
                BOY: { count: 30, class: 'electric-particle', color: '#00d4ff' },
                GIRL: { count: 25, class: 'sakura-particle', color: '#ffb6c1' },
                FEMBOY: { count: 35, class: 'neon-particle', color: '#9400d3' }
            };
            const config = configs[this.world] || configs.BOY;
            return Array(config.count).fill().map((_, i) => 
                `<div class="${config.class}" style="--delay:${Math.random()*5}s;--x:${Math.random()*100}%;--y:${Math.random()*100}%"></div>`
            ).join('');
        },

        createAtmosphere: function() {
            const atmo = document.createElement('div');
            atmo.id = 'hox-atmosphere';
            atmo.className = `atmosphere-${this.world.toLowerCase()}`;
            document.body.appendChild(atmo);
        },

        createWeather: function() {
            const weather = document.createElement('div');
            weather.id = 'hox-weather';
            weather.className = `weather-${this.world.toLowerCase()}`;
            document.body.appendChild(weather);
        },

        createAura: function() {
            const aura = document.createElement('div');
            aura.id = 'hox-character-aura';
            aura.className = `aura-${this.world.toLowerCase()}`;
            document.body.appendChild(aura);
        },

        setupTransitions: function() {
            window.HOXTransition = {
                execute: this.executeTransition.bind(this)
            };
        },

        executeTransition: function(from, to, callback) {
            const transitionEl = document.createElement('div');
            transitionEl.id = 'hox-transition-overlay';
            transitionEl.className = `transition-${this.world.toLowerCase()}`;
            document.body.appendChild(transitionEl);

            switch(this.world) {
                case 'BOY': this.heroEnergySweep(transitionEl, callback); break;
                case 'GIRL': this.sakuraStormSweep(transitionEl, callback); break;
                case 'FEMBOY': this.neonCatPortalSweep(transitionEl, callback); break;
            }
        },

        heroEnergySweep: function(el, callback) {
            el.innerHTML = '<div class="energy-wave"><div class="wave-line l1"></div><div class="wave-line l2"></div><div class="wave-line l3"></div></div>';
            el.querySelector('.energy-wave').animate([
                { transform: 'translateX(-100%)' },
                { transform: 'translateX(0)' },
                { transform: 'translateX(100%)' }
            ], { duration: 800, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }).onfinish = () => { el.remove(); callback?.(); };
        },

        sakuraStormSweep: function(el, callback) {
            el.innerHTML = Array(50).fill().map((_, i) => 
                `<div class="petal" style="left:${Math.random()*100}%;animation-delay:${Math.random()*0.8}s"></div>`
            ).join('');
            setTimeout(() => { el.remove(); callback?.(); }, 1000);
        },

        neonCatPortalSweep: function(el, callback) {
            el.innerHTML = '<div class="neko-portal"><div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div></div>';
            el.querySelector('.neko-portal').animate([
                { transform: 'scale(0)', opacity: 0 },
                { transform: 'scale(1.2)', opacity: 1 },
                { transform: 'scale(1.5)', opacity: 0 }
            ], { duration: 600 }).onfinish = () => { el.remove(); callback?.(); };
        },

        setupNavigation: function() {
            this.guideMessages = {
                login: this.getWelcomeMessage(),
                register: this.getIntroMessage(),
                home: this.getHomeMessage(),
                rewards: this.getRewardMessage(),
                achievement: this.getAchievementMessage(),
                error: this.getErrorMessage(),
                store: this.getStoreMessage(),
                profile: this.getProfileMessage()
            };
        },

        getWelcomeMessage: function() {
            return { BOY: 'Welcome, Hero!', GIRL: 'Welcome, Princess!', FEMBOY: 'Nyaa~ Welcome!' }[this.world];
        },

        getIntroMessage: function() {
            return { BOY: 'Enter the Cyber Realm', GIRL: 'Enter the Sakura Realm', FEMBOY: 'Enter the Neko Realm~' }[this.world];
        },

        getHomeMessage: function() {
            return { BOY: 'Choose your mission', GIRL: 'What story calls to you?', FEMBOY: 'What shall we explore~?' }[this.world];
        },

        getRewardMessage: function() {
            return { BOY: 'Hero Power Unlocked!', GIRL: 'Magical Gift Received!', FEMBOY: 'Purrfect Gift~!' }[this.world];
        },

        getAchievementMessage: function() {
            return { BOY: 'Victory Achieved!', GIRL: 'Enchantment Complete!', FEMBOY: 'Nyan Achieved!' }[this.world];
        },

        getErrorMessage: function() {
            return { BOY: 'System Malfunction Detected', GIRL: 'Magic Disrupted', FEMBOY: 'Glitch Detected~' }[this.world];
        },

        getStoreMessage: function() {
            return { BOY: 'Prepare for battle', GIRL: 'Choose your treasures', FEMBOY: 'Special items inside~' }[this.world];
        },

        getProfileMessage: function() {
            return { BOY: 'Hero progression loaded', GIRL: 'Princess journey updated', FEMBOY: 'Nyan stats purrfect~' }[this.world];
        },

        showPresence: function(context) {
            const msg = this.guideMessages[context] || this.getWelcomeMessage();
            const presence = document.createElement('div');
            presence.className = `hox-presence ${this.world.toLowerCase()}`;
            presence.innerHTML = `<span>${msg}</span>`;
            document.body.appendChild(presence);
            setTimeout(() => presence.remove(), 2500);
        },

        setupRewards: function() {
            this.rewardTypes = {
                video_complete: { BOY: 'heroEnergyBurst', GIRL: 'sakuraBlossom', FEMBOY: 'nekoJump' }[this.world],
                episode_complete: { BOY: 'heroVictorySweep', GIRL: 'princessGrace', FEMBOY: 'catDance' }[this.world],
                season_complete: { BOY: 'legendaryHeroReveal', GIRL: 'magicalReveal', FEMBOY: 'ultimateNekoMode' }[this.world]
            };
        },

        showReward: function(type) {
            const titles = {
                video_complete: { BOY: 'Energy Restored!', GIRL: 'Bloom Complete!', FEMBOY: 'Nyan Jump~!' },
                episode_complete: { BOY: 'Mission Complete!', GIRL: 'Chapter Complete!', FEMBOY: 'Episode Done~!' },
                season_complete: { BOY: 'LEGENDARY!', GIRL: 'Enchantment Complete!', FEMBOY: 'ULTIMATE NYAN!' }
            };
            const title = titles[type]?.[this.world] || 'Reward!';
            const rewardEl = document.createElement('div');
            rewardEl.className = `hox-reward ${this.world.toLowerCase()}`;
            rewardEl.innerHTML = `<div class="reward-glow"></div><span class="reward-title">${title}</span>`;
            document.body.appendChild(rewardEl);
            setTimeout(() => rewardEl.remove(), 3000);
        },

        setupCelebrations: function() {
            this.celebrationConfigs = {
                level_up: { duration: 2000, particles: 30 },
                unlock: { duration: 2500, particles: 50 },
                first_watch: { duration: 3000, particles: 100 },
                streak: { duration: 3500, particles: 150 }
            };
        },

        celebrate: function(type, intensity) {
            const config = this.celebrationConfigs[type] || { duration: 2000, particles: 50 };
            const effect = document.createElement('div');
            effect.className = `hox-celebration ${this.world.toLowerCase()}`;
            effect.innerHTML = Array(config.particles * (intensity || 1)).fill().map((_, i) => 
                `<div class="celebration-particle" style="--x:${Math.random()*100}%;--delay:${Math.random()*0.5}s"></div>`
            ).join('');
            document.body.appendChild(effect);
            setTimeout(() => effect.remove(), config.duration);
        },

        react: function(type, intensity) {
            const aura = document.getElementById('hox-character-aura');
            if (aura) {
                aura.classList.add(`react-${type}`);
                aura.style.setProperty('--intensity', intensity || 1);
                setTimeout(() => aura.classList.remove(`react-${type}`), 500);
            }
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { window.HOXCharacter = HOXCharacter; });
    } else {
        window.HOXCharacter = HOXCharacter;
    }
})();

const hoxCSS = `
#hox-ambient-particles { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 0; overflow: hidden; }
.electric-particle { position: absolute; width: 4px; height: 4px; background: #00d4ff; border-radius: 50%; box-shadow: 0 0 10px #00d4ff; left: var(--x); top: var(--y); animation: floatElectric 5s ease-in-out infinite; animation-delay: var(--delay); }
@keyframes floatElectric { 0%, 100% { transform: translate(0, 0); opacity: 0.5; } 50% { transform: translate(20px, -20px); opacity: 1; } }
.sakura-particle { position: absolute; width: 15px; height: 15px; background: linear-gradient(135deg, #ffb6c1, #ffc0cb); border-radius: 50% 0 50% 50%; left: var(--x); top: var(--y); animation: floatSakura 8s ease-in-out infinite; animation-delay: var(--delay); opacity: 0.6; }
@keyframes floatSakura { 0%, 100% { transform: translate(0, 0) rotate(0deg); } 50% { transform: translate(30px, -30px) rotate(180deg); } }
.neon-particle { position: absolute; width: 6px; height: 6px; background: #9400d3; border-radius: 50%; box-shadow: 0 0 15px #9400d3; left: var(--x); top: var(--y); animation: floatNeon 4s ease-in-out infinite; animation-delay: var(--delay); }
@keyframes floatNeon { 0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.6; } 50% { transform: translate(15px, -15px) scale(1.5); opacity: 1; } }
.hox-presence { position: fixed; top: 20%; left: 50%; transform: translateX(-50%); padding: 20px 40px; border-radius: 30px; font-size: 24px; font-weight: bold; z-index: 99999; animation: presenceFade 2.5s ease-in-out forwards; }
.hox-presence.boy { background: linear-gradient(135deg, #00d4ff 0%, #0066cc 100%); box-shadow: 0 0 30px rgba(0, 212, 255, 0.5); color: white; }
.hox-presence.girl { background: linear-gradient(135deg, #ff69b4 0%, #ffb6c1 100%); box-shadow: 0 0 30px rgba(255, 105, 180, 0.5); color: white; }
.hox-presence.femboy { background: linear-gradient(135deg, #9400d3 0%, #ff00ff 100%); box-shadow: 0 0 30px rgba(148, 0, 211, 0.5); color: white; }
@keyframes presenceFade { 0% { opacity: 0; transform: translateX(-50%) translateY(20px); } 20% { opacity: 1; transform: translateX(-50%) translateY(0); } 80% { opacity: 1; } 100% { opacity: 0; } }
#hox-transition-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 99998; pointer-events: none; }
.transition-boy .energy-wave { width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.4), transparent); }
.transition-boy .wave-line { position: absolute; width: 100%; height: 4px; background: linear-gradient(90deg, transparent, #00d4ff, transparent); box-shadow: 0 0 20px #00d4ff; }
.transition-boy .l1 { top: 30%; }
.transition-boy .l2 { top: 50%; box-shadow: 0 0 40px #00d4ff; }
.transition-boy .l3 { top: 70%; }
.transition-girl .petal { position: absolute; width: 20px; height: 20px; background: linear-gradient(135deg, #ffb6c1, #ffc0cb); border-radius: 50% 0 50% 50%; animation: petalFall 1s linear forwards; }
@keyframes petalFall { 0% { transform: translateY(-20px) rotate(0deg); } 100% { transform: translateY(100vh) rotate(360deg); } }
.transition-femboy .neko-portal { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
.transition-femboy .ring { position: absolute; border: 3px solid; border-radius: 50%; }
.transition-femboy .r1 { width: 200px; height: 200px; border-color: #9400d3; box-shadow: 0 0 30px #9400d3; }
.transition-femboy .r2 { width: 300px; height: 300px; border-color: #ff00ff; box-shadow: 0 0 40px #ff00ff; }
.transition-femboy .r3 { width: 400px; height: 400px; border-color: #da70d6; box-shadow: 0 0 50px #da70d6; }
.hox-reward { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); padding: 30px 60px; border-radius: 20px; z-index: 99999; animation: rewardPop 3s ease-out forwards; }
.hox-reward .reward-glow { position: absolute; top: -10px; left: -10px; right: -10px; bottom: -10px; border-radius: 30px; background: inherit; filter: blur(20px); opacity: 0.5; z-index: -1; }
.hox-reward .reward-title { font-size: 28px; font-weight: bold; color: white; text-shadow: 0 0 20px currentColor; }
@keyframes rewardPop { 0% { transform: translate(-50%, -50%) scale(0); opacity: 0; } 20% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; } 40% { transform: translate(-50%, -50%) scale(1); } 80% { opacity: 1; } 100% { transform: translate(-50%, -50%) scale(1.1); opacity: 0; } }
#hox-character-aura { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 1; }
.aura-boy { background: radial-gradient(circle at 50% 50%, rgba(0, 212, 255, 0.1) 0%, transparent 50%); }
.aura-girl { background: radial-gradient(circle at 50% 50%, rgba(255, 105, 180, 0.1) 0%, transparent 50%); }
.aura-femboy { background: radial-gradient(circle at 50% 50%, rgba(148, 0, 211, 0.1) 0%, transparent 50%); }
.hox-celebration { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 99997; }
.hox-celebration .celebration-particle { position: absolute; width: 10px; height: 10px; left: var(--x); top: -20px; border-radius: 50%; animation: celebrationFall 3s ease-in forwards; animation-delay: var(--delay); }
.hox-celebration.boy .celebration-particle { background: #00d4ff; }
.hox-celebration.girl .celebration-particle { background: #ff69b4; }
.hox-celebration.femboy .celebration-particle { background: #9400d3; }
@keyframes celebrationFall { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(720deg); opacity: 0; } }
`;
const hoxStyle = document.createElement('style');
hoxStyle.textContent = hoxCSS;
document.head.appendChild(hoxStyle);