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

  // Straight radial connectors from hub edge toward each card (reference style)
  const hubConnectors = positions.map((pos) => {
    const dx = pos.x - CX;
    const dy = pos.y - CY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / dist;
    const uy = dy / dist;
    const startR = HUB_R + 8;
    const endR = R - 30;
    return {
      x1: CX + ux * startR,
      y1: CY + uy * startR,
      x2: CX + ux * endR,
      y2: CY + uy * endR,
    };
  });

  // Single dotted orbital ring passing through card centers
  const ringR = R;

  return (
    <div className="relative mt-8 hidden lg:block">
      <div
        data-fiveps-canvas
        className="relative mx-auto w-full max-w-[780px]"
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        {/* Dotted orbital ring + straight radial connectors */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Orbital ring */}
          <circle
            cx={CX}
            cy={CY}
            r={ringR}
            fill="none"
            stroke="#7FD1B9"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="2 7"
            strokeLinecap="round"
            style={{
              opacity: inView ? 1 : 0,
              transition: "opacity 900ms ease-out 200ms",
              animation: "fp-ring-spin 60s linear infinite",
              transformOrigin: `${CX}px ${CY}px`,
            }}
          />

          {/* Radial connectors */}
          {hubConnectors.map((line, i) => (
            <g
              key={`hub-conn-${i}`}
              style={{
                opacity: inView ? 1 : 0,
                transition: `opacity 800ms ease-out ${300 + i * 110}ms`,
              }}
            >
              <line
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="#7FD1B9"
                strokeOpacity="0.5"
                strokeWidth="1"
                strokeDasharray="3 6"
                strokeLinecap="round"
                style={{
                  animation: `fp-dash-flow 5s linear infinite`,
                  animationDelay: `${i * 0.35}s`,
                }}
              />
            </g>
          ))}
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
            transform: `scale(${inView ? 1 : 0.9})`,
            transformOrigin: "center",
            transition: "opacity 800ms ease-out, transform 800ms ease-out",
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(127,209,185,0.32) 0%, rgba(127,209,185,0) 70%)",
              animation: "fp-hub-pulse 4.5s ease-in-out infinite",
            }}
          />
          {/* Soft ring around hub */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: HUB_R * 2 + 30,
              height: HUB_R * 2 + 30,
              background: "rgba(127,209,185,0.18)",
            }}
          />
          <div
            className="relative flex h-full w-full items-center justify-center rounded-full text-center"
            style={{
              background:
                "radial-gradient(circle at 32% 28%, #3a7e68, #143b2d 72%)",
              boxShadow:
                "0 24px 60px -22px rgba(47,107,86,0.55), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -20px 40px rgba(0,0,0,0.25)",
            }}
          >
            <div className="text-white">
              <div className="font-display text-3xl font-bold leading-none tracking-tight">
                5P
              </div>
              <div className="mt-2 text-[10px] font-medium tracking-[0.3em] text-white/80">
                FRAMEWORK
              </div>
              <div className="mx-auto mt-2 h-[2px] w-8 rounded-full bg-[#7FD1B9]" />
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
                className="relative rounded-2xl border border-border bg-white px-4 pb-4 pt-7 text-center transition-all duration-300 ease-out hover:-translate-y-1.5"
                style={{
                  width: CARD_W,
                  height: CARD_H,
                  boxShadow:
                    "0 12px 30px -18px rgba(20,30,60,0.18), 0 0 0 1px rgba(20,30,60,0.04)",
                }}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    boxShadow:
                      "0 20px 50px -18px rgba(47,107,86,0.45), inset 0 0 0 1px rgba(47,107,86,0.35)",
                  }}
                />
                {/* Number badge */}
                <span
                  className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2F6B56] px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-white"
                  style={{
                    boxShadow: "0 6px 14px -6px rgba(47,107,86,0.6)",
                  }}
                >
                  {p.n}
                </span>
                {/* Icon */}
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F2EC]">
                  <Icon className="h-5 w-5 text-[#2F6B56]" strokeWidth={1.8} />
                </div>
                <h3 className="mt-2.5 font-display text-[16px] font-semibold tracking-tight text-foreground">
                  {p.title}
                </h3>
                <div className="mx-auto mt-1.5 h-[2px] w-7 rounded-full bg-[#7FD1B9]" />
                <p className="mx-auto mt-2 text-[11.25px] leading-[1.42] text-muted-foreground">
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
      `}</style>
    </div>
  );
}
