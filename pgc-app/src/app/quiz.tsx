import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../components/ui";
import { Theme } from "../constants/theme";
import { useSkills } from "../context/SkillsContext";
import { useStyles } from "../context/ThemeContext";
import { quizzes, Skill } from "../data/quiz";

export default function Quiz() {
  const styles = useStyles(makeStyles);
  const { skills, pending } = useSkills();
  const [open, setOpen] = useState(false);
  const [skill, setSkill] = useState<Skill | null>(null);
  const [step, setStep] = useState<"select" | "quiz" | "result">("select");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [left, setLeft] = useState(15 * 60);

  const questions = skill ? quizzes[skill] : [];
  const item = questions[index];
  const last = index === questions.length - 1;

  useEffect(() => {
    if (step !== "quiz") return;
    const timer = setInterval(() => setLeft((s) => Math.max(s - 1, 0)), 1000);
    return () => clearInterval(timer);
  }, [step]);

  useEffect(() => {
    if (step === "quiz" && left === 0) setStep("result");
  }, [left, step]);

  const start = () => {
    if (!skill) return Alert.alert("Ruko", "Pehle skill select karo");
    setAnswers({});
    setIndex(0);
    setLeft(15 * 60);
    setStep("quiz");
  };

  const submit = () => {
    const missing = questions.findIndex((_, i) => answers[i] === undefined);
    if (missing !== -1) {
      setIndex(missing);
      return Alert.alert("Ruko", `Sawal ${missing + 1} ka jawab baqi hai`);
    }
    setStep("result");
  };

  const correct = questions.filter((x, i) => answers[i] === x.answer).length;
  const percent = questions.length ? Math.round((correct / questions.length) * 100) : 0;
  const passed = percent >= 70;
  const time = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Wapas</Text>
        </TouchableOpacity>
        {step === "quiz" && <Text style={styles.timer}>⏱ {time}</Text>}
      </View>

      {step === "select" && (
        <ScrollView>
          <Text style={styles.title}>Kis skill ke mentor banoge?</Text>
          <Text style={styles.info}>10 sawal • 15 minute • 70% pass</Text>

          <TouchableOpacity style={styles.option} onPress={() => setOpen(!open)}>
            <Text style={styles.optionText}>{skill ?? "Skill select karo"}  {open ? "▲" : "▼"}</Text>
          </TouchableOpacity>

          {open && skills.map((s) => (
            <TouchableOpacity
              key={s}
              style={styles.item}
              disabled={pending.includes(s)}
              onPress={() => { setSkill(s); setOpen(false); }}
            >
              <Text style={styles.optionText}>{s}{pending.includes(s) ? "  ⏳ Pending" : ""}</Text>
            </TouchableOpacity>
          ))}
          {skills.length === 0 && <Text style={styles.info}>Pehle Profile mein skill add karo</Text>}

          <Button title="Quiz Shuru Karo" style={styles.space} onPress={start} />
        </ScrollView>
      )}

      {step === "quiz" && item && (
        <View style={styles.flex}>
          <Text style={styles.info}>Sawal {index + 1} / {questions.length}</Text>
          <ScrollView>
            <Text style={styles.question}>{item.q}</Text>
            {item.options.map((option, j) => (
              <TouchableOpacity
                key={j}
                style={[styles.option, answers[index] === j && styles.selected]}
                onPress={() => setAnswers((old) => ({ ...old, [index]: j }))}
              >
                <Text style={answers[index] === j ? styles.selectedText : styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View style={styles.row}>
            <Button
              title="Previous"
              style={[styles.half, index === 0 && styles.faded]}
              onPress={() => setIndex((i) => Math.max(i - 1, 0))}
            />
            <Button
              title={last ? "Submit" : "Next"}
              style={styles.half}
              onPress={last ? submit : () => setIndex((i) => i + 1)}
            />
          </View>
        </View>
      )}

      {step === "result" && (
        <View style={styles.center}>
          <Text style={styles.title}>{passed ? "🎉 Mubarak ho!" : "❌ Fail"}</Text>
          <Text style={styles.info}>{skill}: {correct}/{questions.length} ({percent}%)</Text>
          <Button
            title={passed ? "Portfolio Upload Karo" : "Dobara Try Karo"}
            style={styles.space}
            onPress={passed ? () => router.replace({ pathname: "/portfolio", params: { skill: skill ?? "" } }) : start}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const makeStyles = (c: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg, paddingHorizontal: 20 },
    flex: { flex: 1 },
    header: { flexDirection: "row", justifyContent: "space-between", marginVertical: 16, paddingRight: 56 },
    back: { color: c.primary, fontSize: 16 },
    timer: { color: c.danger, fontSize: 16, fontWeight: "bold" },
    center: { flex: 1, justifyContent: "center" },
    title: { fontSize: 24, fontWeight: "bold", color: c.primary, textAlign: "center", marginTop: 16 },
    info: { color: c.muted, fontSize: 16, textAlign: "center", marginVertical: 12 },
    question: { fontSize: 19, fontWeight: "bold", color: c.text, marginVertical: 16 },
    option: { borderWidth: 1, borderColor: c.border, backgroundColor: c.card, borderRadius: 10, padding: 14, marginBottom: 10 },
    item: { padding: 14, borderBottomWidth: 1, borderColor: c.line },
    selected: { backgroundColor: c.primary, borderColor: c.primary },
    optionText: { color: c.text, fontSize: 15 },
    selectedText: { color: c.onPrimary, fontSize: 15 },
    row: { flexDirection: "row", gap: 12, marginBottom: 12 },
    half: { flex: 1 },
    faded: { opacity: 0.4 },
    space: { marginVertical: 16 },
  });