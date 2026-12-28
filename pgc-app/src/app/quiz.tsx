import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../components/ui";
import { Theme } from "../constants/theme";
import { useStyles } from "../context/ThemeContext";
import { quizzes, Skill } from "../data/quiz";

export default function Quiz() {
  const styles = useStyles(makeStyles);
  const [skill, setSkill] = useState<Skill | null>(null);
  const [done, setDone] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [left, setLeft] = useState(15 * 60);

  const questions = skill ? quizzes[skill] : [];
  const running = skill !== null && !done;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setLeft((s) => Math.max(s - 1, 0)), 1000);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (running && left === 0) setDone(true);
  }, [left, running]);

  const start = (s: Skill) => {
    setAnswers({});
    setLeft(15 * 60);
    setDone(false);
    setSkill(s);
  };

  const submit = () => {
    if (Object.keys(answers).length < questions.length) return Alert.alert("Ruko", "Saare sawalon ke jawab do");
    setDone(true);
  };

  const correct = questions.filter((item, i) => answers[i] === item.answer).length;
  const percent = questions.length ? Math.round((correct / questions.length) * 100) : 0;
  const passed = percent >= 70;
  const time = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Wapas</Text>
        </TouchableOpacity>
        {running && <Text style={styles.timer}>⏱ {time}</Text>}
      </View>

      {!skill && (
        <ScrollView>
          <Text style={styles.title}>Kis skill ke mentor banoge?</Text>
          <Text style={styles.info}>10 sawal • 15 minute • 70% pass</Text>
          {(Object.keys(quizzes) as Skill[]).map((s) => (
            <Button key={s} title={s} style={styles.space} onPress={() => start(s)} />
          ))}
        </ScrollView>
      )}

      {running && (
        <ScrollView key={skill}>
          {questions.map((item, i) => (
            <View key={i} style={styles.card}>
              <Text style={styles.question}>{i + 1}. {item.q}</Text>
              {item.options.map((option, j) => (
                <TouchableOpacity key={j} style={[styles.option, answers[i] === j && styles.selected]} onPress={() => setAnswers((old) => ({ ...old, [i]: j }))}>
                  <Text style={answers[i] === j ? styles.selectedText : styles.optionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
          <Button title="Submit" style={styles.space} onPress={submit} />
        </ScrollView>
      )}

      {skill && done && (
        <View style={styles.center}>
          <Text style={styles.title}>{passed ? "✅ Pass ho gaye!" : "❌ Fail"}</Text>
          <Text style={styles.info}>{skill}: {correct}/{questions.length} ({percent}%)</Text>
          <Button
            title={passed ? "Portfolio Upload Karo" : "Dobara Try Karo"}
            style={styles.space}
            onPress={() => (passed ? router.replace({ pathname: "/portfolio", params: { skill } }) : start(skill))}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const makeStyles = (c: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg, paddingHorizontal: 20 },
    header: { flexDirection: "row", justifyContent: "space-between", marginVertical: 16, paddingRight: 56 },
    back: { color: c.primary, fontSize: 16 },
    timer: { color: c.danger, fontSize: 16, fontWeight: "bold" },
    center: { flex: 1, justifyContent: "center" },
    title: { fontSize: 24, fontWeight: "bold", color: c.primary, textAlign: "center", marginTop: 16 },
    info: { color: c.muted, fontSize: 16, textAlign: "center", marginVertical: 8 },
    space: { marginVertical: 8 },
    card: { marginBottom: 20 },
    question: { fontSize: 16, fontWeight: "bold", color: c.text, marginBottom: 8 },
    option: { borderWidth: 1, borderColor: c.border, backgroundColor: c.card, borderRadius: 10, padding: 12, marginBottom: 8 },
    selected: { backgroundColor: c.primary, borderColor: c.primary },
    optionText: { color: c.text },
    selectedText: { color: c.onPrimary },
  });