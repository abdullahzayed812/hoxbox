/**
 * HOXBOX - WEATHER & PARTICLE SYSTEM
 * Dynamic weather effects for each world
 */

import React, { useEffect, useState, useRef } from 'react';
import { useWorldStore, WORLDS, WorldType, WeatherType, WeatherParticle } from './CinematicExperience';

// ============================================
// PARTICLE SYSTEM
// ============================================

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  type: string;
}

interface ParticleSystemProps {
  particles?: WeatherParticle[];
  intensity?: number;
}

export const ParticleSystem: React.FC<ParticleSystemProps> = ({
  particles: particlesProp,
  intensity = 1,
}) => {
  const { currentWorld, world } = useWorldStore();
  const particles = particlesProp || world.weather.particles;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [particlesArray, setParticles] = useState<Particle[]>([]);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    
    // Initialize particles
    const newParticles: Particle[] = [];
    particles.forEach((particleConfig) => {
      const count = Math.floor(particleConfig.count * intensity);
      for (let i = 0; i < count; i++) {
        newParticles.push({
          id: Math.random(),
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height - canvas.height,
          size: particleConfig.size * (0.5 + Math.random() * 0.5),
          color: particleConfig.color,
          speedX: particleConfig.wind * (Math.random() - 0.5),
          speedY: particleConfig.speed * (0.5 + Math.random() * 0.5),
          rotation: Math.random() * 360,
          rotationSpeed: particleConfig.rotation * (Math.random() - 0.5),
          opacity: 0.3 + Math.random() * 0.7,
          type: particleConfig.type,
        });
      }
    });
    setParticles(newParticles);
    
    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      setParticles((prev) => {
        return prev.map((p) => {
          // Update position
          const newX = p.x + p.speedX;
          const newY = p.y + p.speedY;
          const newRotation = p.rotation + p.rotationSpeed;
          
          // Reset if out of bounds
          if (newY > canvas.height + 50) {
            return {
              ...p,
              x: Math.random() * canvas.width,
              y: -50,
              rotation: Math.random() * 360,
            };
          }
          if (newX < -50) {
            return { ...p, x: canvas.width + 50 };
          }
          if (newX > canvas.width + 50) {
            return { ...p, x: -50 };
          }
          
          return {
            ...p,
            x: newX,
            y: newY,
            rotation: newRotation,
          };
        });
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [particles, intensity]);
  
  // Draw particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particlesArray.forEach((p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      
      // Draw based on type
      switch (p.type) {
        case 'rain':
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size * 0.3;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(0, p.size);
          ctx.stroke();
          break;
          
        case 'snow':
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
          break;
          
        case 'petal':
        case 'leaf':
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
          ctx.fill();
          break;
          
        case 'sparkle':
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = p.size * 2;
          // Draw star
          for (let i = 0; i < 4; i++) {
            ctx.rotate(Math.PI / 2);
            ctx.fillRect(-p.size * 0.1, 0, p.size * 0.2, p.size);
          }
          break;
          
        case 'pixel':
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          break;
          
        case 'dust':
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.opacity * 0.5;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
          break;
          
        default:
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
      }
      
      ctx.restore();
    });
  }, [particlesArray]);
  
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 100,
      }}
    />
  );
};

// ============================================
// RAIN EFFECT
// ============================================

export const RainEffect: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  const { currentWorld } = useWorldStore();
  const world = WORLDS[currentWorld];
  
  const rainColor = world.theme.primary;
  
  return (
    <ParticleSystem
      particles={[
        { type: 'rain', count: 100, speed: 15, size: 3, color: rainColor, wind: 5, rotation: 0 },
      ]}
      intensity={intensity}
    />
  );
};

// ============================================
// SNOW EFFECT
// ============================================

export const SnowEffect: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  const { currentWorld } = useWorldStore();
  const world = WORLDS[currentWorld];
  
  return (
    <ParticleSystem
      particles={[
        { type: 'snow', count: 80, speed: 2, size: 4, color: '#FFFFFF', wind: 1, rotation: 0 },
      ]}
      intensity={intensity}
    />
  );
};

// ============================================
// CHERRY BLOSSOMS EFFECT
// ============================================

export const CherryBlossomsEffect: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  const colors = ['#FFB7C5', '#FF9ECB', '#FFFFFF', '#FFC0CB'];
  
  return (
    <ParticleSystem
      particles={[
        { type: 'petal', count: 60, speed: 2, size: 8, color: colors[0], wind: 3, rotation: 45 },
        { type: 'petal', count: 40, speed: 1.5, size: 6, color: colors[1], wind: 4, rotation: 30 },
        { type: 'sparkle', count: 30, speed: 1, size: 3, color: '#FFD700', wind: 0, rotation: 0 },
      ]}
      intensity={intensity}
    />
  );
};

// ============================================
// NEON RAIN EFFECT (Boy World)
// ============================================

export const NeonRainEffect: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  return (
    <ParticleSystem
      particles={[
        { type: 'rain', count: 100, speed: 15, size: 2, color: '#00BFFF', wind: 5, rotation: 0 },
        { type: 'rain', count: 50, speed: 18, size: 1, color: '#FF00FF', wind: 7, rotation: 0 },
        { type: 'sparkle', count: 40, speed: 2, size: 4, color: '#FFEA00', wind: 0, rotation: 0 },
      ]}
      intensity={intensity}
    />
  );
};

// ============================================
// STORM EFFECT (Femboy World)
// ============================================

export const StormEffect: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  const [lightning, setLightning] = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        setLightning(true);
        setTimeout(() => setLightning(false), 150);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <>
      <ParticleSystem
        particles={[
          { type: 'rain', count: 120, speed: 20, size: 3, color: '#E53935', wind: 10, rotation: 15 },
          { type: 'rain', count: 60, speed: 25, size: 2, color: '#FF69B4', wind: 12, rotation: 10 },
        ]}
        intensity={intensity}
      />
      
      {/* Lightning flash */}
      {lightning && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(255, 105, 180, 0.3)',
            pointerEvents: 'none',
            zIndex: 200,
          }}
        />
      )}
    </>
  );
};

// ============================================
// FOG EFFECT
// ============================================

export const FogEffect: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  return (
    <>
      <ParticleSystem
        particles={[
          { type: 'dust', count: 40, speed: 1.5, size: 10, color: 'rgba(255,255,255,0.12)', wind: 0, rotation: 0 },
          { type: 'dust', count: 30, speed: 1, size: 14, color: 'rgba(200,200,255,0.08)', wind: 0, rotation: 0 },
        ]}
        intensity={intensity}
      />
      <AmbientGlow color='#B0C4DE' position='bottom' opacity={0.25 * intensity} />
      <AmbientGlow color='#FFFFFF' position='center' opacity={0.12 * intensity} />
    </>
  );
};

// ============================================
// STARS EFFECT
// ============================================

export const StarsEffect: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  const starCount = Math.max(12, Math.floor(25 * intensity));
  const stars = Array.from({ length: starCount }, (_, index) => ({
    id: index,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    opacity: 0.5 + Math.random() * 0.5,
  }));

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
        zIndex: 90,
      }}
    >
      {stars.map((star) => (
        <div
          key={star.id}
          style={{
            position: 'absolute',
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            borderRadius: '50%',
            backgroundColor: `rgba(255, 255, 255, ${star.opacity})`,
            boxShadow: `0 0 ${star.size * 2}px rgba(255,255,255,${star.opacity})`,
          }}
        />
      ))}
    </div>
  );
};

// ============================================
// AMBIENT GLOW
// ============================================

interface AmbientGlowProps {
  color: string;
  position: 'top' | 'bottom' | 'center';
  opacity?: number;
}

export const AmbientGlow: React.FC<AmbientGlowProps> = ({
  color,
  position,
  opacity = 0.2,
}) => {
  const positions = {
    top: { top: 0, height: '30%' },
    bottom: { bottom: 0, height: '40%' },
    center: { top: '50%', transform: 'translateY(-50%)', height: '60%' },
  };
  
  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        ...positions[position],
        background: `linear-gradient(to bottom, ${color}40, transparent)`,
        opacity,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    />
  );
};

// ============================================
// FULL WEATHER SYSTEM
// ============================================

export const WeatherSystem: React.FC = () => {
  const { currentWorld, weather: currentWeather } = useWorldStore();
  const world = WORLDS[currentWorld];
  
  if (!world.weather.enabled) return null;
  
  return (
    <>
      {/* Weather Particles */}
      {currentWeather === 'rain' && <RainEffect intensity={world.weather.intensity} />}
      {currentWeather === 'snow' && <SnowEffect intensity={world.weather.intensity} />}
      {currentWeather === 'cherry blossoms' && <CherryBlossomsEffect intensity={world.weather.intensity} />}
      {currentWeather === 'neon rain' && <NeonRainEffect intensity={world.weather.intensity} />}
      {currentWeather === 'storm' && <StormEffect intensity={world.weather.intensity} />}
      {currentWeather === 'fog' && <FogEffect intensity={world.weather.intensity} />}
      {currentWeather === 'stars' && <StarsEffect intensity={world.weather.intensity} />}
      
      {/* Ambient Glows */}
      {world.weather.ambient.map((ambient, index) => (
        <AmbientGlow
          key={index}
          color={ambient.color}
          position={ambient.position}
          opacity={ambient.opacity}
        />
      ))}
    </>
  );
};

// ============================================
// PARTICLE OVERLAY FOR INTERACTIONS
// ============================================

interface InteractiveParticleProps {
  x: number;
  y: number;
  color: string;
  onComplete: () => void;
}

export const InteractiveParticle: React.FC<InteractiveParticleProps> = ({
  x,
  y,
  color,
  onComplete,
}) => {
  const [particles, setParticles] = useState<
    Array<{ id: number; x: number; y: number; vx: number; vy: number; life: number }>
  >([]);
  
  useEffect(() => {
    const newParticles = [];
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 * i) / 12;
      newParticles.push({
        id: i,
        x,
        y,
        vx: Math.cos(angle) * 3,
        vy: Math.sin(angle) * 3,
        life: 1,
      });
    }
    setParticles(newParticles);
    
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            life: p.life - 0.05,
          }))
          .filter((p) => p.life > 0)
      );
    }, 16);
    
    const timeout = setTimeout(() => {
      clearInterval(interval);
      onComplete();
    }, 500);
    
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [x, y, onComplete]);
  
  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'fixed',
            left: p.x,
            top: p.y,
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: color,
            opacity: p.life,
            pointerEvents: 'none',
            zIndex: 10000,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </>
  );
};