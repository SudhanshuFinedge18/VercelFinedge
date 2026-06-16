import { useEffect, useRef, useState } from "react";
import { Users, User, Target, Settings, Monitor } from "lucide-react";

/* ---------------- 5P Investing Framework — Orbital Layout ---------------- */

const FIVE_PS = [
  {
    n: "01",
    title: "People",
    body: "Expert-led guidance from dedicated Investment Managers.",
    Icon: Users,
  },
  {
    n: "02",
    title: "Personalisation",
    body: "Portfolios aligned to your life, goals, timelines, cash flows, and risk comfort.",
    Icon: User,
  },
  {
    n: "03",
    title: "Purpose",
    body: "Goal-based investing brings clarity, commitment, and better decisions.",
    Icon: Target,
  },
  {
    n: "04",
    title: "Process",
    body: "A disciplined review and decision framework helps reduce noise, emotional reactions, and impulsive action.",
    Icon: Settings,
  },
  {
    n: "05",
    title: "Platform",
    body: "Technology that enables visibility, collaboration, continuity, and intelligent support throughout the investing journey.",
    Icon: Monitor,
  },
];

// 0=top, 1=upper-right, 2=lower-right, 3=lower-left, 4=upper-left
const ANGLES_DEG = [-90, -18, 54, 126, 198];

export function FivePsFramework() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="five-ps"
      className="scroll-mt-24 bg-background"
      style={{
        background:
          "radial-gradient(60% 50% at 50% 40%, rgba(127,209,185,0.08), transparent 65%), #FAFBFC",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:py-16">
        {/* Header */}
        <div
          className="mx-auto max-w-3xl text-center transition-all duration-700 ease-out"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <h2 className="text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]">
            Our 5P Investing Framework
          </h2>
          <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Our bionic model, powered by the 5P investing framework, keeps every
            investment plan goal-led, personalised, process-driven, and aligned
            to the <span className="highlight-pulse">client's best interests</span>, with{" "}
            <span className="highlight-pulse">no sales targets</span> and{" "}
            <span className="highlight-pulse">no product pushing</span>.
          </p>
        </div>

        {/* Orbital layout */}
        <OrbitalDesktop inView={inView} />

        {/* Mobile stacked layout */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          <div className="sm:col-span-2 flex justify-center">
            <div
              className="relative flex h-32 w-32 items-center justify-center rounded-full text-center"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, #2F6B56, #143b2d 70%)",
                boxShadow:
                  "0 18px 40px -16px rgba(47,107,86,0.55), inset 0 0 0 1px rgba(255,255,255,0.08)",
              }}
            >
              <div className="text-white">
                <div className="font-display text-xl font-semibold leading-none">5P</div>
                <div className="mt-1 text-[9px] font-medium tracking-[0.22em] text-white/70">
                  FRAMEWORK
                </div>
              </div>
            </div>
          </div>

          {FIVE_PS.map((p, i) => (
            <MobileCard key={p.n} p={p} i={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MobileCard({
  p,
  i,
  inView,
}: {
  p: (typeof FIVE_PS)[number];
  i: number;
  inView: boolean;
}) {
  const Icon = p.Icon;
  return (
    <article
      className="group relative overflow-visible rounded-2xl border border-border bg-card p-5 pt-7 text-center transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(47,107,86,0.35)]"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(20px)",
        transitionDelay: `${i * 100}ms`,
      }}
    >
      <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2F6B56] px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-white shadow-md">
        {p.n}
      </span>
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F2EC]">
        <Icon className="h-5 w-5 text-[#2F6B56]" strokeWidth={1.8} />
      </div>
      <h3 className="mt-3 font-display text-base font-semibold tracking-tight text-foreground">
        {p.title}
      </h3>
      <div className="mx-auto mt-1.5 h-[2px] w-7 rounded-full bg-[#7FD1B9]" />
      <p className="mx-auto mt-2.5 max-w-[220px] text-[12.5px] leading-[1.55] text-muted-foreground">
        {p.body}
      </p>
    </article>
  );
}

/* ---------------- Desktop orbital ---------------- */

function OrbitalDesktop({ inView }: { inView: boolean }) {
  const W = 780;
  const H = 720;
  const CX = W / 2;
  const CY = H / 2;
  const R = 255;
  const HUB_R = 68;
  const CARD_W = 176;
  const CARD_H = 210;

  const positions = ANGLES_DEG.map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x: CX + R * Math.cos(rad),
      y: CY + R * Math.sin(rad),
      deg,
    };
  });

  // Quiet ambient ellipses — two hairlines, no dashes, no animation.
  // This is structural background, not decoration.
  const orbits = [
    { cx: CX, cy: CY - 24, rx: 312, ry: 188, rotate: 0, opacity: 0.18 },
    { cx: CX, cy: CY + 12, rx: 264, ry: 156, rotate: 0, opacity: 0.12 },
  ];

  return (
    <div className="relative mt-8 hidden lg:block">
      <div
        data-fiveps-canvas
        className="relative mx-auto w-full max-w-[780px]"
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        {/* Ambient orbital hairlines */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="fp-orbit-fade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7FD1B9" stopOpacity="0" />
              <stop offset="50%" stopColor="#2F6B56" stopOpacity="1" />
              <stop offset="100%" stopColor="#7FD1B9" stopOpacity="0" />
            </linearGradient>
          </defs>
          {orbits.map((o, i) => (
            <ellipse
              key={`orbit-${i}`}
              cx={o.cx}
              cy={o.cy}
              rx={o.rx}
              ry={o.ry}
              fill="none"
              stroke="url(#fp-orbit-fade)"
              strokeOpacity={o.opacity}
              strokeWidth="0.6"
              transform={`rotate(${o.rotate} ${o.cx} ${o.cy})`}
              style={{
                opacity: inView ? 1 : 0,
                transition: `opacity 1200ms ease-out ${200 + i * 140}ms`,
              }}
            />
          ))}
        </svg>

        {/* Hub-to-card hairline connectors — fine, refined, radial fade */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient
              id="fp-connector-radial"
              cx={CX}
              cy={CY}
              r={R - 40}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#2F6B56" stopOpacity="0" />
              <stop offset="18%" stopColor="#2F6B56" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#7FD1B9" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#7FD1B9" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="fp-particle" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#C7EBDD" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#7FD1B9" stopOpacity="0" />
            </radialGradient>
          </defs>
          {positions.map((pos, i) => {
            const rad = (pos.deg * Math.PI) / 180;
            const x1 = CX + (HUB_R + 4) * Math.cos(rad);
            const y1 = CY + (HUB_R + 4) * Math.sin(rad);
            const x2 = CX + (R - 78) * Math.cos(rad);
            const y2 = CY + (R - 78) * Math.sin(rad);
            return (
              <g
                key={`connector-${i}`}
                style={{
                  opacity: inView ? 1 : 0,
                  transition: `opacity 1100ms ease-out ${650 + i * 160}ms`,
                }}
              >
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="url(#fp-connector-radial)"
                  strokeWidth="0.75"
                  strokeLinecap="round"
                />
                {/* Soft traveling light — premium, subtle */}
                <circle
                  r="2.4"
                  fill="url(#fp-particle)"
                  style={{
                    offsetPath: `path('M ${x1} ${y1} L ${x2} ${y2}')`,
                    // @ts-expect-error vendor CSS prop
                    WebkitOffsetPath: `path('M ${x1} ${y1} L ${x2} ${y2}')`,
                    animation: `fp-particle-travel 7s cubic-bezier(0.45,0,0.55,1) infinite`,
                    animationDelay: `${i * 1.1}s`,
                  }}
                />
              </g>
            );
          })}
        </svg>



        {/* Central hub */}
        <div
          data-fiveps-hub
          className="absolute"
          style={{
            left: CX - HUB_R,
            top: CY - HUB_R,
            width: HUB_R * 2,
            height: HUB_R * 2,
            opacity: inView ? 1 : 0,
            transform: `scale(${inView ? 1 : 0.94})`,
            transformOrigin: "center",
            transition: "opacity 900ms ease-out, transform 900ms ease-out",
          }}
        >
          {/* Soft outer halo — single, quiet */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: HUB_R * 2 + 80,
              height: HUB_R * 2 + 80,
              background:
                "radial-gradient(circle, rgba(127,209,185,0.22) 0%, rgba(127,209,185,0) 65%)",
              animation: "fp-hub-pulse 6s ease-in-out infinite",
            }}
          />
          {/* Fine hairline ring */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: HUB_R * 2 + 22,
              height: HUB_R * 2 + 22,
              border: "1px solid rgba(47,107,86,0.14)",
            }}
          />
          <div
            className="relative flex h-full w-full items-center justify-center rounded-full text-center"
            style={{
              background:
                "radial-gradient(circle at 32% 26%, #427e69 0%, #1d4d3d 55%, #0f3528 100%)",
              boxShadow:
                "0 20px 44px -22px rgba(20,55,42,0.55), inset 0 1px 0 rgba(255,255,255,0.10), inset 0 -1px 0 rgba(0,0,0,0.25)",
            }}
          >
            <div className="text-white">
              <div className="font-display text-[28px] font-semibold leading-none tracking-tight">
                5P
              </div>
              <div className="mt-2 text-[9px] font-medium tracking-[0.32em] text-white/70">
                FRAMEWORK
              </div>
              <div className="mx-auto mt-2 h-px w-7 bg-[#7FD1B9]/80" />
            </div>
          </div>
        </div>

        {/* Cards */}
        {FIVE_PS.map((p, i) => {
          const pos = positions[i];
          const Icon = p.Icon;
          return (
            <article
              data-fiveps-card
              key={p.n}
              className="group absolute"
              style={{
                left: `${(pos.x / W) * 100}%`,
                top: `${(pos.y / H) * 100}%`,
                transform: "translate(-50%, -50%)",
                opacity: inView ? 1 : 0,
                transition: `opacity 700ms ease-out ${500 + i * 140}ms`,
              }}
            >
              <div
                className="relative rounded-[18px] bg-white px-5 pb-5 pt-8 text-center transition-all duration-500 ease-out hover:-translate-y-1"
                style={{
                  width: CARD_W,
                  height: CARD_H,
                  boxShadow:
                    "0 1px 0 rgba(20,30,60,0.04), 0 1px 2px rgba(20,30,60,0.04), 0 14px 32px -24px rgba(20,50,40,0.22), inset 0 0 0 1px rgba(20,50,40,0.06)",
                }}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[18px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    boxShadow:
                      "0 22px 48px -26px rgba(47,107,86,0.4), inset 0 0 0 1px rgba(47,107,86,0.22)",
                  }}
                />
                {/* Number badge — refined monogram */}
                <span
                  className="absolute left-1/2 top-0 flex h-6 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-display text-[10px] font-semibold tracking-[0.18em] text-[#1d4d3d]"
                  style={{
                    background: "#ffffff",
                    boxShadow:
                      "0 0 0 1px rgba(47,107,86,0.18), 0 2px 6px -2px rgba(20,50,40,0.12)",
                  }}
                >
                  {p.n}
                </span>
                {/* Icon */}
                <div
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #F1F8F4 0%, #DCEDE3 100%)",
                    boxShadow: "inset 0 0 0 1px rgba(47,107,86,0.10)",
                  }}
                >
                  <Icon className="h-[18px] w-[18px] text-[#2F6B56]" strokeWidth={1.6} />
                </div>
                <h3 className="mt-3.5 font-display text-[15.5px] font-semibold tracking-tight text-foreground">
                  {p.title}
                </h3>
                <div className="mx-auto mt-2 h-px w-6 bg-[#7FD1B9]" />
                <p className="mx-auto mt-2.5 text-[11.5px] leading-[1.5] text-muted-foreground">
                  {p.body}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <style>{`
        @keyframes fp-hub-pulse {
          0%, 100% { opacity: 0.55; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.9; transform: translate(-50%, -50%) scale(1.08); }
        }
        @keyframes fp-dash-flow {
          to { stroke-dashoffset: -36; }
        }
        @keyframes fp-ring-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fp-particle-travel {
          0%   { offset-distance: 0%;   opacity: 0; }
          12%  { opacity: 1; }
          88%  { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          [data-fiveps-canvas] * {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
