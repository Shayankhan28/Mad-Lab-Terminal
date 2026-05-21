import { Ionicons } from "@expo/vector-icons";
import { onValue, push, ref, remove, set } from "firebase/database";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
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
  error: "#EF4444",
  border: "#E2E8F0",
};

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tag, setTag] = useState("");

  useEffect(() => {
    // ✅ Auth check — sirf logged in user ka data fetch hoga
    const userId = auth.currentUser?.uid;
    if (!userId) {
      setLoading(false);
      setNotes([]);
      return;
    }

    // ✅ notes/USER_UID/ — har user ka data bilkul alag
    const notesRef = ref(database, `notes/${userId}`);

    const unsubscribe = onValue(notesRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const parsed = Object.keys(data).map((key) => ({
          id: key, // ✅ yahi unique ID hai — Firebase ka auto-generated push key
          ...data[key],
        }));
        setNotes(parsed.reverse());
      } else {
        setNotes([]);
      }
      setLoading(false);
    });

    // ✅ Cleanup — component unmount hone par listener hatao
    return () => unsubscribe();
  }, [auth.currentUser?.uid]); // ✅ user change hone par re-run hoga

  const handleAddNote = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert(
        "Required Fields",
        "Please enter both Title and Description.",
      );
      return;
    }

    const userId = auth.currentUser?.uid;
    if (!userId) {
      Alert.alert("Error", "You must be logged in to add notes.");
      return;
    }

    try {
      // ✅ notes/USER_UID/ mein push — unique ID auto-generate hoga
      const notesRef = ref(database, `notes/${userId}`);
      const newNoteRef = push(notesRef);

      await set(newNoteRef, {
        title: title.trim(),
        description: description.trim(),
        tag: tag.trim().toUpperCase() || "GENERAL",
        timestamp: Date.now(),
      });

      setTitle("");
      setDescription("");
      setTag("");
      setModalVisible(false);
    } catch (error) {
      Alert.alert("Error", "Could not save note: " + error.message);
    }
  };

  const deleteNote = (id) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;

    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        // ✅ notes/USER_UID/NOTE_UNIQUE_ID — sirf us user ka woh note delete hoga
        onPress: () => remove(ref(database, `notes/${userId}/${id}`)),
      },
    ]);
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.tag.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.appHeader}>
        <View style={styles.appHeaderCenter}>
          <Ionicons name="school" size={28} color={COLORS.primary} />
          <Text style={styles.logoText}>Focus</Text>
        </View>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={COLORS.subtext} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search your knowledge base..."
          placeholderTextColor={COLORS.subtext}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id} // ✅ unique Firebase push key
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 110 }}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons
                name="document-text-outline"
                size={60}
                color="#CBD5E1"
              />
              <Text style={styles.emptyText}>
                No notes found. Tap '+' to create one!
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.noteCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.date}>
                  {item.timestamp
                    ? new Date(item.timestamp).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Recent"}
                </Text>
                <TouchableOpacity
                  onPress={() => deleteNote(item.id)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons
                    name="trash-outline"
                    size={20}
                    color={COLORS.error}
                  />
                </TouchableOpacity>
              </View>
              <Text style={styles.noteTitle}>{item.title}</Text>
              <Text style={styles.noteDesc} numberOfLines={3}>
                {item.description}
              </Text>
              <View style={styles.tagContainer}>
                <Text style={styles.tagText}>{item.tag || "GENERAL"}</Text>
              </View>
            </View>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.8}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="add" size={32} color="#FFF" />
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalPanelTitle}>Create New Note</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.text} />
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.modalInput}
              placeholder="Note Title (e.g. Advanced Physics)"
              placeholderTextColor={COLORS.subtext}
              value={title}
              onChangeText={setTitle}
            />

            <TextInput
              style={[styles.modalInput, styles.modalInputTag]}
              placeholder="Tag (e.g. PHYSICS, HISTORY)"
              placeholderTextColor={COLORS.subtext}
              value={tag}
              onChangeText={setTag}
              autoCapitalize="characters"
            />

            <TextInput
              style={[styles.modalInput, styles.modalTextArea]}
              placeholder="Write your study notes here..."
              placeholderTextColor={COLORS.subtext}
              multiline
              numberOfLines={6}
              value={description}
              onChangeText={setDescription}
              textAlignVertical="top"
            />

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={handleAddNote}
              activeOpacity={0.8}
            >
              <Text style={styles.saveBtnText}>Save Note</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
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
  searchBar: {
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
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: COLORS.text,
    fontWeight: "500",
  },
  noteCard: {
    backgroundColor: COLORS.surface,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  date: { fontSize: 13, color: COLORS.subtext, fontWeight: "600" },
  noteTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 8,
  },
  noteDesc: {
    fontSize: 14,
    color: COLORS.subtext,
    lineHeight: 22,
    marginBottom: 15,
  },
  tagContainer: {
    backgroundColor: "#EEF2FF",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  tagText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 20,
    backgroundColor: COLORS.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  emptyState: { alignItems: "center", marginTop: 80 },
  emptyText: {
    color: COLORS.subtext,
    fontSize: 16,
    marginTop: 15,
    fontWeight: "500",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalPanelTitle: { fontSize: 20, fontWeight: "800", color: COLORS.text },
  modalInput: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: COLORS.text,
    marginBottom: 14,
    fontWeight: "500",
  },
  modalInputTag: { fontWeight: "700", color: COLORS.primary },
  modalTextArea: { height: 120 },
  saveBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 10,
  },
  saveBtnText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
});
