import type { WorldTheme } from "./types";

export const WORLDS: Record<string, WorldTheme> = {
  classic: {
    id: "classic",
    label: "Classic World",
    accent: "#E50914",
    accentDim: "#E5091422",
    accentGlow: "#E5091460",
    bg: "#1a0000",
    gradientBg: "linear-gradient(180deg, #1a0000 0%, #000 100%)",
    charName: "HOXXY",
  },
  boy: {
    id: "boy",
    label: "Boy Anime World",
    accent: "#00BFFF",
    accentDim: "#00BFFF22",
    accentGlow: "#00BFFF60",
    bg: "#001a2e",
    gradientBg: "linear-gradient(180deg, #001a2e 0%, #000 100%)",
    charName: "BLAZE",
  },
  girl: {
    id: "girl",
    label: "Girl Anime World",
    accent: "#FFD700",
    accentDim: "#FFD70022",
    accentGlow: "#FFD70060",
    bg: "#1a1600",
    gradientBg: "linear-gradient(180deg, #1a1600 0%, #000 100%)",
    charName: "LUNA",
  },
  femboy: {
    id: "femboy",
    label: "Femboy Anime World",
    accent: "#FF69B4",
    accentDim: "#FF69B422",
    accentGlow: "#FF69B460",
    bg: "#1a0014",
    gradientBg: "linear-gradient(180deg, #1a0014 0%, #000 100%)",
    charName: "ROSE",
  },
};

export function getWorldTheme(world: string): WorldTheme {
  return WORLDS[world] ?? WORLDS.classic;
}
