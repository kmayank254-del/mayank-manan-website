/**
 * Dual-trace deterministic studio mastering waveform.
 * Fixed seed ensures identical SSR and client hydration.
 */
function buildWavePath(width: number, height: number, bars: number, scale: number) {
  const mid = height / 2;
  const step = width / bars;
  let seed = 21;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  let d = `M0 ${mid}`;
  for (let i = 0; i < bars; i++) {
    const t = i / bars;
    const envelope = 0.18 + 0.82 * Math.sin(Math.PI * t) ** 1.45;
    const amp = (0.22 + rand() * 0.78) * envelope * (mid - 6) * scale;
    const x = i * step;
    d += ` L${(x + step * 0.25).toFixed(1)} ${(mid - amp).toFixed(1)}`;
    d += ` L${(x + step * 0.75).toFixed(1)} ${(mid + amp).toFixed(1)}`;
  }
  d += ` L${width} ${mid}`;
  return d;
}

export function Waveform({ className = "" }: { className?: string }) {
  const width = 1200;
  const height = 132;
  const mainPath = buildWavePath(width, height, 132, 1);
  const ghostPath = buildWavePath(width, height, 132, 0.52);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="mm-wave-gold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--color-gold)" stopOpacity="0.2" />
          <stop offset="22%" stopColor="var(--color-gold)" stopOpacity="0.95" />
          <stop offset="50%" stopColor="var(--color-gold-soft)" stopOpacity="1" />
          <stop offset="78%" stopColor="var(--color-gold)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <line
        x1="0"
        y1={height / 2}
        x2={width}
        y2={height / 2}
        stroke="var(--color-line)"
        strokeWidth="1"
        strokeDasharray="3 6"
      />
      <path
        d={ghostPath}
        fill="none"
        stroke="var(--color-gold)"
        strokeOpacity="0.24"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d={mainPath}
        fill="none"
        stroke="url(#mm-wave-gold)"
        strokeWidth="1.55"
        strokeLinejoin="round"
        className="wave-path"
        style={{ ["--wave-length" as string]: "9600" }}
      />
    </svg>
  );
}
