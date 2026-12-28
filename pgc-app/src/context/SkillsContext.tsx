import { createContext, ReactNode, useContext, useState } from "react";
import { Skill } from "../data/quiz";

type Value = {
  skills: Skill[];
  pending: Skill[];
  addSkill: (s: Skill) => void;
  removeSkill: (s: Skill) => void;
  addPending: (s: Skill) => void;
};

const SkillsContext = createContext<Value>({ skills: [], pending: [], addSkill: () => {}, removeSkill: () => {}, addPending: () => {} });

export function SkillsProvider({ children }: { children: ReactNode }) {
  const [skills, setSkills] = useState<Skill[]>(["Web Development"]);
  const [pending, setPending] = useState<Skill[]>([]);

  const addSkill = (s: Skill) => setSkills((old) => (old.includes(s) ? old : [...old, s]));
  const removeSkill = (s: Skill) => setSkills((old) => old.filter((x) => x !== s));
  const addPending = (s: Skill) => setPending((old) => (old.includes(s) ? old : [...old, s]));

  return (
    <SkillsContext.Provider value={{ skills, pending, addSkill, removeSkill, addPending }}>
      {children}
    </SkillsContext.Provider>
  );
}

export const useSkills = () => useContext(SkillsContext);