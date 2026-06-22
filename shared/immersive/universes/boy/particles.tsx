interface BoyParticlesProps {
  count?: number;
  speed?: 'slow' | 'medium' | 'fast';
  color?: string;
}

export const BoyParticles: React.FC<BoyParticlesProps> = ({
  count = 20,
  speed = 'medium',
  color
}) => {
  const particles = useMemo(() => 
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 4,
      delay: Math.random() * 5,
      duration: speed === 'slow' ? 8 : speed === 'fast' ? 4 : 6
    })), [count, speed]);

  const particleColor = color || BOY_UNIVERSE_CONFIG.particles.energy[0];

  return (
    <div className="boy-particles">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: particleColor,
            boxShadow: `0 0 ${p.size * 2}px ${particleColor}`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`
          }}
        />
      ))}
      
      <style>{`
        .boy-particles {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        
        .boy-particles .particle {
          position: absolute;
          border-radius: 50%;
          animation: boy-particle-float linear infinite;
        }
        
        @keyframes boy-particle-float {
          0% {
            transform: translateY(100vh) translateX(0);
            opacity: 0;
          }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

// ============================================
// BOY UNIVERSE ENERGY SWEEP TRANSITION
// ============================================

