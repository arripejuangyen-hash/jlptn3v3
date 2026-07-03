import Link from "next/link";
import { notFound } from "next/navigation";
import { getTestById } from "@/data/tests";
import StartTestClient from "./StartTestClient";

export default async function TestDetailPage({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  const { testId } = await params;
  const test = getTestById(testId);
  if (!test) notFound();

  return (
    <main className="min-h-screen bg-paper">
      <header className="border-b-2 border-ink">
        <div className="mx-auto max-w-4xl px-6 py-5 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-mono text-ink-faint hover:text-seal transition-colors"
          >
            ← Kembali
          </Link>
          <span className="inline-flex items-center justify-center w-8 h-6 border border-ink text-xs font-bold font-mono">
            {test.level}
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 pt-12 pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-seal mb-3">
          模擬試験
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
          {test.title}
        </h1>
        <p className="mt-3 text-ink-soft max-w-xl leading-relaxed">
          {test.description}
        </p>
        <div className="flex gap-6 mt-6 text-sm font-mono">
          <span className="text-ink-soft">⏱ {test.totalMinutes} menit</span>
          <span className="text-ink-soft">📝 {test.totalQuestions} soal</span>
        </div>
      </section>

      {/* Struktur soal, dikelompokkan per section */}
      {test.sections.map((section) => (
        <section key={section.id} className="mx-auto max-w-4xl px-6 pb-10">
          <h2 className="font-display font-bold text-sm uppercase tracking-wider text-ink-soft mb-1 border-b border-rule pb-2 flex items-baseline justify-between">
            <span>
              {section.kind === "listening" ? "🎧 " : "📖 "}
              {section.title}
            </span>
            <span className="font-mono text-xs text-ink-faint normal-case">
              {section.durationMinutes} menit
            </span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-2 mt-3">
            {section.mondais.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between border border-rule px-4 py-3 text-sm"
              >
                <span>
                  <span className="font-mono text-ink-faint mr-2">
                    問題{m.number}
                  </span>
                  {m.title}
                </span>
                <span className="font-mono text-xs text-ink-faint">
                  {m.questions.length} soal
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}

      <StartTestClient testId={test.id} />
    </main>
  );
}
