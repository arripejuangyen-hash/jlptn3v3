"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { JLPTTest } from "@/lib/types";
import { flattenQuestions, formatTime } from "@/lib/test-helpers";
import { getMondaiList } from "@/lib/test-helpers";
import QuestionCard from "@/components/QuestionCard";

export default function TestRunnerClient({ test }: { test: JLPTTest }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = (searchParams.get("mode") as "practice" | "exam") || "practice";

  const flat = useMemo(() => flattenQuestions(test), [test]);
  const mondais = useMemo(() => getMondaiList(test), [test]);

  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [activeMondaiId, setActiveMondaiId] = useState(mondais[0]?.id);
  const [secondsLeft, setSecondsLeft] = useState(test.totalMinutes * 60);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (submitted) return;
    setSubmitted(true);

    const answerList = flat.map((fq) => ({
      questionGlobalId: fq.globalId,
      selectedChoiceId: answers[fq.globalId] ?? null,
    }));

    const { computeScore } = await import("@/lib/test-helpers");
    const { correct, total, percentage } = computeScore(test, answerList);

    const attemptData = {
      testId: test.id,
      mode,
      finishedAt: new Date().toISOString(),
      answers: answerList,
      score: correct,
      total,
      percentage,
    };

    // Selalu simpan ke sessionStorage (untuk halaman result)
    sessionStorage.setItem(`attempt-${test.id}`, JSON.stringify(attemptData));

    // Simpan ke Supabase jika user sudah login
    try {
      const res = await fetch("/api/save-attempt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          test_id: test.id,
          mode,
          score: correct,
          total,
          percentage,
          answers: answerList,
        }),
      });
      // Kalau 401 = belum login, tidak apa-apa — data tetap ada di sessionStorage
      if (!res.ok && res.status !== 401) {
        console.warn("Gagal simpan ke database:", res.status);
      }
    } catch {
      // Tidak masalah jika gagal — data tetap tersimpan lokal
    }

    router.push(`/test/${test.id}/result`);
  }, [submitted, flat, answers, test, mode, router]);

  // Timer hanya berjalan di Exam Mode
  useEffect(() => {
    if (mode !== "exam" || submitted) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [mode, submitted, handleSubmit]);

  const activeMondai = mondais.find((m) => m.id === activeMondaiId) ?? mondais[0];
  const activeQuestions = flat.filter((fq) => fq.mondaiId === activeMondai.id);
  const activeSection = test.sections.find((s) =>
    s.mondais.some((m) => m.id === activeMondai.id)
  );

  const answeredCount = Object.values(answers).filter((v) => v !== null && v !== undefined).length;
  const progressPct = Math.round((answeredCount / flat.length) * 100);

  function selectAnswer(globalId: string, choiceId: number) {
    setAnswers((prev) => ({ ...prev, [globalId]: choiceId }));
  }

  const mondaiIndex = mondais.findIndex((m) => m.id === activeMondai.id);
  const isLastMondai = mondaiIndex === mondais.length - 1;
  const isFirstMondai = mondaiIndex === 0;

  return (
    <main className="min-h-screen bg-paper pb-32">
      {/* Sticky header: progress + timer */}
      <header className="sticky top-0 z-20 border-b-2 border-ink bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center justify-center w-7 h-6 border border-ink text-[11px] font-bold font-mono shrink-0">
              {test.level}
            </span>
            <div className="min-w-0">
              <p className="font-display font-bold text-sm truncate">
                {test.title}
              </p>
              <p className="text-[11px] font-mono text-ink-faint uppercase">
                {mode === "exam" ? "Exam Mode" : "Practice Mode"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-24 h-1.5 bg-paper-dim overflow-hidden">
                <div
                  className="h-full bg-ink transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-xs font-mono text-ink-faint">
                {answeredCount}/{flat.length}
              </span>
            </div>

            {mode === "exam" && (
              <span
                className={`font-mono text-sm font-bold px-2.5 py-1 border ${
                  secondsLeft < 300
                    ? "border-seal text-seal"
                    : "border-ink text-ink"
                }`}
              >
                ⏱ {formatTime(secondsLeft)}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Mondai navigator (tab-like), dikelompokkan per section */}
      <div className="border-b border-rule bg-paper-dim/50 overflow-x-auto">
        <div className="mx-auto max-w-4xl px-6 flex items-center gap-1 py-2 min-w-max">
          {test.sections.map((section, sIdx) => (
            <div key={section.id} className="flex items-center gap-1">
              {sIdx > 0 && (
                <span className="mx-2 text-ink-faint text-xs">|</span>
              )}
              <span className="text-[10px] font-mono text-ink-faint uppercase mr-1 shrink-0">
                {section.kind === "listening" ? "🎧" : "📖"}
              </span>
              {section.mondais.map((m) => {
                const qIds = flat
                  .filter((fq) => fq.mondaiId === m.id)
                  .map((fq) => fq.globalId);
                const answeredInMondai = qIds.filter(
                  (id) => answers[id] !== null && answers[id] !== undefined
                ).length;
                const isActive = m.id === activeMondai.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveMondaiId(m.id)}
                    className={`px-3 py-1.5 text-xs font-mono whitespace-nowrap border transition-colors ${
                      isActive
                        ? "border-ink bg-ink text-paper"
                        : "border-rule text-ink-soft hover:border-ink-faint"
                    }`}
                  >
                    問{m.number}
                    <span className="ml-1.5 opacity-70">
                      {answeredInMondai}/{qIds.length}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Mondai content */}
      <section className="mx-auto max-w-4xl px-6 pt-8">
        <div className="mb-6">
          {activeSection && (
            <p className="text-xs font-mono text-ink-faint uppercase mb-2">
              {activeSection.kind === "listening" ? "🎧 " : "📖 "}
              {activeSection.title}
            </p>
          )}
          <p className="font-mono text-xs uppercase tracking-widest text-seal mb-1">
            問題{activeMondai.number}
          </p>
          <h2 className="font-display font-bold text-xl mb-2">
            {activeMondai.title}
          </h2>
          <p className="text-sm text-ink-soft border-l-2 border-rule pl-3 leading-relaxed">
            {activeMondai.instruction}
          </p>
        </div>

        <div className="space-y-4">
          {activeQuestions.map((fq) => (
            <QuestionCard
              key={fq.globalId}
              fq={fq}
              displayNumber={fq.question.id}
              selected={answers[fq.globalId] ?? null}
              onSelect={(choiceId) => selectAnswer(fq.globalId, choiceId)}
              allowAudioReplay={mode === "practice"}
            />
          ))}
        </div>

        {/* Navigasi antar mondai */}
        <div className="flex items-center justify-between mt-8 mb-12">
          <button
            disabled={isFirstMondai}
            onClick={() => setActiveMondaiId(mondais[mondaiIndex - 1].id)}
            className="px-4 py-2 text-sm font-mono border border-rule disabled:opacity-30 hover:border-ink-faint transition-colors disabled:hover:border-rule"
          >
            {!isFirstMondai && (
              <>
                ← {sectionKindOf(test, mondais[mondaiIndex - 1].id) === "listening" ? "🎧" : ""} 問題
                {mondais[mondaiIndex - 1].number}
              </>
            )}
          </button>

          {!isLastMondai ? (
            <button
              onClick={() => setActiveMondaiId(mondais[mondaiIndex + 1].id)}
              className="px-4 py-2 text-sm font-mono border border-ink hover:bg-ink hover:text-paper transition-colors"
            >
              {sectionKindOf(test, mondais[mondaiIndex + 1].id) === "listening" ? "🎧" : ""} 問題
              {mondais[mondaiIndex + 1].number} →
            </button>
          ) : (
            <SubmitButton
              answeredCount={answeredCount}
              total={flat.length}
              onSubmit={handleSubmit}
            />
          )}
        </div>
      </section>
    </main>
  );
}

function sectionKindOf(test: JLPTTest, mondaiId: string) {
  return test.sections.find((s) => s.mondais.some((m) => m.id === mondaiId))
    ?.kind;
}

function SubmitButton({
  answeredCount,
  total,
  onSubmit,
}: {
  answeredCount: number;
  total: number;
  onSubmit: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const unanswered = total - answeredCount;

  if (!confirming) {
    return (
      <button
        onClick={() => setConfirming(true)}
        className="px-5 py-2.5 text-sm font-mono font-semibold bg-seal text-paper hover:bg-ink transition-colors"
      >
        Selesai & Submit ✓
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      {unanswered > 0 && (
        <span className="text-seal font-mono text-xs">
          {unanswered} soal belum dijawab.
        </span>
      )}
      <button
        onClick={() => setConfirming(false)}
        className="px-3 py-2 font-mono text-xs border border-rule"
      >
        Batal
      </button>
      <button
        onClick={onSubmit}
        className="px-4 py-2 font-mono text-xs font-semibold bg-seal text-paper hover:bg-ink transition-colors"
      >
        Ya, submit sekarang
      </button>
    </div>
  );
}
