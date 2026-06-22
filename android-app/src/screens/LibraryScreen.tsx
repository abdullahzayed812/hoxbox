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

const LIBRARY = [
  { id: "l1", title: "Starry Heart", progress: "Episode 4 of 12" },
  { id: "l2", title: "Neon Knights", progress: "Episode 2 of 10" },
  { id: "l3", title: "Moonlight Promise", progress: "Completed" },
];

export function LibraryScreen() {
  const nav = useNavigation<any>();
  const world = useAuthStore(s => s.world);
  const accent = WORLD_COLORS[world] ?? "#E50914";

  return (
    <View style={[styles.container, { backgroundColor: "#0a0a0a" }]}>  
      <View style={styles.header}>
        <Text style={styles.title}>Library</Text>
        <Text style={styles.subtitle}>Your saved series and favorites.</Text>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {LIBRARY.map((item) => (
          <CinematicCard key={item.id} style={[styles.card, { borderColor: accent }]}> 
            <TouchableOpacity onPress={() => nav.navigate("Series", { id: item.id })} style={styles.libraryTouchable}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.progress}</Text>
              <Text style={[styles.cardAction, { color: accent }]}>Resume →</Text>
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
  libraryTouchable: { width: "100%" },
  cardTitle: { color: "#fff", fontSize: 17, fontWeight: "800", marginBottom: 6 },
  cardDescription: { color: "#d1d5db", fontSize: 13, marginBottom: 12 },
  cardAction: { fontSize: 13, fontWeight: "700" },
});
