/**
 * FEMBOY World Theme Configuration
 * Auto-generated for world-specific theming
 */

export const FemboyTheme = {
  name: "femboy",
  colors: {
    primary: "#DA70D6",
    secondary: "#FF00FF",
    background: "#1a0a2a",
    accent: "#FFFFFF",
    particle: "#DA70D6",
    gradient: ["#DA70D6", "#FF00FF"],
  },
  motion: {
    type: "neon",
    duration: {
      fast: 200,
      normal: 400,
      slow: 800,
    },
    easing: "ease-out",
    spring: {
      stiffness: 100,
      damping: 10,
    },
  },
  effects: {
    hasParticles: true,
    hasGlow: true,
    hasShadows: true,
    hasBloom: true,
    hasSakura: false,
    hasNeon: true,
  },
  character: {
    animationCount: 12,
    hasPresence: true,
    hasEmotions: true,
  },
};

export type Theme = typeof FemboyTheme;
