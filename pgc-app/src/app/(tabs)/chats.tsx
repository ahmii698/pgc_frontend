import { router } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Theme } from "../../constants/theme";
import { useStyles } from "../../context/ThemeContext";
import { mentors } from "../../data/mentors";

export default function Chats() {
  const styles = useStyles(makeStyles);
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Text style={styles.title}>Chats</Text>
      <FlatList
        data={mentors.slice(0, 2)}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => router.push(`/chat/${item.id}`)}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.sub}>{item.skill}</Text>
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
    row: { paddingVertical: 16, borderBottomWidth: 1, borderColor: c.line },
    name: { fontSize: 17, fontWeight: "bold", color: c.text },
    sub: { color: c.muted, marginTop: 4 },
  });