          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        
        .femboy-character.cool .character-avatar {
          animation: cool-vibe 0.8s ease-out;
        }
        
        @keyframes cool-vibe {
          0%, 100% { box-shadow: 0 0 25px ${FEMBOY_UNIVERSE_CONFIG.colors.glow}; }
          50% { box-shadow: 0 0 50px ${FEMBOY_UNIVERSE_CONFIG.colors.glow}, 0 0 80px #EC489980; }
        }
        
        .femboy-character.reward .character-avatar {
          animation: reward-neon 1.2s ease-in-out infinite;
        }
        
        @keyframes reward-neon {
          0%, 100% { 
            box-shadow: 0 0 25px ${FEMBOY_UNIVERSE_CONFIG.colors.glow};
            transform: scale(1);
          }
          50% { 
            box-shadow: 0 0 50px ${FEMBOY_UNIVERSE_CONFIG.colors.glow}, 0 0 80px ${FEMBOY_UNIVERSE_CONFIG.colors.accent};
            transform: scale(1.05);
          }
        }
      `}</style>
    </div>
  );
};

// ============================================
// NEON PARTICLES
// ============================================

interface NeonParticlesProps {
  count?: number;
  speed?: 'slow' | 'medium' | 'fast';
}

export const NeonParticles: React.FC<NeonParticlesProps> = ({
  count = 20,
  speed = 'medium'
}) => {
  const particles = useMemo(() => 
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 3 + Math.random() * 5,
      delay: Math.random() * 6,
      duration: speed === 'slow' ? 10 : speed === 'fast' ? 4 : 7
    })), [count, speed]);

  return (
    <div className="neon-particles">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: FEMBOY_UNIVERSE_CONFIG.particles.neon[p.id % 3],
            boxShadow: `0 0 ${p.size * 3}px currentColor`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`
          }}
        />
      ))}
      
      <style>{`
        .neon-particles {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        
        .neon-particles .particle {
          position: absolute;
          border-radius: 50%;
          animation: neon-float linear infinite;
        }
        
        @keyframes neon-float {
          0% {
            transform: translateY(100vh) translateX(0) scale(0);
            opacity: 0;
          }
          10% { 
            opacity: 1;
