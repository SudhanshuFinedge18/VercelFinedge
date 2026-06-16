import { useEffect, useRef, useState } from "react";
import { Users, User, Target, Settings, Monitor, type LucideIcon } from "lucide-react";

/* ---------------- Operating System Visual ---------------- */

const GREEN = "#1B9E4B";
const GREEN_SOFT = "#7FD1A4";

type Pillar = {
  key: string;
  title: string;
  body: string;
  Icon: LucideIcon;
};

const PILLARS: Record<string, Pillar> = {
  people: {
    key: "people",
    title: "People",
    body: "Expert-led guidance from dedicated Investment Managers.",
    Icon: Users,
  },
  personalisation: {
    key: "personalisation",
    title: "Personalisation",
    body: "Portfolios aligned to your life, goals, timelines, cash flows, and risk comfort.",
    Icon: User,
  },
  purpose: {
    key: "purpose",
    title: "Purpose",
    body: "Goal-based investing brings clarity, commitment, and better decisions.",
    Icon: Target,
  },
  process: {
    key: "process",
    title: "Process",
    body: "A disciplined review and decision framework helps reduce noise, emotions, and impulsive action.",
    Icon: Settings,
  },
  platform: {
    key: "platform",
    title: "Platform",
    body: "Technology that enables visibility, collaboration, continuity, and intelligent support throughout the investing journey.",
    Icon: Monitor,
  },
};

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
      className="relative scroll-mt-24 bg-white"
    >
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        {/* Header */}
        <div
          className="mx-auto max-w-3xl text-center transition-all duration-700 ease-out"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <h2 className="font-display text-3xl font-bold leading-[1.15] tracking-tight text-black sm:text-4xl lg:text-[2.4rem]">
            Our <span style={{ color: GREEN }}>Operating System</span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-700 sm:text-base">
            Five pillars working together as one integrated system.
          </p>
        </div>

        {/* Desktop diagram */}
        <OperatingSystemDiagram inView={inView} />

        {/* Mobile fallback */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          <div className="sm:col-span-2 flex justify-center">
            <div
              className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white text-center"
              style={{
                boxShadow:
                  "0 8px 28px -10px rgba(27,158,75,0.18), inset 0 0 0 1px rgba(27,158,75,0.18)",
              }}
            >
              <div className="font-display text-lg font-bold" style={{ color: GREEN }}>
                FinEdge
              </div>
              <div className="mt-1 text-[10px] font-bold tracking-[0.18em] text-black">
                OPERATING SYSTEM
              </div>
            </div>
          </div>
          {Object.values(PILLARS).map((p) => (
            <MobileCard key={p.key} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MobileCard({ p }: { p: Pillar }) {
  const Icon = p.Icon;
  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-5 text-center">
      <div
        className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
        style={{ border: `1.5px solid ${GREEN}` }}
      >
        <Icon className="h-5 w-5" style={{ color: GREEN }} strokeWidth={1.8} />
      </div>
      <h3 className="mt-3 font-display text-base font-bold text-black">{p.title}</h3>
      <p className="mt-2 text-[13px] leading-[1.5] text-neutral-600">{p.body}</p>
    </article>
  );
}

/* ---------------- Desktop diagram ---------------- */

function OperatingSystemDiagram({ inView }: { inView: boolean }) {
  const W = 1200;
  const H = 820;
  const CX = W / 2;
  const CY = H / 2 + 10;
  const HUB_R = 175;

  // Icon node positions
  const nodes = {
    people:         { x: CX,        y: 130, side: "top" as const },
    personalisation:{ x: CX + 305,  y: 320, side: "right" as const },
    purpose:        { x: CX + 305,  y: 660, side: "right" as const },
    process:        { x: CX - 305,  y: 660, side: "left" as const },
    platform:       { x: CX - 305,  y: 320, side: "left" as const },
  };

  // Connector paths from hub edge to each node, with right-angle bends like the reference
  const connectors = [
    // people (top) — straight down to hub
    `M ${nodes.people.x} ${nodes.people.y + 36} L ${CX} ${CY - HUB_R}`,
    // personalisation (upper right) — out, across, into hub
    `M ${nodes.personalisation.x - 36} ${nodes.personalisation.y} L ${CX + HUB_R + 40} ${nodes.personalisation.y} L ${CX + HUB_R + 40} ${CY - 30} L ${CX + HUB_R} ${CY - 30}`,
    // purpose (lower right)
    `M ${nodes.purpose.x - 36} ${nodes.purpose.y} L ${CX + HUB_R + 40} ${nodes.purpose.y} L ${CX + HUB_R + 40} ${CY + 30} L ${CX + HUB_R} ${CY + 30}`,
    // process (lower left)
    `M ${nodes.process.x + 36} ${nodes.process.y} L ${CX - HUB_R - 40} ${nodes.process.y} L ${CX - HUB_R - 40} ${CY + 30} L ${CX - HUB_R} ${CY + 30}`,
    // platform (upper left)
    `M ${nodes.platform.x + 36} ${nodes.platform.y} L ${CX - HUB_R - 40} ${nodes.platform.y} L ${CX - HUB_R - 40} ${CY - 30} L ${CX - HUB_R} ${CY - 30}`,
  ];

  // Outer dashed ring (faint)
  const RING_R = 360;

  const items: Array<{
    key: keyof typeof nodes;
    pillar: Pillar;
    delay: number;
  }> = [
    { key: "people",          pillar: PILLARS.people,          delay: 0 },
    { key: "personalisation", pillar: PILLARS.personalisation, delay: 120 },
    { key: "purpose",         pillar: PILLARS.purpose,         delay: 240 },
    { key: "process",         pillar: PILLARS.process,         delay: 360 },
    { key: "platform",        pillar: PILLARS.platform,        delay: 480 },
  ];

  return (
    <div className="relative mt-10 hidden lg:block">
      <div
        className="relative mx-auto w-full"
        style={{ maxWidth: W, aspectRatio: `${W} / ${H}` }}
      >
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Faint outer ring */}
          <circle
            cx={CX}
            cy={CY}
            r={RING_R}
            fill="none"
            stroke={GREEN_SOFT}
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 6"
            style={{
              opacity: inView ? 1 : 0,
              transition: "opacity 900ms ease-out 200ms",
            }}
          />

          {/* Dashed connectors with terminal dots */}
          {connectors.map((d, i) => (
            <g
              key={`c-${i}`}
              style={{
                opacity: inView ? 1 : 0,
                transition: `opacity 800ms ease-out ${300 + i * 110}ms`,
              }}
            >
              <path
                d={d}
                fill="none"
                stroke={GREEN}
                strokeOpacity="0.75"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
              {/* small dot at hub end */}
              <circle
                cx={d.split(" ").slice(-2)[0]}
                cy={d.split(" ").slice(-1)[0]}
                r="3.5"
                fill={GREEN}
              />
            </g>
          ))}
        </svg>

        {/* Central hub */}
        <div
          className="absolute"
          style={{
            left: `${(CX / W) * 100}%`,
            top: `${(CY / H) * 100}%`,
            transform: "translate(-50%, -50%)",
            width: HUB_R * 2,
            height: HUB_R * 2,
            opacity: inView ? 1 : 0,
            transition: "opacity 800ms ease-out 200ms",
          }}
        >
          {/* outer soft halo */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(27,158,75,0.08) 0%, rgba(27,158,75,0.0) 70%)",
            }}
          />
          {/* layered concentric rings */}
          <div
            aria-hidden
            className="absolute rounded-full"
            style={{
              inset: -22,
              border: `1px solid rgba(27,158,75,0.10)`,
              background: "rgba(255,255,255,0.6)",
            }}
          />
          <div
            aria-hidden
            className="absolute rounded-full"
            style={{
              inset: -10,
              border: `1px solid rgba(27,158,75,0.14)`,
              background: "white",
            }}
          />
          {/* inner disc */}
          <div
            className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center"
            style={{
              boxShadow:
                "0 18px 50px -22px rgba(27,158,75,0.25), inset 0 0 0 1px rgba(27,158,75,0.18)",
            }}
          >
            <div
              className="font-display text-[26px] font-bold leading-none tracking-tight"
              style={{ color: GREEN }}
            >
              FinEdge<span className="align-super text-[10px]">™</span>
            </div>
            <div className="mt-4 font-display text-[15px] font-extrabold leading-tight tracking-[0.06em] text-black">
              OPERATING
              <br />
              SYSTEM
            </div>
            <div className="mx-auto mt-3 h-[2px] w-7 rounded-full" style={{ background: GREEN }} />
            <p className="mt-3 px-6 text-[12.5px] leading-[1.45] text-neutral-700">
              Built to Put
              <br />
              Investor Outcomes
              <br />
              First
            </p>
          </div>
        </div>

        {/* Pillar nodes */}
        {items.map(({ key, pillar, delay }) => {
          const pos = nodes[key];
          const Icon = pillar.Icon;
          const isRight = pos.side === "right";
          const isLeft = pos.side === "left";
          const isTop = pos.side === "top";

          // Layout per side
          if (isTop) {
            return (
              <div
                key={key}
                className="absolute flex items-start gap-4"
                style={{
                  left: `${(pos.x / W) * 100}%`,
                  top: `${(pos.y / H) * 100}%`,
                  transform: "translate(-50%, -50%)",
                  opacity: inView ? 1 : 0,
                  transition: `opacity 700ms ease-out ${400 + delay}ms, transform 700ms ease-out ${400 + delay}ms`,
                }}
              >
                <IconCircle Icon={Icon} />
                <div className="max-w-[210px] pt-1 text-left">
                  <h3 className="font-display text-[18px] font-bold leading-tight text-black">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.55] text-neutral-700">
                    {pillar.body}
                  </p>
                </div>
              </div>
            );
          }

          if (isRight) {
            return (
              <div
                key={key}
                className="absolute flex items-start gap-4"
                style={{
                  left: `${(pos.x / W) * 100}%`,
                  top: `${(pos.y / H) * 100}%`,
                  transform: "translate(0, -50%)",
                  opacity: inView ? 1 : 0,
                  transition: `opacity 700ms ease-out ${400 + delay}ms`,
                }}
              >
                <IconCircle Icon={Icon} />
                <div className="max-w-[210px] pt-1 text-left">
                  <h3 className="font-display text-[18px] font-bold leading-tight text-black">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.55] text-neutral-700">
                    {pillar.body}
                  </p>
                </div>
              </div>
            );
          }

          // left side
          return (
            <div
              key={key}
              className="absolute flex items-start gap-4"
              style={{
                right: `${((W - pos.x) / W) * 100}%`,
                top: `${(pos.y / H) * 100}%`,
                transform: "translate(0, -50%)",
                opacity: inView ? 1 : 0,
                transition: `opacity 700ms ease-out ${400 + delay}ms`,
              }}
            >
              <div className="max-w-[210px] pt-1 text-right">
                <h3 className="font-display text-[18px] font-bold leading-tight text-black">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.55] text-neutral-700">
                  {pillar.body}
                </p>
              </div>
              <IconCircle Icon={Icon} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function IconCircle({ Icon }: { Icon: LucideIcon }) {
  return (
    <div
      className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full bg-white"
      style={{
        border: `1.5px solid ${GREEN}`,
        boxShadow: "0 6px 18px -10px rgba(27,158,75,0.30)",
      }}
    >
      <Icon className="h-7 w-7" style={{ color: GREEN }} strokeWidth={1.75} />
    </div>
  );
}
