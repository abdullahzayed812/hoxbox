import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../stores/authStore";
import { api } from "../../lib/api";
import { CinematicCard } from "../../components/CinematicKit";

const WORLD_COLORS: Record<string, string> = {
  classic: "#E50914", boy: "#00BFFF", girl: "#FFD700", femboy: "#FF69B4",
};

export function SeriesScreen() {
  const nav    = useNavigation<any>();
  const route  = useRoute<any>();
  const world  = useAuthStore(s => s.world);
  const accent = WORLD_COLORS[world] ?? "#E50914";
  const seriesId = route.params?.id;

  const { data: episodes } = useQuery({
    queryKey: ["episodes", seriesId],
    queryFn:  () => seriesId ? api.get(`/episodes/${seriesId}`).then(r => r.data.data ?? []) : Promise.resolve([]),
    enabled: !!seriesId,
  });

  return (
    <View style={styles.container}>
      <View style={styles.cover}>
        <Text style={styles.coverEmoji}>💕</Text>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.backBtn}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => nav.navigate("Player", { seriesId, episodeNumber: 1 })}
          style={[styles.playBtn, { backgroundColor: accent, shadowColor: accent }]}>
          <Text style={styles.play}>▶</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <CinematicCard accent={accent} style={styles.seriesCard}>
          <Text style={styles.seriesTitle}>Forbidden Love</Text>
          <Text style={styles.seriesDesc}>A story of two souls from rival families who find forbidden love...</Text>
          <View style={styles.seriesMetaRow}>
            <Text style={styles.seriesMetaItem}>12 Episodes</Text>
            <Text style={styles.seriesMetaItem}>45 min</Text>
            <Text style={styles.seriesMetaItem}>2025</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.genreRow}>
            {['Romance', 'Drama', 'Mystery'].map(genre => (
              <View key={genre} style={styles.genrePill}><Text style={styles.genreText}>{genre}</Text></View>
            ))}
          </ScrollView>
        </CinematicCard>

        <FlatList data={episodes ?? Array.from({ length: 12 }, (_, i) => ({ id: i, number: i + 1, title: `Episode ${i + 1}`, isFree: i < 3 }))}
          keyExtractor={(_, i) => i.toString()}
          scrollEnabled={false}
          renderItem={({ item }: any) => (
            <TouchableOpacity onPress={() => item.isFree
              ? nav.navigate("Player", { seriesId, episodeNumber: item.number })
              : nav.navigate("Unlock")}
              style={styles.episodeItem}>
              <View style={[styles.epNum, { backgroundColor: item.isFree ? `${accent}22` : "rgba(255,255,255,0.06)", borderColor: item.isFree ? `${accent}44` : "rgba(255,255,255,0.1)" }]}>
                <Text style={[styles.epNumText, { color: item.isFree ? accent : "#6b7280" }]}>
                  {item.isFree ? "▶" : "🔒"}
                </Text>
              </View>
              <View style={styles.epInfo}>
                <Text style={styles.epTitle}>EP {item.number} — {item.title}</Text>
                <Text style={styles.epMeta}>8:42 • {item.isFree ? "Free" : "Locked"}</Text>
              </View>
            </TouchableOpacity>
          )} />
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: "#0a0a0a" },
  cover:       { height: 250, backgroundColor: "#1a0a0a", alignItems: "center", justifyContent: "center", position: "relative" },
  coverEmoji:  { fontSize: 80 },
  backBtn:     { position: "absolute", top: 56, left: 16, backgroundColor: "rgba(0,0,0,0.6)", borderRadius: 12, width: 36, height: 36, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "rgba(255,255,255,0.2)" },
  seriesCard:  { marginHorizontal: 16 },
  seriesMetaRow: { flexDirection: "row", gap: 10, marginTop: 12, flexWrap: "wrap" },
  seriesMetaItem: { color: "#9ca3af", fontSize: 12, paddingRight: 10 },
  genreRow:    { marginTop: 12 },
  genrePill:   { backgroundColor: "rgba(255,255,255,0.08)", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, marginRight: 10 },
  genreText:   { color: "#fff", fontSize: 12 },
  back:        { color: "#fff", fontSize: 18 },
  playBtn:     { position: "absolute", bottom: -24, width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center", elevation: 8 },
  play:        { color: "#fff", fontSize: 18 },
  content:     { flex: 1, padding: 16, paddingTop: 32 },
  seriesTitle: { color: "#fff", fontSize: 22, fontWeight: "900", marginBottom: 8 },
  seriesDesc:  { color: "#6b7280", fontSize: 13, lineHeight: 20, marginBottom: 24 },
  episodeItem: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "rgba(255,255,255,0.06)" },
  epNum:       { width: 36, height: 36, borderRadius: 10, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  epNumText:   { fontSize: 14 },
  epInfo:      { flex: 1 },
  epTitle:     { color: "#fff", fontSize: 13, fontWeight: "600" },
  epMeta:      { color: "#6b7280", fontSize: 10, marginTop: 2 },
});
