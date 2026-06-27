import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, FlatList, Dimensions, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../stores/authStore";
import { api } from "../../lib/api";
import { CinematicCard, CinematicSection, CinematicButton } from "../../components/CinematicKit";

const WORLD_COLORS: Record<string, string> = {
  classic: "#E50914", boy: "#00BFFF", girl: "#FFD700", femboy: "#FF69B4",
};

const SERIES_EMOJIS = ["💕", "⚔️", "💼", "⏳", "🏫", "👑", "🔮", "🎭"];

export function HomeScreen() {
  const nav   = useNavigation<any>();
  const world = useAuthStore(s => s.world);
  const user  = useAuthStore(s => s.user);
  const accent = WORLD_COLORS[world] ?? "#E50914";

  const { data: seriesData, isLoading } = useQuery({
    queryKey: ["series", world],
    queryFn:  () => api.get(`/series?world=${world}&limit=20`).then(r => r.data.data ?? []),
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>HOXBOX</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => nav.navigate("Wallet")}>
            <Text style={[styles.coins, { color: accent }]}>¢ {user?.coins ?? 0}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hero Banner */}
      <CinematicCard style={[styles.hero, { borderColor: `${accent}33` }]}>
        <Text style={styles.heroLabel}>🔥 Trending Now</Text>
        <Text style={styles.heroTitle}>{seriesData?.[0]?.title || 'Forbidden Love'}</Text>
        <Text style={styles.heroSubtitle}>A cinematic adventure behind every scene, crafted for your world.</Text>
        <CinematicButton
          label="▶ Watch Now"
          accent={accent}
          onPress={() => nav.navigate("Series", { id: seriesData?.[0]?.id || "1" })}
          style={styles.heroCta}
          textStyle={styles.heroBtnText}
        />
      </CinematicCard>

      <View style={styles.section}>
        <CinematicSection title="Continue Watching" subtitle="Resume your premium journey where you left off." />
        {isLoading ? <ActivityIndicator color={accent} style={{ margin: 20 }} /> : (
          <FlatList horizontal data={(seriesData ?? []).slice(0, 5)} showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => i.toString()}
            contentContainerStyle={{ paddingLeft: 2, gap: 12 }}
            renderItem={({ item, index }) => (
              <TouchableOpacity onPress={() => nav.navigate("Series", { id: item.id })}>
                <View style={[styles.seriesCard, { borderColor: `${accent}33` }]}>
                  <Text style={styles.seriesEmoji}>{SERIES_EMOJIS[index % SERIES_EMOJIS.length]}</Text>
                  <View style={[styles.progressBar, { width: "100%" }]}>
                    <View style={[styles.progressFill, { width: `${30 + index * 15}%`, backgroundColor: accent }]} />
                  </View>
                </View>
                <Text style={styles.seriesName} numberOfLines={1}>{item.title ?? `Series ${index + 1}`}</Text>
              </TouchableOpacity>
            )} />
        )}
      </View>

      {/* Trending */}
      <View style={styles.section}>
        <CinematicSection title="Trending" subtitle="The hottest episodes lighting up every world." />
        {(seriesData ?? []).slice(0, 6).map((s: any, i: number) => (
          <TouchableOpacity key={i} onPress={() => nav.navigate("Series", { id: s.id })} style={styles.listItem}>
            <View style={[styles.listThumb, { backgroundColor: `${accent}18` }]}>
              <Text style={styles.listEmoji}>{SERIES_EMOJIS[i % SERIES_EMOJIS.length]}</Text>
              <Text style={styles.listRank}>#{i + 1}</Text>
            </View>
            <View style={styles.listInfo}>
              <Text style={styles.listTitle}>{s.title ?? `Series ${i + 1}`}</Text>
              <Text style={styles.listMeta}>{s.totalEpisodes ?? 0} eps</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: "#0a0a0a" },
  header:       { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 20, paddingTop: 56 },
  logo:         { fontSize: 18, fontWeight: "900", color: "#fff", letterSpacing: 2 },
  headerRight:  { flexDirection: "row", alignItems: "center", gap: 12 },
  coins:        { fontSize: 14, fontWeight: "800" },
  hero:         { margin: 16, borderRadius: 20, borderWidth: 1, padding: 24 },
  heroLabel:    { fontSize: 11, fontWeight: "700", color: "#fff", opacity: 0.5, marginBottom: 8 },
  heroTitle:    { fontSize: 24, fontWeight: "900", color: "#fff", marginBottom: 12 },
  heroSubtitle: { color: "#d1d5db", fontSize: 14, lineHeight: 20, marginBottom: 18, maxWidth: "82%" },
  heroBtn:      { borderRadius: 12, padding: 12, alignSelf: "flex-start" },
  heroCta:      { alignSelf: "flex-start", borderColor: "transparent", backgroundColor: "rgba(255,255,255,0.08)" },
  heroBtnText:  { color: "#fff", fontWeight: "700", fontSize: 14 },
  section:      { paddingHorizontal: 16, marginBottom: 24 },
  sectionHeader:{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sectionTitle: { color: "#fff", fontSize: 15, fontWeight: "800" },
  seeAll:       { fontSize: 12, fontWeight: "600" },
  seriesCard:   { width: 120, height: 170, borderRadius: 14, backgroundColor: "#111", borderWidth: 1, alignItems: "center", justifyContent: "center", position: "relative" },
  seriesEmoji:  { fontSize: 36 },
  progressBar:  { position: "absolute", bottom: 0, left: 0, right: 0, height: 3, backgroundColor: "rgba(255,255,255,0.1)", borderBottomLeftRadius: 14, borderBottomRightRadius: 14 },
  progressFill: { height: "100%", borderBottomLeftRadius: 14 },
  seriesName:   { color: "#fff", fontSize: 11, fontWeight: "700", marginTop: 6, width: 120 },
  listItem:     { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "rgba(255,255,255,0.06)" },
  listThumb:    { width: 52, height: 70, borderRadius: 10, alignItems: "center", justifyContent: "center", position: "relative" },
  listEmoji:    { fontSize: 22 },
  listRank:     { position: "absolute", top: 4, left: 4, fontSize: 8, fontWeight: "700", color: "#fff" },
  listInfo:     { flex: 1 },
  listTitle:    { color: "#fff", fontSize: 13, fontWeight: "700" },
  listMeta:     { color: "#6b7280", fontSize: 11, marginTop: 2 },
  chevron:      { color: "#6b7280", fontSize: 18 },
});
