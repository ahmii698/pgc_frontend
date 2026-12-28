import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { useColorScheme } from "react-native";
import { darkTheme, lightTheme, Theme } from "../constants/theme";

export type Mode = "system" | "light" | "dark";
type Value = { colors: Theme; isDark: boolean; mode: Mode; setMode: (m: Mode) => void };

const ThemeContext = createContext<Value>({ colors: lightTheme, isDark: false, mode: "light", setMode: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [mode, setMode] = useState<Mode>("light"); // Hissa 2 ke baad "system" karenge
  const isDark = mode === "system" ? system === "dark" : mode === "dark";
  const value = useMemo(
    () => ({ colors: isDark ? darkTheme : lightTheme, isDark, mode, setMode }),
    [isDark, mode]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);

export function useStyles<T>(create: (colors: Theme) => T) {
  const { colors } = useTheme();
  return useMemo(() => create(colors), [colors, create]);
}