import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { CinematicCard, CinematicButton } from "../components/CinematicKit";

const WORLDS = [
  { id: "classic", label: "Classic World",      accent: "#E50914", emoji: "🎭" },
  { id: "boy",     label: "Boy Anime World",    accent: "#00BFFF", emoji: "⚡" },
  { id: "girl",    label: "Girl Anime World",   accent: "#FFD700", emoji: "✨" },
  { id: "femboy",  label: "Femboy Anime World", accent: "#FF69B4", emoji: "🌸" },
];

export function WorldSelectScreen() {
  const nav = useNavigation<any>();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Choose Your World</Text>
      <Text style={styles.sub}>Your world defines your experience</Text>

      {WORLDS.map(w => (
        <CinematicCard key={w.id} accent={selected === w.id ? w.accent : "#FFFFFF"} style={[styles.card, selected === w.id && { borderColor: w.accent }]}> 
          <TouchableOpacity onPress={() => setSelected(w.id)} activeOpacity={0.8} style={styles.worldOption}>
            <Text style={styles.emoji}>{w.emoji}</Text>
            <Text style={[styles.worldLabel, { color: w.accent }]}>{w.label}</Text>
          </TouchableOpacity>
        </CinematicCard>
      ))}

      <CinematicButton
        label="Continue →"
        accent={selected ? WORLDS.find(w => w.id === selected)?.accent ?? "#E50914" : "#666"}
        onPress={() => selected && nav.navigate("Login", { world: selected })}
        style={[styles.btn, !selected && styles.btnDisabled]}
        textStyle={styles.btnText}
      />
      <TouchableOpacity onPress={() => nav.navigate("Main")}>
        <Text style={styles.guest}>Enter as Guest</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: "#0a0a0a" },
  content:     { padding: 24, paddingTop: 80 },
  title:       { fontSize: 28, fontWeight: "900", color: "#fff", marginBottom: 8 },
  sub:         { fontSize: 14, color: "#6b7280", marginBottom: 32 },
  card:        { backgroundColor: "#111", borderWidth: 1, borderColor: "rgba(255,255,255,0.1)", borderRadius: 16, padding: 20, marginBottom: 12, flexDirection: "row", alignItems: "center", gap: 16 },
  emoji:       { fontSize: 32 },
  worldLabel:  { fontSize: 16, fontWeight: "800" },
  btn:         { backgroundColor: "#E50914", borderRadius: 14, padding: 16, alignItems: "center", marginTop: 24 },
  btnDisabled: { opacity: 0.4 },
  btnText:     { color: "#fff", fontSize: 16, fontWeight: "700" },
  worldOption: { flexDirection: "row", alignItems: "center", gap: 16, width: "100%" },
  guest:       { color: "#6b7280", textAlign: "center", marginTop: 16, fontSize: 14 },
});
