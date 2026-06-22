import React, { useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  StatusBar,
  Modal,
  ScrollView,
  BackHandler,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Video, { OnProgressData, OnLoadData } from "react-native-video";
import { useAuthStore } from "../../stores/authStore";
import { api } from "../../lib/api";
import { CinematicCard } from "../../components/CinematicKit";

const { width, height } = Dimensions.get("window");

interface Episode {
  id: string;
  number: number;
  title: string;
  videoUrl: string;
  duration: number;
  isFree: boolean;
  coinCost: number;
}

const WORLD_COLORS: Record<string, string> = {
  classic: "#E50914",
  boy: "#00BFFF",
  girl: "#FFD700",
  femboy: "#FF69B4",
};

type RouteParams = {
  Player: { episodeId?: string; seriesId?: string; episodeNumber?: number };
};

export function PlayerScreen() {
  const nav         = useNavigation<any>();
  const route      = useRoute<RouteProp<RouteParams, "Player">>>();
  const queryClient = useQueryClient();
  const world      = useAuthStore((s) => s.world);
  const accent     = WORLD_COLORS[world] ?? "#E50914";

  const videoRef     = useRef<Video>(null);
  const [paused, setPaused]           = useState(false);
  const [progress, setProgress]       = useState(0);
  const [duration, setDuration]       = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [loading, setLoading]         = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [showEpisodes, setShowEpisodes] = useState(false);
  const [quality, setQuality]         = useState<"auto" | "720p" | "480p" | "360p">("auto");
  const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
  const [unlockModal, setUnlockModal]  = useState(false);
  const [liked, setLiked]             = useState(false);

  const episodeId = route.params?.episodeId;
  const seriesId  = route.params?.seriesId;

  // Fetch episode details
  const { data: episode } = useQuery({
    queryKey: ["episode", episodeId],
    queryFn:  () => api.get(`/episodes/${episodeId}`).then((r: any) => r.data.data),
    enabled:  !!episodeId,
  });

  // Fetch series episodes
  const { data: episodes } = useQuery({
    queryKey: ["episodes", seriesId],
    queryFn:  () => api.get(`/episodes/${seriesId}`).then((r: any) => r.data.data ?? []),
    enabled:  !!seriesId,
  });

  // Watch progress mutation
  const watchMutation = useMutation({
    mutationFn: (data: { episodeId: string; progress: number }) =>
      api.post(`/episodes/${data.episodeId}/watch`, { progress: data.progress }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["watchHistory"] }),
  });

  // Unlock episode mutation
  const unlockMutation = useMutation({
    mutationFn: (data: { episodeId: string; method: "coins" | "ad" }) =>
      api.post(`/episodes/${data.episodeId}/unlock`, { method: data.method }),
    onSuccess: () => {
      setUnlockModal(false);
      queryClient.invalidateQueries({ queryKey: ["episode", episodeId] });
    },
  });

  // Auto-select first episode if none selected
  React.useEffect(() => {
    if (episodes?.length && !selectedEpisode && !episodeId) {
      const firstFree = episodes.find((e: Episode) => e.isFree) || episodes[0];
      setSelectedEpisode(firstFree);
    } else if (episode && !selectedEpisode) {
      setSelectedEpisode(episode);
    }
  }, [episodes, episode, episodeId, selectedEpisode]);

  // Hide controls after 3 seconds
  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (showControls && !paused) {
      timer = setTimeout(() => setShowControls(false), 3000);
    }
    return () => clearTimeout(timer);
  }, [showControls, paused]);

  // Handle back button
  React.useEffect(() => {
    const backHandler = BackHandler.addEventListener("hardwareBackPress", () => {
      nav.goBack();
      return true;
    });
    return () => backHandler.remove();
  }, [nav]);

  const handleProgress = useCallback((data: OnProgressData) => {
    if (duration > 0) {
      setProgress(data.currentTime / duration * 100);
      setCurrentTime(data.currentTime);
    }

    // Save progress every 10 seconds
    if (selectedEpisode && Math.floor(data.currentTime) % 10 === 0) {
      watchMutation.mutate({
        episodeId: selectedEpisode.id,
        progress: Math.floor(data.currentTime / duration * 100),
      });
    }
  }, [duration, selectedEpisode, watchMutation]);

  const handleLoad = useCallback((data: OnLoadData) => {
    setDuration(data.duration);
    setLoading(false);
  }, []);

  const handleSeek = useCallback((seconds: number) => {
    videoRef.current?.seek(seconds);
    setProgress(seconds / duration * 100);
  }, [duration]);

  const togglePlay = useCallback(() => setPaused((p) => !p), []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleUnlockWithCoins = () => {
    if (selectedEpisode) {
      unlockMutation.mutate({ episodeId: selectedEpisode.id, method: "coins" });
    }
  };

  const handleUnlockWithAd = () => {
    if (selectedEpisode) {
      unlockMutation.mutate({ episodeId: selectedEpisode.id, method: "ad" });
    }
  };

  // Default demo data for display
  const displayEpisode = selectedEpisode || {
    title: "Forbidden Love",
    number: route.params?.episodeNumber || 1,
  };

  // Check if episode is locked
  const isLocked = selectedEpisode && !selectedEpisode.videoUrl && !selectedEpisode.isFree;

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* Video Player */}
      {isLocked ? (
        <CinematicCard accent={accent} style={styles.lockedContainer}>
          <Text style={styles.lockedEmoji}>🔒</Text>
          <Text style={styles.lockedTitle}>Episode Locked</Text>
          <Text style={styles.lockedSubtitle}>
            This episode requires {selectedEpisode.coinCost} coins to unlock
          </Text>
          <TouchableOpacity
            style={[styles.unlockBtn, { backgroundColor: accent }]}
            onPress={() => setUnlockModal(true)}>
            <Text style={styles.unlockBtnText}>Unlock Episode</Text>
          </TouchableOpacity>
        </CinematicCard>
      ) : (
        <>
          <Video
            ref={videoRef}
            source={{ uri: selectedEpisode?.videoUrl || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" }}
            style={styles.video}
            paused={paused}
            resizeMode="contain"
            onProgress={handleProgress}
            onLoad={handleLoad}
            onEnd={() => {
              if (selectedEpisode) {
                watchMutation.mutate({ episodeId: selectedEpisode.id, progress: 100 });
              }
              nav.goBack();
            }}
            repeat={false}
          />

          {/* Controls Overlay */}
          <TouchableOpacity
            activeOpacity={1}
            style={styles.controlsOverlay}
            onPress={() => setShowControls(!showControls)}>
            {showControls && (
              <>
                {/* Top Bar */}
                <View style={styles.topBar}>
                  <TouchableOpacity onPress={() => nav.goBack()} style={styles.backBtn}>
                    <Text style={styles.backText}>✕</Text>
                  </TouchableOpacity>
                  <Text style={styles.episodeTitle} numberOfLines={1}>
                    {displayEpisode.title} — EP {displayEpisode.number}
                  </Text>
                  <TouchableOpacity onPress={() => setShowEpisodes(true)} style={styles.listBtn}>
                    <Text style={styles.listIcon}>📋</Text>
                  </TouchableOpacity>
                </View>

                {/* Center Controls */}
                <View style={styles.centerControls}>
                  <TouchableOpacity onPress={() => handleSeek(Math.max(0, currentTime - 10))} style={styles.seekBtn}>
                    <Text style={styles.seekText}>-10s</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={togglePlay} style={styles.playBtn}>
                    <Text style={styles.playIcon}>{paused ? "▶" : "⏸"}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleSeek(Math.min(duration, currentTime + 10))} style={styles.seekBtn}>
                    <Text style={styles.seekText}>+10s</Text>
                  </TouchableOpacity>
                </View>

                {/* Bottom Bar */}
                <View style={styles.bottomBar}>
                  <View style={styles.progressContainer}>
                    <View style={styles.progressBg}>
                      <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: accent }]} />
                    </View>
                    <Text style={styles.timeText}>{formatTime(currentTime)} / {formatTime(duration)}</Text>
                  </View>
                  <View style={styles.actions}>
                    <TouchableOpacity onPress={() => setLiked(l => !l)} style={styles.actionBtn}>
                      <Text style={styles.actionIcon}>{liked ? "❤️" : "🤍"}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => nav.navigate("Series", { id: seriesId })}>
                      <Text style={styles.actionIcon}>📋</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </>
            )}
          </TouchableOpacity>
        </>
      )}

      {/* Loading Indicator */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}

      {/* Episode List Modal */}
      <Modal visible={showEpisodes} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.episodeSheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Episodes</Text>
              <TouchableOpacity onPress={() => setShowEpisodes(false)}>
                <Text style={styles.closeText}>Close</Text>
              </TouchableOpacity>
            </View>
            <ScrollView>
              {(episodes || []).map((ep: Episode) => (
                <TouchableOpacity
                  key={ep.id}
                  style={[
                    styles.episodeItem,
                    selectedEpisode?.id === ep.id && { borderColor: accent, borderWidth: 2 },
                  ]}
                  onPress={() => {
                    setSelectedEpisode(ep);
                    setShowEpisodes(false);
                    setProgress(0);
                    setCurrentTime(0);
                    setLoading(true);
                  }}>
                  <View style={[styles.epBadge, { backgroundColor: `${accent}22` }]}>
                    <Text style={[styles.epNumber, { color: accent }]}>{ep.number}</Text>
                  </View>
                  <View style={styles.epInfo}>
                    <Text style={styles.epTitle} numberOfLines={1}>{ep.title}</Text>
                    {ep.isFree ? (
                      <Text style={styles.freeTag}>FREE</Text>
                    ) : (
                      <Text style={styles.lockedTag}>🔒 {ep.coinCost} coins</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Unlock Modal */}
      <Modal visible={unlockModal} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.unlockSheet}>
            <Text style={styles.unlockTitle}>Unlock Episode</Text>
            <Text style={styles.unlockDesc}>
              Pay {selectedEpisode?.coinCost} coins to watch this episode
            </Text>
            <View style={styles.unlockOptions}>
              <TouchableOpacity
                style={[styles.unlockOption, { borderColor: accent }]}
                onPress={handleUnlockWithCoins}>
                <Text style={styles.unlockOptionIcon}>🪙</Text>
                <Text style={styles.unlockOptionText}>Pay with Coins</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.unlockOption, { borderColor: accent }]}
                onPress={handleUnlockWithAd}>
                <Text style={styles.unlockOptionIcon}>📺</Text>
                <Text style={styles.unlockOptionText}>Watch Ad</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => setUnlockModal(false)} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container:         { flex: 1, backgroundColor: "#000" },
  video:             { flex: 1 },
  loadingOverlay:   { ...StyleSheet.absoluteFillObject, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  lockedContainer:   { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, margin: 16 },
  lockedEmoji:       { fontSize: 64, marginBottom: 16 },
  lockedTitle:       { fontSize: 24, fontWeight: "800", color: "#fff", marginBottom: 8 },
  lockedSubtitle:    { fontSize: 16, color: "#888", textAlign: "center", marginBottom: 24 },
  unlockBtn:         { paddingHorizontal: 32, paddingVertical: 14, borderRadius: 12 },
  unlockBtnText:     { color: "#fff", fontWeight: "700", fontSize: 16 },
  controlsOverlay:   { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.4)" },
  topBar:            { flexDirection: "row", alignItems: "center", padding: 16, paddingTop: 48 },
  backBtn:           { paddingRight: 12 },
  backText:          { color: "#fff", fontSize: 20 },
  episodeTitle:      { flex: 1, color: "#fff", fontSize: 14, fontWeight: "600" },
  listBtn:           { paddingLeft: 12 },
  listIcon:          { fontSize: 20 },
  centerControls:    { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 48 },
  seekBtn:           { padding: 16 },
  seekText:          { color: "#fff", fontSize: 16, fontWeight: "600" },
  playBtn:           { width: 72, height: 72, borderRadius: 36, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  playIcon:          { fontSize: 32, color: "#fff" },
  bottomBar:         { padding: 16, paddingBottom: 32 },
  progressContainer: { marginBottom: 12 },
  progressBg:        { height: 4, backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 2, marginBottom: 6 },
  progressFill:      { height: "100%", borderRadius: 2 },
  timeText:          { color: "rgba(255,255,255,0.7)", fontSize: 12 },
  actions:           { flexDirection: "row", gap: 20, alignItems: "center" },
  actionBtn:         { flexDirection: "row", alignItems: "center" },
  actionIcon:        { fontSize: 24 },
  modalOverlay:      { flex: 1, backgroundColor: "rgba(0,0,0,0.8)", justifyContent: "flex-end" },
  episodeSheet:      { backgroundColor: "#1a1a1a", borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: height * 0.6, paddingBottom: 32 },
  sheetHeader:       { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, borderBottomWidth: 1, borderBottomColor: "#333" },
  sheetTitle:        { color: "#fff", fontSize: 18, fontWeight: "700" },
  closeText:         { color: "#888", fontSize: 16 },
  episodeItem:       { flexDirection: "row", alignItems: "center", padding: 16, borderBottomWidth: 1, borderBottomColor: "#333" },
  epBadge:           { width: 44, height: 44, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  epNumber:          { fontSize: 14, fontWeight: "700" },
  epInfo:            { flex: 1, marginLeft: 12 },
  epTitle:           { color: "#fff", fontSize: 14, fontWeight: "500" },
  freeTag:           { color: "#4CAF50", fontSize: 12, fontWeight: "700", marginTop: 4 },
  lockedTag:         { color: "#FFD700", fontSize: 12, marginTop: 4 },
  unlockSheet:       { backgroundColor: "#1a1a1a", margin: 32, borderRadius: 20, padding: 24 },
  unlockTitle:       { color: "#fff", fontSize: 20, fontWeight: "800", textAlign: "center", marginBottom: 12 },
  unlockDesc:        { color: "#888", fontSize: 14, textAlign: "center", marginBottom: 24 },
  unlockOptions:     { gap: 12, marginBottom: 16 },
  unlockOption:      { flexDirection: "row", alignItems: "center", padding: 16, borderRadius: 12, borderWidth: 1 },
  unlockOptionIcon:  { fontSize: 24, marginRight: 12 },
  unlockOptionText:  { color: "#fff", fontSize: 16, fontWeight: "600" },
  cancelBtn:         { padding: 16, alignItems: "center" },
  cancelText:        { color: "#888", fontSize: 16 },
});
