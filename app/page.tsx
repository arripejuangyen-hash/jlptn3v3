import Link from "next/link";
import { allTests } from "@/data/tests";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-paper">
      {/* Header bar ala kop surat resmi */}
      <header className="border-b-2 border-ink">
        <div className="mx-auto max-w-5xl px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 border-2 border-ink flex items-center justify-center font-display font-bold text-sm">
              N
            </div>
            <div>
              <p className="font-display font-bold text-lg leading-none tracking-tight">
                JLPT Tryout
              </p>
              <p className="text-[11px] text-ink-faint font-mono uppercase tracking-widest">
                試験対策プラットフォーム
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/riwayat"
              className="text-xs font-mono text-ink-faint hover:text-seal transition-colors hidden sm:block"
            >
              Riwayat
            </Link>
            <Link
              href="/login"
              className="text-xs font-mono border border-rule px-3 py-1.5 hover:border-ink transition-colors"
            >
              Masuk
            </Link>
          </div>
          <span className="text-xs font-mono text-ink-faint hidden sm:block">
            未来日本語教室
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 pt-14 pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-seal mb-3">
          模擬試験 — Mock Examination
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.15] max-w-2xl">
          Latihan tryout JLPT,
          <br />
          serius seperti aslinya.
        </h1>
        <p className="mt-4 text-ink-soft max-w-lg leading-relaxed">
          Pilih simulasi di bawah. Kerjakan dengan tenang, tinjau jawaban
          setelah selesai, dan lihat persis di bagian mana kamu masih perlu
          berlatih.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="border-t border-rule">
          {allTests.map((test, i) => (
            <Link
              key={test.id}
              href={`/test/${test.id}`}
              className="group block border-b border-rule py-7 transition-colors hover:bg-paper-dim"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex gap-5">
                  <span className="font-mono text-xs text-ink-faint pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="inline-flex items-center justify-center w-8 h-6 border border-ink text-xs font-bold font-mono">
                        {test.level}
                      </span>
                      <h2 className="font-display font-bold text-xl group-hover:text-seal transition-colors">
                        {test.title}
                      </h2>
                    </div>
                    <p className="text-sm text-ink-soft max-w-md leading-relaxed">
                      {test.description}
                    </p>
                    <div className="flex gap-4 mt-3 text-xs font-mono text-ink-faint">
                      <span>⏱ {test.totalMinutes} menit</span>
                      <span>📝 {test.totalQuestions} soal</span>
                    </div>
                  </div>
                </div>
                <span className="font-mono text-sm text-ink-faint group-hover:text-seal group-hover:translate-x-1 transition-all pt-1 shrink-0">
                  Mulai →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-rule">
        <div className="mx-auto max-w-5xl px-6 py-6 text-xs text-ink-faint font-mono flex justify-between">
          <span>Soal latihan original — bukan reproduksi soal resmi JLPT.</span>
          <span>v0.1</span>
        </div>
      </footer>
    </main>
  );
}
