/**
 * HOXBOX PARTICLE EFFECTS SYSTEM
 * AAA Quality Particle Animations
 */

import React, { useEffect, useRef, useMemo } from 'react';
import { UniverseType, ParticleConfig } from './types/character.types';

interface ParticleProps {
  type: UniverseType;
  count?: number;
  className?: string;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  type: 'spark' | 'sakura' | 'neon';
  color: string;
}

const PARTICLE_COLORS = {
  boy: ['#00D4FF', '#00FFFF', '#0088FF', '#00AAFF'],
  girl: ['#FFB7C5', '#FF69B4', '#FFB6C1', '#FFC0CB'],
  femboy: ['#B388FF', '#9C27B0', '#E040FB', '#AA00FF'],
};

export const CharacterParticles: React.FC<ParticleProps> = ({ 
  type, 
  count = 20,
  className = '' 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);

  const colors = PARTICLE_COLORS[type];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles
    particlesRef.current = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 8 + 4,
      speedX: (Math.random() - 0.5) * 2,
      speedY: (Math.random() - 0.5) * 2 - 1,
      opacity: Math.random() * 0.7 + 0.3,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 4,
      type: type === 'boy' ? 'spark' : type === 'girl' ? 'sakura' : 'neon',
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle) => {
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.rotation += particle.rotationSpeed;
        particle.opacity -= 0.003;

        // Reset if out of bounds or faded
        if (
          particle.x < 0 || 
          particle.x > canvas.width || 
          particle.y < 0 || 
          particle.y > canvas.height ||
          particle.opacity <= 0
        ) {
          particle.x = Math.random() * canvas.width;
          particle.y = canvas.height + 10;
          particle.opacity = Math.random() * 0.7 + 0.3;
          particle.color = colors[Math.floor(Math.random() * colors.length)];
        }

        // Draw particle based on type
        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate((particle.rotation * Math.PI) / 180);
        ctx.globalAlpha = particle.opacity;

        if (particle.type === 'spark') {
          // Electric spark
          ctx.beginPath();
          ctx.strokeStyle = particle.color;
          ctx.lineWidth = 2;
          ctx.moveTo(-particle.size, 0);
          ctx.lineTo(0, -particle.size / 2);
          ctx.lineTo(particle.size, 0);
          ctx.lineTo(0, particle.size / 2);
          ctx.closePath();
          ctx.stroke();
          
          // Glow effect
          ctx.shadowBlur = 10;
          ctx.shadowColor = particle.color;
          ctx.stroke();
        } else if (particle.type === 'sakura') {
          // Sakura petal
          ctx.fillStyle = particle.color;
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const angle = (i * 72 * Math.PI) / 180;
            const x = Math.cos(angle) * particle.size;
            const y = Math.sin(angle) * particle.size;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fill();
        } else {
          // Neon glitch
          ctx.fillStyle = particle.color;
          ctx.shadowBlur = 15;
          ctx.shadowColor = particle.color;
          ctx.fillRect(
            -particle.size / 2 + Math.random() * 2,
            -particle.size / 2,
            particle.size,
            particle.size / 3
          );
        }

        ctx.restore();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [type, count, colors]);

  return (
    <canvas
      ref={canvasRef}
      className={`character-particles ${className}`}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
};

// Sakura Petal Storm Effect
export const SakuraStorm: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const petals: {
      x: number;
      y: number;
      size: number;
      speed: number;
      rotation: number;
      rotationSpeed: number;
      sway: number;
      swaySpeed: number;
    }[] = [];

    for (let i = 0; i < 100 * intensity; i++) {
      petals.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 15 + 8,
        speed: Math.random() * 2 + 1,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 3,
        sway: Math.random() * 100,
        swaySpeed: Math.random() * 0.02 + 0.01,
      });
    }

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      petals.forEach((petal) => {
        petal.y += petal.speed;
        petal.rotation += petal.rotationSpeed;
        petal.sway += petal.swaySpeed;
        petal.x += Math.sin(petal.sway) * 0.5;

        if (petal.y > canvas.height + 50) {
          petal.y = -50;
          petal.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(petal.x, petal.y);
        ctx.rotate((petal.rotation * Math.PI) / 180);
        ctx.fillStyle = '#FFB7C5';
        ctx.globalAlpha = 0.8;

        // Draw sakura petal
        ctx.beginPath();
        ctx.moveTo(0, -petal.size);
        ctx.bezierCurveTo(
          petal.size * 0.5, -petal.size * 0.5,
          petal.size * 0.5, petal.size * 0.5,
          0, petal.size
        );
        ctx.bezierCurveTo(
          -petal.size * 0.5, petal.size * 0.5,
          -petal.size * 0.5, -petal.size * 0.5,
          0, -petal.size
        );
        ctx.fill();

        ctx.restore();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationId);
  }, [intensity]);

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
        zIndex: 9999,
      }}
    />
  );
};

// Electric Arc Effect
export const ElectricArcs: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const drawArc = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const startX = canvas.width / 2 + (Math.random() - 0.5) * 200;
      const startY = 0;
      const endX = canvas.width / 2 + (Math.random() - 0.5) * 200;
      const endY = canvas.height;

      ctx.strokeStyle = '#00D4FF';
      ctx.lineWidth = 2;
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#00D4FF';

      ctx.beginPath();
      ctx.moveTo(startX, startY);

      let x = startX;
      let y = startY;
      const segments = 20;

      for (let i = 0; i < segments; i++) {
        const progress = i / segments;
        x = startX + (endX - startX) * progress + (Math.random() - 0.5) * 100;
        y = startY + (endY - startY) * progress;
        ctx.lineTo(x, y);
      }

      ctx.stroke();

      // Secondary arc
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = '#00FFFF';
      ctx.beginPath();
      ctx.moveTo(startX - 20, startY);

      x = startX - 20;
      y = startY;
      for (let i = 0; i < segments; i++) {
        const progress = i / segments;
        x = startX - 20 + (endX - startX) * progress + (Math.random() - 0.5) * 80;
        y = startY + (endY - startY) * progress;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    const interval = setInterval(drawArc, 100);
    return () => clearInterval(interval);
  }, [active]);

  if (!active) return null;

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
        zIndex: 9999,
      }}
    />
  );
};

export default CharacterParticles;