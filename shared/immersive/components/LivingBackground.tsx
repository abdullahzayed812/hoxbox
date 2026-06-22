/**
 * HOXBOX - Living Background System
 * 
 * Subtle animated backgrounds for each world
 * 
 * Boy World: Electric ambient movement
 * Girl World: Sakura ambient movement
 * Femboy World: Neon ambient movement
 */

import React, { useEffect, useRef } from 'react';

export type WorldType = 'boy' | 'girl' | 'femboy';

interface LivingBackgroundProps {
  world?: WorldType;
  intensity?: 'low' | 'medium' | 'high';
  children?: React.ReactNode;
  className?: string;
}

export const LivingBackground: React.FC<LivingBackgroundProps> = ({
  world = 'femboy',
  intensity = 'medium',
  children,
  className = ''
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const particles: Particle[] = [];
    
    const worldConfig = {
      boy: {
        particleCount: intensity === 'low' ? 20 : intensity === 'medium' ? 40 : 60,
        colors: ['#00D4FF', '#3B82F6', '#60A5FA', '#FFD700'],
        maxSpeed: 2,
        size: { min: 2, max: 5 }
      },
      girl: {
        particleCount: intensity === 'low' ? 15 : intensity === 'medium' ? 30 : 50,
        colors: ['#FF69B4', '#EC4899', '#FFB7C5', '#FFD6E7'],
        maxSpeed: 1,
        size: { min: 4, max: 10 }
      },
      femboy: {
        particleCount: intensity === 'low' ? 25 : intensity === 'medium' ? 50 : 80,
        colors: ['#8B5CF6', '#A855F7', '#EC4899', '#00D4FF'],
        maxSpeed: 1.5,
        size: { min: 2, max: 6 }
      }
    };

    const config = worldConfig[world];

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      opacity: number;
      opacityDirection: number;

      constructor(canvasWidth: number, canvasHeight: number) {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.size = Math.random() * (config.size.max - config.size.min) + config.size.min;
        this.speedX = (Math.random() - 0.5) * config.maxSpeed;
        this.speedY = (Math.random() - 0.5) * config.maxSpeed;
        this.color = config.colors[Math.floor(Math.random() * config.colors.length)];
        this.opacity = Math.random() * 0.5 + 0.2;
        this.opacityDirection = Math.random() > 0.5 ? 1 : -1;
      }

      update(canvasWidth: number, canvasHeight: number) {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around edges
        if (this.x < 0) this.x = canvasWidth;
        if (this.x > canvasWidth) this.x = 0;
        if (this.y < 0) this.y = canvasHeight;
        if (this.y > canvasHeight) this.y = 0;

        // Pulse opacity
        this.opacity += this.opacityDirection * 0.01;
        if (this.opacity > 0.7 || this.opacity < 0.1) {
          this.opacityDirection *= -1;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.globalAlpha = this.opacity;
        
        // Draw glow
        const gradient = context.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size * 2
        );
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(1, 'transparent');
        
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
        context.fill();
        
        // Draw core
        context.fillStyle = this.color;
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fill();
        
        context.restore();
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      resize();
      particles.length = 0;
      for (let i = 0; i < config.particleCount; i++) {
        particles.push(new Particle(canvas.width, canvas.height));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.save();
            ctx.globalAlpha = (1 - distance / 100) * 0.3;
            ctx.strokeStyle = particles[i].color;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Update and draw particles
      particles.forEach(particle => {
        particle.update(canvas.width, canvas.height);
        particle.draw(ctx);
      });

      animationId = requestAnimationFrame(animate);
    };

    init();
    animate();

    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [world, intensity]);

  const backgroundStyles = {
    boy: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)',
    girl: 'linear-gradient(135deg, #FDF2F8 0%, #FBCFE8 50%, #FDF2F8 100%)',
    femboy: 'linear-gradient(135deg, #1a1a2e 0%, #2d1b4e 50%, #1a1a2e 100%)'
  };

  return (
    <div 
      className={`living-background ${world} ${className}`}
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: backgroundStyles[world]
      }}
    >
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="living-canvas"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      
      {/* Content Layer */}
      <div className="living-content" style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
      
      {/* World-specific ambient overlay */}
      <div 
        className="ambient-overlay"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          background: world === 'boy' 
            ? 'radial-gradient(ellipse at 20% 20%, rgba(0, 212, 255, 0.1), transparent 50%)'
            : world === 'girl'
            ? 'radial-gradient(ellipse at 80% 30%, rgba(255, 105, 180, 0.1), transparent 50%)'
            : 'radial-gradient(ellipse at 50% 80%, rgba(139, 92, 246, 0.1), transparent 50%)'
        }}
      />
    </div>
  );
};

export default LivingBackground;