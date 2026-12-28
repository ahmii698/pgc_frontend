import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../../components/ui";
import { Theme } from "../../constants/theme";
import { useSkills } from "../../context/SkillsContext";
import { useStyles } from "../../context/ThemeContext";
import { quizzes, Skill } from "../../data/quiz";

export default function Profile() {
  const styles = useStyles(makeStyles);
  const { skills, pending, addSkill, removeSkill } = useSkills();
  const available = (Object.keys(quizzes) as Skill[]).filter((s) => !skills.includes(s));

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView>
        <Text style={styles.title}>Meri Profile</Text>
        <Text style={styles.name}>Demo Student</Text>
        <Text style={styles.sub}>student@example.com</Text>

        <Text style={styles.heading}>Meri Skills (hatane ke liye dabao)</Text>
        <View style={styles.chips}>
          {skills.map((s) => (
            <TouchableOpacity key={s} style={styles.chip} onPress={() => removeSkill(s)}>
              <Text style={styles.chipText}>{s}{pending.includes(s) ? " ⏳" : ""}  ✕</Text>
            </TouchableOpacity>
          ))}
        </View>

        {available.length > 0 && <Text style={styles.heading}>Skill add karo</Text>}
        <View style={styles.chips}>
          {available.map((s) => (
            <TouchableOpacity key={s} style={styles.addChip} onPress={() => addSkill(s)}>
              <Text style={styles.addText}>+ {s}</Text>
            </TouchableOpacity>
          ))}
        </View>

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
    chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    chip: { backgroundColor: c.soft, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
    chipText: { color: c.text },
    addChip: { borderWidth: 1, borderColor: c.primary, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
    addText: { color: c.primary },
    space: { marginTop: 24 },
    logout: { color: c.danger, textAlign: "center", marginVertical: 24, fontSize: 16 },
  });