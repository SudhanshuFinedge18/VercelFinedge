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

function Globe() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      {/* Soft radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[8%] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--pop-mint) 14%, transparent), transparent 70%)",
          filter: "blur(8px)",
        }}
      />

      {/* Rotating layer */}
      <div
        className="absolute inset-0"
        style={{ animation: "globe-spin 42s linear infinite" }}
      >
        <svg
          viewBox="0 0 500 500"
          className="h-full w-full"
          aria-hidden
        >
          <defs>
            <radialGradient id="globe-shade" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
              <stop offset="70%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
          </defs>

          {/* Subtle orbit ellipses (longitude/latitude) */}
          <g
            fill="none"
            stroke="color-mix(in oklab, var(--pop-mint) 28%, transparent)"
            strokeWidth="0.7"
            opacity="0.55"
          >
            <ellipse cx="250" cy="250" rx="220" ry="220" />
            <ellipse cx="250" cy="250" rx="220" ry="78" />
            <ellipse cx="250" cy="250" rx="220" ry="150" />
            <ellipse
              cx="250"
              cy="250"
              rx="78"
              ry="220"
              transform="rotate(15 250 250)"
            />
            <ellipse
              cx="250"
              cy="250"
              rx="150"
              ry="220"
              transform="rotate(-12 250 250)"
            />
          </g>

          {/* Sphere highlight */}
          <circle cx="250" cy="250" r="220" fill="url(#globe-shade)" />

          {/* Dots */}
          <g>
            {DOTS.map((d, i) => (
              <circle
                key={i}
                cx={d.x}
                cy={d.y}
                r={d.r}
                fill={d.accent ? "#94A3D4" : "#3DBA98"}
                opacity={d.o}
              />
            ))}
          </g>
        </svg>
      </div>

      <style>{`
        @keyframes globe-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="globe-spin"] { animation: none !important; }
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

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: copy + globe */}
        <div className="order-2 lg:order-1">
          <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-foreground/55">
            {""}
          </span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            One investing ecosystem,{" "}
            <em className="not-italic text-foreground/90">trusted worldwide.</em>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            From metros to small towns and across continents, investors trust FinEdge to guide
            their wealth journey with human expertise, AI intelligence, and technology.
          </p>

          <div className="mt-6 lg:mt-8">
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
