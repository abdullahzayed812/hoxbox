import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useAuthStore } from "../../stores/authStore";
import { api } from "../../lib/api";

export function RegisterScreen() {
  const nav   = useNavigation<any>();
  const route = useRoute<any>();
  const world = route.params?.world ?? "classic";
  const { login } = useAuthStore();

  const [email, setEmail]       = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);

  const WORLD_COLORS: Record<string, string> = {
    classic: "#E50914", boy: "#00BFFF", girl: "#FFD700", femboy: "#FF69B4",
  };
  const accent = WORLD_COLORS[world];

  const handleRegister = async () => {
    setLoading(true);
    try {
      const res = await api.post("/auth/register", { email, username, password, world });
      login(res.data.data);
      nav.reset({ index: 0, routes: [{ name: "Main" }] });
    } catch (err: any) {
      Alert.alert("Registration Failed", err?.response?.data?.error?.message ?? "Please try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={() => nav.goBack()}>
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.sub}>Join the HOXBOX world</Text>

      <View style={styles.form}>
        <TextInput style={styles.input} placeholder="Username" placeholderTextColor="#6b7280"
          value={username} onChangeText={setUsername} autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#6b7280"
          value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Password (min 8 chars)" placeholderTextColor="#6b7280"
          value={password} onChangeText={setPassword} secureTextEntry />
        <TouchableOpacity style={[styles.btn, { backgroundColor: accent }]} onPress={handleRegister} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Create Account 🚀</Text>}
        </TouchableOpacity>
        <TouchableOpacity onPress={() => nav.navigate("Login", { world })}>
          <Text style={styles.link}>Already have an account? <Text style={{ color: accent }}>Sign In</Text></Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0a0a" },
  content:   { padding: 24, paddingTop: 80 },
  backText:  { color: "#fff", fontSize: 24, marginBottom: 32 },
  title:     { fontSize: 28, fontWeight: "900", color: "#fff", marginBottom: 8 },
  sub:       { fontSize: 14, color: "#6b7280", marginBottom: 40 },
  form:      { gap: 12 },
  input:     { backgroundColor: "#111", borderWidth: 1, borderColor: "rgba(255,255,255,0.12)", borderRadius: 14, padding: 16, color: "#fff", fontSize: 14 },
  btn:       { borderRadius: 14, padding: 16, alignItems: "center" },
  btnText:   { color: "#fff", fontSize: 16, fontWeight: "700" },
  link:      { color: "#6b7280", textAlign: "center", marginTop: 8 },
});
