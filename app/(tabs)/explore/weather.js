import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    ActivityIndicator,
    Platform,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { COLORS, SHADOWS } from "../../../constants/Theme";

export default function WeatherScreen() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=c77e40baeba781dd83d6e284ea76a34b&units=metric`,
      );
      setWeather(res.data);
    } catch (e) {
      // Handle empty state / error gracefully
      setWeather("error");
    }
    setLoading(false);
  };

  return (
    // 1. Same Root SafeAreaView & Dynamic Top Spacing as your other screens
    <SafeAreaView style={styles.container}>
      {/* 2. Top Custom Header Layout (Perfectly Centered Focus Logo) */}
      <View style={styles.appHeader}>
        <View style={styles.appHeaderCenter}>
          <Ionicons name="school" size={28} color={COLORS.primary} />
          <Text style={styles.logoText}>Focus</Text>
        </View>
      </View>

      {/* 3. Search Bar Area */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={COLORS.subtext} />
        <TextInput
          style={styles.input}
          placeholder="Search city..."
          placeholderTextColor={COLORS.subtext}
          value={city}
          onChangeText={setCity}
          onSubmitEditing={fetchWeather}
        />
        <TouchableOpacity style={styles.searchBtn} onPress={fetchWeather}>
          <Ionicons name="arrow-forward" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* 4. Weather Data Cards Content */}
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : weather === "error" ? (
        <View style={styles.emptyState}>
          <Ionicons name="cloud-offline" size={60} color={COLORS.subtext} />
          <Text style={styles.emptyText}>City not found. Try again.</Text>
        </View>
      ) : weather ? (
        <LinearGradient
          colors={["#FFFFFF", "#EEF2FF"]}
          style={styles.weatherCard}
        >
          <Text style={styles.cityName}>
            {weather.name}, {weather.sys.country}
          </Text>
          <Text style={styles.date}>{new Date().toDateString()}</Text>

          <View style={{ alignItems: "center", marginVertical: 30 }}>
            <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
            <Text style={styles.desc}>{weather.weather[0].description}</Text>
          </View>

          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Ionicons name="water" size={24} color={COLORS.primary} />
              <Text style={styles.statLabel}>Humidity</Text>
              <Text style={styles.statVal}>{weather.main.humidity}%</Text>
            </View>
            <View style={styles.statBox}>
              <Ionicons name="leaf" size={24} color={COLORS.primary} />
              <Text style={styles.statLabel}>Wind Speed</Text>
              <Text style={styles.statVal}>{weather.wind.speed} m/s</Text>
            </View>
            <View style={styles.statBox}>
              <Ionicons name="thermometer" size={24} color={COLORS.primary} />
              <Text style={styles.statLabel}>Feels Like</Text>
              <Text style={styles.statVal}>
                {Math.round(weather.main.feels_like)}°C
              </Text>
            </View>
          </View>
        </LinearGradient>
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="partly-sunny" size={80} color="#D1D5DB" />
          <Text style={styles.emptyText}>Search a city to get started</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // EXACTLY matching MoviesScreen top status bar safe layout logic
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight + 10 : 10,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // App Logo Header Styles - Aligned perfectly with other tab screens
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

  // Search Bar Styles
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    paddingHorizontal: 15,
    height: 56,
    ...SHADOWS.soft,
    marginBottom: 25,
  },
  input: { flex: 1, marginLeft: 10, fontSize: 16, color: COLORS.text },
  searchBtn: { backgroundColor: COLORS.primary, padding: 10, borderRadius: 12 },

  // Weather Info Layout Card
  weatherCard: {
    flex: 1,
    borderRadius: 30,
    padding: 25,
    alignItems: "center",
    ...SHADOWS.medium,
    marginBottom: 20,
  },
  cityName: { fontSize: 24, fontWeight: "800", color: COLORS.text },
  date: { fontSize: 14, color: COLORS.subtext, marginTop: 5 },
  temp: {
    fontSize: 75,
    fontWeight: "900",
    color: COLORS.primary,
    letterSpacing: -3,
  },
  desc: {
    fontSize: 19,
    color: COLORS.text,
    textTransform: "capitalize",
    marginTop: -5,
    fontWeight: "600",
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 15,
  },
  statBox: {
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.6)",
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 20,
    flex: 1,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  statLabel: { fontSize: 11, color: COLORS.subtext, marginTop: 8 },
  statVal: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 50,
  },
  emptyText: {
    color: COLORS.subtext,
    fontSize: 16,
    marginTop: 15,
    fontWeight: "500",
  },
});
