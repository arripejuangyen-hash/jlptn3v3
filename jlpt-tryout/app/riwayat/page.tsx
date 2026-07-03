"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient, Attempt } from "@/lib/supabase";
import { allTests } from "@/data/tests";

interface UserInfo {
  email: string;
  full_name: string | null;
}

export default function RiwayatPage() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = "/login";
        return;
      }

      setUser({ email: user.email ?? "", full_name: null });

      const { data } = await supabase
        .from("attempts")
        .select("*")
        .eq("user_id", user.id)
        .order("finished_at", { ascending: false });

      setAttempts(data ?? []);
      setLoading(false);
    }
    load();
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  function getTestTitle(testId: string) {
    return allTests.find(t => t.id === testId)?.title ?? testId;
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("id-ID", {
      day: "numeric", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  }

  // Ringkasan statistik
  const totalAttempts = attempts.length;
  const avgScore = totalAttempts > 0
    ? Math.round(attempts.reduce((s, a) => s + a.percentage, 0) / totalAttempts)
    : 0;
  const bestScore = totalAttempts > 0
    ? Math.max(...attempts.map(a => a.percentage))
    : 0;

  return (
    <main className="min-h-screen bg-paper pb-24">
      <header className="border-b-2 border-ink">
        <div className="mx-auto max-w-4xl px-6 py-5 flex items-center justify-between">
          <Link href="/" className="font-display font-bold text-sm">
            JLPT Tryout
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-ink-faint hidden sm:block">
              {user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="text-xs font-mono text-ink-faint hover:text-seal transition-colors"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 pt-12 pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-seal mb-3">
          履歴 — Riwayat Belajar
        </p>
        <h1 className="font-display font-bold text-3xl mb-2">Riwayat Tryout Kamu</h1>
        <p className="text-ink-soft text-sm">
          Semua hasil tryout tersimpan di sini, bisa diakses dari device mana pun.
        </p>
      </section>

      {loading ? (
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-ink-faint font-mono text-sm">Memuat riwayat...</p>
        </div>
      ) : (
        <>
          {/* Statistik ringkas */}
          {totalAttempts > 0 && (
            <section className="mx-auto max-w-4xl px-6 pb-8">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Total Tryout", value: totalAttempts },
                  { label: "Rata-rata Skor", value: `${avgScore}%` },
                  { label: "Skor Terbaik", value: `${bestScore}%` },
                ].map((s) => (
                  <div key={s.label} className="border border-rule p-4">
                    <p className="font-display font-bold text-2xl">{s.value}</p>
                    <p className="text-xs font-mono text-ink-faint uppercase mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Daftar attempts */}
          <section className="mx-auto max-w-4xl px-6">
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-ink-soft mb-4 border-b border-rule pb-2">
              Riwayat Pengerjaan
            </h2>

            {attempts.length === 0 ? (
              <div className="py-16 text-center border border-dashed border-rule">
                <p className="text-ink-faint font-mono text-sm mb-4">
                  Belum ada tryout yang dikerjakan.
                </p>
                <Link
                  href="/"
                  className="inline-block px-5 py-2.5 bg-ink text-paper font-mono text-sm hover:bg-seal transition-colors"
                >
                  Mulai Tryout →
                </Link>
              </div>
            ) : (
              <div className="border-t border-rule">
                {attempts.map((attempt) => (
                  <div
                    key={attempt.id}
                    className="border-b border-rule py-5 flex items-start justify-between gap-4"
                  >
                    <div className="flex gap-4">
                      {/* Skor bulat */}
                      <div
                        className={`shrink-0 w-14 h-14 border-2 flex flex-col items-center justify-center ${
                          attempt.percentage >= 60 ? "border-pass text-pass" : "border-seal text-seal"
                        }`}
                      >
                        <span className="font-display font-bold text-lg leading-none">
                          {attempt.percentage}
                        </span>
                        <span className="text-[10px] font-mono">%</span>
                      </div>
                      <div>
                        <p className="font-display font-semibold text-sm mb-0.5">
                          {getTestTitle(attempt.test_id)}
                        </p>
                        <p className="text-xs text-ink-faint font-mono">
                          {attempt.score}/{attempt.total} benar ·{" "}
                          {attempt.mode === "exam" ? "Exam Mode" : "Practice Mode"}
                        </p>
                        <p className="text-xs text-ink-faint font-mono mt-0.5">
                          {formatDate(attempt.finished_at)}
                        </p>
                      </div>
                    </div>
                    <Link
                      href={`/test/${attempt.test_id}/result?attemptId=${attempt.id}`}
                      className="shrink-0 text-xs font-mono text-ink-faint hover:text-seal transition-colors pt-1"
                    >
                      Lihat →
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="mx-auto max-w-4xl px-6 mt-8">
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-ink text-paper font-mono text-sm hover:bg-seal transition-colors"
            >
              Kerjakan Tryout Baru →
            </Link>
          </div>
        </>
      )}
    </main>
  );
}
