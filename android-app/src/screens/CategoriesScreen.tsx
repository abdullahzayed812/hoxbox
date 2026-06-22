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

const CATEGORIES = [
  { id: "romance", title: "Romance", description: "Love stories, dramatic hugs and emotional journeys." },
  { id: "fantasy", title: "Fantasy", description: "Magical worlds, powerful heroes and epic quests." },
  { id: "mystery", title: "Mystery", description: "Dark secrets, thrillers and mind-bending plots." },
  { id: "slice_of_life", title: "Slice of Life", description: "Everyday moments with cinematic flair." },
];

export function CategoriesScreen() {
  const nav = useNavigation<any>();
  const world = useAuthStore(s => s.world);
  const accent = WORLD_COLORS[world] ?? "#E50914";

  return (
    <View style={[styles.container, { backgroundColor: "#0a0a0a" }]}>  
      <View style={styles.header}>
        <Text style={styles.title}>Categories</Text>
        <Text style={styles.subtitle}>Browse curated worlds and genres.</Text>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {CATEGORIES.map((category) => (
          <CinematicCard key={category.id} style={[styles.card, { borderColor: accent }]}>
            <Text style={styles.cardTitle}>{category.title}</Text>
            <Text style={styles.cardDescription}>{category.description}</Text>
            <Text style={[styles.cardAction, { color: accent }]}>View Series →</Text>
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
  cardTitle: { color: "#fff", fontSize: 18, fontWeight: "800", marginBottom: 8 },
  cardDescription: { color: "#d1d5db", fontSize: 13, lineHeight: 20, marginBottom: 12 },
  cardAction: { fontSize: 13, fontWeight: "700" },
});
