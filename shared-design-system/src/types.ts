export type World = "classic" | "boy" | "girl" | "femboy";
export type ColorScale = Record<string, string>;
export type ThemeMode = "dark" | "light";

export interface WorldTheme {
  id: World;
  label: string;
  accent: string;
  accentDim: string;
  accentGlow: string;
  bg: string;
  gradientBg: string;
  charName: string;
}
