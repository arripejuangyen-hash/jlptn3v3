import { JLPTTest } from "@/lib/types";
import { languageMondais } from "./n3-original-language";
import { grammarMondais } from "./n3-original-grammar";
import { readingMondais } from "./n3-original-reading";
import { languageMondaisB } from "./n3-set2-language";
import { grammarMondaisB } from "./n3-set2-grammar";
import { readingMondaisB } from "./n3-set2-reading";
import { languageMondaisC } from "./n3-set3-language";
import { grammarMondaisC } from "./n3-set3-grammar";
import { readingMondaisC } from "./n3-set3-reading";

// Tryout #1 — set asli yang sudah dipakai di kelas (73 soal)
export const n3OriginalTest: JLPTTest = {
  id: "n3-original-2026-06",
  level: "N3",
  title: "JLPT N3 Tryout — Latihan Original #1",
  description: "Soal latihan original bergaya JLPT N3 (Bahasa & Bacaan). Set pertama yang sudah dipakai di kelas.",
  totalQuestions: 73,
  totalMinutes: 110,
  sections: [{
    id: "language-knowledge-reading",
    kind: "language",
    title: "言語知識（文字・語彙・文法）・読解",
    titleEn: "Language Knowledge (Vocabulary/Grammar) · Reading",
    durationMinutes: 110,
    mondais: [...languageMondais, ...grammarMondais, ...readingMondais],
  }],
};

// Tryout #2 — set soal kedua, independen dari #1 (73 soal, tanpa listening)
export const n3TestTwo: JLPTTest = {
  id: "n3-original-2026-06-full",
  level: "N3",
  title: "JLPT N3 Tryout — Latihan Original #2",
  description: "Set soal original kedua — seluruh soal Bahasa & Bacaan berbeda dari Tryout #1.",
  totalQuestions: 73,
  totalMinutes: 110,
  sections: [{
    id: "language-knowledge-reading",
    kind: "language",
    title: "言語知識（文字・語彙・文法）・読解",
    titleEn: "Language Knowledge (Vocabulary/Grammar) · Reading",
    durationMinutes: 110,
    mondais: [...languageMondaisB, ...grammarMondaisB, ...readingMondaisB],
  }],
};

// Tryout #3 — set soal ketiga, independen dari #1 dan #2 (73 soal)
export const n3TestThree: JLPTTest = {
  id: "n3-original-2026-07",
  level: "N3",
  title: "JLPT N3 Tryout — Latihan Original #3",
  description: "Set soal original ketiga — seluruh soal baru, berbeda dari Tryout #1 dan #2.",
  totalQuestions: 73,
  totalMinutes: 110,
  sections: [{
    id: "language-knowledge-reading",
    kind: "language",
    title: "言語知識（文字・語彙・文法）・読解",
    titleEn: "Language Knowledge (Vocabulary/Grammar) · Reading",
    durationMinutes: 110,
    mondais: [...languageMondaisC, ...grammarMondaisC, ...readingMondaisC],
  }],
};

export const allTests: JLPTTest[] = [n3OriginalTest, n3TestTwo, n3TestThree];

export function getTestById(testId: string): JLPTTest | undefined {
  return allTests.find((t) => t.id === testId);
}
