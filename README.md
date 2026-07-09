# JLPT Tryout

Platform tryout JLPT online dengan soal latihan original, mode Practice & Exam, serta review jawaban setelah submit.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Struktur project

- `data/` — soal-soal tryout. Setiap level/tes punya file sendiri, digabung di `data/tests.ts`.
- `lib/types.ts` — definisi tipe data soal (Test → Section → Mondai → Question).
- `lib/test-helpers.ts` — fungsi bantu: flatten soal, hitung skor.
- `app/test/[testId]/` — halaman detail tes, pengerjaan (`run/`), dan hasil (`result/`).
- `components/QuestionCard.tsx` — komponen tampilan satu soal (dipakai saat mengerjakan & saat review).

## Menambah soal baru

1. Buat file baru di `data/`, ikuti format `Mondai` di `data/n3-original-language.ts` sebagai contoh.
2. Daftarkan test baru di `data/tests.ts` (tambahkan ke array `allTests`).
3. Tidak perlu ubah kode UI — semua halaman otomatis menyesuaikan jumlah soal/mondai.

## Deploy ke Vercel

```bash
npx vercel
```

Atau hubungkan repo ini ke https://vercel.com/new — Vercel otomatis mendeteksi Next.js, tidak perlu konfigurasi tambahan.

## Catatan hak cipta

Semua soal di `data/` adalah soal latihan **original**, ditulis untuk meniru gaya dan tingkat kesulitan JLPT resmi — bukan reproduksi dari soal ujian asli milik Japan Foundation/JEES.
"# jlptn3v3" 
