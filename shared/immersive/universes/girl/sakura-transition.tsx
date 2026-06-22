interface GirlSakuraTransitionProps {
  active?: boolean;
  onComplete?: () => void;
}

export const GirlSakuraTransition: React.FC<GirlSakuraTransitionProps> = ({
  active = false,
  onComplete
}) => {
  useEffect(() => {
    if (active && onComplete) {
      const timer = setTimeout(onComplete, 2000);
      return () => clearTimeout(timer);
    }
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <div className="girl-sakura-transition">
      <div className="transition-content">
        <GirlCharacter variant="sparkle" size="xl" animated />
        
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="transition-petal"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 1}s`,
              background: GIRL_UNIVERSE_CONFIG.particles.sakura[i % 3]
            }}
          />
        ))}
      </div>
      
      <style>{`
        .girl-sakura-transition {
          position: fixed;
          inset: 0;
          z-index: 9999;
          pointer-events: none;
          background: ${GIRL_UNIVERSE_CONFIG.colors.background};
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .transition-content {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .transition-petal {
          position: absolute;
          width: 20px;
          height: 20px;
          border-radius: 50% 0 50% 50%;
          animation: petal-swirl 2s ease-out forwards;
        }
        
        @keyframes petal-swirl {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.5) rotate(360deg);
            opacity: 1;
          }
          100% {
            transform: scale(0) rotate(720deg) translateY(-100px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

// ============================================
// GIRL UNIVERSE REWARD CELEBRATION
// ============================================

