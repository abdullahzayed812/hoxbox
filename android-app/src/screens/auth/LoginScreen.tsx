import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useAuthStore } from "../../stores/authStore";
import { api } from "../../lib/api";
import { CinematicCard } from "../../components/CinematicKit";

export function LoginScreen() {
  const nav   = useNavigation<any>();
  const route = useRoute<any>();
  const world = route.params?.world ?? "classic";
  const { login } = useAuthStore();

  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);

  const WORLD_COLORS: Record<string, string> = {
    classic: "#E50914", boy: "#00BFFF", girl: "#FFD700", femboy: "#FF69B4",
  };
  const accent = WORLD_COLORS[world];

  const handleLogin = async () => {
    if (!email || !password) return;
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data.data);
      nav.reset({ index: 0, routes: [{ name: "Main" }] });
    } catch (err: any) {
      Alert.alert("Login Failed", err?.response?.data?.error?.message ?? "Check your credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.sub}>Sign in to your HOXBOX account</Text>

      <CinematicCard accent={accent} style={styles.formCard}>
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#6b7280"
          value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#6b7280"
          value={password} onChangeText={setPassword} secureTextEntry />

        <TouchableOpacity style={[styles.btn, { backgroundColor: accent }]} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Sign In</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => nav.navigate("ForgotPassword")}>
          <Text style={styles.forgotLink}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => nav.navigate("Register", { world })}>
          <Text style={styles.link}>Don't have an account? <Text style={{ color: accent }}>Register</Text></Text>
        </TouchableOpacity>
      </CinematicCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0a0a", padding: 24, paddingTop: 80 },
  back:      { marginBottom: 32 },
  backText:  { color: "#fff", fontSize: 24 },
  title:     { fontSize: 28, fontWeight: "900", color: "#fff", marginBottom: 8 },
  sub:       { fontSize: 14, color: "#6b7280", marginBottom: 40 },
  formCard:  { gap: 12, borderRadius: 24, backgroundColor: "rgba(255,255,255,0.04)", borderWidth: 1, borderColor: "rgba(255,255,255,0.08)" },
  form:      { gap: 12 },
  input:     { backgroundColor: "#111", borderWidth: 1, borderColor: "rgba(255,255,255,0.12)", borderRadius: 14, padding: 16, color: "#fff", fontSize: 14 },
  btn:       { borderRadius: 14, padding: 16, alignItems: "center" },
  btnText:   { color: "#fff", fontSize: 16, fontWeight: "700" },
  link:      { color: "#6b7280", textAlign: "center", marginTop: 8 },
  forgotLink: { color: "#6b7280", textAlign: "center", marginTop: 16, fontSize: 14 },
});
