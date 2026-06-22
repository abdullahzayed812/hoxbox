import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAuthStore } from "../stores/authStore";
import { CinematicCard } from "../components/CinematicKit";

const WORLD_COLORS: Record<string, string> = {
  classic: "#E50914",
  boy: "#00BFFF",
  girl: "#FFD700",
  femboy: "#FF69B4",
};

const MISSIONS = [
  { id: "watch_today", title: "Watch 3 episodes today", reward: 30, progress: "1/3" },
  { id: "daily_login", title: "Open HOXBOX daily", reward: 20, progress: "Completed" },
  { id: "share_friend", title: "Invite a friend", reward: 50, progress: "0/1" },
  { id: "collect_coins", title: "Collect 100 coins", reward: 40, progress: "70/100" },
];

export function MissionsScreen() {
  const nav = useNavigation<any>();
  const world = useAuthStore(s => s.world);
  const accent = WORLD_COLORS[world] ?? "#E50914";

  return (
    <View style={[styles.container, { backgroundColor: "#0a0a0a" }]}>  
      <View style={styles.header}>
        <Text style={styles.title}>Missions</Text>
        <Text style={styles.subtitle}>Complete missions to earn more coins.</Text>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {MISSIONS.map((mission) => (
          <CinematicCard key={mission.id} style={[styles.card, { borderColor: accent }]}> 
            <Text style={styles.cardTitle}>{mission.title}</Text>
            <Text style={styles.cardProgress}>{mission.progress}</Text>
            <Text style={styles.cardReward}>Reward: {mission.reward} coins</Text>
            <TouchableOpacity style={[styles.button, { backgroundColor: accent }]} onPress={() => nav.navigate("Wallet")}> 
              <Text style={styles.buttonText}>Claim</Text>
            </TouchableOpacity>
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
  cardProgress: { color: "#d1d5db", fontSize: 13, marginBottom: 10 },
  cardReward: { color: "#fff", fontSize: 13, marginBottom: 14 },
  button: { borderRadius: 14, paddingVertical: 12, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "800" },
});
