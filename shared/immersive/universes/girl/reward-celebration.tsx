interface GirlRewardCelebrationProps {
  type: 'coins' | 'xp' | 'achievement' | 'level';
  amount?: number;
  onComplete?: () => void;
}

export const GirlRewardCelebration: React.FC<GirlRewardCelebrationProps> = ({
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
    }, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const getEmoji = () => {
    switch (type) {
      case 'coins': return '💰🌸';
      case 'xp': return '⭐💖';
      case 'achievement': return '🏆✨';
      case 'level': return '🌟💕';
      default: return '🎉🌸';
    }
  };

  return (
    <div className={`girl-reward-celebration ${visible ? 'visible' : ''}`}>
      <div className="celebration-content">
        <GirlCharacter variant="reward" size="xl" />
        
        <div className="reward-sparkles">
          {[...Array(20)].map((_, i) => (
            <span
              key={i}
              className="sparkle"
              style={{
                left: `${50 + (Math.random() - 0.5) * 80}%`,
                top: `${50 + (Math.random() - 0.5) * 80}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                fontSize: `${10 + Math.random() * 15}px`
              }}
            >
              ✨
            </span>
          ))}
        </div>
        
        <div className="reward-info">
          <span className="reward-type">{type.toUpperCase()}</span>
          {amount && <span className="reward-amount">+{amount.toLocaleString()}</span>}
        </div>
        
        <FloatingHearts count={10} />
        <SakuraPetals count={20} speed="slow" />
      </div>
      
      <style>{`
        .girl-reward-celebration {
          position: fixed;
          inset: 0;
          z-index: 9998;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${GIRL_UNIVERSE_CONFIG.colors.background}ee;
          opacity: 0;
          transform: scale(0.8);
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          pointer-events: none;
        }
        
        .girl-reward-celebration.visible {
          opacity: 1;
          transform: scale(1);
        }
        
        .celebration-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          position: relative;
        }
        
        .reward-sparkles {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        
        .sparkle {
          position: absolute;
          animation: sparkle-burst 1.5s ease-out forwards;
        }
        
        @keyframes sparkle-burst {
          0% {
            transform: translate(0, 0) scale(0);
            opacity: 1;
          }
          100% {
            transform: translate(${(Math.random() - 0.5) * 150}px, ${(Math.random() - 0.5) * 150}px) scale(0);
            opacity: 0;
          }
        }
        
        .reward-info {
          text-align: center;
        }
        
        .reward-type {
          display: block;
          font-size: 14px;
          color: ${GIRL_UNIVERSE_CONFIG.colors.textSecondary};
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        
        .reward-amount {
          display: block;
          font-size: 48px;
          font-weight: bold;
          color: ${GIRL_UNIVERSE_CONFIG.colors.primary};
          text-shadow: 0 0 20px ${GIRL_UNIVERSE_CONFIG.colors.glow};
          animation: amount-pop 0.6s ease-out;
        }
        
        @keyframes amount-pop {
          0% { transform: scale(0) rotate(-10deg); }
          60% { transform: scale(1.2) rotate(5deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

// ============================================
// GIRL UNIVERSE BUTTON
// ============================================

