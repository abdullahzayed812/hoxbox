import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useAuthStore } from "../stores/authStore";

const WORLD_GRADIENTS: Record<string, string[]> = {
  classic: ["#090909", "#19070f", "#0a0a15"],
  boy: ["#020714", "#071f3a", "#081428"],
  girl: ["#120a1d", "#2b1144", "#1b0d2c"],
  femboy: ["#170916", "#3a1237", "#210827"],
};

const WORLD_HALO: Record<string, string> = {
  classic: "#E50914",
  boy: "#00BFFF",
  girl: "#FFD700",
  femboy: "#FF69B4",
};

export function CinematicSurface({ children }: { children: React.ReactNode }) {
  const world = useAuthStore(s => s.world);
  const accent = WORLD_HALO[world] ?? WORLD_HALO.classic;
  const gradient = WORLD_GRADIENTS[world] ?? WORLD_GRADIENTS.classic;

  return (
    <View style={styles.page}>
      <LinearGradient colors={gradient} style={StyleSheet.absoluteFill} />
      <View style={[styles.glow, { backgroundColor: accent + "22" }]} />
      <View style={[styles.vignette, { shadowColor: accent }]} />
      <View style={styles.spotlight} />
      {children}
    </View>
  );
}

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#000",
  },
  glow: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.16,
  },
  vignette: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  spotlight: {
    position: "absolute",
    width: width * 1.4,
    height: height * 0.75,
    borderRadius: width,
    backgroundColor: "rgba(255,255,255,0.02)",
    top: -height * 0.35,
    left: -width * 0.2,
    transform: [{ rotate: "18deg" }],
  },
});
