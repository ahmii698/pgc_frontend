import { router } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import { Button, Input } from "../components/ui";
import { Theme } from "../constants/theme";
import { useStyles } from "../context/ThemeContext";

export default function Register() {
  const styles = useStyles(makeStyles);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !phone.trim() || !password) return Alert.alert("Error", "Saari fields bharo");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return Alert.alert("Error", "Email sahi likho");
    if (password.length < 8) return Alert.alert("Error", "Password kam az kam 8 characters ka ho");
    if (password !== confirm) return Alert.alert("Error", "Dono password match nahi karte");
    router.replace("/home");
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
      <Text style={styles.title}>Account Banao</Text>
      <Input placeholder="Poora naam" value={name} onChangeText={setName} />
      <Input placeholder="Email" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
      <Input placeholder="Phone number" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
      <Input placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <Input placeholder="Password dobara" secureTextEntry value={confirm} onChangeText={setConfirm} />
      <Button title="Register" onPress={handleRegister} />
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.link}>Pehle se account hai? Login karo</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const makeStyles = (c: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: c.bg },
    container: { flexGrow: 1, justifyContent: "center", padding: 24 },
    title: { fontSize: 28, fontWeight: "bold", color: c.primary, textAlign: "center", marginBottom: 32 },
    link: { color: c.primary, textAlign: "center", marginTop: 20, fontSize: 15 },
  });