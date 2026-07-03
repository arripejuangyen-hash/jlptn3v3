"use client";

import { useEffect, useRef, useState } from "react";

interface AudioPlayerProps {
  src?: string; // path file audio. Jika kosong, tampilkan placeholder "audio belum tersedia"
  allowReplay: boolean; // true di Practice Mode, false di Exam Mode (sekali putar)
  onPlaybackStart?: () => void;
}

export default function AudioPlayer({
  src,
  allowReplay,
  onPlaybackStart,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false);
  const [progress, setProgress] = useState(0); // 0-100
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  if (!src) {
    return (
      <div className="flex items-center gap-3 border border-dashed border-ink-faint bg-paper-dim px-4 py-3 text-sm text-ink-faint">
        <span>🔇</span>
        <span>Audio belum tersedia untuk soal ini.</span>
      </div>
    );
  }

  const canPlay = allowReplay || !hasPlayedOnce;

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio || !canPlay) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
      setHasPlayedOnce(true);
      onPlaybackStart?.();
    }
  }

  return (
    <div className="border border-ink p-3 flex items-center gap-3">
      <audio ref={audioRef} src={src} preload="metadata" />
      <button
        onClick={togglePlay}
        disabled={!canPlay}
        className={`shrink-0 w-9 h-9 flex items-center justify-center border ${
          canPlay
            ? "border-ink hover:bg-ink hover:text-paper"
            : "border-rule text-ink-faint cursor-not-allowed"
        } transition-colors`}
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? "❚❚" : "▶"}
      </button>

      <div className="flex-1">
        <div className="h-1.5 bg-paper-dim overflow-hidden">
          <div
            className="h-full bg-seal transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-[11px] font-mono text-ink-faint mt-1">
          {!allowReplay && hasPlayedOnce
            ? "Sudah diputar — Exam Mode hanya sekali dengar"
            : duration > 0
            ? `${Math.round(duration)}s`
            : "Audio percakapan"}
        </p>
      </div>
    </div>
  );
}
