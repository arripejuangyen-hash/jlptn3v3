"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StartTestClient({ testId }: { testId: string }) {
  const [mode, setMode] = useState<"practice" | "exam">("practice");
  const router = useRouter();

  function handleStart() {
    router.push(`/test/${testId}/run?mode=${mode}`);
  }

  return (
    <section className="mx-auto max-w-4xl px-6 pb-24">
      <h2 className="font-display font-bold text-sm uppercase tracking-wider text-ink-soft mb-4 border-b border-rule pb-2">
        Pilih Mode
      </h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <button
          onClick={() => setMode("practice")}
          className={`text-left border-2 p-5 transition-colors ${
            mode === "practice"
              ? "border-ink bg-paper-dim"
              : "border-rule hover:border-ink-faint"
          }`}
        >
          <p className="font-display font-bold mb-1">🎯 Practice Mode</p>
          <p className="text-xs text-ink-faint mb-3 font-mono uppercase">
            Relaxed
          </p>
          <ul className="text-sm text-ink-soft space-y-1.5 leading-relaxed">
            <li>• Tanpa timer ketat — kerjakan santai</li>
            <li>• Bisa lompat ke mondai mana pun</li>
            <li>• Lihat pembahasan setelah submit</li>
          </ul>
        </button>

        <button
          onClick={() => setMode("exam")}
          className={`text-left border-2 p-5 transition-colors ${
            mode === "exam"
              ? "border-seal bg-paper-dim"
              : "border-rule hover:border-ink-faint"
          }`}
        >
          <p className="font-display font-bold mb-1">⏱️ Exam Mode</p>
          <p className="text-xs text-seal mb-3 font-mono uppercase">Strict</p>
          <ul className="text-sm text-ink-soft space-y-1.5 leading-relaxed">
            <li>• Timer keseluruhan berjalan otomatis</li>
            <li>• Urut, seperti ujian asli</li>
            <li>• Submit otomatis saat waktu habis</li>
          </ul>
        </button>
      </div>

      <button
        onClick={handleStart}
        className="mt-8 w-full sm:w-auto px-8 py-3.5 bg-ink text-paper font-display font-bold tracking-wide hover:bg-seal transition-colors"
      >
        Mulai Tryout →
      </button>
    </section>
  );
}
