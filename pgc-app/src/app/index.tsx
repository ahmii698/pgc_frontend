import { router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Button, Input } from "../components/ui";
import { Theme } from "../constants/theme";
import { useStyles } from "../context/ThemeContext";

export default function Login() {
  const styles = useStyles(makeStyles);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email.trim() || !password) return Alert.alert("Error", "Email aur password likho");
    router.replace("/home");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PGC Skill Sharing</Text>
      <Input placeholder="Email" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
      <Input placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <Button title="Login" onPress={handleLogin} />
      <TouchableOpacity onPress={() => router.push("/register")}>
        <Text style={styles.link}>Account nahi hai? Register karo</Text>
      </TouchableOpacity>
    </View>
  );
}

const makeStyles = (c: Theme) =>
  StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: c.bg },
    title: { fontSize: 28, fontWeight: "bold", color: c.primary, textAlign: "center", marginBottom: 32 },
    link: { color: c.primary, textAlign: "center", marginTop: 20, fontSize: 15 },
  });