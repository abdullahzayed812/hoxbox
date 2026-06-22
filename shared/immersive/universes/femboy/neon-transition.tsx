}) => {
  useEffect(() => {
    if (active && onComplete) {
      const timer = setTimeout(onComplete, 1800);
      return () => clearTimeout(timer);
    }
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <div className="femboy-neon-transition">
      <div className="transition-lines">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="neon-line"
            style={{
              top: `${12.5 + i * 12.5}%`,
              animationDelay: `${i * 0.05}s`,
              background: `linear-gradient(90deg, transparent, ${FEMBOY_UNIVERSE_CONFIG.colors.secondary}, ${FEMBOY_UNIVERSE_CONFIG.colors.accent}, transparent)`
            }}
          />
        ))}
      </div>
      
      <div className="transition-core">
        <FemboyCharacter variant="cool" size="xl" animated />
      </div>
      
      <style>{`
        .femboy-neon-transition {
          position: fixed;
          inset: 0;
          z-index: 9999;
          pointer-events: none;
          background: ${FEMBOY_UNIVERSE_CONFIG.colors.background};
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .transition-lines {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        
        .neon-line {
          position: absolute;
          left: 0;
          width: 100%;
          height: 3px;
          animation: line-scan 1s ease-out forwards;
        }
        
        @keyframes line-scan {
          0% { 
            transform: translateX(-100%);
            box-shadow: 0 0 20px ${FEMBOY_UNIVERSE_CONFIG.colors.secondary};
          }
          100% { 
            transform: translateX(100%);
            box-shadow: 0 0 40px ${FEMBOY_UNIVERSE_CONFIG.colors.accent};
          }
        }
        
        .transition-core {
          position: relative;
          z-index: 1;
        }
      `}</style>
    </div>
  );
};

// ============================================
// FEMBOY UNIVERSE REWARD CELEBRATION
// ============================================

interface FemboyRewardCelebrationProps {
  type: 'coins' | 'xp' | 'achievement' | 'level';
  amount?: number;
  onComplete?: () => void;
}

export const FemboyRewardCelebration: React.FC<FemboyRewardCelebrationProps> = ({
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
    }, 3200);
    return () => clearTimeout(timer);
