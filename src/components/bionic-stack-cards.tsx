import { Check } from "lucide-react";

function JudgementOutcomeDiagram({
  outcomes,
  pop,
}: {
  outcomes: string[];
  pop: string;
}) {
  // 4 petals around a central node
  const petals = [
    { angle: -135, label: outcomes[0] },
    { angle: -45, label: outcomes[1] },
    { angle: 45, label: outcomes[2] },
    { angle: 135, label: outcomes[3] },
  ];

  return (
    <div
      className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-2xl border border-foreground/10 p-6 backdrop-blur-sm sm:p-8"
      style={{
        background: `radial-gradient(ellipse at center, color-mix(in oklab, ${pop} 8%, white) 0%, color-mix(in oklab, ${pop} 3%, white) 60%, white 100%)`,
      }}
    >
      <div className="relative aspect-square w-full max-w-[460px]">
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="petalGrad" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={`color-mix(in oklab, ${pop} 35%, white)`}
                stopOpacity="0.9"
              />
              <stop
                offset="100%"
                stopColor={`color-mix(in oklab, ${pop} 10%, white)`}
                stopOpacity="0.15"
              />
            </radialGradient>
            <linearGradient id="strokeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={`color-mix(in oklab, ${pop} 70%, black)`} stopOpacity="0.55" />
              <stop offset="100%" stopColor={`color-mix(in oklab, ${pop} 30%, white)`} stopOpacity="0.25" />
            </linearGradient>
            <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
              <feOffset dx="0" dy="3" result="off" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.25" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Petals: organic teardrop shapes radiating from center */}
          {petals.map((p, i) => {
            const cx = 200;
            const cy = 200;
            return (
              <g key={i} transform={`rotate(${p.angle} ${cx} ${cy})`}>
                <path
                  d="M 200 200 C 230 130, 270 90, 320 70 C 300 120, 270 160, 230 195 Z"
                  fill="url(#petalGrad)"
                  stroke="url(#strokeGrad)"
                  strokeWidth="1.2"
                  filter="url(#softShadow)"
                />
                {/* connecting curved line back into center */}
                <path
                  d="M 200 200 Q 250 130 305 85"
                  fill="none"
                  stroke={`color-mix(in oklab, ${pop} 55%, black)`}
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
              </g>
            );
          })}

          {/* Center halo */}
          <circle
            cx="200"
            cy="200"
            r="62"
            fill="white"
            stroke={`color-mix(in oklab, ${pop} 50%, white)`}
            strokeWidth="1"
            filter="url(#softShadow)"
          />
          <circle
            cx="200"
            cy="200"
            r="50"
            fill={`color-mix(in oklab, ${pop} 18%, white)`}
          />
        </svg>

        {/* Center label */}
        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
          <div
            className="text-[10px] font-semibold uppercase tracking-[0.22em]"
            style={{ color: `color-mix(in oklab, ${pop} 70%, black)` }}
          >
            Human
          </div>
          <div
            className="text-[13px] font-semibold tracking-tight sm:text-sm"
            style={{ color: `color-mix(in oklab, ${pop} 80%, black)` }}
          >
            Judgement
          </div>
        </div>

        {/* Outcome labels (positioned at 4 corners) */}
        {[
          { pos: "top-[6%] left-[4%] text-left", text: outcomes[0] },
          { pos: "top-[6%] right-[4%] text-right", text: outcomes[1] },
          { pos: "bottom-[6%] right-[4%] text-right", text: outcomes[2] },
          { pos: "bottom-[6%] left-[4%] text-left", text: outcomes[3] },
        ].map((o, i) => (
          <div
            key={i}
            className={`absolute z-10 max-w-[42%] ${o.pos}`}
          >
            <p
              className="text-[12.5px] font-medium leading-snug text-foreground/85 sm:text-[13.5px]"
            >
              {o.text}
            </p>
          </div>
        ))}
      </div>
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
