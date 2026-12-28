import { StyleProp, StyleSheet, Text, TextInput, TextInputProps, TouchableOpacity, ViewStyle } from "react-native";
import { Theme } from "../constants/theme";
import { useStyles, useTheme } from "../context/ThemeContext";

type ButtonProps = { title: string; onPress: () => void; style?: StyleProp<ViewStyle> };

export function Button({ title, onPress, style }: ButtonProps) {
  const styles = useStyles(makeStyles);
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

export function Input({ style, ...props }: TextInputProps) {
  const { colors } = useTheme();
  const styles = useStyles(makeStyles);
  return <TextInput placeholderTextColor={colors.muted} style={[styles.input, style]} {...props} />;
}

const makeStyles = (c: Theme) =>
  StyleSheet.create({
    button: { backgroundColor: c.primary, borderRadius: 10, padding: 16, marginTop: 8 },
    buttonText: { color: c.onPrimary, fontSize: 16, fontWeight: "bold", textAlign: "center" },
    input: { borderWidth: 1, borderColor: c.border, backgroundColor: c.card, borderRadius: 10, padding: 14, marginBottom: 14, fontSize: 16, color: c.text },
  });