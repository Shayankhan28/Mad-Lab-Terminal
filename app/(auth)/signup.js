import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  createUserWithEmailAndPassword,
  fetchSignInMethodsForEmail,
} from "firebase/auth";
import { ref, set } from "firebase/database";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CustomInput from "../../components/CustomInput";
import { auth, database } from "../../config/firebase";
import { COLORS } from "../../constants/Theme";

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const getErrorMessage = (code) => {
    switch (code) {
      case "auth/email-already-in-use":
        return "This email is already registered. Please login instead.";
      case "auth/invalid-email":
        return "Invalid email format. Please enter a valid email.";
      case "auth/weak-password":
        return "Password is too weak. Use at least 6 characters.";
      case "auth/network-request-failed":
        return "Network error. Please check your internet connection.";
      default:
        return "Signup failed. Please try again.";
    }
  };

  const handleRegister = async () => {
    if (!fullName.trim())
      return Alert.alert("Name Required", "Please enter your full name.");
    if (!email.includes("@"))
      return Alert.alert("Invalid Email", "Please enter a valid email format.");
    if (password.length < 6)
      return Alert.alert(
        "Weak Password",
        "Password must be at least 6 characters.",
      );
    if (password !== confirmPassword)
      return Alert.alert("Mismatch", "Passwords do not match.");

    setLoading(true);
    try {
      const methods = await fetchSignInMethodsForEmail(
        auth,
        email.trim().toLowerCase(),
      );
      if (methods && methods.length > 0) {
        Alert.alert(
          "Already Registered",
          "This email is already linked to an account. Please login instead.",
        );
        setLoading(false);
        return;
      }

      const userCred = await createUserWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password,
      );
      await set(ref(database, "users/" + userCred.user.uid), {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
      });
      router.replace("/(tabs)/home");
    } catch (e) {
      Alert.alert("Signup Failed", getErrorMessage(e.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Ionicons name="school" size={40} color={COLORS.primary} />
          <Text style={styles.logoText}>Focus</Text>
        </View>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Start your journey to academic excellence.
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Full Name</Text>
          <CustomInput
            icon="person-outline"
            placeholder="Alex Johnson"
            value={fullName}
            onChangeText={setFullName}
          />

          <Text style={styles.label}>Email Address</Text>
          <CustomInput
            icon="mail-outline"
            placeholder="alex@university.edu"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Password</Text>
          <CustomInput
            icon="lock-closed-outline"
            placeholder="••••••••"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Text style={styles.label}>Confirm Password</Text>
          <CustomInput
            icon="shield-checkmark-outline"
            placeholder="••••••••"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <TouchableOpacity
            style={[styles.signupBtn, loading && styles.btnDisabled]}
            onPress={handleRegister}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#FFF" />
            ) : (
              <View style={styles.btnContent}>
                <Text style={styles.btnText}>Create Account</Text>
                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color="#FFF"
                  style={{ marginLeft: 8 }}
                />
              </View>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => router.back()} style={styles.footer}>
          <Text style={styles.footerText}>
            Already have an account? <Text style={styles.link}>Login</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 24, paddingTop: 60 },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  logoText: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.primary,
    marginLeft: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.text,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.subtext,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 30,
  },
  form: { marginTop: 10 },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 8,
    marginLeft: 4,
  },
  signupBtn: {
    marginTop: 10,
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    height: 54,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  btnDisabled: { opacity: 0.75 },
  btnContent: { flexDirection: "row", alignItems: "center" },
  btnText: {
    fontSize: 17,
    fontWeight: "800",
    color: "#FFF",
    letterSpacing: 0.5,
  },
  footer: { marginTop: 30, alignItems: "center" },
  footerText: { color: COLORS.subtext, fontSize: 15 },
  link: { color: COLORS.primary, fontWeight: "700" },
});
