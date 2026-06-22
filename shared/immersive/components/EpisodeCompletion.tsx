/**
 * HOXBOX - Episode Completion Experience
 * 
 * Premium world-themed transitions for episode completion
 * 
 * Features:
 * - World-specific premium transition
 * - Elegant and smooth
 * - Guides user to next episode
 * - Non-intrusive
 */

import React, { useState, useEffect } from 'react';

export type WorldType = 'boy' | 'girl' | 'femboy';

interface EpisodeCompletionProps {
  episode: {
    id: string;
    title: string;
    thumbnail?: string;
    duration?: string;
  };
  nextEpisode?: {
    id: string;
    title: string;
    thumbnail?: string;
  } | null;
  world?: WorldType;
  isVisible: boolean;
  onContinue: () => void;
  onNextEpisode: () => void;
  onClose: () => void;
}

export const EpisodeCompletion: React.FC<EpisodeCompletionProps> = ({
  episode,
  nextEpisode,
  world = 'femboy',
  isVisible,
  onContinue,
  onNextEpisode,
  onClose
}) => {
  const [phase, setPhase] = useState<'entering' | 'showing' | 'exiting'>('entering');

  useEffect(() => {
    if (isVisible) {
      setPhase('entering');
      const timer1 = setTimeout(() => setPhase('showing'), 800);
      return () => clearTimeout(timer1);
    } else {
      setPhase('exiting');
    }
  }, [isVisible]);

  if (!isVisible && phase === 'entering') return null;

  const worldStyles = {
    boy: {
      gradient: 'linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(59, 130, 246, 0.2))',
      accentColor: '#00D4FF',
      particleColor: '#3B82F6',
      icon: '⚡'
    },
    girl: {
      gradient: 'linear-gradient(135deg, rgba(255, 105, 180, 0.2), rgba(236, 72, 153, 0.2))',
      accentColor: '#FF69B4',
      particleColor: '#EC4899',
      icon: '🌸'
    },
    femboy: {
      gradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(168, 85, 247, 0.2))',
      accentColor: '#8B5CF6',
      particleColor: '#A855F7',
      icon: '✨'
    }
  };

  const style = worldStyles[world];

  return (
    <div className={`episode-completion ${world} ${phase}`}>
      {/* Background Overlay */}
      <div 
        className="completion-overlay"
        style={{ background: style.gradient }}
      />
      
      {/* Floating Particles */}
      <div className="completion-particles">
        {[...Array(15)].map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${10 + Math.random() * 80}%`,
              animationDelay: `${Math.random() * 2}s`,
              fontSize: `${14 + Math.random() * 10}px`,
              color: style.particleColor
            }}
          >
            {style.icon}
          </span>
        ))}
      </div>

      {/* Main Card */}
      <div className="completion-card">
        {/* Episode Badge */}
        <div className="episode-badge" style={{ background: style.accentColor }}>
          <span>Episode Complete</span>
        </div>

        {/* Thumbnail */}
        {episode.thumbnail && (
          <div className="episode-thumbnail">
            <img src={episode.thumbnail} alt={episode.title} />
            <div className="thumbnail-gradient" />
          </div>
        )}

        {/* Episode Info */}
        <div className="episode-info">
          <h2 className="episode-title">{episode.title}</h2>
          {episode.duration && (
            <p className="episode-duration">Duration: {episode.duration}</p>
          )}
        </div>

        {/* World-specific celebration icon */}
        <div className="celebration-icon" style={{ color: style.accentColor }}>
          {style.icon}
        </div>

        {/* Next Episode Preview */}
        {nextEpisode && (
          <div className="next-episode-preview">
            <span className="next-label">Up Next</span>
            <div className="next-content">
              {nextEpisode.thumbnail && (
                <img 
                  src={nextEpisode.thumbnail} 
                  alt={nextEpisode.title}
                  className="next-thumbnail"
                />
              )}
              <span className="next-title">{nextEpisode.title}</span>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="completion-actions">
          {nextEpisode && (
            <button 
              className="action-btn next-btn"
              onClick={onNextEpisode}
              style={{ 
                background: style.accentColor,
                boxShadow: `0 0 20px ${style.accentColor}50`
              }}
            >
              <span>Play Next</span>
              <span className="btn-icon">{style.icon}</span>
            </button>
          )}
          
          <button 
            className="action-btn continue-btn"
            onClick={onContinue}
          >
            Continue Browsing
          </button>
          
          <button 
            className="action-btn close-btn"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
      </div>

      <style>{`
        .episode-completion {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9990;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.5s ease;
        }
        
        .episode-completion.showing {
          opacity: 1;
          pointer-events: auto;
        }
        
        .episode-completion.exiting {
          opacity: 0;
          pointer-events: none;
        }
        
        /* Overlay */
        .completion-overlay {
          position: absolute;
          inset: 0;
          backdrop-filter: blur(10px);
        }
        
        /* Particles */
        .completion-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        
        .completion-particles .particle {
          position: absolute;
          bottom: -20px;
          opacity: 0;
          animation: float-up 4s ease-in-out infinite;
        }
        
        @keyframes float-up {
          0% { 
            transform: translateY(0) rotate(0deg); 
            opacity: 0; 
          }
          10% { opacity: 0.8; }
          90% { opacity: 0.8; }
          100% { 
            transform: translateY(-100vh) rotate(360deg); 
            opacity: 0; 
          }
        }
        
        /* Card */
        .completion-card {
          position: relative;
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px;
          padding: 30px;
          max-width: 400px;
          width: 90%;
          text-align: center;
          transform: scale(0.9) translateY(20px);
          opacity: 0;
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .episode-completion.showing .completion-card {
          transform: scale(1) translateY(0);
          opacity: 1;
        }
        
        /* Episode Badge */
        .episode-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          padding: 6px 20px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: bold;
          color: white;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        /* Thumbnail */
        .episode-thumbnail {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          border-radius: 12px;
          overflow: hidden;
          margin-bottom: 20px;
        }
        
        .episode-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .thumbnail-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
        }
        
        /* Episode Info */
        .episode-info {
          margin-bottom: 15px;
        }
        
        .episode-title {
          font-size: 20px;
          font-weight: bold;
          color: white;
          margin: 0 0 5px;
        }
        
        .episode-duration {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.5);
          margin: 0;
        }
        
        /* Celebration Icon */
        .celebration-icon {
          font-size: 40px;
          margin-bottom: 20px;
          animation: icon-bounce 1s ease-in-out infinite;
        }
        
        @keyframes icon-bounce {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-5px) scale(1.1); }
        }
        
        /* Next Episode Preview */
        .next-episode-preview {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 15px;
          margin-bottom: 20px;
          text-align: left;
        }
        
        .next-label {
          font-size: 10px;
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
          letter-spacing: 2px;
          display: block;
          margin-bottom: 10px;
        }
        
        .next-content {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .next-thumbnail {
          width: 60px;
          height: 40px;
          border-radius: 8px;
          object-fit: cover;
        }
        
        .next-title {
          font-size: 14px;
          color: white;
          font-weight: 500;
        }
        
        /* Actions */
        .completion-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .action-btn {
          padding: 14px 24px;
          border: none;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        .next-btn {
          color: white;
          position: relative;
          overflow: hidden;
        }
        
        .next-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transform: translateX(-100%);
          transition: transform 0.5s ease;
        }
        
        .next-btn:hover::before {
          transform: translateX(100%);
        }
        
        .btn-icon {
          font-size: 16px;
        }
        
        .continue-btn {
          background: rgba(255, 255, 255, 0.1);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .continue-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        
        .close-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          width: 30px;
          height: 30px;
          padding: 0;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          color: white;
          font-size: 14px;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .close-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
};

export default EpisodeCompletion;