import { JLPTTest, Mondai, Question, UserAnswer } from "./types";

export interface FlatQuestion {
  globalId: string; // unik di seluruh test, contoh "lang-mondai-1-q1"
  mondaiId: string;
  mondaiNumber: number;
  mondaiTitle: string;
  instruction: string;
  question: Question;
  indexInTest: number; // urutan 0-based di seluruh test
}

export function flattenQuestions(test: JLPTTest): FlatQuestion[] {
  const flat: FlatQuestion[] = [];
  let idx = 0;
  for (const section of test.sections) {
    for (const mondai of section.mondais) {
      for (const q of mondai.questions) {
        flat.push({
          globalId: `${mondai.id}-q${q.id}`,
          mondaiId: mondai.id,
          mondaiNumber: mondai.number,
          mondaiTitle: mondai.title,
          instruction: mondai.instruction,
          question: q,
          indexInTest: idx,
        });
        idx++;
      }
    }
  }
  return flat;
}

export function getMondaiList(test: JLPTTest): Mondai[] {
  return test.sections.flatMap((s) => s.mondais);
}

export function computeScore(
  test: JLPTTest,
  answers: UserAnswer[]
): { correct: number; total: number; percentage: number } {
  const flat = flattenQuestions(test);
  const answerMap = new Map(answers.map((a) => [a.questionGlobalId, a.selectedChoiceId]));

  let correct = 0;
  for (const fq of flat) {
    const selected = answerMap.get(fq.globalId);
    if (selected === fq.question.answer) {
      correct++;
    }
  }

  return {
    correct,
    total: flat.length,
    percentage: flat.length > 0 ? Math.round((correct / flat.length) * 100) : 0,
  };
}

export function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}
