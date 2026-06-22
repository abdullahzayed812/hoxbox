/**
 * HOXBOX - Character Loader
 * 
 * World-specific animated loading indicators
 * 
 * Boy: Energy Loader (electric blue)
 * Girl: Sakura Loader (pink hearts)
 * Femboy: Neon Loader (purple glow)
 * 
 * Lightweight and performant
 */

import React, { useEffect, useState } from 'react';

export type WorldType = 'boy' | 'girl' | 'femboy';

interface CharacterLoaderProps {
  world?: WorldType;
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  progress?: number;
  className?: string;
}

export const CharacterLoader: React.FC<CharacterLoaderProps> = ({
  world = 'femboy',
  size = 'md',
  message,
  progress,
  className = ''
}) => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(d => d.length >= 3 ? '' : d + '.');
    }, 400);
    return () => clearInterval(interval);
  }, []);

  const worldConfigs = {
    boy: {
      primary: '#00D4FF',
      secondary: '#3B82F6',
      accent: '#FFD700',
      loaderType: 'energy'
    },
    girl: {
      primary: '#FF69B4',
      secondary: '#EC4899',
      accent: '#FFB7C5',
      loaderType: 'sakura'
    },
    femboy: {
      primary: '#8B5CF6',
      secondary: '#A855F7',
      accent: '#C084FC',
      loaderType: 'neon'
    }
  };

  const config = worldConfigs[world];
  
  const sizeConfig = {
    sm: { width: 40, thickness: 3, fontSize: 12 },
    md: { width: 60, thickness: 4, fontSize: 14 },
    lg: { width: 80, thickness: 5, fontSize: 16 }
  };

  const sizes = sizeConfig[size];

  const renderLoader = () => {
    switch (config.loaderType) {
      case 'energy':
        return (
          <div className="energy-loader">
            {[...Array(4)].map((_, i) => (
              <div 
                key={i} 
                className="energy-bar"
                style={{
                  '--delay': `${i * 0.1}s`,
                  '--primary': config.primary,
                  '--secondary': config.secondary,
                  '--accent': config.accent
                } as React.CSSProperties}
              />
            ))}
          </div>
        );
      
      case 'sakura':
        return (
          <div className="sakura-loader">
            {[...Array(3)].map((_, i) => (
              <div 
                key={i} 
                className="sakura-petal"
                style={{
                  '--delay': `${i * 0.2}s`,
                  '--primary': config.primary
                } as React.CSSProperties}
              >
                🌸
              </div>
            ))}
          </div>
        );
      
      case 'neon':
        return (
          <div className="neon-loader">
            <div 
              className="neon-ring"
              style={{
                '--primary': config.primary,
                '--secondary': config.secondary,
                '--accent': config.accent
              } as React.CSSProperties}
            />
            <div 
              className="neon-dot"
              style={{ '--primary': config.primary } as React.CSSProperties}
            />
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div 
      className={`character-loader ${world} ${className}`}
      style={{
        '--primary': config.primary,
        '--secondary': config.secondary,
        '--accent': config.accent
      } as React.CSSProperties}
    >
      {/* Loader */}
      <div 
        className="loader-container"
        style={{ width: sizes.width, height: sizes.width }}
      >
        {renderLoader()}
        
        {/* Progress ring if progress is provided */}
        {progress !== undefined && (
          <svg className="progress-ring" viewBox="0 0 100 100">
            <circle
              className="progress-ring-bg"
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth={sizes.thickness}
            />
            <circle
              className="progress-ring-fill"
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={config.primary}
              strokeWidth={sizes.thickness}
              strokeLinecap="round"
              strokeDasharray={`${progress * 2.83} 283`}
              transform="rotate(-90 50 50)"
            />
          </svg>
        )}
      </div>

      {/* Message */}
      {message && (
        <div className="loader-message" style={{ fontSize: sizes.fontSize }}>
          {message}{dots}
        </div>
      )}

      <style>{`
        .character-loader {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        
        .loader-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        /* Energy Loader (Boy) */
        .energy-loader {
          display: flex;
          align-items: flex-end;
          gap: 4px;
          height: 100%;
        }
        
        .energy-bar {
          width: 6px;
          height: 100%;
          background: linear-gradient(to top, var(--primary), var(--accent));
          border-radius: 3px;
          animation: energy-pulse 0.8s ease-in-out infinite;
          animation-delay: var(--delay);
        }
        
        @keyframes energy-pulse {
          0%, 100% { 
            transform: scaleY(0.3);
            box-shadow: 0 0 10px var(--primary);
          }
          50% { 
            transform: scaleY(1);
            box-shadow: 0 0 20px var(--accent);
          }
        }
        
        /* Sakura Loader (Girl) */
        .sakura-loader {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          height: 100%;
        }
        
        .sakura-petal {
          font-size: 20px;
          animation: sakura-float 1.2s ease-in-out infinite;
          animation-delay: var(--delay);
          opacity: 0.8;
        }
        
        @keyframes sakura-float {
          0%, 100% { 
            transform: translateY(0) rotate(0deg); 
            opacity: 0.6;
          }
          50% { 
            transform: translateY(-10px) rotate(180deg); 
            opacity: 1;
          }
        }
        
        /* Neon Loader (Femboy) */
        .neon-loader {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .neon-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 3px solid transparent;
          border-top-color: var(--primary);
          border-right-color: var(--secondary);
          animation: neon-spin 1s linear infinite;
          box-shadow: 0 0 15px var(--primary), inset 0 0 15px var(--primary);
        }
        
        .neon-dot {
          width: 8px;
          height: 8px;
          background: var(--primary);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--primary);
          animation: neon-pulse 0.5s ease-in-out infinite alternate;
        }
        
        @keyframes neon-spin {
          to { transform: rotate(360deg); }
        }
        
        @keyframes neon-pulse {
          from { transform: scale(0.8); opacity: 0.5; }
          to { transform: scale(1.2); opacity: 1; }
        }
        
        /* Progress Ring */
        .progress-ring {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }
        
        .progress-ring-fill {
          transition: stroke-dasharray 0.3s ease;
        }
        
        /* Message */
        .loader-message {
          color: white;
          font-weight: 500;
          text-align: center;
          opacity: 0.8;
        }
        
        /* World-specific glows */
        .character-loader.boy .energy-bar {
          box-shadow: 0 0 10px var(--primary);
        }
        
        .character-loader.girl .sakura-petal {
          filter: drop-shadow(0 0 5px var(--primary));
        }
        
        .character-loader.femboy .neon-ring {
          box-shadow: 0 0 20px var(--primary), inset 0 0 20px var(--primary);
        }
      `}</style>
    </div>
  );
};

export default CharacterLoader;