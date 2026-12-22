/**
 * Deterministic waveform drawn as a single gold line.
 * Generated from a fixed seed so server and client render identically.
 */
function buildWavePath(width: number, height: number, bars: number) {
  const mid = height / 2;
  const step = width / bars;
  let seed = 21;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  let d = `M0 ${mid}`;
  for (let i = 0; i < bars; i++) {
    // Envelope swells like a chorus arriving, then settles
    const t = i / bars;
    const envelope = 0.25 + 0.75 * Math.sin(Math.PI * t) ** 1.4;
    const amp = (0.25 + rand() * 0.75) * envelope * (mid - 4);
    const x = i * step;
    d += ` L${(x + step * 0.25).toFixed(1)} ${(mid - amp).toFixed(1)}`;
    d += ` L${(x + step * 0.75).toFixed(1)} ${(mid + amp).toFixed(1)}`;
  }
  d += ` L${width} ${mid}`;
  return d;
}

export function Waveform({ className = "" }: { className?: string }) {
  const width = 1200;
  const height = 140;
  const d = buildWavePath(width, height, 120);
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={d}
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="1.4"
        strokeLinejoin="round"
        className="wave-path"
        style={{ ["--wave-length" as string]: "9000" }}
      />
    </svg>
  );
}
