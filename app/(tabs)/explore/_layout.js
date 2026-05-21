import { Stack } from "expo-router";

export default function ExploreLayout() {
  return (
    <Stack
      screenOptions={{ headerShown: false, animation: "slide_from_right" }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="weather" />
      <Stack.Screen name="movies" />
      <Stack.Screen name="details" />
    </Stack>
  );
}
