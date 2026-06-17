import { Check } from "lucide-react";

function HumanJudgementDiagram({ outcomes, pop }: { outcomes: string[]; pop: string }) {
  const center = { cx: 220, cy: 220, r: 92 };
  const nodes = [
    { cx: 60,  cy: 80,  rx: 96, ry: 34, label: outcomes[0], anchor: { x: 156, y: 100 } },
    { cx: 280, cy: 60,  rx: 100, ry: 34, label: outcomes[1], anchor: { x: 296, y: 96 } },
    { cx: 290, cy: 340, rx: 100, ry: 34, label: outcomes[2], anchor: { x: 296, y: 348 } },
    { cx: 50,  cy: 350, rx: 96, ry: 34, label: outcomes[3], anchor: { x: 156, y: 358 } },
  ];

  const stroke = `color-mix(in oklab, ${pop} 45%, white)`;
  const glow = `color-mix(in oklab, ${pop} 60%, white)`;
  const ink = `color-mix(in oklab, ${pop} 82%, black)`;

  return (
    <div className="group/diagram relative flex min-h-[460px] items-center justify-center overflow-hidden p-2 sm:p-4">
      {/* Atmospheric arcs */}
      <svg viewBox="0 0 440 440" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="heCenter" cx="50%" cy="42%" r="62%">
            <stop offset="0%" stopColor={`color-mix(in oklab, ${pop} 38%, white)`} />
            <stop offset="55%" stopColor={`color-mix(in oklab, ${pop} 18%, white)`} />
            <stop offset="100%" stopColor={`color-mix(in oklab, ${pop} 6%, white)`} />
          </radialGradient>
          <radialGradient id="heHalo" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor={`color-mix(in oklab, ${pop} 28%, white)`} stopOpacity="0.7" />
            <stop offset="100%" stopColor={`color-mix(in oklab, ${pop} 0%, white)`} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="heNode" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.9" />
            <stop offset="100%" stopColor={`color-mix(in oklab, ${pop} 10%, white)`} stopOpacity="0.85" />
          </linearGradient>
          <filter id="heSoft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
            <feOffset dx="0" dy="3" result="o" />
            <feComponentTransfer><feFuncA type="linear" slope="0.16" /></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Faint orbital arcs */}
        <circle cx="220" cy="220" r="170" fill="none" stroke={stroke} strokeOpacity="0.18" strokeDasharray="1 6" />
        <circle cx="220" cy="220" r="140" fill="none" stroke={stroke} strokeOpacity="0.22" />
        <circle cx="220" cy="220" r="200" fill="url(#heHalo)" />

        {/* Curved connector paths from each node anchor to center edge */}
        {nodes.map((n, i) => {
          const dx = center.cx - n.anchor.x;
          const dy = center.cy - n.anchor.y;
          const len = Math.hypot(dx, dy);
          const ux = dx / len;
          const uy = dy / len;
          const ex = center.cx - ux * center.r;
          const ey = center.cy - uy * center.r;
          const mx = (n.anchor.x + ex) / 2 + uy * 18;
          const my = (n.anchor.y + ey) / 2 - ux * 18;
          return (
            <g key={`p-${i}`}>
              <path
                d={`M ${n.anchor.x} ${n.anchor.y} Q ${mx} ${my} ${ex} ${ey}`}
                fill="none"
                stroke={stroke}
                strokeWidth="1"
                strokeDasharray="2 4"
                className="transition-all duration-700 group-hover/diagram:[stroke-opacity:1]"
                strokeOpacity="0.7"
              />
              <circle cx={ex} cy={ey} r="2.5" fill={glow} />
              <circle cx={n.anchor.x} cy={n.anchor.y} r="2.5" fill={glow} />
            </g>
          );
        })}

        {/* Center organic core */}
        <circle
          cx={center.cx}
          cy={center.cy}
          r={center.r + 14}
          fill="url(#heHalo)"
          className="transition-opacity duration-700 group-hover/diagram:opacity-100"
          opacity="0.8"
        />
        <circle
          cx={center.cx}
          cy={center.cy}
          r={center.r}
          fill="url(#heCenter)"
          stroke={`color-mix(in oklab, ${pop} 35%, white)`}
          strokeWidth="1"
          filter="url(#heSoft)"
        />

        {/* Outcome capsule shapes */}
        {nodes.map((n, i) => (
          <g key={`n-${i}`} className="transition-transform duration-500 [transform-box:fill-box] [transform-origin:center] group-hover/diagram:-translate-y-[3px]">
            <rect
              x={n.cx}
              y={n.cy}
              width={n.rx * 2}
              height={n.ry * 2}
              rx={n.ry}
              ry={n.ry}
              fill="url(#heNode)"
              stroke={`color-mix(in oklab, ${pop} 22%, white)`}
              strokeWidth="1"
              filter="url(#heSoft)"
            />
          </g>
        ))}
      </svg>

      {/* Center label */}
      <div
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2 text-center"
        style={{ left: `${(center.cx / 440) * 100}%`, top: `${(center.cy / 440) * 100}%` }}
      >
        <div
          className="text-[10px] font-semibold uppercase tracking-[0.28em]"
          style={{ color: `color-mix(in oklab, ${pop} 65%, black)` }}
        >
          Human
        </div>
        <div
          className="mt-1 text-base font-semibold tracking-tight sm:text-lg"
          style={{ color: ink }}
        >
          Judgement
        </div>
      </div>

      {/* Outcome labels positioned over capsules */}
      {nodes.map((n, i) => (
        <div
          key={`l-${i}`}
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2 px-3 text-center"
          style={{
            left: `${((n.cx + n.rx) / 440) * 100}%`,
            top: `${((n.cy + n.ry) / 440) * 100}%`,
            width: `${((n.rx * 2) / 440) * 100}%`,
          }}
        >
          <p
            className="text-[11px] font-medium leading-tight tracking-tight sm:text-[12px]"
            style={{ color: ink }}
          >
            {n.label}
          </p>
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
    aura: "var(--aura-mint)",
    pop: "var(--pop-mint)",
  },
  {
    index: "02",
    pillar: "Technology Infrastructure",
    title: "The Shared Decision Environment",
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
          <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight whitespace-nowrap text-foreground sm:text-4xl lg:text-[2.75rem]">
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
                <article
                  className="relative flex flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-background shadow-[0_30px_80px_-40px_rgba(15,23,42,0.35)] min-h-[500px] lg:min-h-[540px]"
                  style={{
                    background: `linear-gradient(160deg, color-mix(in oklab, ${card.aura} 28%, white) 0%, color-mix(in oklab, ${card.aura} 8%, white) 55%, white 100%)`,
                  }}
                >
                  <div
                    className={
                      card.index === "01"
                        ? "grid flex-1 gap-10 p-8 sm:p-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)] lg:gap-12 lg:p-14"
                        : "grid flex-1 gap-10 p-8 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14 lg:p-14"
                    }
                  >
                    {/* Left */}
                    <div className="flex flex-col">
                      <div
                        className="inline-flex h-10 w-fit items-center rounded-full px-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
                        style={{
                          background: `color-mix(in oklab, ${card.pop} 18%, white)`,
                          color: `color-mix(in oklab, ${card.pop} 80%, black)`,
                        }}
                      >
                        {card.index} · {card.pillar}
                      </div>
                      <h3 className="mt-6 text-2xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-3xl lg:text-[2rem]">
                        {card.title}
                      </h3>
                      {card.index === "01" ? (
                        <div className="mt-6 flex flex-col gap-5">
                          <p className="text-lg font-medium leading-snug tracking-tight text-foreground sm:text-xl">
                            Markets are complex. Life is unpredictable.
                          </p>
                          <p className="text-[15px] leading-relaxed text-foreground/70 sm:text-base">
                            Important financial decisions require judgement, perspective, and context.
                          </p>
                          <p
                            className="text-[15px] font-medium leading-relaxed sm:text-[17px]"
                            style={{
                              color: `color-mix(in oklab, ${card.pop} 78%, black)`,
                            }}
                          >
                            Our dedicated investment managers are focused not on transactions, but on co-owning your goals over the long term.
                          </p>
                        </div>
                      ) : (
                        <p className="mt-5 text-[15px] leading-relaxed text-foreground/75 sm:text-base">
                          {card.body}
                        </p>
                      )}
                    </div>

                    {/* Right */}
                    {card.index === "01" ? (
                      <JudgementOutcomeDiagram outcomes={card.enables} pop={card.pop} />
                    ) : (
                      <div className="rounded-2xl border border-foreground/10 bg-white/60 p-6 backdrop-blur-sm sm:p-8">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground/60">
                          This enables
                        </p>
                        <ul className="mt-5 space-y-4">
                          {card.enables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-[15px] leading-snug text-foreground/85 sm:text-base"
                            >
                              <span
                                className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full"
                                style={{
                                  background: `color-mix(in oklab, ${card.pop} 22%, white)`,
                                  color: `color-mix(in oklab, ${card.pop} 75%, black)`,
                                }}
                              >
                                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
