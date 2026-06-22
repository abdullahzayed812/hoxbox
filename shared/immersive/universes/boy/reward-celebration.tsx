interface BoyRewardCelebrationProps {
  type: 'coins' | 'xp' | 'achievement' | 'level';
  amount?: number;
  onComplete?: () => void;
}

export const BoyRewardCelebration: React.FC<BoyRewardCelebrationProps> = ({
  type,
  amount,
  onComplete
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const getEmoji = () => {
    switch (type) {
      case 'coins': return '💰⚡';
      case 'xp': return '⭐⚡';
      case 'achievement': return '🏆⚡';
      case 'level': return '🚀⚡';
      default: return '✨⚡';
    }
  };

  return (
    <div className={`boy-reward-celebration ${visible ? 'visible' : ''}`}>
      <div className="celebration-content">
        <BoyCharacter variant="reward" size="xl" />
        
        <div className="reward-info">
          <span className="reward-type">{type.toUpperCase()}</span>
          {amount && <span className="reward-amount">+{amount.toLocaleString()}</span>}
        </div>
        
        <div className="celebration-particles">
          {[...Array(30)].map((_, i) => (
            <div 
              key={i}
              className="celebration-particle"
              style={{
                left: `${50 + (Math.random() - 0.5) * 60}%`,
                top: `${50 + (Math.random() - 0.5) * 60}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                background: BOY_UNIVERSE_CONFIG.particles.energy[i % 2],
                '--tx': `${(Math.random() - 0.5) * 200}px`,
                '--ty': `${(Math.random() - 0.5) * 200}px`
              } as React.CSSProperties}
            />
          ))}
        </div>
      </div>
      
      <style>{`
        .boy-reward-celebration {
          position: fixed;
          inset: 0;
          z-index: 9998;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${BOY_UNIVERSE_CONFIG.colors.background}cc;
          opacity: 0;
          transform: scale(0.8);
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          pointer-events: none;
        }
        
        .boy-reward-celebration.visible {
          opacity: 1;
          transform: scale(1);
        }
        
        .celebration-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }
        
        .reward-info {
          text-align: center;
        }
        
        .reward-type {
          display: block;
          font-size: 14px;
          color: ${BOY_UNIVERSE_CONFIG.colors.textSecondary};
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        
        .reward-amount {
          display: block;
          font-size: 48px;
          font-weight: bold;
          color: ${BOY_UNIVERSE_CONFIG.colors.accent};
          text-shadow: 0 0 20px ${BOY_UNIVERSE_CONFIG.colors.accent};
          animation: amount-pop 0.5s ease-out;
        }
        
        @keyframes amount-pop {
          0% { transform: scale(0); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        
        .celebration-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        
        .celebration-particle {
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          animation: particle-burst 1.5s ease-out forwards;
        }
        
        @keyframes particle-burst {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

// ============================================
// BOY UNIVERSE BUTTON
// ============================================

