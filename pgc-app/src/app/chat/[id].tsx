import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { FlatList, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Theme } from "../../constants/theme";
import { useStyles, useTheme } from "../../context/ThemeContext";
import { mentors } from "../../data/mentors";

export default function Chat() {
  const styles = useStyles(makeStyles);
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const mentor = mentors.find((m) => m.id === id);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([{ id: "0", text: "Assalam o Alaikum! Kya seekhna chahte ho?", mine: false }]);

  const send = () => {
    if (!text.trim()) return;
    setMessages((old) => [...old, { id: String(old.length), text: text.trim(), mine: true }]);
    setText("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.name}>{mentor?.name ?? "Chat"}</Text>
      </View>
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <FlatList
          data={[...messages].reverse()}
          inverted
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={[styles.bubble, item.mine ? styles.mine : styles.theirs]}>
              <Text style={item.mine ? styles.mineText : styles.theirsText}>{item.text}</Text>
            </View>
          )}
        />
        <View style={styles.inputRow}>
          <TextInput style={styles.input} placeholder="Message likho" placeholderTextColor={colors.muted} value={text} onChangeText={setText} />
          <TouchableOpacity style={styles.send} onPress={send}>
            <Text style={styles.mineText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const makeStyles = (c: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    flex: { flex: 1 },
    header: { flexDirection: "row", alignItems: "center", padding: 16, borderBottomWidth: 1, borderColor: c.line },
    back: { fontSize: 24, color: c.primary, marginRight: 16 },
    name: { fontSize: 18, fontWeight: "bold", color: c.text },
    list: { padding: 16 },
    bubble: { maxWidth: "80%", padding: 12, borderRadius: 14, marginTop: 8 },
    mine: { alignSelf: "flex-end", backgroundColor: c.primary },
    theirs: { alignSelf: "flex-start", backgroundColor: c.soft },
    mineText: { color: c.onPrimary, fontSize: 15 },
    theirsText: { color: c.text, fontSize: 15 },
    inputRow: { flexDirection: "row", padding: 12, borderTopWidth: 1, borderColor: c.line },
    input: { flex: 1, borderWidth: 1, borderColor: c.border, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, color: c.text },
    send: { backgroundColor: c.primary, borderRadius: 20, paddingHorizontal: 18, justifyContent: "center", marginLeft: 8 },
  });