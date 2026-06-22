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

const ACHIEVEMENTS = [
  { id: "first_watch", title: "First Watch", description: "Watched your first episode.", progress: "Completed" },
  { id: "coin_collector", title: "Coin Collector", description: "Earn 1000 coins.", progress: "650 / 1000" },
  { id: "series_master", title: "Series Master", description: "Complete 5 series.", progress: "2 / 5" },
  { id: "world_traveler", title: "World Traveler", description: "Switch between all worlds.", progress: "3 / 4" },
];

export function AchievementsScreen() {
  const world = useAuthStore(s => s.world);
  const accent = WORLD_COLORS[world] ?? "#E50914";

  return (
    <View style={[styles.container, { backgroundColor: "#0a0a0a" }]}>  
      <View style={styles.header}>
        <Text style={styles.title}>Achievements</Text>
        <Text style={styles.subtitle}>Track your progress and rewards.</Text>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {ACHIEVEMENTS.map((achievement) => (
          <CinematicCard key={achievement.id} style={[styles.card, { borderColor: accent }]}> 
            <Text style={styles.cardTitle}>{achievement.title}</Text>
            <Text style={styles.cardDescription}>{achievement.description}</Text>
            <Text style={styles.cardProgress}>{achievement.progress}</Text>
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
  cardTitle: { color: "#fff", fontSize: 17, fontWeight: "800", marginBottom: 6 },
  cardDescription: { color: "#d1d5db", fontSize: 13, marginBottom: 12 },
  cardProgress: { color: "#9ca3af", fontSize: 12 },
});
