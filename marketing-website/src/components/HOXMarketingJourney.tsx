/**
 * HOXBOX MARKETING WEBSITE = ANIME JOURNEY V1
 * Core Law #6: The website is NOT a landing page
 * It's a guided anime experience
 */

import React, { useEffect, useRef, useState } from 'react';
import HOXCharacterEngine from '../../shared/character-universe/engine/HOXCharacterEngine';
import HOXTransitions from '../../shared/character-universe/transitions/HOXTransitions';
import HOXLivingEnvironment from '../../shared/character-universe/environments/HOXLivingEnvironment';
import HOXWorldsConfig from '../../shared/character-universe/worlds/HOXWorldsConfig';

// Character Introduction Component
export const CharacterIntro = ({ worldType, onComplete }) => {
    const world = HOX_WORLDS[worldType];
    
    return (
        <div className="hox-character-intro">
            <div className={`character-visual ${worldType.toLowerCase()}`}>
                <div className="sprite-container">
                    <div className="sprite idle-animation" />
                    <div className="energy-aura" />
                </div>
            </div>
            <div className="character-dialogue">
                <span className="dialogue-text">{world.presence.welcome}</span>
            </div>
            <button onClick={onComplete} className="enter-button">
                Enter the {world.identity}
            </button>
        </div>
    );
};

// Universe Introduction Component
export const UniverseIntro = ({ worldType }) => {
    const world = HOX_WORLDS[worldType];
    const [phase, setPhase] = useState(0);
    
    useEffect(() => {
        const phases = ['scanning', 'loading', 'reveal'];
        const interval = setInterval(() => {
            setPhase(p => (p + 1) % 3);
        }, 1500);
        return () => clearInterval(interval);
    }, []);
    
    return (
        <div className="hox-universe-intro">
            <div className="scan-effect">
                <div className="scan-line" />
            </div>
            <div className="universe-data">
                <div className="data-row">
                    <span className="label">Identity:</span>
                    <span className="value">{world.identity}</span>
                </div>
            </div>
            <div className={`universe-visual ${phases[phase]}`}>
                <div className="particle-field">
                    {Array(50).fill().map((_, i) => (
                        <div key={i} className="universe-particle" 
                             style={{ '--delay': `${Math.random() * 2}s`, '--x': `${Math.random() * 100}%`, '--y': `${Math.random() * 100}%` }} />
                    ))}
                </div>
            </div>
        </div>
    );
};

// Animated Screenshot Component
export const AnimatedScreenshot = ({ screen, worldType }) => {
    const world = HOX_WORLDS[worldType];
    
    return (
        <div className={`hox-animated-screenshot ${worldType.toLowerCase()}`}>
            <div className="phone-frame">
                <div className="screen-content">
                    <div className="ui-header animated">
                        <div className="logo-icon" />
                        <div className="menu-icon animated-pulse" />
                    </div>
                    <div className="ui-content">
                        {screen.type === 'home' && <HomeScreenPreview world={world} />}
                        {screen.type === 'watch' && <WatchScreenPreview world={world} />}
                        {screen.type === 'store' && <StoreScreenPreview world={world} />}
                        {screen.type === 'profile' && <ProfileScreenPreview world={world} />}
                    </div>
                    <div className="ui-nav animated">
                        {Array(5).fill().map((_, i) => <div key={i} className="nav-item" />)}
                    </div>
                </div>
                <div className="frame-particles">
                    {Array(20).fill().map((_, i) => (
                        <div key={i} className="particle" style={{ '--delay': `${Math.random() * 3}s` }} />
                    ))}
                </div>
            </div>
            <div className="screen-label">{screen.label}</div>
        </div>
    );
};

// Screen Previews
const HomeScreenPreview = ({ world }) => (
    <div className="screen-home">
        <div className="hero-banner animated-float" style={{ background: world.visual.gradientPrimary }}>
            <div className="featured-content" />
        </div>
        <div className="content-grid">
            {Array(6).fill().map((_, i) => (
                <div key={i} className="content-card animated-fade" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
        </div>
    </div>
);

const WatchScreenPreview = ({ world }) => (
    <div className="screen-watch">
        <div className="video-player animated-glow" style={{ boxShadow: `0 0 30px ${world.visual.glowColor}` }}>
            <div className="play-button animated-pulse" />
        </div>
        <div className="episode-list">
            {Array(4).fill().map((_, i) => (
                <div key={i} className="episode-item animated-slide" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
        </div>
    </div>
);

const StoreScreenPreview = ({ world }) => (
    <div className="screen-store">
        <div className="balance-display animated-glow">
            <span className="balance-icon" />
            <span className="balance-amount">1,250</span>
        </div>
        <div className="store-grid">
            {Array(4).fill().map((_, i) => (
                <div key={i} className="store-item animated-bounce" style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className="item-image" />
                    <div className="item-price" />
                </div>
            ))}
        </div>
    </div>
);

const ProfileScreenPreview = ({ world }) => (
    <div className="screen-profile">
        <div className="avatar-frame animated-glow" style={{ borderColor: world.visual.primary }}>
            <div className="avatar-image" />
        </div>
        <div className="stats-container">
            {Array(3).fill().map((_, i) => <div key={i} className="stat-row animated-slide" />)}
        </div>
        <div className="achievement-badges">
            {Array(5).fill().map((_, i) => (
                <div key={i} className="badge animated-fade" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
        </div>
    </div>
);

// Feature Showcase
export const FeatureShowcase = ({ worldType }) => {
    const world = HOX_WORLDS[worldType];
    const features = [
        { icon: '🎬', title: 'Unlimited Drama', desc: 'Stream thousands of titles' },
        { icon: '⚡', title: 'Lightning Fast', desc: 'Zero buffering experience' },
        { icon: '🎁', title: 'Daily Rewards', desc: 'Earn rewards every day' },
        { icon: '🌟', title: 'Premium Quality', desc: '4K HDR streaming' }
    ];
    
    return (
        <div className="hox-feature-showcase">
            {features.map((f, i) => (
                <div key={i} className="feature-card animated-float" style={{ animationDelay: `${i * 0.2}s` }}>
                    <div className="feature-icon">{f.icon}</div>
                    <div className="feature-title">{f.title}</div>
                    <div className="feature-desc">{f.desc}</div>
                    <div className="feature-glow" style={{ background: world.visual.gradientPrimary }} />
                </div>
            ))}
        </div>
    );
};

// World Showcase
export const WorldShowcase = ({ currentWorld, onSwitchWorld }) => (
    <div className="hox-world-showcase">
        <div className="world-selector">
            {['BOY', 'GIRL', 'FEMBOY'].map(world => (
                <button 
                    key={world}
                    className={`world-button ${world === currentWorld ? 'active' : ''}`}
                    onClick={() => onSwitchWorld(world)}
                    style={{
                        background: world === currentWorld ? HOX_WORLDS[world].visual.gradientPrimary : 'transparent'
                    }}>
                    <span className="world-label">{world}</span>
                    <span className="world-identity">{HOX_WORLDS[world].identity}</span>
                </button>
            ))}
        </div>
    </div>
);

// Rewards Showcase
export const RewardsShowcase = ({ worldType }) => {
    const world = HOX_WORLDS[worldType];
    return (
        <div className="hox-rewards-showcase">
            <div className="rewards-header animated-glow" style={{ color: world.visual.primary }}>
                {world.presence.rewards}
            </div>
            <div className="rewards-grid">
                {Array(6).fill().map((_, i) => (
                    <div key={i} className="reward-item animated-bounce" style={{ animationDelay: `${i * 0.15}s`, '--glow': world.visual.glowColor }}>
                        <div className="reward-icon" />
                        <div className="reward-value" />
                    </div>
                ))}
            </div>
        </div>
    );
};

// Main Marketing Journey Component
export const MarketingJourney = () => {
    const [step, setStep] = useState(0);
    const [worldType, setWorldType] = useState('BOY');
    const containerRef = useRef(null);
    
    useEffect(() => {
        HOXLivingEnvironment.activate(worldType);
        return () => HOXLivingEnvironment.deactivate();
    }, [worldType]);
    
    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;
            const scrollPos = window.scrollY;
            const stepHeight = window.innerHeight;
            const newStep = Math.floor(scrollPos / stepHeight);
            if (newStep !== step && newStep < 10) setStep(newStep);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [step]);
    
    const handleTransition = (toStep) => {
        HOXTransitions.setWorld(worldType);
        HOXTransitions.execute(step, toStep, { onComplete: () => setStep(toStep) });
    };
    
    return (
        <div ref={containerRef} className="hox-marketing-journey">
            <section className="journey-section intro">
                <CharacterIntro worldType={worldType} onComplete={() => setStep(1)} />
            </section>
            <section className="journey-section universe">
                <UniverseIntro worldType={worldType} />
            </section>
            <section className="journey-section screenshots">
                <h2 className="section-title">Experience the App</h2>
                <div className="screenshots-grid">
                    {[{ type: 'home', label: 'Home Screen' }, { type: 'watch', label: 'Watch Mode' }, { type: 'store', label: 'Store' }, { type: 'profile', label: 'Profile' }].map(screen => (
                        <AnimatedScreenshot key={screen.type} screen={screen} worldType={worldType} />
                    ))}
                </div>
            </section>
            <section className="journey-section features">
                <h2 className="section-title">Features</h2>
                <FeatureShowcase worldType={worldType} />
            </section>
            <section className="journey-section world">
                <h2 className="section-title">Choose Your World</h2>
                <WorldShowcase currentWorld={worldType} onSwitchWorld={setWorldType} />
            </section>
            <section className="journey-section rewards">
                <RewardsShowcase worldType={worldType} />
            </section>
            <section className="journey-section cta">
                <div className="download-prompt animated-glow">
                    <h2>Ready to Enter?</h2>
                    <button className="download-button">Download Now</button>
                </div>
            </section>
        </div>
    );
};

export default MarketingJourney;