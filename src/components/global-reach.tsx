/**
 * GlobalReachSection
 * Fold between 5P framework and testimonials.
 * Left: rotating dotted globe (SVG, emerald dots, subtle ellipse orbits).
 * Right: three stat cards (clients, cities, countries) with a layered accent block.
 */
import { useEffect, useRef, useState } from "react";


type Stat = {
  eyebrow: string;
  value: string;
  numeric: number;
  suffix: string;
  label: string;
  tint: string; // accent tint behind card
  ring: string; // top border accent
  text: string; // number color
};

const STATS: Stat[] = [
  {
    eyebrow: "Clients Trust Us",
    value: "22,000+",
    numeric: 22000,
    suffix: "+",
    label: "Investors guided across life stages and goals.",
    tint: "color-mix(in oklab, var(--pop-mint) 22%, transparent)",
    ring: "var(--pop-mint)",
    text: "var(--pop-mint)",
  },
  {
    eyebrow: "Cities Reached",
    value: "1,800+",
    numeric: 1800,
    suffix: "+",
    label: "Indian cities where our clients invest with confidence.",
    tint: "color-mix(in oklab, #6FA8DC 26%, transparent)",
    ring: "#3E7CB1",
    text: "#2F6BA3",
  },
  {
    eyebrow: "Countries Served",
    value: "90+",
    numeric: 90,
    suffix: "+",
    label: "Global presence supporting NRIs around the world.",
    tint: "color-mix(in oklab, #E8B86B 30%, transparent)",
    ring: "#C58F3A",
    text: "#A8762A",
  },
];


/** Deterministic pseudo-random for stable SSR markup */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generate dots on a sphere using Fibonacci lattice, project to 2D.
 * Density is modulated to mimic the reference: dense band around the
 * upper-right & lower-left "continents", sparse in the middle.
 */
function buildGlobeDots() {
  const N = 1400;
  const R = 220;
  const cx = 250;
  const cy = 250;
  const rand = mulberry32(7);
  const dots: { x: number; y: number; r: number; o: number; accent: boolean }[] = [];

  for (let i = 0; i < N; i++) {
    // Fibonacci sphere
    const t = i / (N - 1);
    const phi = Math.acos(1 - 2 * t); // 0..PI
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;

    const x3 = Math.sin(phi) * Math.cos(theta);
    const y3 = Math.cos(phi);
    const z3 = Math.sin(phi) * Math.sin(theta);

    // Project (orthographic, slight tilt around X)
    const tilt = -0.35;
    const ys = y3 * Math.cos(tilt) - z3 * Math.sin(tilt);
    const zs = y3 * Math.sin(tilt) + z3 * Math.cos(tilt);

    const px = cx + x3 * R;
    const py = cy + ys * R;

    // Density mask — heavy "continent" patches
    const lonDeg = (theta * 180) / Math.PI;
    const lon = ((lonDeg % 360) + 360) % 360;
    const lat = (phi * 180) / Math.PI - 90; // -90..90

    // Two big patches: upper-right (lat 10..55, lon 40..140) and lower-left (lat -45..-5, lon 200..310)
    const inPatch1 =
      lat > 5 && lat < 60 && lon > 30 && lon < 150;
    const inPatch2 =
      lat > -55 && lat < -5 && lon > 190 && lon < 320;

    const inPatch = inPatch1 || inPatch2;
    const keepProb = inPatch ? 0.92 : 0.18;
    if (rand() > keepProb) continue;

    // Front-of-sphere only — back dots drawn fainter
    const front = zs > -0.05;
    const depth = (zs + 1) / 2; // 0..1
    const isAccent = !inPatch && rand() < 0.35; // central blue accent dots
    const r = inPatch
      ? 1.6 + rand() * 1.4
      : isAccent
        ? 1.4 + rand() * 0.8
        : 0.9 + rand() * 0.6;
    const o = front
      ? inPatch
        ? 0.55 + depth * 0.4
        : 0.18 + depth * 0.25
      : 0.06 + depth * 0.08;

    dots.push({ x: px, y: py, r, o, accent: isAccent });
  }
  return dots;
}

const DOTS = buildGlobeDots();

/**
 * Dot-grid "reach map" — abstract clusters of dots (like continents) with
 * glowing accent nodes pulsing softly. Light, on-brand version.
 */
const GRID_BLOCKS: { x: number; y: number; cols: number; rows: number }[] = [
  { x: 40,  y: 40,  cols: 14, rows: 10 },
  { x: 235, y: 20,  cols: 16, rows: 12 },
  { x: 60,  y: 175, cols: 12, rows: 9 },
  { x: 215, y: 195, cols: 11, rows: 8 },
  { x: 365, y: 215, cols: 10, rows: 9 },
];

const STEP = 11;
const DOT_R = 1.6;

const GLOW_NODES: { x: number; y: number; delay: number }[] = [
  { x: 150, y: 130, delay: 0    },
  { x: 235, y: 95,  delay: 0.6  },
  { x: 195, y: 175, delay: 1.2  },
  { x: 285, y: 150, delay: 0.3  },
  { x: 360, y: 130, delay: 1.5  },
  { x: 115, y: 215, delay: 0.9  },
  { x: 175, y: 245, delay: 1.8  },
  { x: 250, y: 235, delay: 0.4  },
  { x: 320, y: 220, delay: 1.1  },
  { x: 405, y: 195, delay: 0.7  },
  { x: 145, y: 285, delay: 1.4  },
  { x: 225, y: 295, delay: 0.2  },
  { x: 305, y: 275, delay: 1.7  },
  { x: 395, y: 260, delay: 1.0  },
];

function Globe() {
  return (
    <div className="relative mx-auto w-full max-w-[480px]">
      <svg viewBox="0 0 500 360" className="h-auto w-full" aria-hidden>
        <defs>
          <radialGradient id="reach-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"  stopColor="var(--pop-mint)" stopOpacity="0.9" />
            <stop offset="40%" stopColor="var(--pop-mint)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--pop-mint)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g fill="color-mix(in oklab, var(--ink) 18%, transparent)">
          {GRID_BLOCKS.flatMap((b, bi) =>
            Array.from({ length: b.rows }).flatMap((_, r) =>
              Array.from({ length: b.cols }).map((_, c) => (
                <circle
                  key={`${bi}-${r}-${c}`}
                  cx={b.x + c * STEP}
                  cy={b.y + r * STEP}
                  r={DOT_R}
                />
              ))
            )
          )}
        </g>

        <g>
          {GLOW_NODES.map((n, i) => (
            <g key={i} style={{ animation: `reach-pulse 3.2s ease-in-out ${n.delay}s infinite`, transformOrigin: `${n.x}px ${n.y}px` }}>
              <circle cx={n.x} cy={n.y} r="14" fill="url(#reach-glow)" />
              <circle cx={n.x} cy={n.y} r="2.6" fill="var(--pop-mint)" />
            </g>
          ))}
        </g>
      </svg>

      <style>{`
        @keyframes reach-pulse {
          0%, 100% { opacity: 0.55; transform: scale(0.9); }
          50%      { opacity: 1;    transform: scale(1.1); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="reach-pulse"] { animation: none !important; }
        }
      `}</style>
    </div>
  );
}

function formatNumber(n: number) {
  return n.toLocaleString("en-IN");
}

function useCountUp(target: number, durationMs = 1600, startDelay = 0) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(target);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const t0 = performance.now() + startDelay;
            const tick = (now: number) => {
              const p = Math.max(0, Math.min(1, (now - t0) / durationMs));
              const eased = 1 - Math.pow(1 - p, 3);
              setValue(Math.round(target * eased));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, durationMs, startDelay]);

  return { value, ref };
}

function StatCard({
  stat,
  offsetClass,
  delay,
}: {
  stat: Stat;
  offsetClass: string;
  delay: number;
}) {
  const { value, ref } = useCountUp(stat.numeric, 1600, delay);
  return (
    <div
      ref={ref}
      className={`group relative ${offsetClass}`}
      style={{
        animation: `gr-card-in 700ms ${delay}ms cubic-bezier(0.22,1,0.36,1) both`,
      }}
    >
      {/* Soft accent block behind */}
      <div
        aria-hidden
        className="absolute -right-1.5 top-1.5 h-full w-full rounded-lg transition-transform duration-500 ease-out group-hover:-right-2.5 group-hover:top-2.5"
        style={{ background: stat.tint }}
      />
      <div
        className="relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-black/[0.06] bg-white/90 p-5 backdrop-blur-sm transition-all duration-500 ease-out group-hover:-translate-y-0.5 sm:p-6"
        style={{
          boxShadow: "0 10px 32px -14px rgba(10,30,25,0.10)",
        }}
      >
        {/* Top accent stripe */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-700 ease-out group-hover:scale-x-100"
          style={{ background: stat.ring }}
        />
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          {stat.eyebrow}
        </span>
        <div className="mt-6 sm:mt-8">
          <div
            className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl"
            style={{ color: stat.text }}
          >
            {formatNumber(value)}
            {stat.suffix}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
            {stat.label}
          </p>
        </div>
      </div>
    </div>
  );
}


export function GlobalReachSection() {
  return (
    <section className="relative flex items-center overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16" style={{ minHeight: "calc(100vh - 4rem)" }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 30%, color-mix(in oklab, var(--aura-mint) 28%, transparent), transparent 70%), linear-gradient(to bottom, #FAFBFC, #F3F6F4)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Subtle dotted connectors from map to cards */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
          <svg className="h-full w-full" viewBox="0 0 1152 600" preserveAspectRatio="xMidYMid meet">
            <path
              d="M 540 220 C 580 200, 600 190, 640 180"
              fill="none"
              stroke="var(--pop-mint)"
              strokeWidth="1"
              strokeDasharray="4 6"
              opacity="0.13"
            />
            <path
              d="M 540 360 C 580 380, 600 400, 640 410"
              fill="none"
              stroke="var(--pop-mint)"
              strokeWidth="1"
              strokeDasharray="4 6"
              opacity="0.10"
            />
          </svg>
        </div>

        {/* Left: heading + globe */}
        <div className="order-2 lg:order-1">
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2rem]">
            Trusted By Investors{" "}
            <span className="text-[#2F6B56]">Across India And Around The World</span>
          </h2>

          <div className="mt-4 lg:mt-5">
            <Globe />
          </div>
        </div>

        {/* Right: stacked stat cards */}
        <div className="order-1 lg:order-2">
          <div className="relative mx-auto grid max-w-md grid-cols-1 gap-6 sm:max-w-none sm:grid-cols-2 lg:grid-cols-1 lg:max-w-sm lg:ml-auto">
            <StatCard stat={STATS[0]} offsetClass="lg:translate-x-0" delay={120} />
            <StatCard stat={STATS[1]} offsetClass="lg:translate-x-16" delay={260} />
            <StatCard stat={STATS[2]} offsetClass="lg:translate-x-6" delay={400} />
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
