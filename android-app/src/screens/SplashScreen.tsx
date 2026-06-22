import React, { useEffect } from "react";
import { View, Animated, StyleSheet, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAuthStore } from "../stores/authStore";

const { width, height } = Dimensions.get("window");

export function SplashScreen() {
  const { init } = useAuthStore();
  const navigation = useNavigation<any>();
  const opacity = new Animated.Value(0);
  const scale = new Animated.Value(0.7);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 6, useNativeDriver: true }),
    ]).start(() => {
      setTimeout(() => {
        init();
        const token = useAuthStore.getState().token;
        if (token) {
          navigation.reset({ index: 0, routes: [{ name: "Main" }] });
        } else {
          navigation.reset({ index: 0, routes: [{ name: "Onboarding" }] });
        }
      }, 1200);
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logo, { opacity, transform: [{ scale }] }]}>
        <Animated.Text style={styles.text}>HOXBOX</Animated.Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0a0a", alignItems: "center", justifyContent: "center" },
  logo: { width: 80, height: 80, borderRadius: 20, backgroundColor: "#E5091420", borderWidth: 1, borderColor: "#E5091460", alignItems: "center", justifyContent: "center" },
  text: { fontWeight: "900", color: "#E50914", fontSize: 14, letterSpacing: 2 },
});
