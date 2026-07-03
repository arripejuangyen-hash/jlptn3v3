"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    if (!email.trim()) return;
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError("Gagal mengirim link. Periksa email dan coba lagi.");
    } else {
      setSent(true);
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <header className="border-b-2 border-ink">
        <div className="mx-auto max-w-4xl px-6 py-5 flex items-center justify-between">
          <Link href="/" className="text-sm font-mono text-ink-faint hover:text-seal transition-colors">
            ← Kembali
          </Link>
          <span className="font-display font-bold text-sm">JLPT Tryout</span>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          {sent ? (
            <div className="text-center">
              <p className="text-4xl mb-4">📧</p>
              <h1 className="font-display font-bold text-2xl mb-3">Cek inbox kamu</h1>
              <p className="text-ink-soft text-sm leading-relaxed mb-6">
                Kami sudah kirim magic link ke{" "}
                <span className="font-semibold text-ink">{email}</span>.
                Klik link itu untuk masuk — tidak perlu password.
              </p>
              <p className="text-xs text-ink-faint font-mono">
                Tidak menerima email? Cek folder spam, atau{" "}
                <button
                  onClick={() => { setSent(false); setEmail(""); }}
                  className="underline hover:text-seal"
                >
                  coba lagi
                </button>
              </p>
            </div>
          ) : (
            <>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-seal mb-3">
                ログイン — Masuk
              </p>
              <h1 className="font-display font-bold text-3xl mb-2">Masuk ke akunmu</h1>
              <p className="text-ink-soft text-sm leading-relaxed mb-8">
                Tidak perlu password. Masukkan email, kami kirim link masuk langsung ke inbox kamu.
              </p>

              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono uppercase tracking-wider text-ink-faint mb-1.5"
                  >
                    Alamat Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                    placeholder="nama@email.com"
                    className="w-full border-2 border-rule focus:border-ink outline-none px-4 py-3 bg-paper text-sm font-mono transition-colors"
                  />
                </div>

                {error && (
                  <p className="text-xs text-seal font-mono">{error}</p>
                )}

                <button
                  onClick={handleLogin}
                  disabled={loading || !email.trim()}
                  className="w-full bg-ink text-paper font-display font-bold py-3 hover:bg-seal transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading ? "Mengirim..." : "Kirim Magic Link →"}
                </button>
              </div>

              <p className="mt-6 text-xs text-ink-faint leading-relaxed">
                Pertama kali masuk? Akun otomatis dibuat saat kamu klik link di email.
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
