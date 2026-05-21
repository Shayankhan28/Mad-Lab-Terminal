import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { signOut } from "firebase/auth";
import { get, ref } from "firebase/database";
import { useEffect, useState } from "react";
import {
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CustomInput from "../../components/CustomInput";
import { auth, database } from "../../config/firebase";
import { COLORS, SHADOWS } from "../../constants/Theme";

const AVATAR_OPTIONS = [
  {
    id: "school",
    icon: "school",
    label: "Student M",
    bg: "#E0E7FF",
    color: "#6366F1",
  },
  {
    id: "woman",
    icon: "woman",
    label: "Student F",
    bg: "#FCE7F3",
    color: "#EC4899",
  },
  {
    id: "laptop",
    icon: "laptop",
    label: "Tech",
    bg: "#E0F2FE",
    color: "#0284C7",
  },
  {
    id: "analytics",
    icon: "analytics",
    label: "Researcher",
    bg: "#D1FAE5",
    color: "#10B981",
  },
];

export default function ProfileScreen() {
  const [username, setUsername] = useState(""); // ✅ display ke liye (saved value)
  const [tempUsername, setTempUsername] = useState(""); // ✅ input typing ke liye
  const [subject, setSubject] = useState("Artificial Intelligence");
  const [isDark, setIsDark] = useState(false);
  const [pushNotif, setPushNotif] = useState(true);
  const [selectedAvatar, setSelectedAvatar] = useState("school");

  useEffect(() => {
    loadData();
  }, [auth.currentUser?.uid]);

  const getStorageKey = () => {
    const userId = auth.currentUser?.uid;
    return userId ? `userProfile_${userId}` : null;
  };

  const loadData = async () => {
    const storageKey = getStorageKey();
    if (!storageKey) return;

    try {
      const userId = auth.currentUser?.uid;
      let firebaseName = "";
      if (userId) {
        const snapshot = await get(ref(database, `users/${userId}/fullName`));
        if (snapshot.exists()) {
          firebaseName = snapshot.val();
        }
      }

      const data = await AsyncStorage.getItem(storageKey);
      if (data) {
        const parsed = JSON.parse(data);
        const savedName =
          parsed.username ||
          firebaseName ||
          auth.currentUser?.displayName ||
          "Student";
        setUsername(savedName); // ✅ display
        setTempUsername(savedName); // ✅ input
        setSubject(parsed.subject || "Artificial Intelligence");
        setIsDark(parsed.isDark || false);
        setPushNotif(parsed.pushNotif !== undefined ? parsed.pushNotif : true);
        setSelectedAvatar(parsed.selectedAvatar || "school");
      } else {
        const defaultName =
          firebaseName || auth.currentUser?.displayName || "Student";
        setUsername(defaultName); // ✅ display
        setTempUsername(defaultName); // ✅ input
        setSubject("Artificial Intelligence");
        setIsDark(false);
        setPushNotif(true);
        setSelectedAvatar("school");
      }
    } catch (e) {
      console.log("Error loading user data:", e);
    }
  };

  const saveData = async () => {
    const storageKey = getStorageKey();
    if (!storageKey) return;
    try {
      await AsyncStorage.setItem(
        storageKey,
        JSON.stringify({
          username: tempUsername,
          subject,
          isDark,
          pushNotif,
          selectedAvatar,
        }),
      );
      setUsername(tempUsername); // ✅ sirf save click par avatar ke upar naam update hoga
      Alert.alert("Saved", "Preferences and avatar updated successfully.");
    } catch (e) {
      Alert.alert("Error", "Failed to save data.");
    }
  };

  const clearData = async () => {
    const storageKey = getStorageKey();
    if (!storageKey) return;
    try {
      await AsyncStorage.removeItem(storageKey);
      const snapshot = await get(
        ref(database, `users/${auth.currentUser?.uid}/fullName`),
      );
      const firebaseName = snapshot.exists() ? snapshot.val() : "";
      const defaultName =
        firebaseName || auth.currentUser?.displayName || "Student";
      setUsername(defaultName); // ✅ display reset
      setTempUsername(defaultName); // ✅ input reset
      setSubject("Artificial Intelligence");
      setIsDark(false);
      setPushNotif(true);
      setSelectedAvatar("school");
      Alert.alert("Cleared", "Local storage reset for this account.");
    } catch (e) {
      Alert.alert("Error", "Failed to clear data.");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/");
    } catch (e) {
      Alert.alert("Error", "Logout failed.");
    }
  };

  const activeAvatar =
    AVATAR_OPTIONS.find((a) => a.id === selectedAvatar) || AVATAR_OPTIONS[0];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.appHeader}>
        <View style={styles.appHeaderCenter}>
          <Ionicons name="school" size={28} color={COLORS.primary} />
          <Text style={styles.logoText}>Focus</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={[styles.avatar, { backgroundColor: activeAvatar.bg }]}>
            <Ionicons
              name={activeAvatar.icon}
              size={42}
              color={activeAvatar.color}
            />
          </View>
          {/* ✅ Yahan username hai — sirf Save par update hoga */}
          <Text style={styles.name}>{username || "Student"}</Text>
          <Text style={styles.email}>{auth.currentUser?.email}</Text>
        </View>

        <Text style={styles.sectionTitle}>Choose Avatar Style</Text>
        <View style={styles.avatarGrid}>
          {AVATAR_OPTIONS.map((item) => {
            const isCurrent = item.id === selectedAvatar;
            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.avatarCard,
                  { backgroundColor: item.bg },
                  isCurrent && { borderWidth: 2, borderColor: COLORS.primary },
                ]}
                onPress={() => setSelectedAvatar(item.id)}
              >
                <Ionicons name={item.icon} size={26} color={item.color} />
                <Text style={[styles.avatarLabel, { color: item.color }]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Personal Info</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Update Name</Text>
          {/* ✅ tempUsername se typing, username par display */}
          <CustomInput
            icon="person"
            value={tempUsername}
            onChangeText={setTempUsername}
          />
          <Text style={styles.label}>Favorite Subject</Text>
          <CustomInput icon="book" value={subject} onChangeText={setSubject} />
        </View>

        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons
                name="moon-outline"
                size={20}
                color={COLORS.text}
                style={{ marginRight: 10 }}
              />
              <Text style={styles.rowText}>Dark Mode</Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={setIsDark}
              trackColor={{ true: COLORS.primary }}
            />
          </View>
          <View style={[styles.row, { borderBottomWidth: 0 }]}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons
                name="notifications-outline"
                size={20}
                color={COLORS.text}
                style={{ marginRight: 10 }}
              />
              <Text style={styles.rowText}>Push Notifications</Text>
            </View>
            <Switch
              value={pushNotif}
              onValueChange={setPushNotif}
              trackColor={{ true: COLORS.primary }}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Account Actions</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: COLORS.primary }]}
            onPress={saveData}
          >
            <Ionicons name="save-outline" size={20} color="#FFF" />
            <Text style={[styles.actionText, { color: "#FFF" }]}>
              Save Preferences
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.actionBtn,
              {
                backgroundColor: "#FFF",
                borderWidth: 1,
                borderColor: COLORS.border,
              },
            ]}
            onPress={clearData}
          >
            <Ionicons name="trash-outline" size={20} color={COLORS.text} />
            <Text style={[styles.actionText, { color: COLORS.text }]}>
              Clear Data
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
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
  header: { alignItems: "center", marginTop: 15, marginBottom: 20 },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    ...SHADOWS.soft,
  },
  name: { fontSize: 24, fontWeight: "800", color: COLORS.text },
  email: { fontSize: 14, color: COLORS.subtext, marginTop: 4 },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.subtext,
    textTransform: "uppercase",
    marginBottom: 12,
    marginLeft: 5,
    letterSpacing: 1,
  },
  avatarGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
    gap: 8,
  },
  avatarCard: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  avatarLabel: {
    fontSize: 10,
    fontWeight: "700",
    marginTop: 4,
    textAlign: "center",
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 15,
    marginBottom: 25,
    ...SHADOWS.soft,
  },
  label: {
    fontSize: 12,
    color: COLORS.subtext,
    marginBottom: 5,
    marginLeft: 5,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rowText: { fontSize: 16, color: COLORS.text, fontWeight: "500" },
  actionGrid: { flexDirection: "column", gap: 10, marginBottom: 30 },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 14,
    ...SHADOWS.soft,
  },
  actionText: { fontSize: 16, fontWeight: "700", marginLeft: 8 },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FEE2E2",
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.error,
    marginLeft: 8,
  },
});
