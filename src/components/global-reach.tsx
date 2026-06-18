// Global Reach — Why FinEdge fold 5
// Dotted world map (left) + three stacked metric cards (right)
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
const ROWS = 26;
const DOT = 4.5; // px diameter — larger for crisp visibility
const GAP = 10;  // px between dot centers

function inLand(c: number, r: number): boolean {
  // North America
  if (c >= 3 && c <= 17 && r >= 4 && r <= 11) {
    if (r <= 6 && c >= 4 && c <= 16) return true;
    if (r <= 9 && c >= 5 && c <= 15) return true;
    if (r <= 11 && c >= 7 && c <= 12) return true;
  }
  // Central America
  if (c >= 11 && c <= 14 && r >= 12 && r <= 14) return true;
  // South America
  if (c >= 14 && c <= 20 && r >= 14 && r <= 22) {
    if (r <= 17 && c >= 14 && c <= 19) return true;
    if (r <= 20 && c >= 15 && c <= 18) return true;
    if (r <= 22 && c >= 16 && c <= 17) return true;
  }
  // Europe
  if (c >= 27 && c <= 34 && r >= 5 && r <= 10) {
    if (r <= 7 && c >= 28 && c <= 33) return true;
    if (r <= 10 && c >= 27 && c <= 32) return true;
  }
  // Africa
  if (c >= 28 && c <= 36 && r >= 10 && r <= 20) {
    if (r <= 13 && c >= 28 && c <= 35) return true;
    if (r <= 17 && c >= 29 && c <= 34) return true;
    if (r <= 20 && c >= 30 && c <= 33) return true;
  }
  // Middle East / West Asia bridge
  if (c >= 34 && c <= 38 && r >= 8 && r <= 12) return true;
  // Asia (large)
  if (c >= 36 && c <= 52 && r >= 4 && r <= 13) {
    if (r <= 8 && c >= 37 && c <= 51) return true;
    if (r <= 11 && c >= 38 && c <= 50) return true;
    if (r <= 13 && c >= 42 && c <= 48) return true;
  }
  // Southeast Asia / Indonesia
  if (c >= 46 && c <= 53 && r >= 13 && r <= 16) return true;
  // Australia
  if (c >= 50 && c <= 56 && r >= 17 && r <= 21) {
    if (r <= 20 && c >= 50 && c <= 56) return true;
    if (r === 21 && c >= 51 && c <= 54) return true;
  }
  return false;
}

// Dense India footprint — drawn solid mint
function inIndia(c: number, r: number): boolean {
  // India occupies roughly c 39-44, r 10-15 in our grid
  if (c >= 39 && c <= 44 && r >= 10 && r <= 15) {
    if (r === 10 && c >= 40 && c <= 43) return true;
    if (r === 11 && c >= 39 && c <= 44) return true;
    if (r === 12 && c >= 39 && c <= 43) return true;
    if (r === 13 && c >= 40 && c <= 42) return true;
    if (r === 14 && c >= 40 && c <= 42) return true;
    if (r === 15 && c >= 41 && c <= 41) return true;
  }
  return false;
}

// Location glow spots (India, US west coast, Europe, SE Asia)
function glowSpot(c: number, r: number): { intensity: number; color: string } | null {
  const spots = [
    { cx: 41.5, cy: 12.5, r: 2.8, intensity: 0.35, color: "#16A06A" }, // India
    { cx: 9, cy: 8, r: 2.2, intensity: 0.18, color: "#16A06A" },      // US west
    { cx: 30, cy: 7, r: 2.0, intensity: 0.15, color: "#16A06A" },    // Europe
    { cx: 49, cy: 14, r: 1.8, intensity: 0.15, color: "#16A06A" },   // SE Asia
  ];
  for (const s of spots) {
    const dx = c - s.cx;
    const dy = r - s.cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist <= s.r) {
      return { intensity: s.intensity * (1 - dist / s.r), color: s.color };
    }
  }
  return null;
}

function DottedWorldMap() {
  const width = COLS * GAP;
  const height = ROWS * GAP;

  const dots: React.ReactElement[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const india = inIndia(c, r);
      const land = inLand(c, r);
      if (!india && !land) continue;
      const cx = c * GAP + GAP / 2;
      const cy = r * GAP + GAP / 2;
      const g = glowSpot(c, r);
      dots.push(
        <circle
          key={`${c}-${r}`}
          cx={cx}
          cy={cy}
          r={DOT / 2}
          fill={india ? "#0E7C53" : "#16A06A"}
          opacity={india ? 1 : g ? Math.min(0.85, 0.5 + g.intensity) : 0.5}
        />
      );
    }
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="block h-auto w-full"
      role="img"
      aria-label="World map highlighting India"
    >
      {dots}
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
      className={`absolute flex items-center gap-3 rounded-2xl border border-black/[0.05] bg-white px-4 py-2.5 shadow-[0_18px_40px_-22px_rgba(20,60,40,0.45)] backdrop-blur-sm ${className}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#16A06A]/25 bg-[#ECFBF3] text-[#0E7C53]">
        {icon}
      </span>
      <div className="leading-tight">
        <div className="text-base font-bold tracking-tight text-[#0E7C53]">{value}</div>
        <div className="text-[11px] font-medium text-foreground/70">{label}</div>
      </div>
    </div>
  );
}

function ReachMap() {
  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      {/* Soft halo behind map */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 50%, rgba(22,160,106,0.10), transparent 70%)",
        }}
      />
      {/* Dashed circular wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 inset-y-2 -z-10 rounded-full border border-dashed border-[#16A06A]/25"
      />

      <DottedWorldMap />

      {/* Floating tags */}
      <FloatingTag
        icon={<UsersIcon className="h-4 w-4" />}
        value="22,000+"
        label="Investors"
        className="left-[4%] top-[16%]"
      />
      <FloatingTag
        icon={<PinIcon className="h-4 w-4" />}
        value="1,800+"
        label="Cities"
        className="left-[54%] top-[28%]"
      />
      <FloatingTag
        icon={<GlobeIcon className="h-4 w-4" />}
        value="90+"
        label="Countries"
        className="left-[4%] bottom-[12%]"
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
  accent: string;
  iconBg: string;
  iconFg: string;
  valueColor: string;
  borderColor: string;
};

const METRICS: Metric[] = [
  {
    eyebrow: "CLIENTS TRUST US",
    value: "22,000+",
    description: "Investors guided across life stages and goals.",
    icon: <UsersIcon className="h-7 w-7" />,
    accent: "#0E7C53",
    iconBg: "bg-[#ECFBF3]",
    iconFg: "text-[#0E7C53]",
    valueColor: "text-[#0E7C53]",
    borderColor: "border-l-[#0E7C53]",
  },
  {
    eyebrow: "CITIES REACHED",
    value: "1,800+",
    description: "Indian cities where our clients invest with confidence.",
    icon: <BuildingIcon className="h-7 w-7" />,
    accent: "#2563EB",
    iconBg: "bg-[#EEF3FF]",
    iconFg: "text-[#2563EB]",
    valueColor: "text-[#1E47B5]",
    borderColor: "border-l-[#2563EB]",
  },
  {
    eyebrow: "COUNTRIES SERVED",
    value: "90+",
    description: "Global presence supporting NRIs around the world.",
    icon: <GlobeIcon className="h-7 w-7" />,
    accent: "#B97A12",
    iconBg: "bg-[#FBF1E0]",
    iconFg: "text-[#B97A12]",
    valueColor: "text-[#9A6610]",
    borderColor: "border-l-[#B97A12]",
  },
];

function MetricCard({ m, i }: { m: Metric; i: number }) {
  return (
    <article
      className={`flex items-center gap-5 rounded-2xl bg-white p-5 shadow-[0_8px_32px_-16px_rgba(20,60,40,0.18)] border border-black/[0.04] border-l-4 ${m.borderColor} sm:p-6`}
      style={{ animation: `gr-card-in 700ms ${i * 110}ms cubic-bezier(0.22,1,0.36,1) both` }}
    >
      <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${m.iconBg} ${m.iconFg} ring-1 ring-inset ring-black/[0.06]`}>
        {m.icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-semibold tracking-[0.14em] text-foreground/55">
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
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.5rem]">
            Trusted By Investors{" "}
            <span className="text-[#0E7C53]">Across India And Around The World</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-foreground/65 sm:text-lg">
            A growing investor community across cities, countries, and life stages.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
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
