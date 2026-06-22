export const colors = {
  // Base
  black:  "#000000",
  white:  "#ffffff",
  transparent: "transparent",

  // Background scale
  bg: {
    base:     "#0a0a0a",
    surface:  "#111111",
    elevated: "#1a1a1a",
    overlay:  "#222222",
  },

  // Neutral scale
  neutral: {
    50:  "#f9fafb",
    100: "#f3f4f6",
    200: "#e5e7eb",
    300: "#d1d5db",
    400: "#9ca3af",
    500: "#6b7280",
    600: "#4b5563",
    700: "#374151",
    800: "#1f2937",
    900: "#111827",
    950: "#030712",
  },

  // Accent — Classic
  red: {
    50:  "#fff1f2",
    100: "#ffe4e6",
    400: "#f87171",
    500: "#E50914",
    600: "#c00b11",
    700: "#9e0a0e",
    glow: "#E5091460",
    dim:  "#E5091422",
  },

  // Accent — Boy
  blue: {
    400: "#60c8ff",
    500: "#00BFFF",
    600: "#0099cc",
    glow: "#00BFFF60",
    dim:  "#00BFFF22",
  },

  // Accent — Girl
  gold: {
    400: "#ffe566",
    500: "#FFD700",
    600: "#ccac00",
    glow: "#FFD70060",
    dim:  "#FFD70022",
  },

  // Accent — Femboy
  pink: {
    400: "#ff94cc",
    500: "#FF69B4",
    600: "#e0509a",
    glow: "#FF69B460",
    dim:  "#FF69B422",
  },

  // Semantic
  success: "#27AE60",
  warning: "#F39C12",
  error:   "#E74C3C",
  info:    "#3498DB",

  // Glass
  glass:       "rgba(255,255,255,0.06)",
  glassBorder: "rgba(255,255,255,0.12)",
  glassDark:   "rgba(0,0,0,0.6)",

  // Text
  text: {
    primary:   "#ffffff",
    secondary: "#9ca3af",
    tertiary:  "#4b5563",
    inverse:   "#000000",
  },
} as const;

export type Colors = typeof colors;
