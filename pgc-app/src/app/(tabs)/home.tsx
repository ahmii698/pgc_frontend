import { router } from "expo-router";
import { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Input } from "../../components/ui";
import { Theme } from "../../constants/theme";
import { useStyles } from "../../context/ThemeContext";
import { mentors } from "../../data/mentors";

export default function Home() {
  const styles = useStyles(makeStyles);
  const [search, setSearch] = useState("");
  const results = mentors.filter((m) => m.skill.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Text style={styles.title}>Mentors</Text>
      <Input placeholder="Skill search karo (e.g. design)" value={search} onChangeText={setSearch} />
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.empty}>Koi mentor nahi mila</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => router.push(`/mentor/${item.id}`)}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.sub}>{item.skill} • {item.level}</Text>
              <Text style={styles.sub}>⭐ {item.rating}  |  ✅ Verified ({item.score}%)</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const makeStyles = (c: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg, paddingHorizontal: 20 },
    title: { fontSize: 26, fontWeight: "bold", color: c.primary, marginVertical: 16 },
    empty: { textAlign: "center", color: c.muted, marginTop: 40 },
    card: { flexDirection: "row", alignItems: "center", backgroundColor: c.card, borderWidth: 1, borderColor: c.line, borderRadius: 12, padding: 14, marginBottom: 12 },
    avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: c.primary, alignItems: "center", justifyContent: "center", marginRight: 14 },
    avatarText: { color: c.onPrimary, fontSize: 20, fontWeight: "bold" },
    info: { flex: 1 },
    name: { fontSize: 17, fontWeight: "bold", color: c.text },
    sub: { color: c.muted, marginTop: 3 },
  });