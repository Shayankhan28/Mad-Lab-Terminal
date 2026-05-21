import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ImageBackground,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const COLORS = {
  primary: "#6366F1",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  text: "#1E293B",
  subtext: "#64748B",
  border: "#E2E8F0",
  accent: "#F59E0B",
};

export default function MoviesScreen() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  // ✅ Default load — popular shows
  const fetchDefault = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://api.tvmaze.com/search/shows?q=star");
      setMovies(res.data);
    } catch {
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDefault();
  }, []);

  // ✅ Search API call — har search par naye results
  useEffect(() => {
    if (!search.trim()) {
      fetchDefault();
      return;
    }

    const delayDebounce = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await axios.get(
          `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(search.trim())}`,
        );
        setMovies(res.data);
      } catch {
        setMovies([]);
      } finally {
        setSearching(false);
      }
    }, 500); // ✅ 500ms debounce — har letter par call nahi hogi

    return () => clearTimeout(delayDebounce);
  }, [search]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.appHeader}>
        <Ionicons name="school" size={28} color={COLORS.primary} />
        <Text style={styles.logoText}>Focus</Text>
      </View>

      <View style={styles.searchContainer}>
        {/* ✅ Searching indicator search icon ki jagah */}
        {searching ? (
          <ActivityIndicator
            size="small"
            color={COLORS.primary}
            style={{ marginRight: 10 }}
          />
        ) : (
          <Ionicons
            name="search"
            size={20}
            color={COLORS.subtext}
            style={styles.searchIcon}
          />
        )}
        <TextInput
          style={styles.searchInput}
          placeholder="Discover films, actors, or directors..."
          placeholderTextColor={COLORS.subtext}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Ionicons name="close-circle" size={18} color={COLORS.subtext} />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={movies}
        keyExtractor={(item) => item.show.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="film-outline" size={50} color={COLORS.subtext} />
            <Text style={styles.emptyText}>No movies match your search.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.cardWrapper}
            onPress={() =>
              router.push({
                pathname: "/(tabs)/explore/details",
                params: {
                  title: item.show.name,
                  image: item.show.image?.original || item.show.image?.medium,
                  desc: item.show.summary,
                  rating: item.show.rating?.average,
                  date: item.show.premiered,
                },
              })
            }
          >
            <ImageBackground
              source={{
                uri:
                  item.show.image?.original ||
                  item.show.image?.medium ||
                  "https://via.placeholder.com/400x600",
              }}
              style={styles.cardImage}
              imageStyle={{ borderRadius: 20 }}
            >
              <LinearGradient
                colors={["transparent", "rgba(15, 23, 42, 0.95)"]}
                style={styles.overlay}
              >
                <Text style={styles.genreTag}>
                  {item.show.genres?.[0]?.toUpperCase() || "DRAMA"} •{" "}
                  {item.show.premiered?.split("-")[0] || "2026"}
                </Text>
                <Text style={styles.movieTitle} numberOfLines={2}>
                  {item.show.name}
                </Text>
                <View style={styles.btn}>
                  <Text style={styles.btnText}>View Details</Text>
                  <Ionicons
                    name="chevron-forward"
                    size={16}
                    color="#FFF"
                    style={{ marginLeft: 4 }}
                  />
                </View>
              </LinearGradient>
            </ImageBackground>
          </TouchableOpacity>
        )}
      />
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
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  appHeader: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: Platform.OS === "ios" ? 15 : 10,
    marginBottom: 20,
  },
  logoText: {
    fontSize: 25,
    fontWeight: "900",
    color: COLORS.primary,
    marginLeft: 8,
    letterSpacing: 1,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: COLORS.text, fontWeight: "500" },
  cardWrapper: {
    marginBottom: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  cardImage: { height: 380, justifyContent: "flex-end" },
  overlay: { padding: 20, borderRadius: 20, paddingTop: 60 },
  genreTag: {
    color: "#6366F1",
    fontWeight: "800",
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 6,
    textTransform: "uppercase",
  },
  movieTitle: {
    fontSize: 26,
    fontWeight: "900",
    color: "#FFFFFF",
    marginBottom: 15,
    lineHeight: 32,
  },
  btn: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.4)",
  },
  btnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 14 },
  emptyState: { alignItems: "center", marginTop: 60 },
  emptyText: {
    color: COLORS.subtext,
    fontSize: 15,
    marginTop: 10,
    fontWeight: "500",
  },
});
