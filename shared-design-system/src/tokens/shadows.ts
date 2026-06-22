export const shadows = {
  sm:    "0 1px 4px rgba(0,0,0,0.3)",
  md:    "0 4px 16px rgba(0,0,0,0.4)",
  lg:    "0 8px 32px rgba(0,0,0,0.5)",
  xl:    "0 16px 48px rgba(0,0,0,0.6)",
  glow: (color: string, opacity = 0.6) =>
    `0 8px 32px ${color}${Math.round(opacity * 255).toString(16).padStart(2,"0")}`,
} as const;
