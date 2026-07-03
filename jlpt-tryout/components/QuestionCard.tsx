"use client";

import { FlatQuestion } from "@/lib/test-helpers";
import AudioPlayer from "@/components/AudioPlayer";

interface QuestionCardProps {
  fq: FlatQuestion;
  displayNumber: number;
  selected: number | null;
  onSelect: (choiceId: number) => void;
  showResult?: boolean;
  allowAudioReplay?: boolean;
  pembahasanText?: string | null; // pembahasan Bahasa Indonesia
}

export default function QuestionCard({
  fq,
  displayNumber,
  selected,
  onSelect,
  showResult = false,
  allowAudioReplay = true,
  pembahasanText,
}: QuestionCardProps) {
  const q = fq.question;
  const isCorrect = showResult && selected === q.answer;
  const isWrong = showResult && selected !== null && selected !== q.answer;
  const isListening = fq.question.audioScript !== undefined;


  return (
    <div
      id={`q-${fq.globalId}`}
      className="border border-rule p-5 sm:p-6 scroll-mt-32"
    >
      <div className="flex items-start gap-3 mb-4">
        <span className="inline-flex items-center justify-center w-7 h-7 border-2 border-ink font-mono font-bold text-sm shrink-0">
          {displayNumber}
        </span>
        <div className="flex-1 pt-0.5">
          {q.passage && (
            <div className="mb-4 p-4 bg-paper-dim border-l-2 border-ink-faint text-sm leading-[1.9] whitespace-pre-line font-display">
              {q.passage}
            </div>
          )}

          {q.visualDescription && (
            <div className="mb-3 p-3 bg-paper-dim border border-dashed border-ink-faint text-xs text-ink-soft leading-relaxed">
              🖼️ <span className="italic">{q.visualDescription}</span>
            </div>
          )}

          {isListening && (
            <div className="mb-3">
              <AudioPlayer
                src={q.audioUrl}
                allowReplay={showResult ? true : allowAudioReplay}
              />
            </div>
          )}

          <p className="leading-[1.9] text-[15px] whitespace-pre-line">
            {q.underline ? (
              <RenderWithUnderline text={q.prompt} underline={q.underline} />
            ) : (
              q.prompt
            )}
          </p>

          {showResult && isListening && q.audioScript && (
            <details className="mt-3">
              <summary className="text-xs font-mono text-ink-faint cursor-pointer hover:text-seal">
                📝 Lihat naskah audio
              </summary>
              <div className="mt-2 p-3 bg-paper-dim border-l-2 border-ink-faint text-sm leading-[1.9] whitespace-pre-line">
                {q.audioScript}
              </div>
            </details>
          )}
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {q.choices.map((choice) => {
          const isSelected = selected === choice.id;
          const isAnswerChoice = showResult && choice.id === q.answer;
          const isWrongChoice =
            showResult && isSelected && choice.id !== q.answer;

          return (
            <button
              key={choice.id}
              disabled={showResult}
              onClick={() => onSelect(choice.id)}
              className={[
                "flex items-center gap-3 text-left px-4 py-2.5 border transition-colors text-sm",
                isSelected && !showResult
                  ? "border-ink bg-paper-dim"
                  : "border-rule",
                !showResult && !isSelected ? "hover:border-ink-faint" : "",
                isAnswerChoice ? "border-pass bg-pass/10" : "",
                isWrongChoice ? "border-seal bg-seal/10" : "",
              ].join(" ")}
            >
              <span
                className={[
                  "inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-mono font-semibold shrink-0",
                  isSelected && !showResult
                    ? "bg-ink text-paper"
                    : "border border-ink-faint text-ink-faint",
                  isAnswerChoice ? "bg-pass text-paper" : "",
                  isWrongChoice ? "bg-seal text-paper" : "",
                ].join(" ")}
              >
                {choice.id}
              </span>
              <span className="leading-snug">{choice.text}</span>
              {isAnswerChoice && (
                <span className="ml-auto text-pass text-xs font-mono">✓</span>
              )}
              {isWrongChoice && (
                <span className="ml-auto text-seal text-xs font-mono">✕</span>
              )}
            </button>
          );
        })}
      </div>

      {showResult && (pembahasanText || q.explanation) && (
        <div className="mt-3 p-3 bg-paper-dim border-l-2 border-ink-faint">
          <p className="text-xs font-mono font-semibold text-ink-soft uppercase mb-1">
            💡 Pembahasan
          </p>
          <p className="text-sm text-ink leading-relaxed">
            {pembahasanText || q.explanation}
          </p>
        </div>
      )}

      {showResult && (
        <p
          className={`mt-3 text-xs font-mono font-semibold ${
            isCorrect ? "text-pass" : isWrong ? "text-seal" : "text-ink-faint"
          }`}
        >
          {isCorrect && "✓ Benar"}
          {isWrong && "✕ Salah — jawaban benar: " + q.answer}
          {selected === null && "— Tidak dijawab — jawaban benar: " + q.answer}
        </p>
      )}
    </div>
  );
}

function RenderWithUnderline({
  text,
  underline,
}: {
  text: string;
  underline: string;
}) {
  const idx = text.indexOf(underline);
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <span className="underline underline-offset-4 font-medium">
        {underline}
      </span>
      {text.slice(idx + underline.length)}
    </>
  );
}
