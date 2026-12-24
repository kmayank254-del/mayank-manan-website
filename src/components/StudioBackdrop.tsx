/**
 * Architectural Mastering Room Backdrop
 * Combines warm tungsten studio lamp pools, walnut acoustic-slat wall ribs
 * (radially masked so they never form a wireframe grid), and precision
 * concentric master-lacquer vinyl grooves catching burnished brass light.
 */
export function StudioBackdrop() {
  const grooveRadii = [150, 210, 270, 330, 395, 465, 540, 620];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden select-none"
    >
      {/* 1. Warm walnut & tungsten control-room light pools */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(980px 580px at 14% 6%, rgb(176 118 48 / 0.19), transparent 64%)",
            "radial-gradient(860px 620px at 86% 16%, rgb(212 172 99 / 0.17), transparent 66%)",
            "radial-gradient(1100px 680px at 50% 54%, rgb(120 74 30 / 0.14), transparent 70%)",
            "radial-gradient(900px 520px at 82% 88%, rgb(196 146 72 / 0.13), transparent 66%)",
            "linear-gradient(180deg, #120e0a 0%, #0c0a08 48%, #130f0b 100%)",
          ].join(", "),
        }}
      />

      {/* 2. Acoustic timber diffuser slats — visible only inside upper studio lamp falloff */}
      <div
        className="absolute inset-x-0 top-0 h-[760px] opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgb(212 172 99 / 0.055) 0px, rgb(212 172 99 / 0.055) 1px, transparent 1px, transparent 38px)",
          maskImage:
            "radial-gradient(75% 65% at 52% 14%, black 0%, rgb(0 0 0 / 0.45) 48%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(75% 65% at 52% 14%, black 0%, rgb(0 0 0 / 0.45) 48%, transparent 82%)",
        }}
      />

      {/* 3. Master-lacquer concentric vinyl grooves & studio calibration arcs */}
      <svg
        viewBox="0 0 1440 960"
        fill="none"
        className="absolute -top-24 right-[-18%] h-[920px] w-[1240px] opacity-75 md:right-[-6%]"
      >
        <defs>
          <linearGradient id="studio-brass-arc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ECD6A3" stopOpacity="0.34" />
            <stop offset="38%" stopColor="#D4AC63" stopOpacity="0.16" />
            <stop offset="75%" stopColor="#8C6229" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0C0A08" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="studio-spindle-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D4AC63" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#9A6B2E" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#0C0A08" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="980" cy="370" r="460" fill="url(#studio-spindle-glow)" />

        {grooveRadii.map((r, i) => (
          <circle
            key={r}
            cx="980"
            cy="370"
            r={r}
            stroke="url(#studio-brass-arc)"
            strokeWidth={i % 2 === 0 ? "1.15" : "0.75"}
            strokeDasharray={i === 3 || i === 6 ? "8 10" : undefined}
          />
        ))}

        {/* Subtle analog azimuth crosshair lines */}
        <line
          x1="460"
          y1="370"
          x2="1420"
          y2="370"
          stroke="url(#studio-brass-arc)"
          strokeWidth="0.8"
          strokeDasharray="3 9"
        />
        <line
          x1="980"
          y1="0"
          x2="980"
          y2="820"
          stroke="url(#studio-brass-arc)"
          strokeWidth="0.8"
          strokeDasharray="3 9"
        />
      </svg>

      {/* 4. Lower-left warm acoustic resonance ring */}
      <svg
        viewBox="0 0 800 800"
        fill="none"
        className="absolute -bottom-56 -left-48 h-[680px] w-[680px] opacity-50"
      >
        <defs>
          <linearGradient id="studio-lower-brass" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D4AC63" stopOpacity="0.26" />
            <stop offset="60%" stopColor="#7C5220" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0C0A08" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[180, 260, 345, 435].map((r) => (
          <circle key={r} cx="360" cy="440" r={r} stroke="url(#studio-lower-brass)" strokeWidth="1" />
        ))}
      </svg>
    </div>
  );
}
