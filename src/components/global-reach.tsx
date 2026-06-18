/**
 * GlobalReachSection
 * "Trusted By Investors Across India And Around The World"
 * Single-column composition: heading + subhead at the top, a large dotted
 * world map below with India highlighted in solid mint and three floating
 * pill tags (Investors / Cities / Countries) anchored over the map.
 */

/* ---------------- Map dot generation ---------------- */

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

type Blob = { cx: number; cy: number; rx: number; ry: number };

/**
 * Painterly continent silhouettes (rough ellipses) used as a mask for
 * the dot grid. Equirectangular-style world: Americas on the left,
 * Eurasia/Africa centre, Oceania lower-right.
 */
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
  { cx: 420, cy: 150, rx: 80, ry: 45 },
  // SE Asia
  { cx: 470, cy: 215, rx: 32, ry: 22 },
  // Oceania
  { cx: 505, cy: 275, rx: 38, ry: 24 },
];

/**
 * India silhouette built from a small set of overlapping ellipses to
 * produce the recognisable inverted-triangle landmass with a tapered
 * peninsula. Rendered denser + brighter than the world dots.
 */
const INDIA: Blob[] = [
  { cx: 392, cy: 188, rx: 26, ry: 12 }, // northern band
  { cx: 398, cy: 200, rx: 22, ry: 14 }, // upper body
  { cx: 400, cy: 215, rx: 18, ry: 14 }, // mid body
  { cx: 402, cy: 230, rx: 13, ry: 12 }, // narrowing
  { cx: 404, cy: 244, rx: 8, ry: 10 }, // peninsula
  { cx: 405, cy: 256, rx: 5, ry: 8 }, // tip
];

function inAnyBlob(x: number, y: number, blobs: Blob[]) {
  for (const b of blobs) {
    const dx = (x - b.cx) / b.rx;
    const dy = (y - b.cy) / b.ry;
    if (dx * dx + dy * dy <= 1) return true;
  }
  return false;
}

function buildWorldDots() {
  const W = 600;
  const H = 360;
  const STEP = 7;
  const rand = mulberry32(11);
  const dots: { x: number; y: number; r: number; o: number }[] = [];

  for (let y = 20; y < H - 20; y += STEP) {
    for (let x = 20; x < W - 20; x += STEP) {
      const jx = x + (rand() - 0.5) * 1.1;
      const jy = y + (rand() - 0.5) * 1.1;
      if (inAnyBlob(jx, jy, INDIA)) continue; // India rendered separately
      if (!inAnyBlob(jx, jy, LAND)) continue;
      if (rand() > 0.93) continue; // sparse holes
      dots.push({
        x: jx,
        y: jy,
        r: 1.55,
        o: 0.55 + rand() * 0.2,
      });
    }
  }
  return dots;
}

function buildIndiaDots() {
  const dots: { x: number; y: number }[] = [];
  const STEP = 4.2;
  for (let y = 170; y < 268; y += STEP) {
    for (let x = 360; x < 430; x += STEP) {
      if (inAnyBlob(x, y, INDIA)) {
        dots.push({ x, y });
      }
    }
  }
  return dots;
}

const WORLD_DOTS = buildWorldDots();
const INDIA_DOTS = buildIndiaDots();

// Pulse hotspots (north India, south of India, Middle East, SE Asia)
const HOTSPOTS = [
  { x: 405, y: 195, delay: 0 },
  { x: 408, y: 250, delay: 0.8 },
  { x: 475, y: 235, delay: 1.4 },
];

/* ---------------- Floating tag ---------------- */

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
      className="absolute flex items-center gap-3 rounded-2xl border border-black/[0.05] bg-white px-4 py-3 shadow-[0_18px_40px_-22px_rgba(20,60,40,0.45)] backdrop-blur-sm"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)" }}
    >
      <span className="flex h-10 w-10 items-center justify-center">
        {icon === "users" && (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--pop-mint)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="8" r="3.2" />
            <circle cx="17" cy="9.5" r="2.4" />
            <path d="M3 19c0-3 3-5 6-5s6 2 6 5" />
            <path d="M15 19c0-2 1.5-3.5 3.5-3.5S22 17 22 19" />
          </svg>
        )}
        {icon === "pin" && (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="var(--pop-mint)" stroke="var(--pop-mint)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z" />
            <circle cx="12" cy="9" r="2.4" fill="white" stroke="white" />
          </svg>
        )}
        {icon === "globe" && (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--pop-mint)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" />
          </svg>
        )}
      </span>
      <span className="leading-tight">
        <span className="block text-[18px] font-semibold tracking-tight text-[#1a6e4f]">{value}</span>
        <span className="block text-[13px] text-foreground/70">{label}</span>
      </span>
    </div>
  );
}

/* ---------------- Map ---------------- */

function ReachMap() {
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="relative aspect-[5/3.4] w-full">
        <svg
          viewBox="0 0 600 360"
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            <radialGradient id="reach-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--pop-mint)" stopOpacity="0.85" />
              <stop offset="40%" stopColor="var(--pop-mint)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--pop-mint)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="reach-bg" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="color-mix(in oklab, var(--aura-mint) 26%, transparent)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>

          {/* soft circular wash behind the map */}
          <circle cx="300" cy="180" r="210" fill="url(#reach-bg)" />
          <circle
            cx="300"
            cy="180"
            r="208"
            fill="none"
            stroke="color-mix(in oklab, var(--pop-mint) 22%, transparent)"
            strokeWidth="1"
            strokeDasharray="2 7"
          />

          {/* world dots — soft mint */}
          <g>
            {WORLD_DOTS.map((d, i) => (
              <circle key={`w-${i}`} cx={d.x} cy={d.y} r={d.r} fill="#2F8F66" opacity={d.o} />
            ))}
          </g>

          {/* India — denser, solid mint */}
          <g>
            {INDIA_DOTS.map((d, i) => (
              <circle key={`i-${i}`} cx={d.x} cy={d.y} r={1.55} fill="#0E7C53" opacity={0.95} />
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
                <circle cx={h.x} cy={h.y} r="16" fill="url(#reach-halo)" />
                <circle cx={h.x} cy={h.y} r="3" fill="var(--pop-mint)" />
              </g>
            ))}
          </g>
        </svg>

        {/* Floating pill tags positioned to mirror the reference layout */}
        <FloatingTag x={22} y={28} icon="users" value="22,000+" label="Investors" />
        <FloatingTag x={72} y={42} icon="pin" value="1,800+" label="Cities" />
        <FloatingTag x={24} y={82} icon="globe" value="90+" label="Countries" />
      </div>

      <style>{`
        @keyframes reach-pulse {
          0%, 100% { opacity: 0.55; transform: scale(0.9); }
          50%      { opacity: 1;    transform: scale(1.18); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="reach-pulse"] { animation: none !important; }
        }
      `}</style>
    </div>
  );
}

/* ---------------- Section ---------------- */

export function GlobalReachSection() {
  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 25%, color-mix(in oklab, var(--aura-mint) 20%, transparent), transparent 70%), linear-gradient(to bottom, #FBFCFB, #F4F7F4)",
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

        {/* Map */}
        <div className="mt-10 sm:mt-14">
          <ReachMap />
        </div>
      </div>
    </section>
  );
}
