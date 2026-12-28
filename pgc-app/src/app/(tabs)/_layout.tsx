import { Tabs } from "expo-router";
import { Text } from "react-native";
import { useTheme } from "../../context/ThemeContext";

const icon = (emoji: string) =>
  ({ focused }: { focused: boolean }) => <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{emoji}</Text>;

export default function TabsLayout() {
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.line },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="home" options={{ title: "Home", tabBarIcon: icon("🏠") }} />
      <Tabs.Screen name="requests" options={{ title: "Requests", tabBarIcon: icon("📩") }} />
      <Tabs.Screen name="chats" options={{ title: "Chats", tabBarIcon: icon("💬") }} />
      <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: icon("👤") }} />
    </Tabs>
  );
}