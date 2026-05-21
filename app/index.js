import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { auth } from "../config/firebase";

const BG_COLOR = "#F8FAFC";
const PRIMARY_COLOR = "#4F46E5";
const SUBTEXT_COLOR = "#6B7280";

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      onAuthStateChanged(auth, (user) => {
        if (user) {
          router.replace("/(tabs)/home");
        } else {
          router.replace("/(auth)/login");
        }
      });
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: BG_COLOR }]}>
      <View style={styles.center}>
        <Ionicons name="school" size={80} color={PRIMARY_COLOR} />
        <Text style={[styles.title, { color: PRIMARY_COLOR }]}>Focus</Text>
        <Text style={[styles.subtitle, { color: SUBTEXT_COLOR }]}>
          Your Smart Study Partner
        </Text>
      </View>
      <View style={styles.footer}>
        <ActivityIndicator
          size="small"
          color={PRIMARY_COLOR}
          style={{ marginBottom: 10 }}
        />
        <Text style={[styles.footerText, { color: SUBTEXT_COLOR }]}>
          OPTIMIZING WORKSPACE
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 50,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 40, fontWeight: "900", marginTop: 10, letterSpacing: 2 },
  subtitle: { fontSize: 16, marginTop: 5, fontWeight: "500" },
  footer: { alignItems: "center" },
  footerText: { fontSize: 12, letterSpacing: 2, fontWeight: "700" },
});
