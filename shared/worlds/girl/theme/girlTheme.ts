/**
 * GIRL World Theme Configuration
 * Auto-generated for world-specific theming
 */

export const GirlTheme = {
  name: "girl",
  colors: {
    primary: "#FF69B4",
    secondary: "#FF1493",
    background: "#1a0a1a",
    accent: "#FFD700",
    particle: "#FFB7C5",
    gradient: ["#FF69B4", "#FF1493"],
  },
  motion: {
    type: "elegant",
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
    hasBloom: false,
    hasSakura: true,
    hasNeon: false,
  },
  character: {
    animationCount: 12,
    hasPresence: true,
    hasEmotions: true,
  },
};

export type Theme = typeof GirlTheme;
