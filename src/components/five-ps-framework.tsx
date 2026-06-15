import { useEffect, useRef, useState } from "react";

/* ---------------- 5P Investing Framework — Orbital Layout ---------------- */

const FIVE_PS = [
  {
    n: "01",
    title: "People",
    body: "Expert-led guidance from dedicated Investment Managers.",
  },
  {
    n: "02",
    title: "Personalisation",
    body: "Portfolios aligned to your life, goals, timelines, cash flows, and risk comfort.",
  },
  {
    n: "03",
    title: "Purpose",
    body: "Goal-based investing brings clarity, commitment, and better decisions.",
  },
  {
    n: "04",
    title: "Process",
    body: "A disciplined review and decision framework helps reduce noise, emotional reactions, and impulsive action.",
  },
  {
    n: "05",
    title: "Platform",
    body: "Technology that enables visibility, collaboration, continuity, and intelligent support throughout the investing journey.",
  },
];

// Five evenly spaced angles around the hub, starting at the top (-90deg).
// 0=top, 1=top-right, 2=bottom-right, 3=bottom-left, 4=top-left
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

        {/* Desktop orbital layout */}
        <OrbitalDesktop inView={inView} />

        {/* Mobile / tablet stacked layout */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:hidden">
          {/* Hub card on mobile */}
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
            <article
              key={p.n}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(47,107,86,0.35)]"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2F6B56]" />
                <div className="text-[11px] font-medium tracking-[0.22em] text-muted-foreground">
                  {p.n}
                </div>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-foreground">
                {p.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.55] text-muted-foreground">
                {p.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Desktop orbital ---------------- */

function OrbitalDesktop({ inView }: { inView: boolean }) {
  // Container dimensions tuned to fit within one fold
  const W = 1120;
  const H = 560;
  const CX = W / 2;
  const CY = H / 2;
  const RX = 460; // horizontal orbit radius
  const RY = 230; // vertical orbit radius (ellipse, so layout reads wider than tall)
  const HUB_R = 92;

  const positions = ANGLES_DEG.map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x: CX + RX * Math.cos(rad),
      y: CY + RY * Math.sin(rad),
    };
  });

  return (
    <div className="relative mt-10 hidden lg:block">
      <div
        className="relative mx-auto"
        style={{ width: W, height: H, maxWidth: "100%" }}
      >
        {/* Orbital dotted lines */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Outer ellipse */}
          <ellipse
            cx={CX}
            cy={CY}
            rx={RX}
            ry={RY}
            fill="none"
            stroke="#2F6B56"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
          {/* Inner ellipse */}
          <ellipse
            cx={CX}
            cy={CY}
            rx={RX * 0.72}
            ry={RY * 0.72}
            fill="none"
            stroke="#2F6B56"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
          {/* Connector lines from hub to each card anchor */}
          {positions.map((pos, i) => {
            // shorten line so it doesn't poke through the hub or the card
            const dx = pos.x - CX;
            const dy = pos.y - CY;
            const len = Math.hypot(dx, dy);
            const ux = dx / len;
            const uy = dy / len;
            const startX = CX + ux * (HUB_R + 6);
            const startY = CY + uy * (HUB_R + 6);
            const endX = pos.x - ux * 22;
            const endY = pos.y - uy * 22;
            return (
              <line
                key={i}
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke="#2F6B56"
                strokeOpacity="0.22"
                strokeWidth="1"
                strokeDasharray="2 5"
                style={{
                  opacity: inView ? 1 : 0,
                  transition: `opacity 700ms ease-out ${300 + i * 120}ms`,
                }}
              />
            );
          })}
        </svg>

        {/* Central hub */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            opacity: inView ? 1 : 0,
            transform: `translate(-50%, -50%) scale(${inView ? 1 : 0.9})`,
            transition: "opacity 800ms ease-out, transform 800ms ease-out",
          }}
        >
          {/* Soft ambient glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(127,209,185,0.35) 0%, rgba(127,209,185,0) 70%)",
              animation: "fp-hub-pulse 4.5s ease-in-out infinite",
            }}
          />
          <div
            className="relative flex items-center justify-center rounded-full text-center"
            style={{
              width: HUB_R * 2,
              height: HUB_R * 2,
              background:
                "radial-gradient(circle at 32% 28%, #3a7e68, #143b2d 72%)",
              boxShadow:
                "0 24px 60px -22px rgba(47,107,86,0.55), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -20px 40px rgba(0,0,0,0.25)",
            }}
          >
            <div className="text-white">
              <div className="font-display text-2xl font-semibold leading-none tracking-tight">
                5P
              </div>
              <div className="mt-1.5 text-[10px] font-medium tracking-[0.28em] text-white/75">
                FRAMEWORK
              </div>
            </div>
          </div>
        </div>

        {/* Cards */}
        {FIVE_PS.map((p, i) => {
          const pos = positions[i];
          const angle = ANGLES_DEG[i];
          // Determine card anchor side so the card sits naturally around the orbit
          // Top card: centered above point; right cards: anchor left edge; left cards: anchor right edge
          let translate = "translate(-50%, -50%)";
          if (angle === -90) translate = "translate(-50%, -100%)"; // top, sit above
          else if (angle === -18 || angle === 54) translate = "translate(0, -50%)"; // right side
          else if (angle === 126 || angle === 198) translate = "translate(-100%, -50%)"; // left side

          return (
            <article
              key={p.n}
              className="group absolute"
              style={{
                left: pos.x,
                top: pos.y,
                transform: translate,
                opacity: inView ? 1 : 0,
                transition: `opacity 700ms ease-out ${500 + i * 140}ms, transform 500ms ease-out`,
              }}
            >
              <div
                className="relative w-[230px] rounded-2xl border border-border bg-card p-5 transition-all duration-300 ease-out hover:-translate-y-1.5"
                style={{
                  boxShadow:
                    "0 10px 30px -18px rgba(20,30,60,0.18), 0 0 0 1px rgba(20,30,60,0.04)",
                }}
              >
                {/* Hover green glow */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    boxShadow:
                      "0 20px 50px -18px rgba(47,107,86,0.45), inset 0 0 0 1px rgba(47,107,86,0.35)",
                  }}
                />
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2F6B56]" />
                  <div className="text-[10.5px] font-medium tracking-[0.22em] text-muted-foreground">
                    {p.n}
                  </div>
                </div>
                <h3 className="mt-1.5 font-display text-[17px] font-semibold tracking-tight text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.55] text-muted-foreground">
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
      `}</style>
    </div>
  );
}
