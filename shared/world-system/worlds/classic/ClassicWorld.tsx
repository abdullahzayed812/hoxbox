import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";

/**
 * HOXBOX - Classic World Configuration
 * The original DramaBox streaming experience
 */

export interface ClassicWorldType {
  id: "classic";
  name: string;
  description: string;
  theme: {
    primary: string;
    secondary: string;
    background: string;
    accent: string;
    gradient: string[];
  };
  motion: {
    type: "smooth";
    duration: number;
    easing: string;
  };
  colors: {
    red: "#E50914";
    dark: "#0a0a0a";
    light: "#FFFFFF";
    gray: "#B3B3B3";
  };
  features: {
    hasParticles: false;
    hasAnimations: true;
    hasEffects: false;
    hasGlow: false;
  };
  animations: {
    pageTransition: string;
    cardHover: string;
    buttonPress: string;
  };
}

export const CLASSIC_WORLD: ClassicWorldType = {
  id: "classic",
  name: "Classic World",
  description: "The original DramaBox streaming experience with smooth transitions",
  theme: {
    primary: "#E50914",
    secondary: "#B81D24",
    background: "#0a0a0a",
    accent: "#FFFFFF",
    gradient: ["#E50914", "#B81D24"],
  },
  motion: {
    type: "smooth",
    duration: 300,
    easing: "ease-out",
  },
  colors: {
    red: "#E50914",
    dark: "#0a0a0a",
    light: "#FFFFFF",
    gray: "#B3B3B3",
  },
  features: {
    hasParticles: false,
    hasAnimations: true,
    hasEffects: false,
    hasGlow: false,
  },
  animations: {
    pageTransition: "fade",
    cardHover: "scale(1.02)",
    buttonPress: "scale(0.98)",
  },
};

// Classic World Theme Context
const ClassicWorldContext = createContext<ClassicWorldType | null>(null);

export function ClassicWorldProvider({ children }: { children: ReactNode }) {
  return (
    <ClassicWorldContext.Provider value={CLASSIC_WORLD}>
      {children}
    </ClassicWorldContext.Provider>
  );
}

export function useClassicWorld() {
  const context = useContext(ClassicWorldContext);
  if (!context) {
    throw new Error("useClassicWorld must be used within ClassicWorldProvider");
  }
  return context;
}

export default CLASSIC_WORLD;
