/**
 * CLASSIC World Theme Configuration
 * Auto-generated for world-specific theming
 */

export const ClassicTheme = {
  name: "classic",
  colors: {
    primary: "#E50914",
    secondary: "#B81D24",
    background: "#0a0a0a",
    accent: "#FFFFFF",
    particle: "#E50914",
    gradient: ["#E50914", "#B81D24"],
  },
  motion: {
    type: "smooth",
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
    hasGlow: false,
    hasShadows: true,
    hasBloom: false,
    hasSakura: false,
    hasNeon: false,
  },
  character: {
    animationCount: 12,
    hasPresence: true,
    hasEmotions: true,
  },
};

export type Theme = typeof ClassicTheme;
