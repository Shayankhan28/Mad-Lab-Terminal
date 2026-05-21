import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { onValue, ref } from "firebase/database";
import { useEffect, useState } from "react";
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
import { auth, database } from "../../config/firebase";

const COLORS = {
  primary: "#6366F1",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  text: "#1E293B",
  subtext: "#64748B",
  border: "#E2E8F0",
};

export default function HomeScreen() {
  const [userName, setUserName] = useState("Student");
  const [recentNotes, setRecentNotes] = useState([]);
  const [totalNotes, setTotalNotes] = useState(0);

  useEffect(() => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;

    // Fetch User Profile Name Dynamically from registration object
    const userRef = ref(database, "users/" + userId);
    const unsubscribeUser = onValue(userRef, (snapshot) => {
      if (snapshot.exists() && snapshot.val().fullName) {
        setUserName(snapshot.val().fullName.split(" ")[0]);
      } else if (auth.currentUser?.displayName) {
        setUserName(auth.currentUser.displayName.split(" ")[0]);
      }
    });

    // Fetch Recent Notes Dynamically
    const notesRef = ref(database, `notes/${userId}`);
    const unsubscribeNotes = onValue(notesRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const parsed = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setTotalNotes(parsed.length);
        setRecentNotes(parsed.reverse().slice(0, 2)); // Dynamic latest 2 items
      } else {
        setRecentNotes([]);
        setTotalNotes(0);
      }
    });

    return () => {
      unsubscribeUser();
      unsubscribeNotes();
    };
  }, []);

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
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
      >
        {/* 3. Greeting Header Section */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Good Morning, {userName} 👋</Text>
          <Text style={styles.subGreeting}>
            Ready to conquer your study goals today?
          </Text>
        </View>

        {/* Stats Grid Matrix */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalNotes}</Text>
            <Text style={styles.statLabel}>Notes</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>85%</Text>
            <Text style={styles.statLabel}>Focus</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>22°</Text>
            <Text style={styles.statLabel}>Sunny</Text>
          </View>
        </View>

        {/* Motivation Sheet Block */}
        <View style={styles.motivationCard}>
          <Text style={styles.sectionTitleSmall}>TODAY'S MOTIVATION</Text>
          <Text style={styles.quote}>
            "The expert in anything was once a beginner. Keep pushing forward."
          </Text>
          <Text style={styles.author}>— Helen Hayes</Text>
        </View>

        {/* Recent Notes Flow Headers */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Notes</Text>
          <TouchableOpacity onPress={() => router.push("/(tabs)/notes")}>
            <Text style={styles.viewAllBtn}>View All</Text>
          </TouchableOpacity>
        </View>

        {recentNotes.length === 0 ? (
          <Text style={styles.noRecentText}>
            No recent notes found. Add one in the notes tab!
          </Text>
        ) : (
          <View style={styles.recentNotesContainer}>
            {recentNotes.map((item) => (
              <View key={item.id} style={styles.recentCard}>
                <Text style={styles.recentTag}>{item.tag || "GENERAL"}</Text>
                <Text style={styles.recentNoteTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.recentNoteDesc} numberOfLines={2}>
                  {item.description}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Explorer Shortcuts Buttons Layout */}
        <Text
          style={[styles.sectionTitle, { marginTop: 25, marginBottom: 15 }]}
        >
          Explore Shortcuts
        </Text>
        <View style={styles.shortcutRow}>
          <TouchableOpacity
            style={styles.shortcutBtn}
            onPress={() => router.push("/(tabs)/notes")}
          >
            <Ionicons name="document-text" size={24} color={COLORS.primary} />
            <Text style={styles.shortcutText}>Notes</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.shortcutBtn}
            onPress={() => router.push("/(tabs)/explore")}
          >
            <Ionicons name="compass" size={24} color="#10B981" />
            <Text style={styles.shortcutText}>Explore</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Preserving dynamic notch constraints formula perfectly across all application layouts
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight + 10 : 10,
  },

  // App Header Layout - Kept 100% same pixel size as Profile & Notes tab screens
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

  header: { marginTop: 10, marginBottom: 25 },
  greeting: { fontSize: 26, fontWeight: "900", color: COLORS.text },
  subGreeting: { fontSize: 14, color: COLORS.subtext, marginTop: 4 },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  statCard: {
    backgroundColor: COLORS.surface,
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statValue: { fontSize: 22, fontWeight: "800", color: COLORS.primary },
  statLabel: {
    fontSize: 12,
    color: COLORS.subtext,
    marginTop: 4,
    fontWeight: "600",
  },
  motivationCard: {
    backgroundColor: "#EEF2FF",
    padding: 20,
    borderRadius: 16,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#E0E7FF",
  },
  sectionTitleSmall: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.primary,
    letterSpacing: 1,
    marginBottom: 8,
  },
  quote: {
    fontSize: 15,
    fontStyle: "italic",
    color: COLORS.text,
    lineHeight: 22,
  },
  author: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.subtext,
    marginTop: 8,
    textAlign: "right",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: COLORS.text },
  viewAllBtn: { color: COLORS.primary, fontWeight: "700", fontSize: 14 },
  recentNotesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  recentCard: {
    backgroundColor: COLORS.surface,
    width: "48%",
    padding: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  recentTag: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.primary,
    marginBottom: 6,
  },
  recentNoteTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 4,
  },
  recentNoteDesc: { fontSize: 12, color: COLORS.subtext, lineHeight: 18 },
  noRecentText: {
    color: COLORS.subtext,
    fontStyle: "italic",
    fontSize: 14,
    textAlign: "center",
    marginVertical: 10,
  },
  shortcutRow: { flexDirection: "row", justifyContent: "space-between" },
  shortcutBtn: {
    backgroundColor: COLORS.surface,
    padding: 15,
    borderRadius: 16,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  shortcutText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.text,
    marginTop: 6,
  },
});
