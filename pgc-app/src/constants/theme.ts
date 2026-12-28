export const lightTheme = {
  primary: "#1e3a8a",
  onPrimary: "#ffffff",
  danger: "#dc2626",
  success: "#16a34a",
  warning: "#d97706",
  star: "#f59e0b",
  text: "#111111",
  muted: "#666666",
  border: "#dddddd",
  line: "#eeeeee",
  soft: "#f1f5f9",
  card: "#ffffff",
  bg: "#ffffff",
};

export type Theme = typeof lightTheme;

export const darkTheme: Theme = {
  primary: "#3b82f6",
  onPrimary: "#ffffff",
  danger: "#f87171",
  success: "#4ade80",
  warning: "#fbbf24",
  star: "#f59e0b",
  text: "#f1f5f9",
  muted: "#94a3b8",
  border: "#334155",
  line: "#1e293b",
  soft: "#1e293b",
  card: "#111c33",
  bg: "#0b1220",
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const radius = { sm: 8, md: 12, lg: 16, full: 999 };
export const fontSize = { sm: 13, md: 15, lg: 18, xl: 24, xxl: 28 };

// Abhi app light theme use kar rahi hai
export const colors = lightTheme;