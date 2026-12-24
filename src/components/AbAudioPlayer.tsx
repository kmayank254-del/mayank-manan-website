"use client";

import { useEffect, useRef, useState } from "react";

export function AbAudioPlayer({
  trackTitle,
  beforeUrl,
  afterUrl,
}: {
  trackTitle: string;
  beforeUrl: string;
  afterUrl: string;
}) {
  const beforeRef = useRef<HTMLAudioElement | null>(null);
  const afterRef = useRef<HTMLAudioElement | null>(null);
  const [mode, setMode] = useState<"before" | "after">("after");
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const b = beforeRef.current;
    const a = afterRef.current;
    if (!b || !a) return;

    const onTime = () => {
      const active = mode === "before" ? b : a;
      if (active.duration > 0) {
        setProgress((active.currentTime / active.duration) * 100);
      }
    };
    const onEnded = () => {
      setPlaying(false);
      setProgress(0);
    };

    b.addEventListener("timeupdate", onTime);
    a.addEventListener("timeupdate", onTime);
    b.addEventListener("ended", onEnded);
    a.addEventListener("ended", onEnded);
    return () => {
      b.removeEventListener("timeupdate", onTime);
      a.removeEventListener("timeupdate", onTime);
      b.removeEventListener("ended", onEnded);
      a.removeEventListener("ended", onEnded);
    };
  }, [mode]);

  async function togglePlay() {
    const b = beforeRef.current;
    const a = afterRef.current;
    if (!b || !a) return;

    if (playing) {
      b.pause();
      a.pause();
      setPlaying(false);
      return;
    }

    const active = mode === "before" ? b : a;
    const inactive = mode === "before" ? a : b;
    inactive.pause();
    try {
      await active.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }

  async function switchMode(next: "before" | "after") {
    if (next === mode) return;
    const b = beforeRef.current;
    const a = afterRef.current;
    if (!b || !a) {
      setMode(next);
      return;
    }

    const prevEl = mode === "before" ? b : a;
    const nextEl = next === "before" ? b : a;
    const t = prevEl.currentTime || 0;
    prevEl.pause();
    try {
      nextEl.currentTime = t;
    } catch {
      // Ignore if metadata not loaded yet
    }
    setMode(next);
    if (playing) {
      try {
        await nextEl.play();
      } catch {
        setPlaying(false);
      }
    }
  }

  return (
    <div className="console-deck p-6 sm:p-8">
      <audio ref={beforeRef} src={beforeUrl} preload="metadata" />
      <audio ref={afterRef} src={afterUrl} preload="metadata" />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_12px_rgba(212,172,99,0.9)]"
          />
          <span className="text-[0.92rem] font-semibold text-gold-soft">Studio A/B Mastering Reference</span>
        </div>
        <span className="meta">{trackTitle || "Session comparison"}</span>
      </div>

      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause A/B audio comparison" : "Play A/B audio comparison"}
            className="btn btn-gold !h-13 !w-13 !p-0"
          >
            {playing ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 5.5v13l11-6.5-11-6.5Z" />
              </svg>
            )}
          </button>
          <div>
            <p className="display text-2xl text-ivory">
              {mode === "before" ? "A · Raw Demo / Unmixed" : "B · Final Mix & Master"}
            </p>
            <p className="meta">Toggle A/B while playing to hear the exact studio difference.</p>
          </div>
        </div>

        <div className="inline-flex rounded-full border border-ivory/14 bg-ink/80 p-1" role="group" aria-label="Select before or after mix">
          <button
            type="button"
            onClick={() => switchMode("before")}
            aria-pressed={mode === "before"}
            className={`min-h-10 cursor-pointer rounded-full px-4 py-2 text-[0.9rem] font-semibold transition-colors ${
              mode === "before" ? "bg-ivory text-ink" : "text-muted hover:text-ivory"
            }`}
          >
            A · Before (Raw)
          </button>
          <button
            type="button"
            onClick={() => switchMode("after")}
            aria-pressed={mode === "after"}
            className={`min-h-10 cursor-pointer rounded-full px-4 py-2 text-[0.9rem] font-semibold transition-colors ${
              mode === "after" ? "bg-gold text-ink" : "text-muted hover:text-gold-soft"
            }`}
          >
            B · After (Mastered)
          </button>
        </div>
      </div>

      <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-ivory/10" aria-hidden="true">
        <div
          className="h-full rounded-full bg-gold transition-[width] duration-150"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </div>
  );
}
