// Pembahasan Bahasa Indonesia untuk semua tryout.
// Ini diimport langsung (bukan fetch) supaya tersedia di server dan client.

// Tryout #1
import pembahasan1Lang from "@/data/pembahasan/tryout1-language.json";
import pembahasan1Grammar from "@/data/pembahasan/tryout1-grammar.json";
import pembahasan1Reading from "@/data/pembahasan/tryout1-reading.json";

const pembahasanByTest: Record<string, Record<string, string>> = {
  "n3-original-2026-06": {
    ...pembahasan1Lang,
    ...pembahasan1Grammar,
    ...pembahasan1Reading,
  },
  // Tryout #2 dan #3 belum ada pembahasan tertulis — tampilkan kosong
  "n3-original-2026-06-full": {},
  "n3-original-2026-07": {},
};

export function getPembahasan(testId: string, globalId: string): string | null {
  return pembahasanByTest[testId]?.[globalId] ?? null;
}
