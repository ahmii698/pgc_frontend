import { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Theme } from "../../constants/theme";
import { useStyles } from "../../context/ThemeContext";

type Request = { id: string; name: string; skill: string; status: "pending" | "accepted" | "rejected" };

export default function Requests() {
  const styles = useStyles(makeStyles);
  const [requests, setRequests] = useState<Request[]>([
    { id: "1", name: "Ahmed", skill: "Web Development", status: "pending" },
    { id: "2", name: "Fatima", skill: "Graphic Design", status: "pending" },
  ]);

  const update = (id: string, status: Request["status"]) =>
    setRequests((old) => old.map((r) => (r.id === id ? { ...r, status } : r)));

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Text style={styles.title}>Requests</Text>
      <FlatList
        data={requests}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.sub}>{item.skill} seekhna chahta/chahti hai</Text>
            {item.status === "pending" ? (
              <View style={styles.row}>
                <TouchableOpacity style={styles.accept} onPress={() => update(item.id, "accepted")}>
                  <Text style={styles.acceptText}>Accept</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.reject} onPress={() => update(item.id, "rejected")}>
                  <Text style={styles.rejectText}>Reject</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={styles.status}>{item.status === "accepted" ? "✅ Accepted" : "❌ Rejected"}</Text>
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const makeStyles = (c: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg, paddingHorizontal: 20 },
    title: { fontSize: 26, fontWeight: "bold", color: c.primary, marginVertical: 16 },
    card: { backgroundColor: c.card, borderWidth: 1, borderColor: c.line, borderRadius: 12, padding: 14, marginBottom: 12 },
    name: { fontSize: 17, fontWeight: "bold", color: c.text },
    sub: { color: c.muted, marginTop: 4 },
    row: { flexDirection: "row", gap: 10, marginTop: 12 },
    accept: { flex: 1, backgroundColor: c.primary, borderRadius: 8, padding: 10, alignItems: "center" },
    acceptText: { color: c.onPrimary, fontWeight: "bold" },
    reject: { flex: 1, borderWidth: 1, borderColor: c.danger, borderRadius: 8, padding: 10, alignItems: "center" },
    rejectText: { color: c.danger, fontWeight: "bold" },
    status: { marginTop: 10, color: c.text },
  });