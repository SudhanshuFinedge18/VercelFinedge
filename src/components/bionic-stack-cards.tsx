import * as React from "react";


function HumanJudgementDiagram({ outcomes, pop }: { outcomes: string[]; pop: string }) {
  // outcomes order: [informed, confidence, behavioural, continuity]
  const tiles = [
    { eyebrow: "\u00A0", label: outcomes[0], variant: "scene" as const },
    { eyebrow: "\u00A0", label: outcomes[1], variant: "light" as const },
    { eyebrow: "\u00A0", label: outcomes[2], variant: "light" as const },
    { eyebrow: "\u00A0", label: outcomes[3], variant: "scene" as const },
  ];

  const styleFor = (v: "deep" | "cream" | "light" | "scene") => {
    switch (v) {
      case "deep":
        return {
          background: `linear-gradient(155deg, color-mix(in oklab, ${pop} 52%, white) 0%, color-mix(in oklab, ${pop} 34%, white) 100%)`,
          borderColor: `color-mix(in oklab, ${pop} 42%, white)`,
          eyebrowColor: `color-mix(in oklab, ${pop} 22%, white)`,
          textColor: `color-mix(in oklab, ${pop} 88%, black)`,
        };
      case "cream":
        return {
          background: `linear-gradient(155deg, #f6f0e3 0%, #ece2cc 100%)`,
          borderColor: `#d8c79f`,
          eyebrowColor: `#8a7449`,
          textColor: `#3d3424`,
        };
      case "light":
        return {
          background: `linear-gradient(155deg, color-mix(in oklab, ${pop} 11%, white) 0%, color-mix(in oklab, ${pop} 5%, white) 100%)`,
          borderColor: `color-mix(in oklab, ${pop} 20%, white)`,
          eyebrowColor: `color-mix(in oklab, ${pop} 65%, black)`,
          textColor: `color-mix(in oklab, ${pop} 82%, black)`,
        };
      case "scene":
        return {
          background: `
            radial-gradient(120% 80% at 80% 20%, color-mix(in oklab, ${pop} 34%, white) 0%, transparent 60%),
            linear-gradient(155deg, color-mix(in oklab, ${pop} 18%, white) 0%, color-mix(in oklab, ${pop} 9%, white) 100%)
          `,
          borderColor: `color-mix(in oklab, ${pop} 28%, white)`,
          eyebrowColor: `color-mix(in oklab, ${pop} 65%, black)`,
          textColor: `color-mix(in oklab, ${pop} 88%, black)`,
        };
    }
  };

  return (
    <div className="relative flex min-h-[68px] items-center justify-center">
      {/* Center label */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <div
          className="flex h-[88px] w-[88px] items-center justify-center rounded-full border text-center shadow-[0_4px_12px_-4px_rgba(15,23,42,0.18)] backdrop-blur-sm"
          style={{
            background: `color-mix(in oklab, ${pop} 8%, white)`,
            borderColor: `color-mix(in oklab, ${pop} 35%, white)`,
          }}
        >
          <span
            className="text-[10px] font-bold uppercase leading-tight"
            style={{
              color: `color-mix(in oklab, ${pop} 70%, black)`,
              letterSpacing: "0.06em",
            }}
          >
            What This
            <br />
            Enables
          </span>
        </div>
      </div>
      <div className="grid h-full w-full grid-cols-2 gap-1">
        {tiles.map((t, i) => {
          const s = styleFor(t.variant);
          return (
            <div
              key={i}
              className="relative flex min-h-[28px] flex-col items-center justify-center overflow-hidden rounded-xl border p-1 shadow-[0_6px_16px_-12px_rgba(15,23,42,0.22)]"
              style={{ background: s.background, borderColor: s.borderColor }}
            >
              {t.variant === "scene" && (
                <svg
                  viewBox="0 0 200 120"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full opacity-70"
                  aria-hidden="true"
                >
                  <path
                    d="M0,110 C30,90 55,95 85,80 C115,65 140,75 170,60 C185,52 195,55 200,52 L200,120 L0,120 Z"
                    fill={`color-mix(in oklab, ${pop} 28%, white)`}
                  />
                  <path
                    d="M0,118 C40,108 70,112 100,100 C140,86 170,94 200,82 L200,120 L0,120 Z"
                    fill={`color-mix(in oklab, ${pop} 45%, white)`}
                    opacity="0.8"
                  />
                </svg>
              )}
              <p
                className="relative text-center text-[8px] font-semibold uppercase tracking-[0.2em] leading-snug"
                style={{ color: s.eyebrowColor }}
              >
                {t.eyebrow}
              </p>
              <p
                className="relative mt-1 text-center text-[12px] font-semibold leading-[1.3] tracking-tight sm:text-[13px]"
                style={{ color: s.textColor }}
              >
                {t.label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SystemPanel({
  eyebrow,
  items,
  pop,
  align,
}: {
  eyebrow: string;
  items: string[];
  pop: string;
  align: "left" | "right";
}) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-4 backdrop-blur-md sm:p-5"
      style={{
        background: `linear-gradient(${align === "right" ? "135deg" : "225deg"}, color-mix(in oklab, ${pop} 14%, white) 0%, color-mix(in oklab, ${pop} 4%, white) 100%)`,
        borderColor: `color-mix(in oklab, ${pop} 28%, white)`,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.55), 0 8px 24px -18px color-mix(in oklab, ${pop} 50%, transparent)`,
      }}
    >
      <p
        className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${align === "right" ? "text-right lg:text-right" : "text-left lg:text-left"}`}
        style={{ color: `color-mix(in oklab, ${pop} 75%, black)` }}
      >
        {eyebrow}
      </p>
      <div className={`mt-3 flex flex-wrap gap-1.5 ${align === "right" ? "justify-start lg:justify-end" : "justify-start"}`}>
        {items.map((it) => (
          <span
            key={it}
            className="rounded-full border bg-white/70 px-2.5 py-1 text-[12px] font-medium text-foreground/85"
            style={{ borderColor: `color-mix(in oklab, ${pop} 25%, white)` }}
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

function AiIntelligenceLoop({ outcomes, pop }: { outcomes: string[]; pop: string }) {
  const uid = React.useId().replace(/:/g, "");
  const mint = "var(--pop-mint)";
  const ringSoft = `color-mix(in oklab, ${pop} 16%, white)`;
  const ringMid = `color-mix(in oklab, ${pop} 34%, white)`;
  const arcStrong = `color-mix(in oklab, ${pop} 58%, white)`;
  const dotColor = `color-mix(in oklab, ${pop} 55%, white)`;
  const textColor = `color-mix(in oklab, ${pop} 80%, black)`;
  const glowLav = `color-mix(in oklab, ${pop} 38%, white)`;
  const glowMint = `color-mix(in oklab, ${mint} 38%, white)`;
  const coreTop = `color-mix(in oklab, ${pop} 12%, white)`;
  const coreBot = `color-mix(in oklab, ${pop} 30%, white)`;
  const nodeBg = `color-mix(in oklab, ${pop} 9%, white)`;
  const nodeBorder = `color-mix(in oklab, ${pop} 36%, white)`;

  // Node radius — reduced slightly to give side outcome boxes breathing room
  const R = 115;
  const nodes = [
    { x: 200, y: 200 - R, place: "top-[3%] left-1/2 -translate-x-1/2", align: "items-center text-center" },
    { x: 200 + R, y: 200, place: "right-[2%] top-1/2 -translate-y-1/2", align: "items-start text-left" },
    { x: 200, y: 200 + R, place: "bottom-[3%] left-1/2 -translate-x-1/2", align: "items-center text-center" },
    { x: 200 - R, y: 200, place: "left-[2%] top-1/2 -translate-y-1/2", align: "items-end text-right" },
  ];

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center sm:max-w-[400px]">
      {/* Soft dual radial halo behind the system (lavender + mint) */}
      <div
        className="pointer-events-none absolute inset-[4%] rounded-full blur-2xl"
        style={{
          background: `radial-gradient(circle at 35% 35%, ${glowLav} 0%, transparent 60%), radial-gradient(circle at 70% 70%, ${glowMint} 0%, transparent 60%)`,
          opacity: 0.6,
        }}
        aria-hidden="true"
      />

      {/* Faint grid texture — masked into a soft disc */}
      <svg viewBox="0 0 400 400" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={`grid-${uid}`} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke={ringSoft} strokeWidth="0.4" />
          </pattern>
          <radialGradient id={`mask-${uid}`}>
            <stop offset="35%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id={`gridmask-${uid}`}>
            <rect width="400" height="400" fill={`url(#mask-${uid})`} />
          </mask>
        </defs>
        <rect width="400" height="400" fill={`url(#grid-${uid})`} mask={`url(#gridmask-${uid})`} opacity="0.55" />
      </svg>

      {/* Counter-rotating outer dashed orbit */}
      <div className="pointer-events-none absolute inset-0 bionic-orb-rot" style={{ animationDuration: '70s', animationDirection: 'reverse' }}>
        <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
          <circle cx="200" cy="200" r="188" fill="none" stroke={ringMid} strokeWidth="0.6" strokeDasharray="1 9" opacity="0.55" />
        </svg>
      </div>

      {/* Slow-rotating mid texture orbit */}
      <div className="pointer-events-none absolute inset-0 bionic-orb-rot" style={{ animationDuration: '55s' }}>
        <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
          <circle cx="200" cy="200" r="170" fill="none" stroke={ringSoft} strokeWidth="0.5" strokeDasharray="3 7" opacity="0.5" />
        </svg>
      </div>

      {/* Static structural SVG: layered translucent discs + flowing arcs + node connectors */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`arc1-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={arcStrong} stopOpacity="0" />
            <stop offset="50%" stopColor={arcStrong} stopOpacity="0.9" />
            <stop offset="100%" stopColor={glowMint} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`arc2-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={glowMint} stopOpacity="0" />
            <stop offset="50%" stopColor={arcStrong} stopOpacity="0.8" />
            <stop offset="100%" stopColor={arcStrong} stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`disc-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={glowLav} stopOpacity="0.0" />
            <stop offset="70%" stopColor={glowLav} stopOpacity="0.10" />
            <stop offset="100%" stopColor={glowLav} stopOpacity="0.0" />
          </radialGradient>
          <radialGradient id={`coreRing-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="60%" stopColor={glowLav} stopOpacity="0" />
            <stop offset="85%" stopColor={glowLav} stopOpacity="0.55" />
            <stop offset="100%" stopColor={glowMint} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Layered translucent discs for depth */}
        <circle cx="200" cy="200" r="160" fill={`url(#disc-${uid})`} />
        <circle cx="200" cy="200" r="120" fill={`url(#disc-${uid})`} />

        {/* Layered orbital tracks */}
        <circle cx="200" cy="200" r={R} fill="none" stroke={ringMid} strokeWidth="1" opacity="0.5" />
        <circle cx="200" cy="200" r="112" fill="none" stroke={ringSoft} strokeWidth="0.7" opacity="0.55" />
        <circle cx="200" cy="200" r="88" fill="none" stroke={ringSoft} strokeWidth="0.5" strokeDasharray="3 5" opacity="0.45" />

        {/* Soft gradient ring around the centre core */}
        <circle cx="200" cy="200" r="78" fill={`url(#coreRing-${uid})`} />

        {/* Flowing gradient arcs suggesting continuous motion between nodes */}
        <path d={`M 200 ${200 - R} A ${R} ${R} 0 0 1 ${200 + R} 200`} fill="none" stroke={`url(#arc1-${uid})`} strokeWidth="2.8" strokeLinecap="round" />
        <path d={`M ${200 + R} 200 A ${R} ${R} 0 0 1 200 ${200 + R}`} fill="none" stroke={`url(#arc2-${uid})`} strokeWidth="2.8" strokeLinecap="round" />
        <path d={`M 200 ${200 + R} A ${R} ${R} 0 0 1 ${200 - R} 200`} fill="none" stroke={`url(#arc1-${uid})`} strokeWidth="2.8" strokeLinecap="round" />
        <path d={`M ${200 - R} 200 A ${R} ${R} 0 0 1 200 ${200 - R}`} fill="none" stroke={`url(#arc2-${uid})`} strokeWidth="2.8" strokeLinecap="round" />

        {/* Connectors from core to each node — stronger so nodes feel integrated */}
        {nodes.map((n, i) => {
          const dx = n.x - 200;
          const dy = n.y - 200;
          const len = Math.hypot(dx, dy);
          const ux = dx / len;
          const uy = dy / len;
          const x1 = 200 + ux * 62; // start at core edge
          const y1 = 200 + uy * 62;
          const x2 = n.x - ux * 14; // stop just before node halo
          const y2 = n.y - uy * 14;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={ringMid}
              strokeWidth="1"
              opacity="0.6"
            />
          );
        })}

        {/* Signal particles along the outer orbit */}
        <g opacity="0.6">
          {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 200 + R * Math.cos(rad);
            const y = 200 + R * Math.sin(rad);
            return <circle key={deg} cx={x} cy={y} r="1" fill={dotColor} />;
          })}
        </g>

        {/* Node anchor halos */}
        {nodes.map((n, i) => (
          <g key={`a-${i}`}>
            <circle cx={n.x} cy={n.y} r="16" fill={glowLav} opacity="0.22" />
            <circle cx={n.x} cy={n.y} r="7" fill={dotColor} opacity="0.95" />
            <circle cx={n.x} cy={n.y} r="2.8" fill="white" opacity="0.95" />
          </g>
        ))}
      </svg>

      {/* Premium glass intelligence core */}
      <div className="relative z-10">
        <div
          className="absolute inset-0 -m-4 rounded-full blur-2xl"
          style={{
            background: `radial-gradient(circle at 35% 35%, ${glowLav} 0%, transparent 65%), radial-gradient(circle at 70% 70%, ${glowMint} 0%, transparent 65%)`,
            opacity: 0.8,
          }}
          aria-hidden="true"
        />
        <div
          className="relative flex h-[118px] w-[118px] flex-col items-center justify-center rounded-full border backdrop-blur-md sm:h-[132px] sm:w-[132px]"
          style={{
            background: `linear-gradient(155deg, ${coreTop} 0%, ${coreBot} 100%)`,
            borderColor: `color-mix(in oklab, ${pop} 42%, white)`,
            boxShadow: `0 14px 36px -10px color-mix(in oklab, ${pop} 38%, transparent), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -10px 22px -10px color-mix(in oklab, ${pop} 28%, transparent)`,
          }}
        >
          {/* Inner concentric accent */}
          <div
            className="absolute inset-2 rounded-full border"
            style={{ borderColor: `color-mix(in oklab, ${pop} 24%, white)`, opacity: 0.65 }}
            aria-hidden="true"
          />
          <span className="relative text-[9px] font-bold uppercase leading-tight tracking-[0.2em] sm:text-[10px]" style={{ color: textColor }}>
            What This
          </span>
          <span className="relative text-[9px] font-bold uppercase leading-tight tracking-[0.2em] sm:text-[10px]" style={{ color: textColor }}>
            Enables
          </span>
        </div>
      </div>

      {/* Outcome nodes — integrated chips anchored to the loop */}
      {outcomes.slice(0, 4).map((text, i) => (
        <div key={i} className={`absolute ${nodes[i].place} flex ${nodes[i].align} w-[140px] sm:w-[152px] z-10`}>
          <div
            className="rounded-xl border px-3 py-2 backdrop-blur-sm"
            style={{
              background: `color-mix(in oklab, ${nodeBg} 94%, transparent)`,
              borderColor: nodeBorder,
              boxShadow: `0 8px 20px -10px color-mix(in oklab, ${pop} 45%, transparent)`,
            }}
          >
            <p className="text-[11px] font-semibold leading-snug sm:text-[12px]" style={{ color: textColor }}>
              {text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

type Card = {
  index: string;
  pillar: string;
  title: string;
  body: string;
  enables: string[];
  aura: string;
  pop: string;
};

const CARDS: Card[] = [
  {
    index: "01",
    pillar: "Human Expertise",
    title: "Human Judgement Layer",
    body: "Markets are complex. Life is unpredictable. Important financial decisions require judgement, perspective, and context. Our dedicated investment managers are focused not on transactions, but on co-owning your goals over the long term.",
    enables: [
      "More informed decision-making",
      "Greater confidence during market volatility",
      "Ongoing behavioural guidance",
      "Long-term relationship continuity",
    ],
    aura: "var(--aura-lavender)",
    pop: "var(--pop-lavender)",
  },
  {
    index: "02",
    pillar: "Technology Stack",
    title: "The Joint Decision Environment",
    body: "We built a shared investing environment where goals, plans, portfolios, and conversations stay connected. Our proprietary technology platforms bring this to life. Dreams into Action (DiA) helps clients and Investment Managers collaborate around goals, plans, portfolios, and decisions. Advisor Central helps Investment Managers maintain continuity, context, and personalised engagement over time.",
    enables: [
      "Greater visibility",
      "Better continuity",
      "Collaborative decision-making",
      "More personalised engagement",
    ],
    aura: "var(--aura-sky)",
    pop: "var(--pop-sky)",
  },
  {
    index: "03",
    pillar: "AI Intelligence",
    title: "AI That Strengthens Human Expertise",
    body: "We do not use AI to replace human relationships. We use it to strengthen them. Our AI helps identify patterns, improve communication, prioritise engagement, and deliver more consistent support.",
    enables: [
      "Better context and insights",
      "More proactive engagement",
      "Stronger review quality",
      "Greater consistency across your experience",
    ],
    aura: "var(--aura-lavender)",
    pop: "var(--pop-lavender)",
  },
];

export function BionicStackCards() {
  return (
    <section className="relative px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Intro */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold leading-[1.15] tracking-tight whitespace-nowrap text-foreground sm:text-3xl lg:text-[2rem]">
            How Was This Framework Brought To Life?
          </h2>
          <p className="mt-2 text-base text-foreground/70 sm:text-lg">
            By hardcoding it into our AI-Enabled Bionic Investing Model.
          </p>
        </div>

        {/* Stack */}
        <div className="mt-8 sm:mt-10">
          {CARDS.map((card, i) => {
            const topRem = 5 + i * 1.25;
            return (
              <div
                key={card.index}
                className="sticky"
                style={{
                  top: `${topRem}rem`,
                  marginBottom: i === CARDS.length - 1 ? 0 : "2rem",
                  zIndex: 10 + i,
                }}
              >
                {card.index === "01" ? (
                  <article
                    className="group/he relative flex flex-col overflow-hidden rounded-[28px] border border-emerald-900/5 min-h-[340px] lg:min-h-[360px] shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35),0_2px_6px_-2px_rgba(15,23,42,0.08)]"
                    style={{
                      background: `
                        radial-gradient(120% 90% at 85% 15%, color-mix(in oklab, ${card.pop} 14%, white) 0%, transparent 55%),
                        radial-gradient(100% 80% at 10% 95%, color-mix(in oklab, ${card.pop} 9%, white) 0%, transparent 60%),
                        linear-gradient(160deg, color-mix(in oklab, ${card.pop} 6%, white) 0%, white 60%, white 100%)
                      `,
                    }}
                  >
                    {/* Faint atmospheric glow */}
                    <div
                      className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
                      style={{ background: `radial-gradient(circle, color-mix(in oklab, ${card.pop} 22%, white) 0%, transparent 70%)` }}
                    />
                    <div className="relative grid flex-1 gap-8 p-8 sm:p-10 lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:gap-10 lg:p-14">
                      {/* Left — editorial content */}
                      <div className="flex flex-col">
                        <div
                          className="inline-flex h-9 w-fit items-center rounded-full border px-3.5 text-[10.5px] font-semibold uppercase tracking-[0.28em]"
                          style={{
                            background: `color-mix(in oklab, ${card.pop} 10%, white)`,
                            borderColor: `color-mix(in oklab, ${card.pop} 25%, white)`,
                            color: `color-mix(in oklab, ${card.pop} 82%, black)`,
                          }}
                        >
                          {card.index}
                        </div>

                        <h3 className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-foreground/70">
                          {card.pillar}
                        </h3>

                        <p className="mt-3 text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[2rem] lg:text-[2.25rem]">
                          {card.title}
                        </p>

                        <p className="mt-5 text-xl font-medium leading-[1.25] tracking-tight text-foreground sm:text-[1.4rem]">
                          Markets are complex.
                          <br />
                          Life is unpredictable.
                        </p>

                        <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.24em] text-foreground/55">
                          Important financial decisions require
                        </p>
                        <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                          {["Judgement", "Perspective", "Context"].map((w, idx) => (
                            <span key={w} className="flex items-baseline gap-2">
                              <span
                                className="text-lg font-semibold tracking-tight sm:text-xl"
                                style={{ color: `color-mix(in oklab, ${card.pop} 78%, black)` }}
                              >
                                {w}
                              </span>
                              {idx < 2 && (
                                <span
                                  className="inline-block h-1 w-1 rounded-full"
                                  style={{ background: `color-mix(in oklab, ${card.pop} 50%, white)` }}
                                />
                              )}
                            </span>
                          ))}
                        </div>

                        <div
                          className="my-7 h-px w-16"
                          style={{ background: `linear-gradient(to right, color-mix(in oklab, ${card.pop} 45%, white), transparent)` }}
                        />

                        <p className="text-[16px] font-medium leading-[1.5] tracking-tight text-foreground/85 sm:text-[17px]">
                          Our dedicated investment managers are focused{" "}
                          <span style={{ color: `color-mix(in oklab, ${card.pop} 80%, black)` }} className="font-semibold">
                            not on transactions
                          </span>
                          , but on{" "}
                          <span style={{ color: `color-mix(in oklab, ${card.pop} 80%, black)` }} className="font-semibold">
                            co-owning your goals
                          </span>{" "}
                          over the long term.
                        </p>
                      </div>

                      {/* Right — integrated diagram */}
                      <HumanJudgementDiagram outcomes={card.enables} pop={card.pop} />
                    </div>
                  </article>
                ) : card.index === "02" ? (
                  <article
                    className="relative flex flex-col overflow-hidden rounded-3xl border border-foreground/10 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.35)] min-h-[500px] lg:min-h-[540px]"
                    style={{
                      background: `
                        radial-gradient(80% 60% at 50% 0%, color-mix(in oklab, ${card.pop} 14%, white) 0%, transparent 70%),
                        linear-gradient(180deg, color-mix(in oklab, ${card.aura} 26%, white) 0%, color-mix(in oklab, ${card.aura} 8%, white) 55%, white 100%)
                      `,
                    }}
                  >
                    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18]">
                      <defs>
                        <pattern id="dse-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                          <path d="M28 0H0V28" fill="none" stroke={`color-mix(in oklab, ${card.pop} 35%, white)`} strokeWidth="0.5" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#dse-grid)" />
                    </svg>

                    <div className="relative flex flex-1 flex-col p-8 sm:p-10 lg:p-14">
                      {/* Top — centred */}
                      <div className="mx-auto max-w-2xl text-center">
                        <div
                          className="inline-flex h-10 items-center rounded-full px-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
                          style={{
                            background: `color-mix(in oklab, ${card.pop} 18%, white)`,
                            color: `color-mix(in oklab, ${card.pop} 80%, black)`,
                          }}
                        >
                          {card.index}
                        </div>
                        <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-foreground/70">
                          {card.pillar}
                        </h3>
                        <p className="mt-2 text-2xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-3xl lg:text-[2rem]">
                          {card.title}
                        </p>
                        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-foreground/70 sm:text-base">
                          We built a shared investing environment where goals, plans, portfolios, and conversations stay connected.
                        </p>
                      </div>

                      {/* Middle — horizontal connected diagram */}
                      <div className="relative mt-7 flex-1">
                        <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto_1fr] lg:gap-2">
                          <SystemPanel
                            eyebrow="Dreams into Action"
                            items={["Goals", "Plans", "Portfolios"]}
                            pop={card.pop}
                            align="right"
                          />

                          <div className="relative flex items-center justify-center py-2 lg:py-0">
                            <div
                              className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 lg:block"
                              style={{
                                background: `linear-gradient(to right, transparent, color-mix(in oklab, ${card.pop} 50%, white) 20%, color-mix(in oklab, ${card.pop} 50%, white) 80%, transparent)`,
                              }}
                            />
                            <div
                              className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 lg:hidden"
                              style={{
                                background: `linear-gradient(to bottom, transparent, color-mix(in oklab, ${card.pop} 50%, white) 20%, color-mix(in oklab, ${card.pop} 50%, white) 80%, transparent)`,
                              }}
                            />
                            <div
                              className="relative z-10 flex h-[108px] w-[108px] flex-col items-center justify-center rounded-full border text-center backdrop-blur-md"
                              style={{
                                background: `radial-gradient(circle at 50% 35%, color-mix(in oklab, ${card.pop} 22%, white) 0%, color-mix(in oklab, ${card.pop} 8%, white) 100%)`,
                                borderColor: `color-mix(in oklab, ${card.pop} 35%, white)`,
                                boxShadow: `0 10px 30px -12px color-mix(in oklab, ${card.pop} 40%, transparent), inset 0 1px 0 rgba(255,255,255,0.6)`,
                              }}
                            >
                              <span
                                className="text-[8.5px] font-bold uppercase leading-tight tracking-[0.14em]"
                                style={{ color: `color-mix(in oklab, ${card.pop} 78%, black)` }}
                              >
                                Shared
                                <br />
                                Decision
                                <br />
                                Environment
                              </span>
                            </div>
                          </div>

                          <SystemPanel
                            eyebrow="Advisor Central"
                            items={["Conversations", "Context", "Continuity"]}
                            pop={card.pop}
                            align="left"
                          />
                        </div>
                      </div>

                      {/* Bottom — enablement chips */}
                      <div className="mt-7">
                        <p className="text-center text-[10.5px] font-semibold uppercase tracking-[0.24em] text-foreground/55">
                          This enables
                        </p>
                        <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-4">
                          {card.enables.map((item) => (
                            <div
                              key={item}
                              className="rounded-xl border px-3 py-2.5 text-center text-[12.5px] font-medium leading-snug text-foreground/85 sm:text-[13px]"
                              style={{
                                background: `color-mix(in oklab, ${card.pop} 7%, white)`,
                                borderColor: `color-mix(in oklab, ${card.pop} 22%, white)`,
                              }}
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                ) : (
                  <article
                    className="relative flex flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-background shadow-[0_30px_80px_-40px_rgba(15,23,42,0.35)] min-h-[500px] lg:min-h-[540px]"
                    style={{
                      background: `linear-gradient(160deg, color-mix(in oklab, ${card.aura} 28%, white) 0%, color-mix(in oklab, ${card.aura} 8%, white) 55%, white 100%)`,
                    }}
                  >
                    <div className="grid flex-1 gap-10 p-8 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14 lg:p-14">
                      {/* Left — intelligence loop diagram */}
                      <div className="flex items-center justify-center">
                        <AiIntelligenceLoop outcomes={card.enables} pop={card.pop} />
                      </div>

                      {/* Right — editorial content */}
                      <div className="flex flex-col justify-center">
                        <div
                          className="inline-flex h-10 w-fit items-center rounded-full px-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
                          style={{
                            background: `color-mix(in oklab, ${card.pop} 18%, white)`,
                            color: `color-mix(in oklab, ${card.pop} 80%, black)`,
                          }}
                        >
                          {card.index}
                        </div>

                        <h3 className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-foreground/70">
                          {card.pillar}
                        </h3>

                        <p className="mt-2 text-2xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-3xl lg:text-[2rem]">
                          {card.title}
                        </p>

                        <p className="mt-5 text-[15px] leading-relaxed text-foreground/75 sm:text-base">
                          {card.body}
                        </p>
                      </div>
                    </div>
                  </article>
                )}

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
