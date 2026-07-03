import { JLPTTest, TestAttempt } from "@/lib/types";
import { flattenQuestions, getMondaiList, computeScore } from "@/lib/test-helpers";

interface PrintableResultProps {
  test: JLPTTest;
  attempt: TestAttempt;
  studentName?: string;
}

// Komponen ini hanya terlihat saat mode print (lihat globals.css: .print-only),
// dirender tersembunyi di layar normal supaya tidak mengganggu tampilan biasa.
export default function PrintableResult({
  test,
  attempt,
  studentName,
}: PrintableResultProps) {
  const flat = flattenQuestions(test);
  const mondais = getMondaiList(test);
  const { correct, total, percentage } = computeScore(test, attempt.answers);
  const answerMap = new Map(
    attempt.answers.map((a) => [a.questionGlobalId, a.selectedChoiceId])
  );

  const breakdown = mondais.map((m) => {
    const qs = flat.filter((fq) => fq.mondaiId === m.id);
    const correctInMondai = qs.filter(
      (fq) => answerMap.get(fq.globalId) === fq.question.answer
    ).length;
    return { mondai: m, correct: correctInMondai, total: qs.length };
  });

  const wrongQuestions = flat.filter(
    (fq) => answerMap.get(fq.globalId) !== fq.question.answer
  );

  const dateStr = attempt.finishedAt
    ? new Date(attempt.finishedAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "—";

  return (
    <div className="print-only print-page">
      <div className="print-header">
        <div>
          <p className="print-eyebrow">結果レポート — Laporan Hasil Tryout</p>
          <h1 className="print-title">{test.title}</h1>
        </div>
        <div className="print-level-badge">{test.level}</div>
      </div>

      <table className="print-meta-table">
        <tbody>
          <tr>
            <td className="print-meta-label">Nama Peserta</td>
            <td>{studentName || "_______________________"}</td>
            <td className="print-meta-label">Tanggal</td>
            <td>{dateStr}</td>
          </tr>
          <tr>
            <td className="print-meta-label">Mode</td>
            <td>{attempt.mode === "exam" ? "Exam Mode" : "Practice Mode"}</td>
            <td className="print-meta-label">Durasi Tes</td>
            <td>{test.totalMinutes} menit</td>
          </tr>
        </tbody>
      </table>

      <div className="print-score-box">
        <span className="print-score-number">{percentage}%</span>
        <span className="print-score-detail">
          {correct} dari {total} soal terjawab benar
        </span>
      </div>

      {test.sections.map((section) => (
        <div key={section.id}>
          <h2 className="print-section-title">
            {section.kind === "listening" ? "聴解" : "言語知識・読解"} — Rincian per 問題
          </h2>
          <table className="print-table">
            <thead>
              <tr>
                <th>問題</th>
                <th>Topik</th>
                <th className="print-table-num">Benar</th>
              </tr>
            </thead>
            <tbody>
              {breakdown
                .filter(({ mondai }) =>
                  section.mondais.some((m) => m.id === mondai.id)
                )
                .map(({ mondai, correct, total }) => (
                  <tr key={mondai.id}>
                    <td>問{mondai.number}</td>
                    <td>{mondai.title}</td>
                    <td className="print-table-num">
                      {correct}/{total}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      ))}

      {wrongQuestions.length > 0 ? (
        <>
          <h2 className="print-section-title">
            Soal yang Perlu Dipelajari Ulang ({wrongQuestions.length})
          </h2>
          <table className="print-table print-table-wrong">
            <thead>
              <tr>
                <th className="print-table-num">No.</th>
                <th>Soal</th>
                <th className="print-table-num">Jawaban Benar</th>
              </tr>
            </thead>
            <tbody>
              {wrongQuestions.map((fq) => (
                <tr key={fq.globalId}>
                  <td className="print-table-num">{fq.question.id}</td>
                  <td className="print-question-text">
                    {fq.question.prompt.split("\n")[0]}
                  </td>
                  <td className="print-table-num">
                    {fq.question.answer}.{" "}
                    {
                      fq.question.choices.find(
                        (c) => c.id === fq.question.answer
                      )?.text
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <p className="print-perfect">🎉 Semua jawaban benar — kerja bagus!</p>
      )}

      <p className="print-footer">
        Dibuat otomatis oleh JLPT Tryout · Soal latihan original, bukan
        reproduksi soal resmi JLPT.
      </p>
    </div>
  );
}
