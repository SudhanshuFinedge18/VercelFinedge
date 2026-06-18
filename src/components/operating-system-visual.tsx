import peopleIcon from "@/assets/os-pillars/people.png.asset.json";
import personalisationIcon from "@/assets/os-pillars/personalisation.png.asset.json";
import purposeIcon from "@/assets/os-pillars/purpose.png.asset.json";
import processIcon from "@/assets/os-pillars/process.png.asset.json";
import platformIcon from "@/assets/os-pillars/platform.png.asset.json";

/* ---------------- Operating System Visual — Fold Six ----------------
   Replicates the reference "OPERATING SYSTEM VISUAL" diagram:
   five pillars (People, Personalisation, Purpose, Process, Platform)
   orbiting a central FinEdge Operating System core. */

const GREEN = "#2BA84A";
const GREEN_SOFT = "#7FC79A";

type Pillar = {
  key: string;
  title: string;
  body: string;
  icon: string;
  alt: string;
  /** Position around the central core in CSS percentages */
  pos: "top" | "right-top" | "right-bottom" | "left-top" | "left-bottom";
};

const PILLARS: Pillar[] = [
  {
    key: "people",
    title: "People",
    body: "Better decisions need human judgement. Dedicated Investment Managers provide guidance, perspective, and support throughout your investing journey.",
    icon: peopleIcon.url,
    alt: "Dedicated investment managers providing human judgement, guidance and support throughout the investing journey",
    pos: "top",
  },
  {
    key: "personalisation",
    title: "Personalisation",
    body: "Because no two investors are the same. Your goals, timelines, priorities, cash flows, and investing journey shape your portfolio.",
    icon: personalisationIcon.url,
    alt: "Personalized investment planning aligned with individual goals, timelines, cash flows and priorities",
    pos: "right-top",
  },
  {
    key: "purpose",
    title: "Purpose",
    body: "Goal-based investing brings clarity, commitment, and better decisions. When every investment is connected to a goal, it's easier to stay focused on what truly matters.",
    icon: purposeIcon.url,
    alt: "Goal-based investing approach connecting investments to long-term financial goals and life priorities",
    pos: "right-bottom",
  },
  {
    key: "process",
    title: "Process",
    body: "Discipline matters more than prediction. A disciplined review and decision framework helps reduce noise, emotional reactions, and impulsive action.",
    icon: processIcon.url,
    alt: "Disciplined investment process supporting consistent decision-making and long-term wealth creation",
    pos: "left-bottom",
  },
  {
    key: "platform",
    title: "Platform",
    body: "Technology that keeps your investing journey connected, transparent, and collaborative. Giving you greater visibility, continuity, and support over time.",
    icon: platformIcon.url,
    alt: "Technology platform enabling collaborative investment planning, portfolio visibility and continuity",
    pos: "left-top",
  },
];


export function OperatingSystemVisual() {
  return (
    <section
      id="operating-system"
      className="relative scroll-mt-24 overflow-hidden bg-background"
    >
      {/* Ambient background — circuit traces (TL), hexagons (TR), wave field (bottom) */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        style={{
          maskImage:
            "radial-gradient(ellipse 95% 90% at 50% 55%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 95% 90% at 50% 55%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0) 100%)",
        }}
      >
        <defs>
          <linearGradient id="os-trace" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2F6B56" stopOpacity="0" />
            <stop offset="20%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="80%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2F6B56" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="os-hex" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2F6B56" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#2F6B56" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="os-wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2F6B56" stopOpacity="0" />
            <stop offset="35%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2F6B56" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Circuit traces — top-left cluster */}
        <g
          stroke="url(#os-trace)"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.6"
        >
          <path d="M0 120 H140 L180 160 H320 L360 120 H520" />
          <path d="M0 180 H90 L130 220 H260 L300 180 H460" />
          <path d="M0 240 H60 L100 280 H220" />
          <path d="M0 310 H180 L220 270 H360 L400 310 H540" />
          <path d="M0 380 H120 L160 340 H300" />
          <path d="M0 450 H80 L120 490 H240 L280 450 H420" />
          <path d="M60 0 V90 L100 130 V190" />
          <path d="M180 0 V60 L220 100 V160" />
          <path d="M300 0 V100 L340 140 V210" />
          <path d="M420 0 V70 L460 110 V180" />
        </g>
        {/* nodes + chips on the trace cluster */}
        <g fill="#2F6B56" opacity="0.65">
          <circle cx="100" cy="130" r="3" />
          <circle cx="220" cy="100" r="3" />
          <circle cx="340" cy="140" r="3" />
          <circle cx="180" cy="160" r="2.6" />
          <circle cx="300" cy="180" r="2.6" />
          <circle cx="130" cy="220" r="2.6" />
          <circle cx="260" cy="220" r="2.6" />
          <circle cx="220" cy="270" r="2.6" />
          <circle cx="360" cy="310" r="2.6" />
          <circle cx="160" cy="340" r="2.6" />
          <circle cx="120" cy="490" r="2.6" />
          <circle cx="280" cy="450" r="2.6" />
        </g>
        <g fill="none" stroke="#2F6B56" strokeWidth="1" opacity="0.5">
          <rect x="200" y="245" width="34" height="14" rx="2" />
          <rect x="370" y="125" width="22" height="22" rx="2" />
          <rect x="80" y="410" width="40" height="12" rx="2" />
        </g>

        {/* Hexagon honeycomb — top-right */}
        <g
          stroke="url(#os-hex)"
          strokeWidth="1.1"
          fill="none"
          opacity="0.7"
          transform="translate(1080 40)"
        >
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(84 48)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(168 0)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(252 48)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(336 0)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(168 96)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(252 144)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(84 144)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(336 96)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(420 48)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(168 192)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(336 192)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(252 240)" />
        </g>

        {/* Wave field — bottom band of flowing lines */}
        <g
          stroke="url(#os-wave)"
          strokeWidth="0.8"
          fill="none"
          opacity="0.55"
        >
          {Array.from({ length: 28 }).map((_, i) => {
            const offset = i * 8;
            return (
              <path
                key={i}
                d={`M -50 ${720 + offset} C 280 ${600 + offset}, 720 ${940 + offset}, 1100 ${720 + offset} S 1500 ${640 + offset}, 1700 ${780 + offset}`}
              />
            );
          })}
        </g>

        {/* secondary, denser wave swoosh — left bottom for richness */}
        <g
          stroke="#2F6B56"
          strokeWidth="0.6"
          fill="none"
          opacity="0.28"
        >
          {Array.from({ length: 22 }).map((_, i) => {
            const offset = i * 6;
            return (
              <path
                key={`b-${i}`}
                d={`M -80 ${820 + offset} C 200 ${720 + offset}, 540 ${1000 + offset}, 900 ${820 + offset}`}
              />
            );
          })}
        </g>
      </svg>

      {/* Atmospheric colour wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 20%, rgba(127,209,185,0.18), transparent 55%), radial-gradient(60% 50% at 80% 80%, rgba(212,200,236,0.20), transparent 55%)",
        }}
      />
      {/* Bottom fade — smooths the SVG into the page background below */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 sm:h-40"
        style={{
          background:
            "linear-gradient(to top, hsl(var(--background)) 0%, hsl(var(--background)/0.85) 30%, hsl(var(--background)/0.45) 65%, hsl(var(--background)/0) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:py-14">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl lg:text-[2rem]">
            The 5 Ps Framework Behind The FinEdge Model
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-black/80 sm:text-base md:max-w-2xl lg:max-w-3xl">
            Great investing rarely happens by accident. It happens when the right practices work together over long periods of time. Our 5ps investing framework keeps every investment plan goal-led, personalised, process-driven, and aligned to your best interest.
          </p>
        </div>

        {/* Desktop diagram */}
        <div className="relative mx-auto mt-8 hidden lg:block" style={{ maxWidth: 880 }}>
          <Diagram />
        </div>

        {/* Mobile / tablet stacked layout */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          <div className="sm:col-span-2 flex justify-center">
            <CoreOrb />
          </div>
          {PILLARS.map((p) => (
            <MobilePillar key={p.key} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CoreOrb() {
  return (
    <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
      {/* Outer soft rings */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(43,168,74,0.10) 0%, rgba(43,168,74,0.04) 55%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-3 rounded-full border"
        style={{ borderColor: "rgba(43,168,74,0.18)" }}
      />
      <div
        aria-hidden
        className="absolute inset-6 rounded-full border"
        style={{ borderColor: "rgba(43,168,74,0.12)" }}
      />
      <div
        className="relative flex h-[80%] w-[80%] flex-col items-center justify-center rounded-full bg-white text-center"
        style={{
          boxShadow:
            "0 10px 40px -10px rgba(43,168,74,0.25), inset 0 0 0 1px rgba(43,168,74,0.10)",
        }}
      >
        <div
          className="font-display text-[1.0125rem] font-bold leading-none"
          style={{ color: GREEN }}
        >
          The FinEdge Model
        </div>
        <div
          className="mx-auto mt-1.5 h-[2px] w-5 rounded-full"
          style={{ background: GREEN }}
        />
        <div className="mt-1.5 px-3 text-[10px] leading-snug text-black/75">
          Built to Put<br />Investor Outcomes<br />First
        </div>
      </div>
    </div>
  );
}

function MobilePillar({ p }: { p: Pillar }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div
        className="grid h-14 w-14 place-items-center rounded-full border-2 bg-white"
        style={{ borderColor: GREEN }}
      >
        <img src={p.icon} alt={p.alt} className="h-7 w-7 object-contain" />
      </div>
      <h3 className="mt-3 text-lg font-bold text-black">{p.title}</h3>
      <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-black/75">
        {p.body}
      </p>
    </div>
  );
}

/* ---------------- Desktop diagram with SVG connectors ---------------- */

function Diagram() {
  // Canvas size
  const W = 880;
  const H = 560;
  const CX = W / 2;
  const CY = H / 2;

  // Pillar icon positions
  const ICON_R = 28; // radius of the icon circle
  const positions: Record<Pillar["pos"], { x: number; y: number }> = {
    top: { x: CX, y: 55 },
    "right-top": { x: CX + 210, y: 180 },
    "right-bottom": { x: CX + 210, y: 420 },
    "left-top": { x: CX - 210, y: 180 },
    "left-bottom": { x: CX - 210, y: 420 },
  };

  // Core circle radius (reduced for a tighter, lighter core)
  const CORE_R = 108;

  // For each pillar, compute the connection point on the core (toward icon)
  const coreConnect = (pos: { x: number; y: number }) => {
    const dx = pos.x - CX;
    const dy = pos.y - CY;
    const d = Math.hypot(dx, dy);
    return { x: CX + (dx / d) * CORE_R, y: CY + (dy / d) * CORE_R };
  };

  // Build an L-shaped connector path from core point to icon edge
  const buildPath = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const dxSign = Math.sign(to.x - from.x);
    const dySign = Math.sign(to.y - from.y);
    // Stop at icon edge
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const tx = to.x - Math.cos(angle) * ICON_R;
    const ty = to.y - Math.sin(angle) * ICON_R;
    // Right-angle through a midpoint
    const midX = from.x + (tx - from.x) * 0.55 * dxSign * dxSign;
    return `M ${from.x} ${from.y} L ${midX} ${from.y} L ${midX} ${ty} L ${tx} ${ty}`;
  };

  return (
    <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
      <style>{`
        @keyframes os-dash { to { stroke-dashoffset: -36; } }
        @keyframes os-breathe {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.035); opacity: 1; }
        }
        @keyframes os-ring-pulse {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.05); opacity: 0.6; }
        }
        @keyframes os-node-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.6); opacity: 0.55; }
        }
        @keyframes os-core-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        .os-core-group { transform-box: fill-box; transform-origin: center; animation: os-breathe 6s ease-in-out infinite; }
        .os-ring { transform-box: fill-box; transform-origin: center; animation: os-ring-pulse 5s ease-in-out infinite; }
        .os-dash { animation: os-dash 2.4s linear infinite; }
        .os-node { transform-box: fill-box; transform-origin: center; animation: os-node-pulse 2.4s ease-in-out infinite; }
        .os-core-float { animation: os-core-float 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .os-core-group, .os-ring, .os-dash, .os-node, .os-core-float { animation: none !important; }
        }
      `}</style>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        {/* Inner soft ring around core */}
        <circle
          className="os-ring"
          cx={CX}
          cy={CY}
          r={CORE_R + 22}
          fill="none"
          stroke={GREEN_SOFT}
          strokeOpacity={0.35}
          strokeWidth={1}
        />

        {/* Connector paths from core to each icon */}
        {PILLARS.map((p, i) => {
          const to = positions[p.pos];
          const from = coreConnect(to);
          const d = buildPath(from, to);
          return (
            <g key={`conn-${p.key}`}>
              <path
                className="os-dash"
                d={d}
                fill="none"
                stroke={GREEN}
                strokeOpacity={0.55}
                strokeWidth={1.4}
                strokeDasharray="4 5"
                strokeLinecap="round"
                style={{ animationDelay: `${i * -0.4}s` }}
              />
              {/* small node at core end */}
              <circle
                className="os-node"
                cx={from.x}
                cy={from.y}
                r={3.5}
                fill={GREEN}
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            </g>
          );
        })}

        {/* Core circle (filled) */}
        <defs>
          <radialGradient id="core-grad" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#F1FAF3" />
          </radialGradient>
        </defs>
        <g className="os-core-group">
          <circle
            cx={CX}
            cy={CY}
            r={CORE_R}
            fill="url(#core-grad)"
            stroke="rgba(43,168,74,0.22)"
            strokeWidth={1}
          />
        </g>
      </svg>


      {/* Core content (HTML overlay for crisp text) */}
      <div
        className="os-core-float absolute flex flex-col items-center justify-center text-center"
        style={{
          left: `${((CX - CORE_R) / W) * 100}%`,
          top: `${((CY - CORE_R) / H) * 100}%`,
          width: `${((CORE_R * 2) / W) * 100}%`,
          height: `${((CORE_R * 2) / H) * 100}%`,
          paddingTop: "0.5rem",
        }}
      >
        <div
          className="font-display text-[1.51875rem] font-bold leading-none"
          style={{ color: GREEN }}
        >
          The FinEdge Model
        </div>
        <div
          className="mx-auto mt-2 h-[2px] w-6 rounded-full"
          style={{ background: GREEN }}
        />
        <div className="mt-2 text-[12px] leading-snug text-black/80">
          Built to Put<br />Investor Outcomes<br />First
        </div>
      </div>

      {/* Pillars (icons + text) */}
      {PILLARS.map((p) => {
        const pos = positions[p.pos];
        return (
          <PillarNode
            key={p.key}
            pillar={p}
            x={pos.x}
            y={pos.y}
            W={W}
            H={H}
            iconR={ICON_R}
          />
        );
      })}
    </div>
  );
}

function PillarNode({
  pillar,
  x,
  y,
  W,
  H,
  iconR,
}: {
  pillar: Pillar;
  x: number;
  y: number;
  W: number;
  H: number;
  iconR: number;
}) {
  

  // Layout: where does the text block sit relative to the icon?
  // top: title to the right of icon, body under title
  // right-*: text to the right of icon
  // left-*: text to the left of icon (right-aligned)
  const isLeft = pillar.pos.startsWith("left");
  const isTop = pillar.pos === "top";

  // Icon container (absolute)
  const leftPct = (x / W) * 100;
  const topPct = (y / H) * 100;

  // Text block position
  let textStyle: React.CSSProperties;
  if (isTop) {
    textStyle = {
      left: `calc(${leftPct}% + ${iconR + 36}px)`,
      top: `calc(${topPct}% - ${iconR - 4}px)`,
      textAlign: "left",
      width: 200,
    };
  } else if (isLeft) {
    textStyle = {
      right: `calc(${100 - leftPct}% + ${iconR + 12}px)`,
      top: `calc(${topPct}% - 12px)`,
      textAlign: "right",
      width: 200,
    };
  } else {
    textStyle = {
      left: `calc(${leftPct}% + ${iconR + 12}px)`,
      top: `calc(${topPct}% - 12px)`,
      textAlign: "left",
      width: 200,
    };
  }

  return (
    <>
      {/* Icon */}
      <div
        className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 bg-white"
        style={{
          left: `${leftPct}%`,
          top: `${topPct}%`,
          width: iconR * 2,
          height: iconR * 2,
          borderColor: GREEN,
          boxShadow: "0 4px 14px -6px rgba(43,168,74,0.25)",
        }}
      >
        <img src={pillar.icon} alt={pillar.alt} className="h-7 w-7 object-contain" />
      </div>

      {/* Text */}
      <div className="absolute" style={textStyle}>
        <h3 className="text-[17px] font-bold text-black">{pillar.title}</h3>
        <p className="mt-1.5 text-[12px] leading-[1.55] text-black/80">
          {pillar.body}
        </p>
      </div>
    </>
  );
}
