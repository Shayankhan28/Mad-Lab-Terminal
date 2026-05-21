import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams } from "expo-router";
import {
    ImageBackground,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View
} from "react-native";

// Core stable theme matching MoviesScreen perfectly
const COLORS = {
  primary: "#6366F1",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  text: "#1E293B",
  subtext: "#64748B",
  border: "#E2E8F0",
};

export default function DetailsScreen() {
  const { title, image, desc, rating, date } = useLocalSearchParams();

  // SECURE HTML STRIPPING FROM TVMAZE API
  const cleanDesc = desc
    ? desc.replace(/<[^>]*>?/gm, "")
    : "No description available.";

  return (
    // 1. Same Root SafeAreaView & Top Padding system as MoviesScreen
    <SafeAreaView style={styles.container}>
      {/* 2. Top Custom Header Layout (Perfectly Centered Focus Logo) */}
      <View style={styles.appHeader}>
        <View style={styles.appHeaderCenter}>
          <Ionicons name="school" size={28} color={COLORS.primary} />
          <Text style={styles.logoText}>Focus</Text>
        </View>
      </View>

      {/* 3. Scrollable Main Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Premium Movie Banner Design */}
        <View style={styles.imageWrapper}>
          <ImageBackground
            source={{ uri: image || "https://via.placeholder.com/400x600" }}
            style={styles.cardImage}
            imageStyle={{ borderRadius: 20 }}
          >
            {/* Elegant fade at the bottom of the banner */}
            <LinearGradient
              colors={["transparent", "rgba(15, 23, 42, 0.8)"]}
              style={styles.overlay}
            />
          </ImageBackground>
        </View>

        {/* Movie Info Sheet */}
        <View style={styles.content}>
          {/* Title */}
          <Text style={styles.title}>{title}</Text>

          {/* Info Badges */}
          <View style={styles.metaRow}>
            <View style={styles.metaBadge}>
              <Ionicons name="star" size={16} color="#F59E0B" />
              <Text style={styles.metaText}>{rating || "7.5"}</Text>
            </View>
            <View style={styles.metaBadge}>
              <Ionicons name="calendar" size={16} color={COLORS.primary} />
              <Text style={styles.metaText}>
                {date ? date.split("-")[0] : "2024"}
              </Text>
            </View>
          </View>

          {/* Description Section */}
          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.desc}>{cleanDesc}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // EXACTLY matching MoviesScreen top status bar safe logic
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight + 10 : 10,
  },

  // App Logo Header Styles - Clean & perfectly centered layout
  appHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: Platform.OS === "ios" ? 15 : 10,
    marginBottom: 20,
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

  // Movie Banner Setup
  imageWrapper: {
    marginBottom: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  cardImage: { height: 380, justifyContent: "flex-end" },
  overlay: { height: 120, borderRadius: 20 },

  // Details Sheet Typography
  content: { paddingVertical: 10 },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: COLORS.text,
    marginBottom: 15,
    lineHeight: 36,
  },
  metaRow: { flexDirection: "row", marginBottom: 25 },
  metaBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  metaText: {
    marginLeft: 6,
    fontWeight: "700",
    color: COLORS.text,
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 12,
  },
  desc: {
    fontSize: 15,
    color: COLORS.subtext,
    lineHeight: 24,
    fontWeight: "500",
    textAlign: "justify",
  },
});
