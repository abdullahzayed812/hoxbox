import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAuthStore } from "../stores/authStore";
import { CinematicCard, CinematicButton } from "../components/CinematicKit";

const WORLD_COLORS: Record<string, string> = {
  classic: "#E50914",
  boy: "#00BFFF",
  girl: "#FFD700",
  femboy: "#FF69B4",
};

export function OnboardingScreen() {
  const nav = useNavigation<any>();
  const world = useAuthStore(s => s.world);
  const accent = WORLD_COLORS[world] ?? "#E50914";

  const steps = [
    { title: "Discover New Worlds", description: "Explore exclusive anime, series, and adventures in your chosen universe." },
    { title: "Collect Coins", description: "Earn rewards while watching episodes, completing quests, and leveling up." },
    { title: "Build Your Collection", description: "Save favorites, unlock companions, and own a premium library." },
  ];

  return (
    <View style={[styles.container, { backgroundColor: "#0a0a0a" }]}>  
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Welcome to HOXBOX</Text>
        <Text style={styles.subtitle}>Your entertainment universe is ready.</Text>
        {steps.map((step, index) => (
          <CinematicCard key={index} style={[styles.card, { borderColor: accent }]}> 
            <Text style={styles.step}>Step {index + 1}</Text>
            <Text style={styles.cardTitle}>{step.title}</Text>
            <Text style={styles.cardText}>{step.description}</Text>
          </CinematicCard>
        ))}
        <CinematicButton
          label="Choose Your World"
          accent={accent}
          onPress={() => nav.navigate("WorldSelect")}
          style={styles.button}
          textStyle={styles.buttonText}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, paddingTop: 80, alignItems: "center" },
  title: { color: "#fff", fontSize: 28, fontWeight: "900", marginBottom: 12, textAlign: "center" },
  subtitle: { color: "#9ca3af", fontSize: 14, marginBottom: 32, textAlign: "center", maxWidth: 320 },
  card: { width: "100%", borderWidth: 1, borderRadius: 20, padding: 20, marginBottom: 18, backgroundColor: "#111" },
  step: { color: "#6b7280", fontSize: 12, fontWeight: "700", marginBottom: 8 },
  cardTitle: { color: "#fff", fontSize: 18, fontWeight: "800", marginBottom: 8 },
  cardText: { color: "#d1d5db", fontSize: 14, lineHeight: 20 },
  button: { marginTop: 20, width: "100%", borderRadius: 16, paddingVertical: 16, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "800" },
});
