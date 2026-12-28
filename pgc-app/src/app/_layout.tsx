import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import ThemeToggle from "../components/ThemeToggle";
import { SkillsProvider } from "../context/SkillsContext";
import { ThemeProvider, useTheme } from "../context/ThemeContext";

function Screens() {
  const { colors, isDark } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} />
      <ThemeToggle />
    </View>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <SkillsProvider>
        <Screens />
      </SkillsProvider>
    </ThemeProvider>
  );
}