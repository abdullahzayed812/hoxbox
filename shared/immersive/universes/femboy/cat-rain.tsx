            transform: translateY(90vh) translateX(0) scale(1);
          }
          90% { 
            opacity: 1;
          }
          100% {
            transform: translateY(-10vh) translateX(30px) scale(0.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

// ============================================
// CAT EMOJI RAIN
// ============================================

interface CatEmojiRainProps {
  count?: number;
}

export const CatEmojiRain: React.FC<CatEmojiRainProps> = ({
  count = 15
}) => {
  const cats = useMemo(() => 
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 8,
      emoji: ['😺', '😸', '😻', '😽', '🐱'][i % 5],
      size: 15 + Math.random() * 25
    })), [count]);

  return (
    <div className="cat-emoji-rain">
      {cats.map(c => (
        <span
          key={c.id}
          className="cat-emoji"
          style={{
            left: `${c.x}%`,
            fontSize: `${c.size}px`,
            animationDelay: `${c.delay}s`
          }}
        >
          {c.emoji}
        </span>
      ))}
      
      <style>{`
        .cat-emoji-rain {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        
        .cat-emoji {
          position: absolute;
          top: -50px;
          animation: cat-fall 10s linear infinite;
          filter: drop-shadow(0 0 10px ${FEMBOY_UNIVERSE_CONFIG.colors.secondary});
        }
        
        @keyframes cat-fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

// ============================================
// FEMBOY UNIVERSE NEON CAT TRANSITION
// ============================================

interface FemboyNeonTransitionProps {
  active?: boolean;
  onComplete?: () => void;
}

export const FemboyNeonTransition: React.FC<FemboyNeonTransitionProps> = ({
  active = false,
  onComplete
