interface SakuraPetalsProps {
  count?: number;
  speed?: 'slow' | 'medium' | 'fast';
}

export const SakuraPetals: React.FC<SakuraPetalsProps> = ({
  count = 25,
  speed = 'medium'
}) => {
  const petals = useMemo(() => 
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 8,
      duration: speed === 'slow' ? 12 : speed === 'fast' ? 6 : 9,
      size: 8 + Math.random() * 12,
      rotation: Math.random() * 360
    })), [count, speed]);

  return (
    <div className="sakura-petals">
      {petals.map(p => (
        <div
          key={p.id}
          className="petal"
          style={{
            left: `${p.x}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            '--rotation': `${p.rotation}deg`
          } as React.CSSProperties}
        />
      ))}
      
      <style>{`
        .sakura-petals {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        
        .petal {
          position: absolute;
          top: -20px;
          background: linear-gradient(135deg, ${GIRL_UNIVERSE_CONFIG.colors.secondary}, ${GIRL_UNIVERSE_CONFIG.colors.accent});
          border-radius: 50% 0 50% 50%;
          opacity: 0.8;
          animation: petal-fall linear infinite;
          transform: rotate(var(--rotation));
        }
        
        @keyframes petal-fall {
          0% {
            transform: translateY(-20px) rotate(0deg);
            opacity: 0;
          }
          10% { opacity: 0.8; }
          90% { opacity: 0.8; }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

// ============================================
// FLOATING HEARTS
// ============================================

