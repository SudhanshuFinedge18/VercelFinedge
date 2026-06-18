/**
 * GlobalReachSection
 * "Trusted By Investors Across India And Around The World"
 * Left: dotted world + India map with floating mini metric tags and a soft
 * circular trust badge. Right: three refined metric cards. Bottom: compact
 * horizontal trust strip with five proof points.
 */
import { useEffect, useRef, useState } from "react";

type Stat = {
  eyebrow: string;
  value: string;
  numeric: number;
  suffix: string;
  label: string;
  icon: "users" | "building" | "globe";
  tintFrom: string;
  tintTo: string;
  ring: string;
  text: string;
  iconBg: string;
  iconFg: string;
};

const STATS: Stat[] = [
  {
    eyebrow: "Clients Trust Us",
    value: "22,000+",
    numeric: 22000,
    suffix: "+",
    label: "Investors guided across life stages and goals.",
    icon: "users",
    tintFrom: "color-mix(in oklab, var(--pop-mint) 28%, transparent)",
    tintTo: "color-mix(in oklab, var(--pop-mint) 4%, transparent)",
    ring: "var(--pop-mint)",
    text: "var(--pop-mint)",
    iconBg: "color-mix(in oklab, var(--aura-mint) 55%, white)",
    iconFg: "var(--pop-mint)",
  },
  {
    eyebrow: "Cities Reached",
    value: "1,800+",
    numeric: 1800,
    suffix: "+",
    label: "Indian cities where our clients invest with confidence.",
    icon: "building",
    tintFrom: "color-mix(in oklab, #6FA8DC 30%, transparent)",
    tintTo: "color-mix(in oklab, #6FA8DC 4%, transparent)",
    ring: "#3E7CB1",
    text: "#2F6BA3",
    iconBg: "color-mix(in oklab, #BFD7EE 60%, white)",
    iconFg: "#2F6BA3",
  },
  {
    eyebrow: "Countries Served",
    value: "90+",
    numeric: 90,
    suffix: "+",
    label: "Global presence supporting NRIs around the world.",
    icon: "globe",
    tintFrom: "color-mix(in oklab, #E8B86B 32%, transparent)",
    tintTo: "color-mix(in oklab, #E8B86B 4%, transparent)",
    ring: "#C58F3A",
    text: "#A8762A",
    iconBg: "color-mix(in oklab, #F4DDB1 60%, white)",
    iconFg: "#A8762A",
  },
];

const TRUST_POINTS = [
  { label: "Client First", sub: "Your goals. Our only focus.", icon: "shield" as const },
  { label: "Goal Led", sub: "Every decision aligned to your life goals.", icon: "target" as const },
  { label: "Human Expertise", sub: "Experienced investment managers by your side.", icon: "users" as const },
  { label: "Bionic Advantage", sub: "Technology + human insight for better outcomes.", icon: "chip" as const },
  { label: "Proven Trust", sub: "Rated 4.7/5 by investors across the globe.", icon: "badge" as const },
];

function StatIcon({ name, color }: { name: Stat["icon"]; color: string }) {
  const c = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "users") {
    return (
      <svg {...c}>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9.5" r="2.2" />
        <path d="M3 19c0-3 3-5 6-5s6 2 6 5" />
        <path d="M15 19c0-2 1.5-3.5 3.5-3.5S22 17 22 19" />
      </svg>
    );
  }
  if (name === "building") {
    return (
      <svg {...c}>
        <rect x="4" y="9" width="7" height="12" rx="0.5" />
        <rect x="13" y="4" width="7" height="17" rx="0.5" />
        <path d="M6 12h3M6 15h3M6 18h3M15 7h3M15 10h3M15 13h3M15 16h3" />
      </svg>
    );
  }
  return (
    <svg {...c}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" />
    </svg>
  );
}

function TrustIcon({ name }: { name: (typeof TRUST_POINTS)[number]["icon"] }) {
  const c = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--pop-mint)",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "shield":
      return (
        <svg {...c}>
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "target":
      return (
        <svg {...c}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1.5" fill="var(--pop-mint)" />
        </svg>
      );
    case "users":
      return (
        <svg {...c}>
          <circle cx="9" cy="8" r="3" />
          <circle cx="17" cy="9.5" r="2.2" />
          <path d="M3 19c0-3 3-5 6-5s6 2 6 5" />
          <path d="M15 19c0-2 1.5-3.5 3.5-3.5S22 17 22 19" />
        </svg>
      );
    case "chip":
      return (
        <svg {...c}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9" y="9" width="6" height="6" rx="1" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        </svg>
      );
    case "badge":
      return (
        <svg {...c}>
          <circle cx="12" cy="9" r="6" />
          <path d="M9 14l-1.5 7L12 18l4.5 3L15 14" />
          <path d="M10 9l1.5 1.5L14 8" />
        </svg>
      );
  }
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

/* ---------------- Map ---------------- */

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
 * Painterly continent silhouettes (rough ellipses) used as a mask for
 * the dot grid. Produces an Equirectangular-style world: Americas on the
 * left, Eurasia/Africa centre, Oceania lower-right — with India highlighted.
 */
type Blob = { cx: number; cy: number; rx: number; ry: number };

const LAND: Blob[] = [
  // North America
  { cx: 110, cy: 130, rx: 70, ry: 55 },
  { cx: 150, cy: 175, rx: 40, ry: 28 },
  // Central + South America
  { cx: 165, cy: 220, rx: 20, ry: 16 },
  { cx: 185, cy: 270, rx: 28, ry: 55 },
  // Europe
  { cx: 305, cy: 130, rx: 32, ry: 22 },
  // Africa
  { cx: 320, cy: 235, rx: 45, ry: 65 },
  // Middle East
  { cx: 355, cy: 175, rx: 22, ry: 20 },
  // Asia (broad)
  { cx: 415, cy: 150, rx: 75, ry: 45 },
  // SE Asia
  { cx: 460, cy: 215, rx: 30, ry: 22 },
  // Oceania
  { cx: 495, cy: 275, rx: 35, ry: 22 },
  // India highlight (dense)
  { cx: 405, cy: 210, rx: 22, ry: 30 },
];

const INDIA_INDEX = LAND.length - 1;

function buildMapDots() {
  const W = 600;
  const H = 360;
  const STEP = 7;
  const rand = mulberry32(11);
  const dots: { x: number; y: number; r: number; o: number; india: boolean }[] = [];

  for (let y = 20; y < H - 20; y += STEP) {
    for (let x = 20; x < W - 20; x += STEP) {
      // jitter for organic feel
      const jx = x + (rand() - 0.5) * 1.2;
      const jy = y + (rand() - 0.5) * 1.2;

      let inLand = false;
      let inIndia = false;
      for (let i = 0; i < LAND.length; i++) {
        const b = LAND[i];
        const dx = (jx - b.cx) / b.rx;
        const dy = (jy - b.cy) / b.ry;
        if (dx * dx + dy * dy <= 1) {
          inLand = true;
          if (i === INDIA_INDEX) inIndia = true;
          break;
        }
      }
      if (!inLand) continue;
      if (rand() > 0.92) continue; // sparse holes
      dots.push({
        x: jx,
        y: jy,
        r: inIndia ? 1.7 : 1.4,
        o: inIndia ? 0.95 : 0.55 + rand() * 0.25,
        india: inIndia,
      });
    }
  }
  return dots;
}

const MAP_DOTS = buildMapDots();

// Pulse hotspots on the map (Mumbai, Delhi, Bengaluru-ish, Dubai, Singapore)
const HOTSPOTS = [
  { x: 400, y: 215, delay: 0 },
  { x: 408, y: 195, delay: 0.7 },
  { x: 405, y: 230, delay: 1.3 },
  { x: 370, y: 195, delay: 0.4 },
  { x: 460, y: 235, delay: 1.0 },
];

function FloatingTag({
  x,
  y,
  icon,
  value,
  label,
}: {
  x: number;
  y: number;
  icon: "users" | "pin" | "globe";
  value: string;
  label: string;
}) {
  return (
    <div
      className="absolute flex items-center gap-2 rounded-xl border border-black/[0.06] bg-white px-3 py-2 shadow-[0_10px_24px_-14px_rgba(20,60,40,0.35)]"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)" }}
    >
      <span
        className="flex h-7 w-7 items-center justify-center rounded-md"
        style={{ background: "color-mix(in oklab, var(--aura-mint) 55%, white)" }}
      >
        {icon === "users" && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--pop-mint)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="8" r="3" />
            <circle cx="17" cy="9.5" r="2.2" />
            <path d="M3 19c0-3 3-5 6-5s6 2 6 5" />
            <path d="M15 19c0-2 1.5-3.5 3.5-3.5S22 17 22 19" />
          </svg>
        )}
        {icon === "pin" && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--pop-mint)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
        )}
        {icon === "globe" && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--pop-mint)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" />
          </svg>
        )}
      </span>
      <span className="leading-tight">
        <span className="block text-[13px] font-semibold text-foreground">{value}</span>
        <span className="block text-[11px] text-muted-foreground">{label}</span>
      </span>
    </div>
  );
}

function ReachMap() {
  return (
    <div className="relative w-full">
      <div className="relative aspect-[5/3] w-full">
        <svg viewBox="0 0 600 360" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <radialGradient id="reach-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--pop-mint)" stopOpacity="0.85" />
              <stop offset="40%" stopColor="var(--pop-mint)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--pop-mint)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="reach-bg" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="color-mix(in oklab, var(--aura-mint) 30%, transparent)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>

          {/* soft circular wash behind the map */}
          <circle cx="300" cy="180" r="200" fill="url(#reach-bg)" />
          <circle cx="300" cy="180" r="198" fill="none" stroke="color-mix(in oklab, var(--pop-mint) 18%, transparent)" strokeWidth="1" strokeDasharray="2 6" />

          {/* dotted land */}
          <g>
            {MAP_DOTS.map((d, i) => (
              <circle
                key={i}
                cx={d.x}
                cy={d.y}
                r={d.r}
                fill="var(--pop-mint)"
                opacity={d.o}
              />
            ))}
          </g>

          {/* pulsing hotspots */}
          <g>
            {HOTSPOTS.map((h, i) => (
              <g
                key={i}
                style={{
                  animation: `reach-pulse 3.2s ease-in-out ${h.delay}s infinite`,
                  transformOrigin: `${h.x}px ${h.y}px`,
                }}
              >
                <circle cx={h.x} cy={h.y} r="14" fill="url(#reach-halo)" />
                <circle cx={h.x} cy={h.y} r="2.6" fill="var(--pop-mint)" />
              </g>
            ))}
          </g>
        </svg>

        {/* Floating mini metric tags */}
        <FloatingTag x={18} y={28} icon="users" value="22,000+" label="Investors" />
        <FloatingTag x={62} y={40} icon="pin" value="1,800+" label="Cities" />
        <FloatingTag x={22} y={82} icon="globe" value="90+" label="Countries" />

        {/* Soft circular trust badge */}
        <div
          className="absolute right-[2%] top-1/2 flex h-[120px] w-[120px] -translate-y-1/2 flex-col items-center justify-center rounded-full bg-white px-3 text-center shadow-[0_18px_40px_-18px_rgba(20,60,40,0.35)] ring-1 ring-black/[0.05] sm:h-[140px] sm:w-[140px]"
        >
          <span
            className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full"
            style={{ background: "color-mix(in oklab, var(--aura-mint) 55%, white)" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--pop-mint)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
          </span>
          <span className="text-[11px] font-semibold leading-tight text-foreground sm:text-xs">
            Built on Trust.
            <br />
            Driven by Purpose.
          </span>
        </div>
      </div>

      <style>{`
        @keyframes reach-pulse {
          0%, 100% { opacity: 0.55; transform: scale(0.9); }
          50%      { opacity: 1;    transform: scale(1.15); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="reach-pulse"] { animation: none !important; }
        }
      `}</style>
    </div>
  );
}

/* ---------------- Stat card ---------------- */

function StatCard({ stat, delay }: { stat: Stat; delay: number }) {
  const { value, ref } = useCountUp(stat.numeric, 1600, delay);
  return (
    <div
      ref={ref}
      className="group relative"
      style={{ animation: `gr-card-in 700ms ${delay}ms cubic-bezier(0.22,1,0.36,1) both` }}
    >
      <div
        className="relative flex items-center gap-5 overflow-hidden rounded-2xl border border-black/[0.05] bg-white p-5 transition-all duration-500 ease-out group-hover:-translate-y-0.5 sm:p-6"
        style={{
          boxShadow: "0 14px 36px -18px rgba(10,30,25,0.18)",
          backgroundImage: `linear-gradient(135deg, ${stat.tintFrom} 0%, ${stat.tintTo} 60%, transparent 100%)`,
        }}
      >
        {/* Left accent rail */}
        <span
          aria-hidden
          className="absolute left-0 top-0 h-full w-[3px]"
          style={{ background: stat.ring, opacity: 0.85 }}
        />

        {/* Icon */}
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full ring-1 ring-black/[0.04]"
          style={{ background: stat.iconBg }}
        >
          <StatIcon name={stat.icon} color={stat.iconFg} />
        </div>

        {/* Text */}
        <div className="min-w-0 flex-1">
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            {stat.eyebrow}
          </span>
          <div
            className="mt-1 text-3xl font-semibold tracking-tight tabular-nums sm:text-[2.25rem]"
            style={{ color: stat.text }}
          >
            {formatNumber(value)}
            {stat.suffix}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
            {stat.label}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Section ---------------- */

export function GlobalReachSection() {
  return (
    <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 30%, color-mix(in oklab, var(--aura-mint) 22%, transparent), transparent 70%), linear-gradient(to bottom, #FBFCFB, #F4F7F4)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="max-w-3xl">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
            Trusted By Investors{" "}
            <span className="text-[#2F6B56]">Across India And Around The World</span>
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            A growing investor community across cities, countries, and life stages.
          </p>
        </div>

        {/* Map + cards */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div className="order-2 lg:order-1">
            <ReachMap />
          </div>
          <div className="order-1 flex flex-col gap-5 lg:order-2">
            <StatCard stat={STATS[0]} delay={120} />
            <StatCard stat={STATS[1]} delay={260} />
            <StatCard stat={STATS[2]} delay={400} />
          </div>
        </div>

        {/* Bottom trust strip */}
        <div
          className="mt-12 rounded-2xl border border-black/[0.05] bg-white/90 px-4 py-5 backdrop-blur-sm sm:px-6 sm:py-6"
          style={{ boxShadow: "0 10px 30px -18px rgba(10,30,25,0.15)" }}
        >
          <ul className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
            {TRUST_POINTS.map((t) => (
              <li key={t.label} className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: "color-mix(in oklab, var(--aura-mint) 45%, white)" }}
                >
                  <TrustIcon name={t.icon} />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold text-foreground">{t.label}</span>
                  <span className="block text-[11.5px] leading-snug text-muted-foreground">
                    {t.sub}
                  </span>
                </span>
              </li>
            ))}
          </ul>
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
