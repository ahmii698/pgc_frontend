import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Input } from "../components/ui";
import { Theme } from "../constants/theme";
import { useSkills } from "../context/SkillsContext";
import { useStyles } from "../context/ThemeContext";
import { Skill } from "../data/quiz";

export default function Portfolio() {
  const styles = useStyles(makeStyles);
  const { addPending } = useSkills();
  const { skill } = useLocalSearchParams<{ skill: Skill }>();
  const [images, setImages] = useState<string[]>([]);
  const [link, setLink] = useState("");
  const [sent, setSent] = useState(false);

  const pickImages = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], allowsMultipleSelection: true, quality: 0.7 });
    if (!result.canceled) setImages((old) => [...old, ...result.assets.map((a) => a.uri)]);
  };

  const submit = () => {
    if (images.length === 0) return Alert.alert("Error", "Kam az kam 1 certificate ya work sample lagao");
    if (skill) addPending(skill);
    setSent(true);
  };

  if (sent) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.title}>⏳ Request Hold Par Hai</Text>
          <Text style={styles.info}>Quiz pass ho gaya. Admin approve karega to aap {skill} ke mentor ban jaoge.</Text>
          <Button title="Home Jao" style={styles.space} onPress={() => router.replace("/home")} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
        <Text style={styles.title}>Portfolio Upload</Text>
        <Text style={styles.info}>{skill} ke certificates ya kaam ki photos lagao</Text>
        <TouchableOpacity style={styles.pick} onPress={pickImages}>
          <Text style={styles.pickText}>+ Photos Chuno</Text>
        </TouchableOpacity>
        <View style={styles.grid}>
          {images.map((uri, i) => (
            <TouchableOpacity key={i} onPress={() => setImages((old) => old.filter((_, j) => j !== i))}>
              <Image source={{ uri }} style={styles.image} />
              <Text style={styles.remove}>Hatao</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Input placeholder="Project link (optional)" autoCapitalize="none" value={link} onChangeText={setLink} />
        <Button title="Approval ke liye Bhejo" style={styles.space} onPress={submit} />
      </ScrollView>
    </SafeAreaView>
  );
}

const makeStyles = (c: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg, paddingHorizontal: 20 },
    center: { flex: 1, justifyContent: "center" },
    title: { fontSize: 24, fontWeight: "bold", color: c.primary, textAlign: "center", marginTop: 56 },
    info: { color: c.muted, textAlign: "center", marginTop: 8 },
    space: { marginVertical: 24 },
    pick: { borderWidth: 2, borderStyle: "dashed", borderColor: c.primary, borderRadius: 12, padding: 24, marginVertical: 20 },
    pickText: { color: c.primary, fontWeight: "bold", textAlign: "center" },
    grid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 16 },
    image: { width: 100, height: 100, borderRadius: 10 },
    remove: { color: c.danger, textAlign: "center", marginTop: 4 },
  });