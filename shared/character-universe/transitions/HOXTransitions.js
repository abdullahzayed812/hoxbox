/**
 * HOXBOX CHARACTER-CONTROLLED TRANSITIONS SYSTEM V1
 * Core Law #4: Every transition must be initiated by the character
 */

class HOXTransitions {
    constructor() {
        this.currentWorld = null;
        this.transitionQueue = [];
        this.isTransitioning = false;
    }

    setWorld(worldType) {
        this.currentWorld = worldType;
    }

    // Execute transition based on world type
    execute(from, to, options = {}) {
        if (this.isTransitioning) {
            this.transitionQueue.push({ from, to, options });
            return;
        }

        this.isTransitioning = true;
        const transitionType = this.getWorldTransition();
        this[transitionType](from, to, options);
    }

    getWorldTransition() {
        switch (this.currentWorld) {
            case 'BOY': return 'heroEnergySweep';
            case 'GIRL': return 'sakuraStormSweep';
            case 'FEMBOY': return 'neonCatPortalSweep';
            default: return 'defaultFade';
        }
    }

    // BOY: Hero Energy Sweep
    heroEnergySweep(from, to, options) {
        const container = document.createElement('div');
        container.className = 'hox-transition-hero';
        
        // Create energy sweep effect
        container.innerHTML = `
            <div class="energy-wave">
                <div class="wave-line line-1"></div>
                <div class="wave-line line-2"></div>
                <div class="wave-line line-3"></div>
                <div class="lightning-arcs">
                    ${Array(5).fill().map(() => '<div class="arc"></div>').join('')}
                </div>
            </div>
        `;
        
        document.body.appendChild(container);
        
        // Animate energy sweep
        const wave = container.querySelector('.energy-wave');
        wave.animate([
            { transform: 'translateX(-100%)', opacity: 0 },
            { transform: 'translateX(0)', opacity: 1 },
            { transform: 'translateX(100%)', opacity: 0 }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => {
            container.remove();
            this.completeTransition(to, options);
        };
    }

    // GIRL: Sakura Storm Sweep
    sakuraStormSweep(from, to, options) {
        const container = document.createElement('div');
        container.className = 'hox-transition-sakura';
        
        // Create sakura storm effect
        const petals = Array(60).fill().map((_, i) => `
            <div class="petal" style="
                left: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 0.8}s;
                animation-duration: ${0.8 + Math.random() * 0.4}s;
            "></div>
        `).join('');
        
        container.innerHTML = `<div class="sakura-storm">${petals}</div>`;
        document.body.appendChild(container);
        
        setTimeout(() => {
            container.remove();
            this.completeTransition(to, options);
        }, 1000);
    }

    // FEMBOY: Neon Cat Portal Sweep
    neonCatPortalSweep(from, to, options) {
        const container = document.createElement('div');
        container.className = 'hox-transition-neko';
        
        // Create neko portal effect
        container.innerHTML = `
            <div class="neko-portal">
                <div class="portal-ring ring-1"></div>
                <div class="portal-ring ring-2"></div>
                <div class="portal-ring ring-3"></div>
                <div class="neon-trail">
                    ${Array(8).fill().map(() => '<div class="trail-dot"></div>').join('')}
                </div>
            </div>
        `;
        
        document.body.appendChild(container);
        
        // Animate portal
        const portal = container.querySelector('.neko-portal');
        portal.animate([
            { transform: 'scale(0) rotate(0deg)', opacity: 0 },
            { transform: 'scale(1.2) rotate(180deg)', opacity: 1 },
            { transform: 'scale(1.5) rotate(360deg)', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-in-out'
        }).onfinish = () => {
            container.remove();
            this.completeTransition(to, options);
        };
    }

    // Default fade transition
    defaultFade(from, to, options) {
        const overlay = document.createElement('div');
        overlay.className = 'hox-transition-default';
        document.body.appendChild(overlay);
        
        overlay.animate([
            { opacity: 0 },
            { opacity: 1 },
            { opacity: 0 }
        ], {
            duration: 400
        }).onfinish = () => {
            overlay.remove();
            this.completeTransition(to, options);
        };
    }

    completeTransition(to, options) {
        this.isTransitioning = false;
        options.onComplete?.();
        
        // Process queue
        if (this.transitionQueue.length > 0) {
            const next = this.transitionQueue.shift();
            this.execute(next.from, next.to, next.options);
        }
    }
}

// CSS for transitions
const HOX_TRANSITION_CSS = `
.hox-transition-hero,
.hox-transition-sakura,
.hox-transition-neko,
.hox-transition-default {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: 99999;
    pointer-events: none;
}

/* Hero Energy Sweep */
.hox-transition-hero .energy-wave {
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, 
        transparent 0%,
        rgba(0, 150, 255, 0.3) 30%,
        rgba(0, 200, 255, 0.6) 50%,
        rgba(0, 150, 255, 0.3) 70%,
        transparent 100%
    );
    box-shadow: 0 0 50px rgba(0, 200, 255, 0.5);
}

.hox-transition-hero .wave-line {
    position: absolute;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, transparent, #00d4ff, transparent);
    box-shadow: 0 0 20px #00d4ff;
}

.hox-transition-hero .wave-line.line-1 { top: 30%; }
.hox-transition-hero .wave-line.line-2 { top: 50%; box-shadow: 0 0 40px #00d4ff; }
.hox-transition-hero .wave-line.line-3 { top: 70%; }

/* Sakura Storm Sweep */
.hox-transition-sakura .sakura-storm {
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at center, 
        rgba(255, 182, 193, 0.3) 0%,
        transparent 70%
    );
    overflow: hidden;
}

.hox-transition-sakura .petal {
    position: absolute;
    width: 20px;
    height: 20px;
    background: linear-gradient(135deg, #ffb6c1, #ffc0cb);
    border-radius: 50% 0 50% 50%;
    opacity: 0.8;
    animation: sakuraFall 1s linear forwards;
}

@keyframes sakuraFall {
    0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
}

/* Neon Neko Portal */
.hox-transition-neko .neko-portal {
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at center, 
        rgba(138, 43, 226, 0.5) 0%,
        rgba(75, 0, 130, 0.3) 50%,
        transparent 70%
    );
    display: flex;
    align-items: center;
    justify-content: center;
}

.hox-transition-neko .portal-ring {
    position: absolute;
    border: 3px solid;
    border-radius: 50%;
    animation: portalPulse 0.6s ease-out forwards;
}

.hox-transition-neko .portal-ring.ring-1 {
    width: 200px;
    height: 200px;
    border-color: #9400d3;
    box-shadow: 0 0 30px #9400d3;
}

.hox-transition-neko .portal-ring.ring-2 {
    width: 300px;
    height: 300px;
    border-color: #ff00ff;
    box-shadow: 0 0 40px #ff00ff;
    animation-delay: 0.1s;
}

.hox-transition-neko .portal-ring.ring-3 {
    width: 400px;
    height: 400px;
    border-color: #da70d6;
    box-shadow: 0 0 50px #da70d6;
    animation-delay: 0.2s;
}

@keyframes portalPulse {
    0% { transform: scale(0); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: scale(1.5); opacity: 0; }
}

/* Default Fade */
.hox-transition-default {
    background: #000;
    animation: defaultFadeAnim 0.4s ease;
}

@keyframes defaultFadeAnim {
    0%, 100% { opacity: 0; }
    50% { opacity: 1; }
}
`;

// Inject CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = HOX_TRANSITION_CSS;
document.head.appendChild(styleSheet);

// Export singleton
window.HOXTransitions = new HOXTransitions();