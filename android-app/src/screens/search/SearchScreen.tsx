import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../stores/authStore";
import { api } from "../../lib/api";
import { CinematicCard, CinematicSection, CinematicButton } from "../../components/CinematicKit";

const WORLD_COLORS: Record<string, string> = {
  classic: "#E50914", boy: "#00BFFF", girl: "#FFD700", femboy: "#FF69B4",
};

export function SearchScreen() {
  const nav   = useNavigation<any>();
  const world = useAuthStore(s => s.world);
  const accent = WORLD_COLORS[world] ?? "#E50914";
  const [query, setQuery] = useState("");

  const { data: results } = useQuery({
    queryKey: ["search", query],
    queryFn:  () => query.length > 2 ? api.get(`/series/search?q=${query}`).then(r => r.data.data) : Promise.resolve([]),
    enabled: query.length > 2,
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
      </View>
      <CinematicCard style={[styles.searchBox, query.length > 0 && { borderColor: accent }]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput style={styles.searchInput} placeholder="Search series..." placeholderTextColor="#6b7280"
          value={query} onChangeText={setQuery} />
        {query.length > 0 && <TouchableOpacity onPress={() => setQuery("")}><Text style={styles.clear}>✕</Text></TouchableOpacity>}
      </CinematicCard>
      <CinematicButton
        label="Browse Categories"
        accent={accent}
        onPress={() => nav.navigate("Categories")}
        style={styles.categoryButton}
      />
      <CinematicSection title="Search Results" subtitle="Instant results from every world." />
      <FlatList data={results ?? []} keyExtractor={(_, i) => i.toString()} numColumns={2}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item, index }: any) => (
          <TouchableOpacity style={[styles.resultCard, { marginRight: index % 2 === 0 ? 6 : 0, marginLeft: index % 2 !== 0 ? 6 : 0 }]}
            onPress={() => nav.navigate("Series", { id: item.id })}>
            <View style={[styles.resultCover, { backgroundColor: `${accent}18` }]}>
              <Text style={styles.resultEmoji}>💕</Text>
            </View>
            <View style={styles.resultInfo}>
              <Text style={styles.resultTitle} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.resultMeta}>{item.totalEpisodes} eps</Text>
            </View>
          </TouchableOpacity>
        )} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: "#0a0a0a" },
  header:      { padding: 20, paddingTop: 56 },
  title:       { fontSize: 22, fontWeight: "900", color: "#fff" },
  searchBox:   { flexDirection: "row", alignItems: "center", margin: 16, backgroundColor: "#111", borderRadius: 14, borderWidth: 1, borderColor: "rgba(255,255,255,0.12)", paddingHorizontal: 14, paddingVertical: 12, gap: 10 },
  searchIcon:  { fontSize: 16 },
  searchInput: { flex: 1, color: "#fff", fontSize: 14 },
  clear:       { color: "#6b7280", fontSize: 16 },
  categoryButton: { marginHorizontal: 16, marginBottom: 12, paddingVertical: 14, borderRadius: 14, borderWidth: 1, alignItems: "center", backgroundColor: "#111" },
  categoryText: { fontSize: 14, fontWeight: "700" },
  resultCard:  { flex: 1, borderRadius: 14, overflow: "hidden", backgroundColor: "#111", borderWidth: 1, borderColor: "rgba(255,255,255,0.07)" },
  resultCover: { height: 120, alignItems: "center", justifyContent: "center" },
  resultEmoji: { fontSize: 36 },
  resultInfo:  { padding: 10 },
  resultTitle: { color: "#fff", fontSize: 12, fontWeight: "700" },
  resultMeta:  { color: "#6b7280", fontSize: 10, marginTop: 2 },
});
