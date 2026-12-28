import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Input } from "../../components/ui";
import { Theme } from "../../constants/theme";
import { useStyles } from "../../context/ThemeContext";

export default function Profile() {
  const styles = useStyles(makeStyles);
  const [skills, setSkills] = useState(["Web Development"]);
  const [skill, setSkill] = useState("");

  const addSkill = () => {
    const value = skill.trim();
    if (!value || skills.includes(value)) return;
    setSkills((old) => [...old, value]);
    setSkill("");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
        <Text style={styles.title}>Meri Profile</Text>
        <Text style={styles.name}>Demo Student</Text>
        <Text style={styles.sub}>student@example.com</Text>

        <Text style={styles.heading}>Skills (hatane ke liye dabao)</Text>
        <View style={styles.chips}>
          {skills.map((s) => (
            <TouchableOpacity key={s} style={styles.chip} onPress={() => setSkills((old) => old.filter((x) => x !== s))}>
              <Text style={styles.chipText}>{s}  ✕</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Input placeholder="Nayi skill likho" value={skill} onChangeText={setSkill} />
        <Button title="Skill Add Karo" onPress={addSkill} />
        <Button title="🎓 Mentor Bano (Quiz do)" style={styles.space} onPress={() => router.push("/quiz")} />

        <TouchableOpacity onPress={() => router.replace("/")}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const makeStyles = (c: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg, paddingHorizontal: 20 },
    title: { fontSize: 26, fontWeight: "bold", color: c.primary, marginVertical: 16 },
    name: { fontSize: 20, fontWeight: "bold", color: c.text },
    sub: { color: c.muted, marginTop: 4 },
    heading: { fontWeight: "bold", color: c.text, marginTop: 24, marginBottom: 10 },
    chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 14 },
    chip: { backgroundColor: c.soft, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
    chipText: { color: c.text },
    space: { marginTop: 24 },
    logout: { color: c.danger, textAlign: "center", marginVertical: 24, fontSize: 16 },
  });