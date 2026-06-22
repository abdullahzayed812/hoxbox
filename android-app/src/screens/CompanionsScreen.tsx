import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useAuthStore } from "../stores/authStore";
import { CinematicCard } from "../components/CinematicKit";

const WORLD_COLORS: Record<string, string> = {
  classic: "#E50914",
  boy: "#00BFFF",
  girl: "#FFD700",
  femboy: "#FF69B4",
};

const COMPANIONS = [
  { id: "c1", name: "Luna", role: "Dream Guardian", description: "A mysterious companion who lights the way through every world." },
  { id: "c2", name: "Kiro", role: "Arcade Hero", description: "Fast, playful and always ready for an adventure." },
  { id: "c3", name: "Nova", role: "Energy Spirit", description: "Sparkling motivation for your daily missions." },
];

export function CompanionsScreen() {
  const world = useAuthStore(s => s.world);
  const accent = WORLD_COLORS[world] ?? "#E50914";

  return (
    <View style={[styles.container, { backgroundColor: "#0a0a0a" }]}>  
      <View style={styles.header}>
        <Text style={styles.title}>Companions</Text>
        <Text style={styles.subtitle}>Meet the characters that travel with you.</Text>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {COMPANIONS.map(companion => (
          <CinematicCard key={companion.id} style={[styles.card, { borderColor: accent }]}> 
            <Text style={styles.companionName}>{companion.name}</Text>
            <Text style={styles.companionRole}>{companion.role}</Text>
            <Text style={styles.cardDescription}>{companion.description}</Text>
          </CinematicCard>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 20 },
  title: { color: "#fff", fontSize: 26, fontWeight: "900", marginBottom: 8 },
  subtitle: { color: "#9ca3af", fontSize: 14, lineHeight: 20 },
  list: { paddingHorizontal: 20, paddingBottom: 40 },
  card: { borderWidth: 1, borderRadius: 20, padding: 20, marginBottom: 16, backgroundColor: "#111" },
  companionName: { color: "#fff", fontSize: 18, fontWeight: "800", marginBottom: 6 },
  companionRole: { color: "#d1d5db", fontSize: 13, marginBottom: 10 },
  cardDescription: { color: "#9ca3af", fontSize: 13, lineHeight: 20 },
});
