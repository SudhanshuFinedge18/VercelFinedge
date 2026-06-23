// Global Reach — Why FinEdge fold 5
// Dotted world map (left, India centered & highlighted) + three stacked metric cards (right)
import * as React from "react";
import globalReachMap from "@/assets/global-reach-map.png.asset.json";
import { useGlobalText } from "@/lib/global-variables";

function formatPlus(raw: string, fallback: string): string {
  const n = Number(raw.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(n)) return fallback;
  return `${n.toLocaleString("en-IN")}+`;
}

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

const COLS = 78;
const ROWS = 38;
const GAP = 8;
const DOT = 2.0;

function pip(px: number, py: number, poly: number[][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect =
      yi > py !== yj > py &&
      px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Hand-tuned continent polygons in grid coordinates (col, row)
const CONTINENTS: number[][][] = [
  // North America (Canada + USA mainland)
  [[6,5],[14,4],[20,5],[22,8],[20,11],[17,13],[14,15],[11,15],[8,13],[5,11],[4,8]],
  // Greenland
  [[24,3],[28,3],[29,6],[26,7],[24,6]],
  // Central America
  [[14,15],[17,15],[18,17],[16,18],[14,17]],
  // South America
  [[18,18],[22,18],[24,21],[23,26],[20,31],[18,29],[17,25],[17,20]],
  // Europe + UK + Scandinavia
  [[34,6],[40,5],[44,7],[43,10],[40,12],[36,12],[34,9]],
  // Africa
  [[36,13],[42,12],[44,16],[44,22],[40,27],[37,27],[35,23],[35,17]],
  // Middle East bridge
  [[42,12],[47,12],[48,15],[44,16],[42,14]],
  // Russia / North Asia belt
  [[44,5],[68,4],[70,7],[66,9],[58,9],[50,9],[45,8]],
  // Central / South Asia
  [[46,10],[56,10],[58,13],[55,16],[52,17],[49,15],[47,13]],
  // East Asia (China/Korea/Japan)
  [[56,9],[64,9],[66,12],[63,14],[60,15],[57,13]],
  // SE Asia + Indonesia
  [[58,16],[64,16],[66,18],[62,19],[58,18]],
  // Philippines
  [[63,15],[65,15],[66,17],[64,18],[63,17]],
  // Australia
  [[60,26],[68,25],[70,28],[68,31],[62,31],[59,29]],
  // New Zealand
  [[70,31],[72,31],[72,33],[70,33]],
];

const INDIA: number[][] = [
  [49,13],[52,12],[54,13],[55,15],[54,17],[52,19],[51,20],[50,18],[49,16],[48,14],
];

function inAnyContinent(c: number, r: number): boolean {
  for (const poly of CONTINENTS) if (pip(c, r, poly)) return true;
  return false;
}

function inIndia(c: number, r: number): boolean {
  return pip(c, r, INDIA);
}

function DottedWorldMap() {
  const width = COLS * GAP;
  const height = ROWS * GAP;

  const landDots: React.ReactElement[] = [];
  const indiaDots: React.ReactElement[] = [];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const india = inIndia(c, r);
      const land = !india && inAnyContinent(c, r);
      if (!india && !land) continue;
      const cx = c * GAP + GAP / 2;
      const cy = r * GAP + GAP / 2;
      const el = (
        <circle
          key={`${c}-${r}`}
          cx={cx}
          cy={cy}
          r={india ? DOT + 0.4 : DOT}
          fill={india ? "#0E7C53" : "#1F8A5C"}
          opacity={india ? 1 : 0.55}
        />
      );
      if (india) indiaDots.push(el);
      else landDots.push(el);
    }
  }

  const glows = [
    { c: 52, r: 16 },
    { c: 10, r: 9 },
    { c: 38, r: 8 },
    { c: 62, r: 17 },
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
          <stop offset="0%" stopColor="#16A06A" stopOpacity="0.5" />
          <stop offset="60%" stopColor="#16A06A" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#16A06A" stopOpacity="0" />
        </radialGradient>
      </defs>
      {glows.map((g, i) => (
        <circle key={`glow-${i}`} cx={g.c * GAP} cy={g.r * GAP} r={36} fill="url(#gr-glow)" />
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
  const investors = formatPlus(useGlobalText("clients_total", "21000"), "21,000+");
  const cities = formatPlus(useGlobalText("cities_total", "1800"), "1,800+");
  const countries = formatPlus(useGlobalText("countries_served", "90"), "90+");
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
        value={investors}
        label="Investors"
        className="left-[8%] top-[18%]"
      />
      <FloatingTag
        icon={<PinIcon className="h-4 w-4" />}
        value={cities}
        label="Cities"
        className="left-[55%] top-[34%]"
      />
      <FloatingTag
        icon={<GlobeIcon className="h-4 w-4" />}
        value={countries}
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
    value: "21,000+",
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
  const investors = formatPlus(useGlobalText("clients_total", "21000"), "21,000+");
  const cities = formatPlus(useGlobalText("cities_total", "1800"), "1,800+");
  const countries = formatPlus(useGlobalText("countries_served", "90"), "90+");
  return (
    <section className="relative overflow-hidden bg-white px-4 pt-16 pb-6 sm:px-6 sm:pt-20 sm:pb-8 lg:px-8 lg:pt-24 lg:pb-10">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-3xl lg:text-[2rem]">
            <span className="text-[#0E7C53]">Trusted By Investors</span>
            <br />
            <span className="text-foreground">Across India And Around The World</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/70 sm:text-lg">
            Investors from every corner of the country, and beyond, trust us to walk alongside them, year after year.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
            <div className="group cursor-default transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-[1.7rem] font-semibold tracking-tight text-foreground transition-transform duration-300 group-hover:scale-105 sm:text-[2.3rem] lg:text-[2.5rem]">
                <span className="block">{investors}</span>
                <span className="mt-2 block text-sm font-semibold uppercase tracking-widest text-foreground/55">
                  Investors
                </span>
              </h3>
            </div>
            <div className="group cursor-default transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-[1.7rem] font-semibold tracking-tight text-foreground transition-transform duration-300 group-hover:scale-105 sm:text-[2.3rem] lg:text-[2.5rem]">
                <span className="block">{cities}</span>
                <span className="mt-2 block text-sm font-semibold uppercase tracking-widest text-foreground/55">
                  Cities
                </span>
              </h3>
            </div>
            <div className="group cursor-default transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-[1.7rem] font-semibold tracking-tight text-foreground transition-transform duration-300 group-hover:scale-105 sm:text-[2.3rem] lg:text-[2.5rem]">
                <span className="block">{countries}</span>
                <span className="mt-2 block text-sm font-semibold uppercase tracking-widest text-foreground/55">
                  Countries
                </span>
              </h3>
            </div>
          </div>
        </div>
        <div className="flex items-start justify-center">
          <img
            src={globalReachMap.url}
            alt={`Investor community across India and ${countries} countries supported through digital investment planning`}
            className="h-auto w-full max-w-[680px] -translate-y-[10%]"
          />

        </div>
      </div>
    </section>
  );
}

export default GlobalReachSection;
