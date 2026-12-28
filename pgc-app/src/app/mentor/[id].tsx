import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Input } from "../../components/ui";
import { Theme } from "../../constants/theme";
import { useStyles } from "../../context/ThemeContext";
import { mentors } from "../../data/mentors";

export default function MentorProfile() {
  const styles = useStyles(makeStyles);
  const { id } = useLocalSearchParams<{ id: string }>();
  const mentor = mentors.find((m) => m.id === id);
  const [reviews, setReviews] = useState(mentor?.reviews ?? []);
  const [stars, setStars] = useState(0);
  const [comment, setComment] = useState("");

  const addReview = () => {
    if (stars === 0 || !comment.trim()) return Alert.alert("Error", "Stars chuno aur review likho");
    setReviews((old) => [{ by: "Tum", stars, text: comment.trim() }, ...old]);
    setStars(0);
    setComment("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>← Wapas</Text>
      </TouchableOpacity>

      {!mentor ? (
        <Text style={styles.text}>Mentor nahi mila</Text>
      ) : (
        <KeyboardAvoidingView style={styles.flex} behavior="padding">
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{mentor.name.charAt(0)}</Text>
            </View>
            <Text style={styles.name}>{mentor.name}</Text>
            <Text style={styles.sub}>{mentor.skill} • {mentor.level}</Text>
            <Text style={styles.sub}>⭐ {mentor.rating}  |  ✅ Verified ({mentor.score}%)</Text>
            <Button title="Connect Karo" style={styles.space} onPress={() => router.push(`/chat/${mentor.id}`)} />

            <Text style={styles.heading}>About</Text>
            <Text style={styles.text}>{mentor.about}</Text>

            <Text style={styles.heading}>Review Do</Text>
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((n) => (
                <TouchableOpacity key={n} onPress={() => setStars(n)}>
                  <Text style={[styles.star, n <= stars && styles.starOn]}>★</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Input style={styles.comment} placeholder="Apna review likho" multiline value={comment} onChangeText={setComment} />
            <Button title="Review Submit Karo" style={styles.space} onPress={addReview} />

            <Text style={styles.heading}>Reviews ({reviews.length})</Text>
            {reviews.map((r, i) => (
              <View key={i} style={styles.review}>
                <Text style={styles.reviewBy}>{r.by}  {"⭐".repeat(r.stars)}</Text>
                <Text style={styles.text}>{r.text}</Text>
              </View>
            ))}
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
}

const makeStyles = (c: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg, paddingHorizontal: 20 },
    flex: { flex: 1 },
    back: { color: c.primary, fontSize: 16, marginVertical: 16 },
    avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: c.primary, alignItems: "center", justifyContent: "center", alignSelf: "center" },
    avatarText: { color: c.onPrimary, fontSize: 36, fontWeight: "bold" },
    name: { fontSize: 24, fontWeight: "bold", color: c.text, textAlign: "center", marginTop: 12 },
    sub: { color: c.muted, textAlign: "center", marginTop: 4 },
    space: { marginVertical: 16 },
    heading: { fontSize: 18, fontWeight: "bold", color: c.primary, marginVertical: 8 },
    text: { color: c.text, fontSize: 15, lineHeight: 22 },
    stars: { flexDirection: "row", gap: 8, marginBottom: 10 },
    star: { fontSize: 36, color: c.border },
    starOn: { color: c.star },
    comment: { minHeight: 80, textAlignVertical: "top", marginBottom: 0 },
    review: { backgroundColor: c.card, borderWidth: 1, borderColor: c.line, borderRadius: 10, padding: 12, marginBottom: 10 },
    reviewBy: { fontWeight: "bold", color: c.text, marginBottom: 4 },
  });