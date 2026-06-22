import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAuthStore } from "../../stores/authStore";
import { CinematicCard, CinematicButton } from "../../components/CinematicKit";

const WORLD_COLORS: Record<string, string> = {
  classic: "#E50914", boy: "#00BFFF", girl: "#FFD700", femboy: "#FF69B4",
};

export function ProfileScreen() {
  const nav   = useNavigation<any>();
  const world = useAuthStore(s => s.world);
  const user  = useAuthStore(s => s.user);
  const { logout } = useAuthStore();
  const accent = WORLD_COLORS[world] ?? "#E50914";

  const menuItems = [
    { icon: "📚", label: "My Library",    action: () => nav.navigate('Library') },
    { icon: "🏆", label: "Achievements",  action: () => nav.navigate('Achievements') },
    { icon: "🧚", label: "Companions",   action: () => nav.navigate('Companions') },
    { icon: "⚙️", label: "Settings",      action: () => nav.navigate('Settings') },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>
      {/* Avatar */}
      <CinematicCard style={styles.hero}>
        <View style={[styles.avatar, { borderColor: accent, shadowColor: accent }]}> 
          <Text style={styles.avatarText}>👤</Text>
        </View>
        <Text style={styles.username}>{user?.username ?? "Guest"}</Text>
        <Text style={[styles.world, { color: accent }]}> 
          ⭐ {world.charAt(0).toUpperCase() + world.slice(1)} World
        </Text>
      </CinematicCard>

      {/* Coin */}
      <CinematicCard style={[styles.coinCard, { borderColor: `${accent}33`, backgroundColor: `${accent}10` }]}> 
        <Text style={styles.coinLabel}>Coin Balance</Text>
        <Text style={[styles.coinAmount, { color: accent }]}>¢ {user?.coins ?? 0}</Text>
        <CinematicButton label="View Wallet" accent={accent} onPress={() => nav.navigate("Wallet")} style={styles.walletButton} />
      </CinematicCard>
      {/* Menu */}
      {menuItems.map((item, i) => (
        <TouchableOpacity key={i} onPress={item.action} style={styles.menuItem}>
          <Text style={styles.menuIcon}>{item.icon}</Text>
          <Text style={styles.menuLabel}>{item.label}</Text>
          <Text style={styles.menuChevron}>›</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: "#0a0a0a" },
  header:      { padding: 20, paddingTop: 56 },
  title:       { color: "#fff", fontSize: 22, fontWeight: "900" },
  hero:        { alignItems: "center", padding: 24 },
  avatar:      { width: 80, height: 80, borderRadius: 40, backgroundColor: "#1a1a1a", borderWidth: 2, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  avatarText:  { fontSize: 32 },
  username:    { color: "#fff", fontSize: 20, fontWeight: "900", marginBottom: 4 },
  world:       { fontSize: 13, fontWeight: "600" },
  coinCard:    { margin: 16, borderRadius: 18, borderWidth: 1, padding: 18 },
  walletButton:{ marginTop: 16, alignSelf: "flex-start" },
  coinLabel:   { color: "#6b7280", fontSize: 12 },
  coinAmount:  { fontSize: 24, fontWeight: "900" },
  menuItem:    { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 16, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: "rgba(255,255,255,0.06)" },
  menuIcon:    { fontSize: 18, width: 24, textAlign: "center" },
  menuLabel:   { flex: 1, color: "#fff", fontSize: 14 },
  menuChevron: { color: "#6b7280", fontSize: 18 },
  logoutBtn:   { margin: 16, marginTop: 24, backgroundColor: "rgba(229,9,20,0.1)", borderRadius: 14, padding: 16, alignItems: "center", borderWidth: 1, borderColor: "rgba(229,9,20,0.3)" },
  logoutText:  { color: "#E50914", fontWeight: "700", fontSize: 14 },
});
