/**
 * HOXBOX Particle Systems
 * World-specific particle effects for Boy, Girl, and Femboy universes
 */

import React, { useEffect, useRef, useCallback } from 'react';

// ============================================
// BOY WORLD - CYBER TECH PARTICLES
// ============================================

export interface BoyParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  type: 'energy' | 'lightning' | 'spark';
}

export const BoyParticleColors = {
  primary: '#2563EB',
  secondary: '#1E40AF',
  accent: '#00D4FF',
  energy: '#00D4FF',
  glow: 'rgba(37, 99, 235, 0.8)'
};

export const BoyParticleConfig = {
  count: 30,
  speed: 2,
  size: { min: 2, max: 6 },
  lifetime: 8000,
  types: ['energy', 'lightning', 'spark'] as const
};

/**
 * Boy World - Energy Pulse Effect
 * Blue neon energy with electricity patterns
 */
export const BoyEnergyPulse: React.FC<{ intensity?: 'low' | 'medium' | 'high' }> = ({ intensity = 'medium' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationId: number;
    const particles: BoyParticle[] = [];
    const intensityMultiplier = intensity === 'high' ? 2 : intensity === 'low' ? 0.5 : 1;
    const particleCount = Math.floor(BoyParticleConfig.count * intensityMultiplier);
    
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    
    resize();
    window.addEventListener('resize', resize);
    
    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        id: i,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * BoyParticleConfig.speed * 2,
        vy: (Math.random() - 0.5) * BoyParticleConfig.speed * 2,
        size: Math.random() * (BoyParticleConfig.size.max - BoyParticleConfig.size.min) + BoyParticleConfig.size.min,
        opacity: Math.random() * 0.8 + 0.2,
        color: Math.random() > 0.5 ? BoyParticleColors.accent : BoyParticleColors.primary,
        type: BoyParticleConfig.types[Math.floor(Math.random() * 3)] as BoyParticle['type']
      });
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        // Update position
        p.x += p.vx;
        p.y += p.vy;
        
        // Add electric movement
        if (p.type === 'lightning') {
          p.vx += (Math.random() - 0.5) * 0.5;
          p.vy += (Math.random() - 0.5) * 0.5;
        }
        
        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        // Draw particle
        ctx.beginPath();
        
        if (p.type === 'energy') {
          // Glowing orb
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
          gradient.addColorStop(0, p.color);
          gradient.addColorStop(0.5, p.color.replace(')', ', 0.5)').replace('rgb', 'rgba'));
          gradient.addColorStop(1, 'transparent');
          ctx.fillStyle = gradient;
          ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        } else if (p.type === 'lightning') {
          // Lightning bolt
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size / 2;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + (Math.random() - 0.5) * 20, p.y + (Math.random() - 0.5) * 20);
        } else {
          // Spark
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.opacity;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        }
        
        ctx.fill();
        ctx.globalAlpha = 1;
        
        // Draw connections
        particles.slice(i + 1).forEach(p2 => {
          const dist = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.2 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [intensity]);
  
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
};

// ============================================
// GIRL WORLD - KAWAII PARTICLES
// ============================================

export interface GirlParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  color: string;
  type: 'sakura' | 'heart' | 'sparkle';
  floatOffset: number;
  floatSpeed: number;
}

export const GirlParticleColors = {
  primary: '#EC4899',
  secondary: '#DB2777',
  accent: '#FF69B4',
  pink: '#F472B6',
  soft: '#FECDD3'
};

export const GirlParticleConfig = {
  count: 25,
  speed: 0.5,
  size: { min: 8, max: 24 },
  lifetime: 12000,
  types: ['sakura', 'heart', 'sparkle'] as const
};

/**
 * Girl World - Sakura Fall Effect
 * Soft pink petals with floating hearts
 */
export const GirlSakuraFall: React.FC<{ density?: 'low' | 'medium' | 'high' }> = ({ density = 'medium' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationId: number;
    const particles: GirlParticle[] = [];
    const densityMultiplier = density === 'high' ? 2 : density === 'low' ? 0.5 : 1;
    const particleCount = Math.floor(GirlParticleConfig.count * densityMultiplier);
    
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    
    resize();
    window.addEventListener('resize', resize);
    
    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        id: i,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * (GirlParticleConfig.size.max - GirlParticleConfig.size.min) + GirlParticleConfig.size.min,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        opacity: Math.random() * 0.6 + 0.4,
        color: [GirlParticleColors.primary, GirlParticleColors.accent, GirlParticleColors.soft][Math.floor(Math.random() * 3)],
        type: GirlParticleConfig.types[Math.floor(Math.random() * 3)] as GirlParticle['type'],
        floatOffset: Math.random() * Math.PI * 2,
        floatSpeed: 0.02 + Math.random() * 0.02
      });
    }
    
    const drawSakura = (p: GirlParticle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      
      // Draw 5-petal sakura shape
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.ellipse(0, -p.size / 2, p.size / 4, p.size / 2, (i * Math.PI * 2) / 5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      
      ctx.restore();
    };
    
    const drawHeart = (p: GirlParticle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      
      ctx.beginPath();
      ctx.moveTo(0, p.size / 4);
      ctx.bezierCurveTo(-p.size / 2, -p.size / 4, -p.size / 2, -p.size / 2, 0, -p.size / 4);
      ctx.bezierCurveTo(p.size / 2, -p.size / 2, p.size / 2, -p.size / 4, 0, p.size / 4);
      ctx.fillStyle = p.color;
      ctx.fill();
      
      ctx.restore();
    };
    
    const drawSparkle = (p: GirlParticle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      
      ctx.fillStyle = '#FFD700';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#FFD700';
      
      // 4-point star
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const angle = (i * Math.PI) / 2;
        ctx.moveTo(Math.cos(angle) * p.size, Math.sin(angle) * p.size);
        ctx.lineTo(Math.cos(angle + Math.PI / 4) * p.size / 3, Math.sin(angle + Math.PI / 4) * p.size / 3);
        ctx.fill();
      }
      
      ctx.restore();
    };
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        // Floating fall motion
        p.y += GirlParticleConfig.speed;
        p.x += Math.sin(p.floatOffset) * 0.5;
        p.floatOffset += p.floatSpeed;
        p.rotation += p.rotationSpeed;
        
        // Reset when off screen
        if (p.y > canvas.height + p.size) {
          p.y = -p.size;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -p.size) p.x = canvas.width + p.size;
        if (p.x > canvas.width + p.size) p.x = -p.size;
        
        // Draw based on type
        if (p.type === 'sakura') {
          drawSakura(p);
        } else if (p.type === 'heart') {
          drawHeart(p);
        } else {
          drawSparkle(p);
        }
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [density]);
  
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
};

// ============================================
// FEMBOY WORLD - NEKO PARTICLES
// ============================================

export interface FemboyParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  type: 'star' | 'aura' | 'glitch';
  pulsePhase: number;
  glitchOffset: number;
}

export const FemboyParticleColors = {
  primary: '#8B5CF6',
  secondary: '#7C3AED',
  accent: '#C084FC',
  glow: '#A78BFA',
  star: '#FFD700'
};

export const FemboyParticleConfig = {
  count: 35,
  speed: 1.5,
  size: { min: 4, max: 16 },
  lifetime: 10000,
  types: ['star', 'aura', 'glitch'] as const
};

/**
 * Femboy World - Starfield Effect
 * Purple neon with holographic glitches
 */
export const FemboyStarfield: React.FC<{ mode?: 'calm' | 'active' | 'hyper' }> = ({ mode = 'active' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationId: number;
    const particles: FemboyParticle[] = [];
    const modeMultiplier = mode === 'hyper' ? 2 : mode === 'calm' ? 0.5 : 1;
    const particleCount = Math.floor(FemboyParticleConfig.count * modeMultiplier);
    
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    
    resize();
    window.addEventListener('resize', resize);
    
    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        id: i,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * FemboyParticleConfig.speed,
        vy: (Math.random() - 0.5) * FemboyParticleConfig.speed,
        size: Math.random() * (FemboyParticleConfig.size.max - FemboyParticleConfig.size.min) + FemboyParticleConfig.size.min,
        opacity: Math.random() * 0.7 + 0.3,
        color: [FemboyParticleColors.primary, FemboyParticleColors.accent, FemboyParticleColors.star][Math.floor(Math.random() * 3)],
        type: FemboyParticleConfig.types[Math.floor(Math.random() * 3)] as FemboyParticle['type'],
        pulsePhase: Math.random() * Math.PI * 2,
        glitchOffset: 0
      });
    }
    
    const drawStar = (p: FemboyParticle) => {
      const pulse = Math.sin(p.pulsePhase) * 0.3 + 1;
      const size = p.size * pulse;
      
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = p.opacity;
      
      // Glow
      ctx.shadowBlur = 20;
      ctx.shadowColor = p.color;
      
      // Star shape
      ctx.fillStyle = p.color;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
        const innerAngle = angle + Math.PI / 5;
        ctx.lineTo(Math.cos(angle) * size, Math.sin(angle) * size);
        ctx.lineTo(Math.cos(innerAngle) * size / 2.5, Math.sin(innerAngle) * size / 2.5);
      }
      ctx.closePath();
      ctx.fill();
      
      ctx.restore();
    };
    
    const drawAura = (p: FemboyParticle) => {
      const pulse = Math.sin(p.pulsePhase) * 0.5 + 1;
      
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = p.opacity * 0.3;
      
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 3 * pulse);
      gradient.addColorStop(0, p.color);
      gradient.addColorStop(1, 'transparent');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 3 * pulse, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    };
    
    const drawGlitch = (p: FemboyParticle) => {
      ctx.save();
      
      // Apply glitch offset
      const glitchX = p.x + p.glitchOffset;
      
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 5;
      ctx.shadowColor = p.color;
      
      // RGB split effect
      if (mode === 'hyper') {
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(glitchX - 2, p.y, p.size / 3, p.size);
        ctx.fillStyle = '#00FF00';
        ctx.fillRect(glitchX, p.y, p.size / 3, p.size);
        ctx.fillStyle = '#0000FF';
        ctx.fillRect(glitchX + 2, p.y, p.size / 3, p.size);
      } else {
        ctx.fillRect(glitchX, p.y, p.size, p.size);
      }
      
      ctx.restore();
    };
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        // Update position
        p.x += p.vx;
        p.y += p.vy;
        p.pulsePhase += 0.05;
        
        // Glitch effect
        if (p.type === 'glitch') {
          p.glitchOffset = Math.random() > 0.9 ? (Math.random() - 0.5) * 20 : p.glitchOffset * 0.9;
        }
        
        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        // Draw based on type
        if (p.type === 'star') {
          drawStar(p);
        } else if (p.type === 'aura') {
          drawAura(p);
        } else {
          drawGlitch(p);
        }
        
        // Draw connections
        particles.forEach(p2 => {
          if (p.id >= p2.id) return;
          const dist = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
          if (dist < 80) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.15 * (1 - dist / 80)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [mode]);
  
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
};

// ============================================
// UNIFIED PARTICLE PROVIDER
// ============================================

export type WorldType = 'boy' | 'girl' | 'femboy';

export interface ParticleSystemProps {
  world: WorldType;
  intensity?: 'low' | 'medium' | 'high';
  mode?: 'calm' | 'active' | 'hyper';
  density?: 'low' | 'medium' | 'high';
}

export const ParticleSystem: React.FC<ParticleSystemProps> = ({ 
  world, 
  intensity = 'medium',
  mode = 'active',
  density = 'medium'
}) => {
  switch (world) {
    case 'boy':
      return <BoyEnergyPulse intensity={intensity} />;
    case 'girl':
      return <GirlSakuraFall density={density} />;
    case 'femboy':
      return <FemboyStarfield mode={mode} />;
    default:
      return null;
  }
};

export default {
  ParticleSystem,
  BoyEnergyPulse,
  GirlSakuraFall,
  FemboyStarfield,
  BoyParticleColors,
  GirlParticleColors,
  FemboyParticleColors
};