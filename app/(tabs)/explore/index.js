import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const COLORS = {
  primary: "#6366F1", // Indigo/Purple
  accent: "#10B981",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  text: "#1E293B",
  subtext: "#64748B",
  border: "#E2E8F0",
};

export default function ExploreScreen() {
  return (
    // 1. Root container handles exact Notch and Dynamic Island clearance formulas
    <SafeAreaView style={styles.container}>
      {/* 2. Top Branded Master Header Center Layout */}
      <View style={styles.appHeader}>
        <View style={styles.appHeaderCenter}>
          <Ionicons name="school" size={28} color={COLORS.primary} />
          <Text style={styles.logoText}>Focus</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 15,
          paddingBottom: 30,
        }}
      >
        {/* Note: Main Explore Title and Subtitle removed from here for clean spacing */}

        {/* Card 1: Weather Explorer */}
        <View style={styles.card}>
          <View style={[styles.iconContainer, { backgroundColor: "#E0F2FE" }]}>
            <Ionicons name="partly-sunny" size={32} color="#0284C7" />
          </View>
          <Text style={styles.cardTitle}>Weather Explorer</Text>
          <Text style={styles.cardDesc}>
            Check live weather updates and forecasts for any city around the
            globe.
          </Text>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: "#0284C7" }]}
            activeOpacity={0.8}
            onPress={() => router.push("/(tabs)/explore/weather")}
          >
            <Text style={styles.btnText}>Check Weather</Text>
            <Ionicons
              name="arrow-forward"
              size={18}
              color="#FFF"
              style={{ marginLeft: 5 }}
            />
          </TouchableOpacity>
        </View>

        {/* Card 2: Movies Explorer */}
        <View style={styles.card}>
          <View style={[styles.iconContainer, { backgroundColor: "#FEE2E2" }]}>
            <Ionicons name="film" size={32} color="#DC2626" />
          </View>
          <Text style={styles.cardTitle}>Movies Explorer</Text>
          <Text style={styles.cardDesc}>
            Discover trending and popular movies, detailed synopses, and
            summaries.
          </Text>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: "#DC2626" }]}
            activeOpacity={0.8}
            onPress={() => router.push("/(tabs)/explore/movies")}
          >
            <Text style={styles.btnText}>Explore Movies</Text>
            <Ionicons
              name="arrow-forward"
              size={18}
              color="#FFF"
              style={{ marginLeft: 5 }}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight + 10 : 10,
  },
  appHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: Platform.OS === "ios" ? 15 : 10,
    marginBottom: 10,
  },
  appHeaderCenter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 25,
    fontWeight: "900",
    color: COLORS.primary,
    marginLeft: 8,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: COLORS.subtext,
    lineHeight: 22,
    marginBottom: 20,
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  btnText: { color: "#FFF", fontSize: 15, fontWeight: "700" },
});
