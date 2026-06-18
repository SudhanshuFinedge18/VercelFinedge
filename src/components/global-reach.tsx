/**
 * GlobalReachSection
 * Dotted world map with India accented, floating stat cards (Investors / Cities / Countries),
 * and a circular trust badge — "Built on Trust. Driven by Purpose."
 */
import { Users, MapPin, Globe2, ShieldCheck } from "lucide-react";

/* ---------- Dotted world map ---------- */

/**
 * Continent dot clusters approximated as rectangular grids.
 * Coords are tuned for a 760x440 viewBox.
 */
type Block = { x: number; y: number; cols: number; rows: number; stepX?: number; stepY?: number };

const STEP = 7;

const CONTINENTS: Block[] = [
  // North America
  { x: 40,  y: 70,  cols: 22, rows: 14 },
  // Central America
  { x: 95,  y: 175, cols: 8,  rows: 5 },
  // South America
  { x: 150, y: 220, cols: 14, rows: 18 },
  // Europe
  { x: 320, y: 90,  cols: 12, rows: 9 },
  // Africa
  { x: 340, y: 170, cols: 14, rows: 18 },
  // Middle East
  { x: 410, y: 145, cols: 7,  rows: 7 },
  // Asia (excluding India)
  { x: 445, y: 70,  cols: 24, rows: 12 },
  // South-East Asia
  { x: 540, y: 180, cols: 11, rows: 8 },
  // Australia
  { x: 600, y: 240, cols: 14, rows: 9 },
];

// India accented cluster (denser + greener)
const INDIA: Block = { x: 450, y: 155, cols: 9, rows: 14 };

// Glow markers (lat-long approximations on our map)
const MARKERS: { x: number; y: number; delay: number; r?: number }[] = [
  { x: 475, y: 200, delay: 0,   r: 14 }, // India centre
  { x: 95,  y: 95,  delay: 0.8, r: 10 }, // North America
  { x: 175, y: 260, delay: 1.4, r: 9 },  // South America
  { x: 555, y: 215, delay: 0.4, r: 10 }, // SE Asia
  { x: 360, y: 215, delay: 1.0, r: 9 },  // Africa
  { x: 645, y: 265, delay: 1.6, r: 9 },  // Australia
  { x: 350, y: 110, delay: 0.6, r: 9 },  // Europe
];

function dotsFor(block: Block) {
  const out: { cx: number; cy: number }[] = [];
  const sx = block.stepX ?? STEP;
  const sy = block.stepY ?? STEP;
  for (let r = 0; r < block.rows; r++) {
    for (let c = 0; c < block.cols; c++) {
      // soften rectangle edges with a simple corner mask so continents don't look like bricks
      const edgeC = Math.min(c, block.cols - 1 - c);
      const edgeR = Math.min(r, block.rows - 1 - r);
      const edgeScore = edgeC + edgeR;
      // probabilistic edge removal
      const seed = (block.x * 13 + block.y * 7 + r * 31 + c * 17) % 100;
      if (edgeScore <= 1 && seed < 55) continue;
      if (edgeScore === 0 && seed < 85) continue;
      out.push({ cx: block.x + c * sx, cy: block.y + r * sy });
    }
  }
  return out;
}

function WorldMap() {
  const baseDots = CONTINENTS.flatMap(dotsFor);
  const indiaDots = dotsFor(INDIA);

  return (
    <svg
      viewBox="0 0 760 440"
      className="h-auto w-full"
      aria-hidden
      role="img"
    >
      <defs>
        <radialGradient id="reach-soft-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="color-mix(in oklab, var(--aura-mint) 55%, transparent)" />
          <stop offset="65%" stopColor="color-mix(in oklab, var(--aura-mint) 18%, transparent)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <radialGradient id="reach-marker-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%"  stopColor="var(--pop-mint)" stopOpacity="0.85" />
          <stop offset="55%" stopColor="var(--pop-mint)" stopOpacity="0.30" />
          <stop offset="100%" stopColor="var(--pop-mint)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* soft circular halo behind the map */}
      <circle cx="400" cy="220" r="215" fill="url(#reach-soft-bg)" />
      <circle
        cx="400"
        cy="220"
        r="215"
        fill="none"
        stroke="color-mix(in oklab, var(--ink) 8%, transparent)"
        strokeDasharray="2 4"
        strokeWidth="1"
      />

      {/* base continent dots */}
      <g fill="color-mix(in oklab, var(--ink) 18%, transparent)">
        {baseDots.map((d, i) => (
          <circle key={`b-${i}`} cx={d.cx} cy={d.cy} r="1.55" />
        ))}
      </g>

      {/* India — accent dots */}
      <g fill="var(--pop-mint)">
        {indiaDots.map((d, i) => (
          <circle key={`in-${i}`} cx={d.cx} cy={d.cy} r="1.9" opacity="0.92" />
        ))}
      </g>

      {/* glow pulses at key cities */}
      <g>
        {MARKERS.map((m, i) => (
          <g
            key={i}
            style={{
              animation: `reach-pulse 3.4s ease-in-out ${m.delay}s infinite`,
              transformOrigin: `${m.x}px ${m.y}px`,
            }}
          >
            <circle cx={m.x} cy={m.y} r={m.r ?? 10} fill="url(#reach-marker-glow)" />
            <circle cx={m.x} cy={m.y} r="2.6" fill="var(--pop-mint)" />
          </g>
        ))}
      </g>

      <style>{`
        @keyframes reach-pulse {
          0%, 100% { opacity: 0.55; transform: scale(0.85); }
          50%      { opacity: 1;    transform: scale(1.15); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="reach-pulse"] { animation: none !important; }
        }
      `}</style>
    </svg>
  );
}

/* ---------- Floating stat card ---------- */

function StatChip({
  icon: Icon,
  value,
  label,
  className = "",
  delay = 0,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={`absolute flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white/95 px-4 py-3 backdrop-blur-sm ${className}`}
      style={{
        boxShadow: "0 18px 40px -22px rgba(10,30,25,0.22), 0 2px 6px -2px rgba(10,30,25,0.06)",
        animation: `reach-chip-in 700ms ${delay}ms cubic-bezier(0.22,1,0.36,1) both`,
      }}
    >
      <span
        className="flex h-9 w-9 flex-none items-center justify-center rounded-xl"
        style={{ background: "color-mix(in oklab, var(--pop-mint) 16%, transparent)" }}
      >
        <Icon className="h-4.5 w-4.5" />
      </span>
      <div className="leading-tight">
        <div className="text-base font-semibold tabular-nums text-foreground sm:text-lg">{value}</div>
        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          {label}
        </div>
      </div>
    </div>
  );
}

/* ---------- Trust badge ---------- */

function TrustBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute flex h-36 w-36 flex-col items-center justify-center rounded-full border border-black/[0.06] bg-white/95 p-4 text-center backdrop-blur-sm sm:h-40 sm:w-40 ${className}`}
      style={{
        boxShadow: "0 24px 60px -28px rgba(10,30,25,0.22), 0 2px 8px -2px rgba(10,30,25,0.06)",
        animation: "reach-chip-in 800ms 500ms cubic-bezier(0.22,1,0.36,1) both",
      }}
    >
      <span
        className="mb-2 flex h-9 w-9 items-center justify-center rounded-full"
        style={{ background: "color-mix(in oklab, var(--pop-mint) 14%, transparent)" }}
      >
        <ShieldCheck className="h-5 w-5" style={{ color: "var(--pop-mint)" }} />
      </span>
      <p className="text-[12px] font-semibold leading-snug text-foreground sm:text-[13px]">
        Built on Trust.<br />Driven by Purpose.
      </p>
    </div>
  );
}

/* ---------- Section ---------- */

export function GlobalReachSection() {
  return (
    <section
      className="relative flex items-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 30%, color-mix(in oklab, var(--aura-mint) 22%, transparent), transparent 70%), linear-gradient(to bottom, #FAFBFC, #F3F6F4)",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2.25rem]">
            Trusted By Investors{" "}
            <span className="text-[#2F6B56]">Across India And Around The World</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            A growing community of investors choosing FinEdge for clarity, structure and long-term outcomes.
          </p>
        </div>

        {/* Map stage with floating chips & trust badge */}
        <div className="relative mx-auto mt-10 w-full max-w-5xl">
          <WorldMap />

          {/* Floating stat chips — positioned in % so they track the map */}
          <StatChip
            icon={Users}
            value="22,000+"
            label="Investors"
            className="left-[2%] top-[8%] sm:left-[6%] sm:top-[6%]"
            delay={120}
          />
          <StatChip
            icon={MapPin}
            value="1,800+"
            label="Cities"
            className="left-[44%] top-[18%] sm:left-[46%] sm:top-[16%]"
            delay={260}
          />
          <StatChip
            icon={Globe2}
            value="90+"
            label="Countries"
            className="left-[4%] top-[64%] sm:left-[10%] sm:top-[68%]"
            delay={400}
          />

          {/* Trust badge — right side circle */}
          <TrustBadge className="right-[2%] top-[34%] sm:right-[4%] sm:top-[32%]" />
        </div>
      </div>

      <style>{`
        @keyframes reach-chip-in {
          0%   { opacity: 0; transform: translateY(10px) scale(0.96); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="reach-chip-in"] { animation: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>
    </section>
  );
}
