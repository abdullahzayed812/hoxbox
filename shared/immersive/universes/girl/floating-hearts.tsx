interface FloatingHeartsProps {
  count?: number;
}

export const FloatingHearts: React.FC<FloatingHeartsProps> = ({
  count = 15
}) => {
  const hearts = useMemo(() => 
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      size: 10 + Math.random() * 20
    })), [count]);

  return (
    <div className="floating-hearts">
      {hearts.map(h => (
        <div
          key={h.id}
          className="heart"
          style={{
            left: `${h.x}%`,
            top: `${h.y}%`,
            fontSize: `${h.size}px`,
            animationDelay: `${h.delay}s`
          }}
        >
          💕
        </div>
      ))}
      
      <style>{`
        .floating-hearts {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        
        .heart {
          position: absolute;
          animation: heart-float 6s ease-in-out infinite;
          filter: drop-shadow(0 0 5px ${GIRL_UNIVERSE_CONFIG.colors.primary});
        }
        
        @keyframes heart-float {
          0%, 100% { 
            transform: translateY(0) scale(1);
            opacity: 0.6;
          }
          50% { 
            transform: translateY(-20px) scale(1.1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

// ============================================
// GIRL UNIVERSE SAKURA TRANSITION
// ============================================

