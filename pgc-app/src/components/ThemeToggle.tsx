import { Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { colors, isDark, setMode } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <TouchableOpacity
      onPress={() => setMode(isDark ? "light" : "dark")}
      style={{ position: "absolute", top: insets.top + 10, right: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: colors.soft, alignItems: "center", justifyContent: "center" }}
    >
      <Text style={{ fontSize: 20 }}>{isDark ? "☀️" : "🌙"}</Text>
    </TouchableOpacity>
  );
}