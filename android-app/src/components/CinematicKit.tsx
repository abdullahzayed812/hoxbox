import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, TouchableOpacityProps } from "react-native";

export function CinematicCard({ children, style }: { children: React.ReactNode; style?: any }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function CinematicSection({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionAccent} />
      <View>
        <Text style={styles.sectionTitle}>{title}</Text>
        {subtitle ? <Text style={styles.sectionSubtitle}>{subtitle}</Text> : null}
      </View>
    </View>
  );
}

export function CinematicButton({ label, accent, onPress, style, textStyle, filled = true }: { label: string; accent: string; onPress: TouchableOpacityProps["onPress"]; style?: any; textStyle?: any; filled?: boolean }) {
  const buttonStyle = [
    styles.button,
    filled ? { backgroundColor: accent, borderColor: accent } : { backgroundColor: "rgba(255,255,255,0.04)", borderColor: accent },
    style,
  ];

  return (
    <TouchableOpacity onPress={onPress} style={buttonStyle}>
      <Text style={[styles.buttonText, { color: filled ? "#ffffff" : accent }, textStyle]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 22,
    marginVertical: 12,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.22,
    shadowRadius: 22,
    elevation: 7,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  sectionAccent: {
    width: 4,
    height: 32,
    borderRadius: 2,
    backgroundColor: "#E50914",
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
  },
  sectionSubtitle: {
    color: "#9ca3af",
    fontSize: 13,
    marginTop: 4,
  },
  button: {
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "800",
  },
});
