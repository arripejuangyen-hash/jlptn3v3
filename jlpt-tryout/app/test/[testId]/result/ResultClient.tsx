"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { JLPTTest, TestAttempt } from "@/lib/types";
import { flattenQuestions, getMondaiList, computeScore } from "@/lib/test-helpers";
import QuestionCard from "@/components/QuestionCard";
import PrintableResult from "@/components/PrintableResult";
import { getPembahasan } from "@/lib/pembahasan";

// sessionStorage ditulis sekali (saat submit) sebelum navigasi ke halaman ini,
// jadi tidak ada perubahan eksternal untuk di-subscribe selama halaman ini hidup.
function noopSubscribe() {
  return () => {};
}

function useStoredAttempt(testId: string): TestAttempt | null {
  const raw = useSyncExternalStore(
    noopSubscribe,
    () => sessionStorage.getItem(`attempt-${testId}`),
    () => null // snapshot saat SSR: belum ada akses ke sessionStorage
  );
  return raw ? (JSON.parse(raw) as TestAttempt) : null;
}


export default function ResultClient({ test }: { test: JLPTTest }) {
  const attempt = useStoredAttempt(test.id);
  const [filter, setFilter] = useState<"all" | "wrong">("all");
  const [studentName, setStudentName] = useState("");
  const [showNamePrompt, setShowNamePrompt] = useState(false);

  function handleDownloadPdf() {
    setShowNamePrompt(false);
    // Beri waktu satu frame agar nama tersimpan ke PrintableResult sebelum print dialog muncul
    requestAnimationFrame(() => window.print());
  }


  if (!attempt) {
    return (
      <main className="min-h-screen bg-paper flex items-center justify-center px-6">
        <div className="text-center max-w-sm">
          <p className="font-display font-bold text-xl mb-3">
            Belum ada hasil tersimpan
          </p>
          <p className="text-sm text-ink-soft mb-6">
            Sepertinya kamu belum mengerjakan tryout ini di sesi browser ini.
          </p>
          <Link
            href={`/test/${test.id}`}
            className="px-5 py-2.5 bg-ink text-paper font-mono text-sm inline-block"
          >
            Mulai Tryout
          </Link>
        </div>
      </main>
    );
  }

  const flat = flattenQuestions(test);
  const mondais = getMondaiList(test);
  const { correct, total, percentage } = computeScore(test, attempt.answers);
  const answerMap = new Map(
    attempt.answers.map((a) => [a.questionGlobalId, a.selectedChoiceId])
  );

  // skor per mondai untuk breakdown
  const breakdown = mondais.map((m) => {
    const qs = flat.filter((fq) => fq.mondaiId === m.id);
    const correctInMondai = qs.filter(
      (fq) => answerMap.get(fq.globalId) === fq.question.answer
    ).length;
    return { mondai: m, correct: correctInMondai, total: qs.length };
  });

  const visibleQuestions = flat.filter((fq) => {
    if (filter === "all") return true;
    return answerMap.get(fq.globalId) !== fq.question.answer;
  });

  return (
    <>
      <main className="screen-only min-h-screen bg-paper pb-24">
        <header className="border-b-2 border-ink">
          <div className="mx-auto max-w-4xl px-6 py-5 flex items-center justify-between">
            <Link
              href="/"
              className="text-sm font-mono text-ink-faint hover:text-seal transition-colors"
            >
              ← Daftar Tryout
            </Link>
            <span className="text-xs font-mono text-ink-faint uppercase">
              {attempt.mode === "exam" ? "Exam Mode" : "Practice Mode"}
            </span>
          </div>
        </header>

      {/* Skor utama */}
      <section className="mx-auto max-w-4xl px-6 pt-12 pb-8">
        <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-seal">
            結果 — Hasil Tryout
          </p>
          <button
            onClick={() => setShowNamePrompt((v) => !v)}
            className="font-mono text-xs border border-ink px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors"
          >
            📄 Unduh PDF
          </button>
        </div>

        {showNamePrompt && (
          <div className="flex flex-wrap items-center gap-2 mb-4 border border-rule p-3 bg-paper-dim">
            <label className="text-xs font-mono text-ink-soft" htmlFor="studentName">
              Nama (opsional, tampil di PDF):
            </label>
            <input
              id="studentName"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Nama peserta"
              className="border border-rule px-2 py-1 text-sm flex-1 min-w-[160px] bg-paper"
            />
            <button
              onClick={handleDownloadPdf}
              className="font-mono text-xs bg-ink text-paper px-3 py-1.5 hover:bg-seal transition-colors"
            >
              Lanjut Unduh →
            </button>
          </div>
        )}

        <h1 className="font-display text-3xl font-bold mb-6">{test.title}</h1>

        <div className="flex items-end gap-6 border border-ink p-6">
          <div>
            <p className="font-display font-black text-6xl leading-none">
              {percentage}
              <span className="text-2xl">%</span>
            </p>
            <p className="text-xs font-mono text-ink-faint mt-2 uppercase">
              {correct} dari {total} soal benar
            </p>
          </div>
          <div className="flex-1 h-2 bg-paper-dim self-center mb-1">
            <div
              className="h-full bg-pass"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </section>

      {/* Breakdown per mondai, dikelompokkan per section */}
      <section className="mx-auto max-w-4xl px-6 pb-10">
        <h2 className="font-display font-bold text-sm uppercase tracking-wider text-ink-soft mb-4 border-b border-rule pb-2">
          Rincian per 問題
        </h2>
        {test.sections.map((section) => (
          <div key={section.id} className="mb-5">
            <p className="text-xs font-mono text-ink-faint uppercase mb-2">
              {section.kind === "listening" ? "🎧 " : "📖 "}
              {section.title}
            </p>
            <div className="grid sm:grid-cols-2 gap-2">
              {breakdown
                .filter(({ mondai }) =>
                  section.mondais.some((m) => m.id === mondai.id)
                )
                .map(({ mondai, correct, total }) => (
                  <div
                    key={mondai.id}
                    className="flex items-center justify-between border border-rule px-4 py-2.5 text-sm"
                  >
                    <span>
                      <span className="font-mono text-ink-faint mr-2">
                        問{mondai.number}
                      </span>
                      {mondai.title}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        correct === total ? "text-pass" : "text-ink-soft"
                      }`}
                    >
                      {correct}/{total}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </section>

      {/* Review jawaban */}
      <section className="mx-auto max-w-4xl px-6">
        <div className="flex items-center justify-between mb-4 border-b border-rule pb-2">
          <h2 className="font-display font-bold text-sm uppercase tracking-wider text-ink-soft">
            Review Jawaban
          </h2>
          <div className="flex gap-1">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1 text-xs font-mono border ${
                filter === "all"
                  ? "border-ink bg-ink text-paper"
                  : "border-rule text-ink-soft"
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setFilter("wrong")}
              className={`px-3 py-1 text-xs font-mono border ${
                filter === "wrong"
                  ? "border-seal bg-seal text-paper"
                  : "border-rule text-ink-soft"
              }`}
            >
              Salah saja
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {visibleQuestions.map((fq) => (
            <QuestionCard
              key={fq.globalId}
              fq={fq}
              displayNumber={fq.question.id}
              selected={answerMap.get(fq.globalId) ?? null}
              onSelect={() => {}}
              showResult
              pembahasanText={getPembahasan(test.id, fq.globalId)}
            />
          ))}
          {visibleQuestions.length === 0 && (
            <p className="text-center text-sm text-ink-faint py-12 font-mono">
              🎉 Semua jawaban benar!
            </p>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6 mt-10">
        <Link
          href={`/test/${test.id}`}
          className="inline-block px-6 py-3 bg-ink text-paper font-mono text-sm hover:bg-seal transition-colors"
        >
          Coba Lagi
        </Link>
      </div>
      </main>

      <PrintableResult test={test} attempt={attempt} studentName={studentName} />
    </>
  );
}
