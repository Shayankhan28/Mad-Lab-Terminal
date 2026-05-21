import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { COLORS, SHADOWS } from "../constants/Theme";

export default function GradientButton({ title, onPress, icon }) {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <LinearGradient
        colors={[COLORS.primary, COLORS.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.button}
      >
        <Text style={styles.text}>{title}</Text>
        {icon && (
          <Ionicons name={icon} size={20} color="#FFF" style={styles.icon} />
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    height: 56,
    borderRadius: 30, // Fully rounded as per screenshot
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.medium,
  },
  text: { color: "#FFF", fontWeight: "700", fontSize: 16 },
  icon: { marginLeft: 8 },
});
