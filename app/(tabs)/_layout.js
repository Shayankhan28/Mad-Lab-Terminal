import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { View } from "react-native";
import { COLORS } from "../../constants/Theme";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopWidth: 0,
          elevation: 10,
          height: 80,
          paddingBottom: 20,
          paddingTop: 10,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.subtext,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={
                focused
                  ? { backgroundColor: "#EEF2FF", padding: 8, borderRadius: 20 }
                  : null
              }
            >
              <Ionicons name="home" size={22} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="notes"
        options={{
          title: "Notes",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={
                focused
                  ? { backgroundColor: "#EEF2FF", padding: 8, borderRadius: 20 }
                  : null
              }
            >
              <Ionicons name="document-text" size={22} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={
                focused
                  ? { backgroundColor: "#EEF2FF", padding: 8, borderRadius: 20 }
                  : null
              }
            >
              <Ionicons name="compass" size={22} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={
                focused
                  ? { backgroundColor: "#EEF2FF", padding: 8, borderRadius: 20 }
                  : null
              }
            >
              <Ionicons name="person" size={22} color={color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
