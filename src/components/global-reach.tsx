// Global Reach — Why FinEdge fold 5
// Dotted world map (left, India centered & highlighted) + three stacked metric cards (right)
import * as React from "react";

function UsersIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="9" cy="9" r="3.2" />
      <circle cx="16.5" cy="10.5" r="2.3" />
      <path d="M3 18.5c.6-2.6 3-4.2 6-4.2s5.4 1.6 6 4.2" />
      <path d="M15 18.5c.4-1.8 2-3 4-3 .9 0 1.7.2 2.4.6" />
    </svg>
  );
}

function PinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.6" />
    </svg>
  );
}

function BuildingIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 21V7l6-3 6 3v14" />
      <path d="M5 21h14" />
      <path d="M9 10h.01M13 10h.01M9 14h.01M13 14h.01M9 18h.01M13 18h.01" />
    </svg>
  );
}

function GlobeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.8 3 4.2 6 4.2 9s-1.4 6-4.2 9c-2.8-3-4.2-6-4.2-9s1.4-6 4.2-9z" />
    </svg>
  );
}

/* ---------- Dotted map ---------- */

const COLS = 60;
const ROWS = 30;
const GAP = 10;
const DOT = 2.4; // radius

// Continent silhouettes – simplified rectangular blobs that read as a world map.
function inLand(c: number, r: number): boolean {
  // North America
  if (c >= 2 && c <= 14 && r >= 5 && r <= 12) {
    if (r <= 7 && c >= 3 && c <= 13) return true;
    if (r <= 10 && c >= 3 && c <= 12) return true;
    if (r <= 12 && c >= 6 && c <= 10) return true;
  }
  // Central America
  if (c >= 9 && c <= 12 && r >= 13 && r <= 15) return true;
  // South America
  if (c >= 12 && c <= 18 && r >= 15 && r <= 24) {
    if (r <= 18 && c >= 12 && c <= 17) return true;
    if (r <= 21 && c >= 13 && c <= 16) return true;
    if (r <= 24 && c >= 14 && c <= 15) return true;
  }
  // Europe
  if (c >= 25 && c <= 32 && r >= 6 && r <= 11) {
    if (r <= 8 && c >= 26 && c <= 31) return true;
    if (r <= 11 && c >= 25 && c <= 30) return true;
  }
  // Africa
  if (c >= 27 && c <= 34 && r >= 11 && r <= 22) {
    if (r <= 14 && c >= 27 && c <= 33) return true;
    if (r <= 18 && c >= 28 && c <= 32) return true;
    if (r <= 22 && c >= 29 && c <= 31) return true;
  }
  // Middle East
  if (c >= 32 && c <= 36 && r >= 9 && r <= 13) return true;
  // Asia (north Russia belt)
  if (c >= 30 && c <= 52 && r >= 5 && r <= 9) return true;
  // East / South-East Asia bulk
  if (c >= 36 && c <= 50 && r >= 9 && r <= 14) {
    if (c >= 36 && c <= 49) return true;
  }
  // Indonesia / SE Asia archipelago
  if (c >= 44 && c <= 52 && r >= 14 && r <= 17) {
    if ((c + r) % 2 === 0) return true;
  }
  // Australia
  if (c >= 47 && c <= 54 && r >= 19 && r <= 23) {
    if (r <= 22) return true;
    if (r === 23 && c >= 48 && c <= 52) return true;
  }
  return false;
}

// Centered India — recognisable silhouette
function inIndia(c: number, r: number): boolean {
  // India centered roughly at c=30, r=14
  const map: Array<[number, number, number]> = [
    // [row, cMin, cMax]
    [11, 28, 32],
    [12, 27, 33],
    [13, 27, 33],
    [14, 28, 32],
    [15, 29, 32],
    [16, 29, 31],
    [17, 30, 31],
    [18, 30, 30],
  ];
  for (const [rr, a, b] of map) {
    if (r === rr && c >= a && c <= b) return true;
  }
  return false;
}

function DottedWorldMap() {
  const width = COLS * GAP;
  const height = ROWS * GAP;

  const landDots: React.ReactElement[] = [];
  const indiaDots: React.ReactElement[] = [];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const india = inIndia(c, r);
      const land = !india && inLand(c, r);
      if (!india && !land) continue;
      const cx = c * GAP + GAP / 2;
      const cy = r * GAP + GAP / 2;
      const el = (
        <circle
          key={`${c}-${r}`}
          cx={cx}
          cy={cy}
          r={DOT}
          fill={india ? "#0E7C53" : "#2DB87A"}
          opacity={india ? 1 : 0.55}
        />
      );
      if (india) indiaDots.push(el);
      else landDots.push(el);
    }
  }

  // Glow spots at India, US west, Europe, SE Asia
  const glows = [
    { cx: 30, cy: 15 },
    { cx: 6, cy: 8 },
    { cx: 28, cy: 8 },
    { cx: 46, cy: 16 },
  ];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="block h-auto w-full"
      role="img"
      aria-label="World map highlighting India"
    >
      <defs>
        <radialGradient id="gr-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#16A06A" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#16A06A" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#16A06A" stopOpacity="0" />
        </radialGradient>
      </defs>
      {glows.map((g, i) => (
        <circle
          key={`glow-${i}`}
          cx={g.cx * GAP}
          cy={g.cy * GAP}
          r={32}
          fill="url(#gr-glow)"
        />
      ))}
      {landDots}
      {indiaDots}
    </svg>
  );
}

function FloatingTag({
  icon,
  value,
  label,
  className = "",
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`absolute flex items-center gap-2.5 rounded-xl border border-black/[0.05] bg-white px-3.5 py-2 shadow-[0_14px_36px_-18px_rgba(20,60,40,0.45)] ${className}`}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[#0E7C53]">
        {icon}
      </span>
      <div className="leading-tight">
        <div className="text-sm font-bold tracking-tight text-[#0E7C53]">{value}</div>
        <div className="text-[11px] font-medium text-foreground/70">{label}</div>
      </div>
    </div>
  );
}

function ReachMap() {
  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      {/* Dashed circular wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-4 inset-y-2 -z-10 rounded-full border border-dashed border-[#16A06A]/25"
      />

      <DottedWorldMap />

      {/* Floating tags */}
      <FloatingTag
        icon={<UsersIcon className="h-4 w-4" />}
        value="22,000+"
        label="Investors"
        className="left-[8%] top-[18%]"
      />
      <FloatingTag
        icon={<PinIcon className="h-4 w-4" />}
        value="1,800+"
        label="Cities"
        className="left-[55%] top-[34%]"
      />
      <FloatingTag
        icon={<GlobeIcon className="h-4 w-4" />}
        value="90+"
        label="Countries"
        className="left-[8%] bottom-[10%]"
      />
    </div>
  );
}

/* ---------- Metric cards ---------- */

type Metric = {
  eyebrow: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
  iconFg: string;
  valueColor: string;
  cardBg: string;
  ring: string;
};

const METRICS: Metric[] = [
  {
    eyebrow: "CLIENTS TRUST US",
    value: "22,000+",
    description: "Investors guided across life stages and goals.",
    icon: <UsersIcon className="h-7 w-7" />,
    iconBg: "bg-[#ECFBF3]",
    iconFg: "text-[#0E7C53]",
    valueColor: "text-[#0E7C53]",
    cardBg: "bg-gradient-to-br from-[#F4FBF7] to-white",
    ring: "ring-[#0E7C53]/15",
  },
  {
    eyebrow: "CITIES REACHED",
    value: "1,800+",
    description: "Indian cities where our clients invest with confidence.",
    icon: <BuildingIcon className="h-7 w-7" />,
    iconBg: "bg-[#EEF3FF]",
    iconFg: "text-[#2563EB]",
    valueColor: "text-[#1E47B5]",
    cardBg: "bg-gradient-to-br from-[#F3F6FE] to-white",
    ring: "ring-[#2563EB]/15",
  },
  {
    eyebrow: "COUNTRIES SERVED",
    value: "90+",
    description: "Global presence supporting NRIs around the world.",
    icon: <GlobeIcon className="h-7 w-7" />,
    iconBg: "bg-[#FBF1E0]",
    iconFg: "text-[#B97A12]",
    valueColor: "text-[#9A6610]",
    cardBg: "bg-gradient-to-br from-[#FCF6EA] to-white",
    ring: "ring-[#B97A12]/15",
  },
];

function MetricCard({ m, i }: { m: Metric; i: number }) {
  return (
    <article
      className={`flex items-center gap-5 rounded-2xl ${m.cardBg} p-5 shadow-[0_10px_32px_-18px_rgba(20,60,40,0.22)] ring-1 ${m.ring} sm:p-6`}
      style={{ animation: `gr-card-in 700ms ${i * 110}ms cubic-bezier(0.22,1,0.36,1) both` }}
    >
      <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${m.iconBg} ${m.iconFg} shadow-[0_4px_14px_-6px_rgba(0,0,0,0.15)]`}>
        {m.icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-semibold tracking-[0.18em] text-foreground/55">
          {m.eyebrow}
        </div>
        <div className={`mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl ${m.valueColor}`}>
          {m.value}
        </div>
        <p className="mt-1.5 text-sm leading-snug text-foreground/70">{m.description}</p>
      </div>
    </article>
  );
}

export function GlobalReachSection() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
            Trusted By Investors{" "}
            <span className="text-[#0E7C53]">Across India And Around The World</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-foreground/65 sm:text-lg">
            A growing investor community across cities, countries, and life stages.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div className="order-2 lg:order-1">
            <ReachMap />
          </div>
          <div className="order-1 flex flex-col gap-5 lg:order-2 lg:gap-6">
            {METRICS.map((m, i) => (
              <MetricCard key={m.eyebrow} m={m} i={i} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes gr-card-in {
          0%   { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="gr-card-in"] { animation: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>
    </section>
  );
}

export default GlobalReachSection;
