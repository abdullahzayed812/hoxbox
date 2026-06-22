interface BoyEnergySweepProps {
  active?: boolean;
  onComplete?: () => void;
}

export const BoyEnergySweep: React.FC<BoyEnergySweepProps> = ({
  active = false,
  onComplete
}) => {
  useEffect(() => {
    if (active && onComplete) {
      const timer = setTimeout(onComplete, 1500);
      return () => clearTimeout(timer);
    }
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <div className="boy-energy-sweep">
      <div className="sweep-container">
        {[...Array(5)].map((_, i) => (
          <div 
            key={i} 
            className="energy-line"
            style={{
              top: `${20 + i * 15}%`,
              animationDelay: `${i * 0.1}s`,
              background: `linear-gradient(90deg, transparent, ${BOY_UNIVERSE_CONFIG.colors.secondary}, ${BOY_UNIVERSE_CONFIG.colors.primary}, transparent)`
            }}
          />
        ))}
        
        <div className="energy-core">
          <span className="core-icon">⚡</span>
        </div>
      </div>
      
      <style>{`
        .boy-energy-sweep {
          position: fixed;
          inset: 0;
          z-index: 9999;
          pointer-events: none;
          background: ${BOY_UNIVERSE_CONFIG.colors.background};
        }
        
        .sweep-container {
          position: relative;
          width: 100%;
          height: 100%;
        }
        
        .energy-line {
          position: absolute;
          left: 0;
          width: 100%;
          height: 4px;
          animation: line-sweep 1s ease-out forwards;
        }
        
        @keyframes line-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .energy-core {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100px;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: core-burst 1.5s ease-out forwards;
        }
        
        .core-icon {
          font-size: 60px;
          animation: core-pulse-anim 0.5s ease-in-out infinite;
          filter: drop-shadow(0 0 30px ${BOY_UNIVERSE_CONFIG.colors.secondary});
        }
        
        @keyframes core-burst {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
          50% { transform: translate(-50%, -50%) scale(1.5); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
        }
        
        @keyframes core-pulse-anim {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
};

// ============================================
// BOY UNIVERSE REWARD CELEBRATION
// ============================================

