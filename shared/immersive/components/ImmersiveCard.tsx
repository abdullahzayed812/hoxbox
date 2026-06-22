/**
 * HOXBOX - Immersive Card Component
 * 
 * Premium animated cards with world-specific depth and motion
 * 
 * Features:
 * - World-specific visual language
 * - Dynamic borders with glow effects
 * - Layer motion and parallax
 * - Ambient floating elements
 * - Premium hover states
 */

import React, { useState, useRef } from 'react';

export type WorldType = 'boy' | 'girl' | 'femboy';
export type CardType = 'drama' | 'episode' | 'store' | 'profile' | 'wallet' | 'achievement';

interface ImmersiveCardProps {
  children: React.ReactNode;
  world?: WorldType;
  type?: CardType;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  featured?: boolean;
  premium?: boolean;
  thumbnail?: string;
  title?: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: string;
}

export const ImmersiveCard: React.FC<ImmersiveCardProps> = ({
  children,
  world = 'femboy',
  type = 'drama',
  onClick,
  disabled = false,
  className = '',
  featured = false,
  premium = false,
  thumbnail,
  title,
  subtitle,
  badge,
  badgeColor
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const worldStyles = {
    boy: {
      gradient: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(0, 212, 255, 0.1) 100%)',
      borderGlow: 'rgba(0, 212, 255, 0.5)',
      accentColor: '#00D4FF',
      particleColor: '#3B82F6',
      ambientParticle: '⚡'
    },
    girl: {
      gradient: 'linear-gradient(135deg, rgba(255, 105, 180, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
      borderGlow: 'rgba(255, 105, 180, 0.5)',
      accentColor: '#FF69B4',
      particleColor: '#EC4899',
      ambientParticle: '🌸'
    },
    femboy: {
      gradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
      borderGlow: 'rgba(139, 92, 246, 0.5)',
      accentColor: '#A855F7',
      particleColor: '#8B5CF6',
      ambientParticle: '✨'
    }
  };

  const typeStyles = {
    drama: { borderRadius: '16px', padding: '16px' },
    episode: { borderRadius: '12px', padding: '12px' },
    store: { borderRadius: '20px', padding: '20px' },
    profile: { borderRadius: '24px', padding: '24px' },
    wallet: { borderRadius: '16px', padding: '16px' },
    achievement: { borderRadius: '20px', padding: '20px' }
  };

  const style = worldStyles[world];
  const cardStyle = typeStyles[type];

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setMousePosition({ x, y });
  };

  const getAnimationTransform = () => {
    if (!isHovered) return 'translateY(0) perspective(1000px)';
    
    return `
      translateY(-8px) 
      perspective(1000px) 
      rotateX(${-mousePosition.y * 0.3}deg) 
      rotateY(${mousePosition.x * 0.3}deg)
    `;
  };

  return (
    <div
      ref={cardRef}
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setMousePosition({ x: 0, y: 0 }); }}
      onMouseMove={handleMouseMove}
      className={`immersive-card ${world} ${type} ${isHovered ? 'hovered' : ''} ${featured ? 'featured' : ''} ${premium ? 'premium' : ''} ${disabled ? 'disabled' : ''} ${className}`}
      style={{
        '--card-gradient': style.gradient,
        '--card-border-glow': style.borderGlow,
        '--card-accent': style.accentColor,
        '--card-particle': style.particleColor,
        '--card-radius': cardStyle.borderRadius,
        '--card-padding': cardStyle.padding,
      } as React.CSSProperties}
    >
      {/* Dynamic Border Glow */}
      <div className="card-border-glow" />
      
      {/* Ambient Floating Particles */}
      <div className="card-particles">
        {[...Array(5)].map((_, i) => (
          <span 
            key={i} 
            className="floating-particle"
            style={{
              left: `${20 + i * 15}%`,
              animationDelay: `${i * 0.5}s`,
              fontSize: `${12 + i * 2}px`
            }}
          >
            {style.ambientParticle}
          </span>
        ))}
      </div>

      {/* Featured Badge */}
      {featured && (
        <div className="featured-badge">
          <span>⭐</span>
          <span>Featured</span>
        </div>
      )}

      {/* Premium Badge */}
      {premium && (
        <div className="premium-badge">
          <span>👑</span>
          <span>Premium</span>
        </div>
      )}

      {/* Custom Badge */}
      {badge && (
        <div className="custom-badge" style={{ background: badgeColor || style.accentColor }}>
          {badge}
        </div>
      )}

      {/* Thumbnail */}
      {thumbnail && (
        <div className="card-thumbnail">
          <img src={thumbnail} alt={title || 'Card thumbnail'} />
          <div className="thumbnail-overlay" />
        </div>
      )}

      {/* Content */}
      <div className="card-content">
        {title && <h3 className="card-title">{title}</h3>}
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
        {children}
      </div>

      {/* Depth Layers */}
      <div className="card-depth-layer layer-1" />
      <div className="card-depth-layer layer-2" />

      {/* World-specific accent */}
      <div className="world-accent-line" />

      <style>{`
        .immersive-card {
          position: relative;
          background: var(--card-gradient);
          border-radius: var(--card-radius);
          padding: var(--card-padding);
          cursor: pointer;
          transform-style: preserve-3d;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .immersive-card:hover,
        .immersive-card.hovered {
          transform: ${getAnimationTransform()};
          border-color: var(--card-accent);
        }
        
        .immersive-card.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        /* Border Glow Effect */
        .card-border-glow {
          position: absolute;
          inset: -2px;
          background: linear-gradient(135deg, var(--card-accent), transparent, var(--card-accent));
          border-radius: inherit;
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: -1;
          filter: blur(8px);
        }
        
        .immersive-card:hover .card-border-glow {
          opacity: 0.6;
        }
        
        /* Floating Particles */
        .card-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        
        .floating-particle {
          position: absolute;
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        
        .immersive-card:hover .floating-particle {
          opacity: 0.6;
          animation: float-particle 3s ease-in-out infinite;
        }
        
        @keyframes float-particle {
          0%, 100% { 
            transform: translateY(100%) rotate(0deg); 
            opacity: 0;
          }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { 
            transform: translateY(-100%) rotate(360deg); 
            opacity: 0;
          }
        }
        
        /* Featured Badge */
        .featured-badge,
        .premium-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px 10px;
          background: linear-gradient(135deg, #FFD700, #FFA500);
          border-radius: 20px;
          font-size: 10px;
          font-weight: bold;
          color: #1a1a2e;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          z-index: 10;
          box-shadow: 0 2px 10px rgba(255, 215, 0, 0.5);
        }
        
        .premium-badge {
          background: linear-gradient(135deg, #8B5CF6, #A855F7);
          color: white;
          box-shadow: 0 2px 10px rgba(139, 92, 246, 0.5);
        }
        
        /* Custom Badge */
        .custom-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: bold;
          color: white;
          text-transform: uppercase;
          z-index: 10;
        }
        
        /* Thumbnail */
        .card-thumbnail {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          border-radius: 12px;
          overflow: hidden;
          margin-bottom: 12px;
        }
        
        .card-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        
        .immersive-card:hover .card-thumbnail img {
          transform: scale(1.05);
        }
        
        .thumbnail-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
        }
        
        /* Content */
        .card-content {
          position: relative;
          z-index: 5;
        }
        
        .card-title {
          margin: 0 0 4px;
          font-size: 16px;
          font-weight: bold;
          color: white;
          transition: color 0.3s ease;
        }
        
        .immersive-card:hover .card-title {
          color: var(--card-accent);
        }
        
        .card-subtitle {
          margin: 0 0 8px;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
        }
        
        /* Depth Layers */
        .card-depth-layer {
          position: absolute;
          border-radius: inherit;
          pointer-events: none;
          transition: all 0.3s ease;
        }
        
        .card-depth-layer.layer-1 {
          inset: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), transparent);
          opacity: 0;
        }
        
        .card-depth-layer.layer-2 {
          inset: 4px;
          background: rgba(0, 0, 0, 0.1);
          opacity: 0;
          z-index: -1;
        }
        
        .immersive-card:hover .layer-1 {
          opacity: 1;
        }
        
        .immersive-card:hover .layer-2 {
          opacity: 1;
          inset: 6px;
        }
        
        /* World Accent Line */
        .world-accent-line {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, transparent, var(--card-accent), transparent);
          transform: scaleX(0);
          transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .immersive-card:hover .world-accent-line {
          transform: scaleX(1);
        }
        
        /* World-specific styles */
        .immersive-card.boy .world-accent-line {
          background: linear-gradient(90deg, transparent, #00D4FF, #FFD700, transparent);
        }
        
        .immersive-card.girl .world-accent-line {
          background: linear-gradient(90deg, transparent, #FF69B4, #FFB7C5, transparent);
        }
        
        .immersive-card.femboy .world-accent-line {
          background: linear-gradient(90deg, transparent, #8B5CF6, #A855F7, transparent);
        }
      `}</style>
    </div>
  );
};

export default ImmersiveCard;