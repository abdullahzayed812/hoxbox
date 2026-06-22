/**
 * BOY World Theme Configuration
 * Auto-generated for world-specific theming
 */

export const BoyTheme = {
  name: "boy",
  colors: {
    primary: "#00BFFF",
    secondary: "#1E90FF",
    background: "#0a1628",
    accent: "#FFFFFF",
    particle: "#00BFFF",
    gradient: ["#00BFFF", "#1E90FF"],
  },
  motion: {
    type: "dynamic",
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
    hasNeon: false,
  },
  character: {
    animationCount: 12,
    hasPresence: true,
    hasEmotions: true,
  },
};

export type Theme = typeof BoyTheme;
