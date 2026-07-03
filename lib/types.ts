// Tipe data inti untuk seluruh sistem tryout JLPT.
// Struktur ini mengikuti format resmi JLPT: Test -> Section -> Mondai (問題) -> Question

export type SectionKind = "language" | "listening";

export interface Choice {
  id: number; // 1-4 (atau 1-3 untuk beberapa mondai listening)
  text: string;
}

export interface Question {
  id: number; // nomor soal global di dalam mondai ini (sesuai PDF asli, mis. 1-8)
  // Konteks soal. Bisa berupa kalimat dengan bagian digarisbawahi, atau teks bacaan panjang.
  passage?: string; // untuk soal reading dengan teks panjang (問題3/4/6/7), bisa berisi newline
  prompt: string; // pertanyaan/kalimat utama soal
  underline?: string; // kata/frasa yang digarisbawahi dalam prompt (untuk styling khusus)
  choices: Choice[];
  answer: number; // id Choice yang benar
  explanation?: string; // pembahasan singkat (opsional, ditampilkan saat review)

  // ---- Khusus soal Listening (聴解) ----
  audioScript?: string; // naskah dialog lengkap, untuk keperluan rekaman/TTS (tidak ditampilkan ke peserta)
  audioUrl?: string; // path file audio setelah direkam, contoh "/audio/n3/mondai1-q1.mp3". Kosong/undefined = belum ada rekaman.
  visualDescription?: string; // untuk 問題4 (発話表現) yang aslinya berbasis gambar — deskripsi situasi sebagai pengganti ilustrasi
}

export interface Mondai {
  id: string; // contoh: "lang-mondai-1"
  number: number; // 問題 1, 2, 3...
  title: string; // contoh: "Kanji Reading"
  instruction: string; // instruksi resmi mondai ini
  questions: Question[];
}

export interface TestSection {
  id: string; // contoh: "language-knowledge-reading"
  kind: SectionKind;
  title: string; // contoh: "言語知識（文字・語彙・文法）・読解"
  titleEn: string;
  durationMinutes: number;
  mondais: Mondai[];
}

export interface JLPTTest {
  id: string; // slug, contoh: "n3-original-2026-06"
  level: "N5" | "N4" | "N3" | "N2" | "N1";
  title: string;
  description: string;
  totalQuestions: number;
  totalMinutes: number;
  sections: TestSection[];
}

// ---- Tipe untuk hasil pengerjaan user (disimpan di client dulu, DB belakangan) ----

export interface UserAnswer {
  questionGlobalId: string; // `${mondaiId}-${questionId}`
  selectedChoiceId: number | null;
}

export interface TestAttempt {
  testId: string;
  mode: "practice" | "exam";
  startedAt: string;
  finishedAt?: string;
  answers: UserAnswer[];
  score?: number;
  totalScorable?: number;
}
