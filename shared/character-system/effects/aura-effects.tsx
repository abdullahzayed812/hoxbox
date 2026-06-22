/**
 * HOXBOX AURA EFFECTS SYSTEM
 * Character Aura Animations
 */

import React, { useEffect, useRef } from 'react';
import { UniverseType } from './types/character.types';

interface AuraEffectProps {
  universe: UniverseType;
  intensity?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  className?: string;
}

const AURA_CONFIGS = {
  boy: {
    primary: '#00D4FF',
    secondary: '#0088FF',
    glow: 'rgba(0, 212, 255, 0.6)',
  },
  girl: {
    primary: '#FFB7C5',
    secondary: '#FF69B4',
    glow: 'rgba(255, 183, 197, 0.6)',
  },
  femboy: {
    primary: '#B388FF',
    secondary: '#7C4DFF',
    glow: 'rgba(179, 136, 255, 0.6)',
  },
};

const SIZES = {
  sm: 80,
  md: 120,
  lg: 200,
  xl: 300,
};

export const CharacterAura: React.FC<AuraEffectProps> = ({
  universe,
  intensity = 1,
  size = 'lg',
  animated = true,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const config = AURA_CONFIGS[universe];
  const sizeValue = SIZES[size];

  useEffect(() => {
    if (!animated) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = sizeValue * 2;
    canvas.height = sizeValue * 2;

    let animationId: number;
    let angle = 0;

    const drawAura = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Outer glow
      const gradient = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, sizeValue
      );
      gradient.addColorStop(0, config.glow);
      gradient.addColorStop(0.5, `${config.primary}40`);
      gradient.addColorStop(1, 'transparent');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, sizeValue, 0, Math.PI * 2);
      ctx.fill();

      // Energy waves
      if (universe === 'boy') {
        // Electric arcs
        for (let i = 0; i < 3; i++) {
          ctx.strokeStyle = config.primary;
          ctx.lineWidth = 2;
          ctx.globalAlpha = 0.6 - i * 0.2;
          
          ctx.beginPath();
          for (let j = 0; j < 8; j++) {
            const waveAngle = (j / 8) * Math.PI * 2 + angle + i * 0.5;
            const radius = sizeValue * (0.6 + i * 0.15);
            const x = centerX + Math.cos(waveAngle) * radius;
            const y = centerY + Math.sin(waveAngle) * radius;
            
            if (j === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x + (Math.random() - 0.5) * 10, y + (Math.random() - 0.5) * 10);
          }
          ctx.stroke();
        }
      } else if (universe === 'girl') {
        // Magical sparkles
        for (let i = 0; i < 12; i++) {
          const sparkleAngle = (i / 12) * Math.PI * 2 + angle;
          const radius = sizeValue * 0.7 + Math.sin(angle * 2 + i) * 20;
          const x = centerX + Math.cos(sparkleAngle) * radius;
          const y = centerY + Math.sin(sparkleAngle) * radius;
          
          ctx.fillStyle = config.primary;
          ctx.globalAlpha = 0.8;
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Holographic glitch
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = i % 2 === 0 ? config.primary : config.secondary;
          ctx.globalAlpha = 0.4 - i * 0.1;
          
          ctx.fillRect(
            centerX - sizeValue * 0.3 + Math.sin(angle + i) * 5,
            centerY - sizeValue * 0.3 + i * 20,
            sizeValue * 0.6,
            5
          );
        }
      }

      angle += 0.02;
      animationId = requestAnimationFrame(drawAura);
    };

    drawAura();

    return () => cancelAnimationFrame(animationId);
  }, [universe, sizeValue, config, animated]);

  return (
    <canvas
      ref={canvasRef}
      className={`character-aura aura-${universe} ${className}`}
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: sizeValue * 2,
        height: sizeValue * 2,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};

// Full body glow effect
export const CharacterGlow: React.FC<{
  universe: UniverseType;
  active?: boolean;
}> = ({ universe, active = true }) => {
  const config = AURA_CONFIGS[universe];

  if (!active) return null;

  return (
    <div
      className={`character-glow glow-${universe}`}
      style={{
        position: 'absolute',
        inset: -20,
        background: `radial-gradient(ellipse at center, ${config.glow} 0%, transparent 70%)`,
        filter: 'blur(20px)',
        animation: 'glowPulse 2s ease-in-out infinite',
        pointerEvents: 'none',
        zIndex: -1,
      }}
    />
  );
};

export default CharacterAura;