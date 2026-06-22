/**
 * HOXBOX LIVING ENVIRONMENT SYSTEM V1
 * Core Law #5: Backgrounds are never static
 */

class HOXLivingEnvironment {
    constructor() {
        this.environments = {
            BOY: new BoyEnvironment(),
            GIRL: new GirlEnvironment(),
            FEMBOY: new FemboyEnvironment()
        };
        this.current = null;
        this.isActive = false;
    }

    activate(worldType) {
        if (!this.environments[worldType]) return;
        
        // Deactivate current
        this.deactivate();
        
        this.current = this.environments[worldType];
        this.current.init();
        this.isActive = true;
    }

    deactivate() {
        if (this.current) {
            this.current.destroy();
            this.current = null;
        }
        this.isActive = false;
    }

    // Update ambient based on user interaction
    respondToInteraction(type, intensity = 1) {
        if (!this.current) return;
        this.current.interact(type, intensity);
    }
}

class BoyEnvironment {
    constructor() {
        this.id = 'hox-boy-env';
        this.systems = {
            ambient: null,
            particles: null,
            weather: null,
            aura: null
        };
    }

    init() {
        this.createAmbientSystem();
        this.createParticleSystem();
        this.createWeatherSystem();
        this.createAuraSystem();
        this.startAmbientLoop();
    }

    createAmbientSystem() {
        const ambient = document.createElement('div');
        ambient.id = 'hox-boy-ambient-system';
        ambient.className = 'hox-ambient-system boy';
        ambient.innerHTML = `
            <div class="ambient-layer layer-1">
                <div class="electric-grid"></div>
            </div>
            <div class="ambient-layer layer-2">
                <div class="data-streams">
                    ${Array(10).fill().map(() => '<div class="stream"></div>').join('')}
                </div>
            </div>
            <div class="ambient-layer layer-3">
                <div class="power-nodes">
                    ${Array(8).fill().map(() => '<div class="node"></div>').join('')}
                </div>
            </div>
        `;
        document.body.appendChild(ambient);
        this.systems.ambient = ambient;
    }

    createParticleSystem() {
        const particles = document.createElement('div');
        particles.id = 'hox-boy-particles';
        particles.className = 'hox-particles-system boy';
        particles.innerHTML = `
            <div class="particle-container">
                ${Array(30).fill().map((_, i) => `
                    <div class="particle electric" style="
                        --delay: ${Math.random() * 5}s;
                        --x: ${Math.random() * 100}%;
                        --y: ${Math.random() * 100}%;
                    "></div>
                `).join('')}
            </div>
            <div class="lightning-container">
                ${Array(3).fill().map(() => '<div class="lightning-bolt"></div>').join('')}
            </div>
        `;
        document.body.appendChild(particles);
        this.systems.particles = particles;
    }

    createWeatherSystem() {
        const weather = document.createElement('div');
        weather.id = 'hox-boy-weather';
        weather.className = 'hox-weather-system boy';
        weather.innerHTML = `
            <div class="storm-front">
                <div class="storm-cloud cloud-1"></div>
                <div class="storm-cloud cloud-2"></div>
            </div>
            <div class="electric-discharges">
                ${Array(5).fill().map(() => '<div class="discharge"></div>').join('')}
            </div>
        `;
        document.body.appendChild(weather);
        this.systems.weather = weather;
    }

    createAuraSystem() {
        const aura = document.createElement('div');
        aura.id = 'hox-boy-aura';
        aura.className = 'hox-aura-system boy';
        aura.innerHTML = `
            <div class="hero-aura">
                <div class="aura-ring ring-1"></div>
                <div class="aura-ring ring-2"></div>
                <div class="aura-core"></div>
            </div>
        `;
        document.body.appendChild(aura);
        this.systems.aura = aura;
    }

    startAmbientLoop() {
        // Continuous ambient animation
        this.loopInterval = setInterval(() => {
            this.randomizeLightning();
            this.pulseAura();
        }, 3000);
    }

    randomizeLightning() {
        const bolts = document.querySelectorAll('.lightning-bolt');
        const randomBolt = bolts[Math.floor(Math.random() * bolts.length)];
        if (randomBolt) {
            randomBolt.classList.add('active');
            setTimeout(() => randomBolt.classList.remove('active'), 200);
        }
    }

    pulseAura() {
        const core = document.querySelector('.aura-core');
        if (core) {
            core.animate([
                { transform: 'scale(1)', opacity: 0.3 },
                { transform: 'scale(1.2)', opacity: 0.6 },
                { transform: 'scale(1)', opacity: 0.3 }
            ], { duration: 2000, easing: 'ease-in-out' });
        }
    }

    interact(type, intensity) {
        // React to user interaction
        const aura = document.querySelector('.hero-aura');
        if (aura) {
            aura.style.setProperty('--intensity', intensity);
            aura.classList.add(`react-${type}`);
            setTimeout(() => aura.classList.remove(`react-${type}`), 500);
        }
    }

    destroy() {
        clearInterval(this.loopInterval);
        Object.values(this.systems).forEach(el => el?.remove());
    }
}

class GirlEnvironment {
    constructor() {
        this.id = 'hox-girl-env';
        this.systems = {};
    }

    init() {
        this.createAmbientSystem();
        this.createParticleSystem();
        this.createWeatherSystem();
        this.createAuraSystem();
        this.startAmbientLoop();
    }

    createAmbientSystem() {
        const ambient = document.createElement('div');
        ambient.id = 'hox-girl-ambient-system';
        ambient.className = 'hox-ambient-system girl';
        ambient.innerHTML = `
            <div class="ambient-layer sakura-glow">
                <div class="glow-orb orb-1"></div>
                <div class="glow-orb orb-2"></div>
            </div>
            <div class="ambient-layer flower-drift">
                ${Array(20).fill().map(() => '<div class="drifting-flower"></div>').join('')}
            </div>
        `;
        document.body.appendChild(ambient);
        this.systems.ambient = ambient;
    }

    createParticleSystem() {
        const particles = document.createElement('div');
        particles.id = 'hox-girl-particles';
        particles.className = 'hox-particles-system girl';
        particles.innerHTML = `
            <div class="heart-particles">
                ${Array(15).fill().map(() => '<div class="heart"></div>').join('')}
            </div>
            <div class="ribbon-particles">
                ${Array(10).fill().map(() => '<div class="ribbon"></div>').join('')}
            </div>
            <div class="sparkle-particles">
                ${Array(25).fill().map(() => '<div class="sparkle"></div>').join('')}
            </div>
        `;
        document.body.appendChild(particles);
        this.systems.particles = particles;
    }

    createWeatherSystem() {
        const weather = document.createElement('div');
        weather.id = 'hox-girl-weather';
        weather.className = 'hox-weather-system girl';
        weather.innerHTML = `
            <div class="sakura-storm">
                ${Array(40).fill().map(() => '<div class="storm-petal"></div>').join('')}
            </div>
        `;
        document.body.appendChild(weather);
        this.systems.weather = weather;
    }

    createAuraSystem() {
        const aura = document.createElement('div');
        aura.id = 'hox-girl-aura';
        aura.className = 'hox-aura-system girl';
        aura.innerHTML = `
            <div class="princess-aura">
                <div class="magic-circle"></div>
                <div class="fairy-lights">
                    ${Array(12).fill().map(() => '<div class="light"></div>').join('')}
                </div>
            </div>
        `;
        document.body.appendChild(aura);
        this.systems.aura = aura;
    }

    startAmbientLoop() {
        this.loopInterval = setInterval(() => {
            this.floatFlowers();
            this.pulseMagic();
        }, 4000);
    }

    floatFlowers() {
        const flowers = document.querySelectorAll('.drifting-flower');
        flowers.forEach(f => {
            f.animate([
                { transform: 'translateY(0) rotate(0deg)' },
                { transform: `translateY(-50px) rotate(${Math.random() * 360}deg)` }
            ], { duration: 3000, easing: 'ease-in-out' });
        });
    }

    pulseMagic() {
        const circle = document.querySelector('.magic-circle');
        if (circle) {
            circle.animate([
                { transform: 'rotate(0deg) scale(1)', opacity: 0.4 },
                { transform: 'rotate(180deg) scale(1.1)', opacity: 0.7 },
                { transform: 'rotate(360deg) scale(1)', opacity: 0.4 }
            ], { duration: 5000 });
        }
    }

    interact(type, intensity) {
        const aura = document.querySelector('.princess-aura');
        if (aura) {
            aura.classList.add(`react-${type}`);
            setTimeout(() => aura.classList.remove(`react-${type}`), 500);
        }
    }

    destroy() {
        clearInterval(this.loopInterval);
        Object.values(this.systems).forEach(el => el?.remove());
    }
}

class FemboyEnvironment {
    constructor() {
        this.id = 'hox-femboy-env';
        this.systems = {};
    }

    init() {
        this.createAmbientSystem();
        this.createParticleSystem();
        this.createWeatherSystem();
        this.createAuraSystem();
        this.startAmbientLoop();
    }

    createAmbientSystem() {
        const ambient = document.createElement('div');
        ambient.id = 'hox-femboy-ambient-system';
        ambient.className = 'hox-ambient-system femboy';
        ambient.innerHTML = `
            <div class="ambient-layer hologram-bg">
                <div class="holo-grid"></div>
            </div>
            <div class="ambient-layer glitch-overlay">
                <div class="glitch-line"></div>
            </div>
        `;
        document.body.appendChild(ambient);
        this.systems.ambient = ambient;
    }

    createParticleSystem() {
        const particles = document.createElement('div');
        particles.id = 'hox-femboy-particles';
        particles.className = 'hox-particles-system femboy';
        particles.innerHTML = `
            <div class="neon-trails">
                ${Array(20).fill().map(() => '<div class="trail"></div>').join('')}
            </div>
            <div class="cyber-paws">
                ${Array(8).fill().map(() => '<div class="paw"></div>').join('')}
            </div>
            <div class="pixel-particles">
                ${Array(30).fill().map(() => '<div class="pixel"></div>').join('')}
            </div>
        `;
        document.body.appendChild(particles);
        this.systems.particles = particles;
    }

    createWeatherSystem() {
        const weather = document.createElement('div');
        weather.id = 'hox-femboy-weather';
        weather.className = 'hox-weather-system femboy';
        weather.innerHTML = `
            <div class="neon-rain">
                ${Array(50).fill().map(() => '<div class="rain-drop"></div>').join('')}
            </div>
        `;
        document.body.appendChild(weather);
        this.systems.weather = weather;
    }

    createAuraSystem() {
        const aura = document.createElement('div');
        aura.id = 'hox-femboy-aura';
        aura.className = 'hox-aura-system femboy';
        aura.innerHTML = `
            <div class="neko-aura">
                <div class="cat-ears"></div>
                <div class="tail-wave"></div>
                <div class="whisker-glow"></div>
            </div>
        `;
        document.body.appendChild(aura);
        this.systems.aura = aura;
    }

    startAmbientLoop() {
        this.loopInterval = setInterval(() => {
            this.glitchEffect();
            this.neonPulse();
        }, 2000);
    }

    glitchEffect() {
        const overlay = document.querySelector('.glitch-overlay');
        if (overlay) {
            overlay.classList.add('active');
            setTimeout(() => overlay.classList.remove('active'), 100);
        }
    }

    neonPulse() {
        const aura = document.querySelector('.neko-aura');
        if (aura) {
            aura.animate([
                { filter: 'hue-rotate(0deg) brightness(1)' },
                { filter: 'hue-rotate(30deg) brightness(1.2)' },
                { filter: 'hue-rotate(0deg) brightness(1)' }
            ], { duration: 2000 });
        }
    }

    interact(type, intensity) {
        const aura = document.querySelector('.neko-aura');
        if (aura) {
            aura.classList.add(`react-${type}`);
            setTimeout(() => aura.classList.remove(`react-${type}`), 500);
        }
    }

    destroy() {
        clearInterval(this.loopInterval);
        Object.values(this.systems).forEach(el => el?.remove());
    }
}

// CSS for environments
const HOX_ENV_CSS = `
/* Boy Environment */
.hox-ambient-system.boy {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    pointer-events: none;
    z-index: 0;
    overflow: hidden;
}

.hox-ambient-system.boy .electric-grid {
    position: absolute;
    width: 200%;
    height: 200%;
    background: 
        linear-gradient(90deg, rgba(0, 150, 255, 0.03) 1px, transparent 1px),
        linear-gradient(rgba(0, 150, 255, 0.03) 1px, transparent 1px);
    background-size: 50px 50px;
    animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
    0% { transform: translate(0, 0); }
    100% { transform: translate(-50px, -50px); }
}

/* Girl Environment */
.hox-ambient-system.girl {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    pointer-events: none;
    z-index: 0;
    overflow: hidden;
}

.hox-ambient-system.girl .drifting-flower {
    position: absolute;
    width: 15px;
    height: 15px;
    background: linear-gradient(135deg, #ffb6c1, #ffc0cb);
    border-radius: 50% 0 50% 50%;
    animation: flowerDrift 15s ease-in-out infinite;
    opacity: 0.6;
}

@keyframes flowerDrift {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    25% { transform: translate(30px, -20px) rotate(90deg); }
    50% { transform: translate(60px, 0) rotate(180deg); }
    75% { transform: translate(30px, 20px) rotate(270deg); }
}

/* Femboy Environment */
.hox-ambient-system.femboy {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    pointer-events: none;
    z-index: 0;
    overflow: hidden;
}

.hox-ambient-system.femboy .holo-grid {
    position: absolute;
    width: 100%;
    height: 100%;
    background: 
        linear-gradient(90deg, rgba(138, 43, 226, 0.05) 1px, transparent 1px),
        linear-gradient(rgba(138, 43, 226, 0.05) 1px, transparent 1px);
    background-size: 30px 30px;
    animation: holoPulse 3s ease-in-out infinite;
}

@keyframes holoPulse {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 0.6; }
}

/* Common particles */
.hox-particles-system {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    pointer-events: none;
    z-index: 1;
}

.hox-particles-system.boy .particle.electric {
    position: absolute;
    width: 4px;
    height: 4px;
    background: #00d4ff;
    border-radius: 50%;
    box-shadow: 0 0 10px #00d4ff;
    animation: electricFloat 5s ease-in-out infinite;
    animation-delay: var(--delay);
    left: var(--x);
    top: var(--y);
}

@keyframes electricFloat {
    0%, 100% { transform: translate(0, 0); opacity: 0.5; }
    50% { transform: translate(20px, -20px); opacity: 1; }
}

.hox-particles-system.girl .heart {
    position: absolute;
    width: 10px;
    height: 10px;
    background: #ff69b4;
    transform: rotate(-45deg);
    animation: heartFloat 8s ease-in-out infinite;
}

.hox-particles-system.girl .heart::before,
.hox-particles-system.girl .heart::after {
    content: '';
    position: absolute;
    width: 10px;
    height: 10px;
    background: #ff69b4;
    border-radius: 50%;
}

.hox-particles-system.girl .heart::before { top: -5px; left: 0; }
.hox-particles-system.girl .heart::after { top: 0; left: 5px; }

@keyframes heartFloat {
    0%, 100% { transform: rotate(-45deg) translate(0, 0); }
    50% { transform: rotate(-45deg) translate(0, -30px); }
}

.hox-particles-system.femboy .trail {
    position: absolute;
    width: 50px;
    height: 2px;
    background: linear-gradient(90deg, #9400d3, transparent);
    animation: trailMove 3s ease-in-out infinite;
}

@keyframes trailMove {
    0% { transform: translateX(-100%); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: translateX(100vw); opacity: 0; }
}
`;

// Inject CSS
const envStyle = document.createElement('style');
envStyle.textContent = HOX_ENV_CSS;
document.head.appendChild(envStyle);

// Export singleton
window.HOXLivingEnvironment = new HOXLivingEnvironment();