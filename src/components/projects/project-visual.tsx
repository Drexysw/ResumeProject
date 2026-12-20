import type { ProjectVisual as Kind } from "@/content/types";

/**
 * Abstract artwork for each project. These are illustrations of the idea,
 * not screenshots: they never pretend to show the real UI.
 */
export function ProjectVisual({ kind, tint }: { kind: Kind; tint: string }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ ["--tint" as string]: tint }}
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 20% 10%, color-mix(in srgb, var(--tint) 22%, transparent), transparent 60%), var(--bg-2)",
        }}
      />
      <div className="paper absolute inset-0 opacity-60" />
      {kind === "speech" && <Speech />}
      {kind === "layers" && <Layers />}
      {kind === "browser" && <Browser />}
    </div>
  );
}

function Speech() {
  const bars = Array.from({ length: 36 }, (_, i) => 0.25 + Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)) * 0.75);
  return (
    <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full">
      {/* waveform */}
      <g transform="translate(60 120)">
        {bars.map((b, i) => (
          <rect
            key={i}
            x={i * 9}
            y={-b * 50}
            width="4"
            height={b * 100}
            rx="2"
            fill="var(--tint)"
            opacity={0.35 + b * 0.6}
            className="origin-center animate-[wave_1.6s_ease-in-out_infinite] [transform-box:fill-box]"
            style={{ animationDelay: `${i * 45}ms` }}
          />
        ))}
      </g>
      {/* transcription arrow */}
      <path d="M390 120 h48" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="4 5" />
      <g transform="translate(446 98)">
        <rect width="140" height="44" rx="22" fill="var(--bg)" stroke="var(--tint)" strokeOpacity="0.7" />
        <text x="22" y="27" fontFamily="var(--font-jetbrains)" fontSize="14" fill="var(--fg)">
          next_word
        </text>
        <rect x="112" y="13" width="2" height="18" fill="var(--tint)" className="caret" />
      </g>
      {/* players + elimination timer */}
      <g transform="translate(60 250)">
        {[0, 1, 2, 3].map((p) => (
          <g key={p} transform={`translate(${p * 78} 0)`}>
            <circle
              cx="28"
              cy="40"
              r="26"
              fill="var(--bg)"
              stroke={p === 1 ? "var(--tint)" : "var(--line)"}
              strokeWidth="1.5"
              opacity={p === 3 ? 0.35 : 1}
            />
            <text
              x="28"
              y="45"
              textAnchor="middle"
              fontFamily="var(--font-jetbrains)"
              fontSize="13"
              fill={p === 3 ? "var(--faint)" : "var(--muted)"}
            >
              P{p + 1}
            </text>
            {p === 3 && <path d="M10 22 L46 58" stroke="var(--signal)" strokeWidth="1.5" />}
          </g>
        ))}
      </g>
      <g transform="translate(470 290)">
        <circle r="46" fill="none" stroke="var(--line)" strokeWidth="5" />
        <circle
          r="46"
          fill="none"
          stroke="var(--signal)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="289"
          strokeDashoffset="90"
          transform="rotate(-90)"
          className="animate-[countdown_6s_linear_infinite]"
        />
        <text y="6" textAnchor="middle" fontFamily="var(--font-jetbrains)" fontSize="16" fill="var(--fg)">
          0:07
        </text>
      </g>
    </svg>
  );
}

function Layers() {
  const layers = [
    { label: "Web · MVC", sub: "controllers · views" },
    { label: "Services", sub: "business logic" },
    { label: "Data · EF", sub: "repositories" },
    { label: "Database", sub: "SQL" },
  ];
  return (
    <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full">
      {layers.map((l, i) => {
        const y = 70 + i * 66;
        return (
          <g key={l.label} className="transition-transform duration-700 group-hover:[transform:translateX(var(--shift))]" style={{ ["--shift" as string]: `${(i - 1.5) * 10}px` }}>
            <path
              d={`M130 ${y} l150 -24 l150 24 l-150 24 Z`}
              fill="var(--bg)"
              stroke={i === 1 ? "var(--tint)" : "var(--line)"}
              strokeWidth="1.5"
            />
            <text
              x="280"
              y={y + 4}
              textAnchor="middle"
              fontFamily="var(--font-jetbrains)"
              fontSize="13"
              fill={i === 1 ? "var(--fg)" : "var(--muted)"}
            >
              {l.label}
            </text>
            <text x="450" y={y + 4} fontFamily="var(--font-jetbrains)" fontSize="11" fill="var(--faint)">
              {l.sub}
            </text>
          </g>
        );
      })}
      {/* auth roles */}
      <g transform="translate(40 60)" fontFamily="var(--font-jetbrains)" fontSize="11">
        <rect width="78" height="24" rx="12" fill="none" stroke="var(--tint)" />
        <text x="39" y="16" textAnchor="middle" fill="var(--tint)">admin</text>
        <rect y="34" width="78" height="24" rx="12" fill="none" stroke="var(--line)" />
        <text x="39" y="50" textAnchor="middle" fill="var(--muted)">user</text>
      </g>
      {/* tests */}
      <g transform="translate(40 300)" fontFamily="var(--font-jetbrains)" fontSize="11">
        <text fill="var(--faint)">xunit</text>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${i * 18} 12)`}>
            <rect width="12" height="12" rx="3" fill="color-mix(in srgb, var(--tint) 25%, transparent)" stroke="var(--tint)" strokeOpacity="0.6" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function Browser() {
  return (
    <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full">
      {/* v1 window */}
      <g transform="translate(70 60)" opacity="0.6">
        <rect width="300" height="210" rx="12" fill="var(--bg)" stroke="var(--line)" />
        <path d="M0 30 h300" stroke="var(--line)" />
        <text x="16" y="20" fontFamily="var(--font-jetbrains)" fontSize="10" fill="var(--faint)">
          v1 · index.html
        </text>
        <rect x="20" y="52" width="150" height="16" rx="3" fill="var(--line)" />
        <rect x="20" y="78" width="220" height="8" rx="3" fill="var(--line)" opacity="0.6" />
        <rect x="20" y="94" width="190" height="8" rx="3" fill="var(--line)" opacity="0.6" />
        <rect x="20" y="124" width="80" height="60" rx="6" fill="none" stroke="var(--line)" />
        <rect x="110" y="124" width="80" height="60" rx="6" fill="none" stroke="var(--line)" />
        <rect x="200" y="124" width="80" height="60" rx="6" fill="none" stroke="var(--line)" />
      </g>
      {/* v2 window */}
      <g transform="translate(250 130)">
        <rect width="330" height="220" rx="12" fill="var(--bg)" stroke="var(--tint)" strokeOpacity="0.7" />
        <path d="M0 30 h330" stroke="var(--line)" />
        <circle cx="16" cy="15" r="3.5" fill="var(--line)" />
        <circle cx="28" cy="15" r="3.5" fill="var(--line)" />
        <circle cx="40" cy="15" r="3.5" fill="var(--line)" />
        <text x="58" y="19" fontFamily="var(--font-jetbrains)" fontSize="10" fill="var(--muted)">
          v2 · next.js
        </text>
        <text x="20" y="74" fontFamily="var(--font-space-grotesk)" fontSize="26" fill="var(--fg)" letterSpacing="-1">
          I build the
        </text>
        <text x="20" y="102" fontFamily="var(--font-space-grotesk)" fontSize="26" fill="var(--tint)" letterSpacing="-1">
          systems…
        </text>
        {/* tiny graph */}
        <g stroke="var(--line)" fill="none">
          <path d="M200 140 C240 140 240 110 280 110" />
          <path d="M200 140 C240 140 240 170 280 170" />
          <path d="M160 160 C180 160 180 140 200 140" />
        </g>
        {[
          [160, 160],
          [200, 140],
          [280, 110],
          [280, 170],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4.5" fill="var(--bg-2)" stroke={i === 1 ? "var(--tint)" : "var(--muted)"} />
        ))}
        <circle r="2.5" fill="var(--signal)">
          <animateMotion dur="2.4s" repeatCount="indefinite" path="M160 160 C180 160 180 140 200 140 C240 140 240 110 280 110" />
        </circle>
        <rect x="20" y="176" width="86" height="24" rx="12" fill="var(--tint)" opacity="0.9" />
        <rect x="114" y="176" width="70" height="24" rx="12" fill="none" stroke="var(--line)" />
      </g>
    </svg>
  );
}
