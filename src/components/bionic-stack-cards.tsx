import { Check } from "lucide-react";

function HumanJudgementDiagram({ outcomes, pop }: { outcomes: string[]; pop: string }) {
  // Four-petal organic system. Outcomes order: [top, right, bottom, left]
  // outcomes prop is [informed, confidence, behavioural, continuity]
  // We want: top=informed, right=confidence, bottom=continuity, left=behavioural
  const top = outcomes[0];
  const right = outcomes[1];
  const bottom = outcomes[3];
  const left = outcomes[2];

  const cx = 300;
  const cy = 230;
  // Petal geometry — long axis points outward from centre
  const petals = [
    { id: "top",    cx, cy: 110, rx: 138, ry: 108, label: top,    tx: cx, ty: 78,  align: "middle" as const },
    { id: "right",  cx: 480, cy, rx: 138, ry: 108, label: right,  tx: 510, ty: cy, align: "middle" as const },
    { id: "bottom", cx, cy: 350, rx: 138, ry: 108, label: bottom, tx: cx, ty: 388, align: "middle" as const },
    { id: "left",   cx: 120,  cy, rx: 138, ry: 108, label: left,  tx: 90,  ty: cy, align: "middle" as const },
  ];

  const rim = `color-mix(in oklab, ${pop} 35%, white)`;
  const ink = `color-mix(in oklab, ${pop} 82%, black)`;
  const inner = `color-mix(in oklab, ${pop} 18%, white)`;

  return (
    <div className="group/petals relative flex min-h-[460px] items-center justify-center overflow-hidden">
      <svg viewBox="0 0 600 460" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          {petals.map((p) => (
            <radialGradient
              key={`g-${p.id}`}
              id={`petalFill-${p.id}`}
              cx={`${((p.cx - (p.cx - cx) * 0.4) / 600) * 100}%`}
              cy={`${((p.cy - (p.cy - cy) * 0.4) / 460) * 100}%`}
              r="70%"
            >
              <stop offset="0%" stopColor={`color-mix(in oklab, ${pop} 38%, white)`} stopOpacity="0.85" />
              <stop offset="55%" stopColor={`color-mix(in oklab, ${pop} 18%, white)`} stopOpacity="0.55" />
              <stop offset="100%" stopColor={`color-mix(in oklab, ${pop} 6%, white)`} stopOpacity="0.15" />
            </radialGradient>
          ))}
          <radialGradient id="centreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={`color-mix(in oklab, ${pop} 30%, white)`} stopOpacity="0.7" />
            <stop offset="70%" stopColor={`color-mix(in oklab, ${pop} 10%, white)`} stopOpacity="0.2" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <filter id="petalSoft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.6" />
          </filter>
        </defs>

        {/* Ambient halo behind whole system */}
        <circle cx={cx} cy={cy} r="230" fill="url(#centreGlow)" />

        {/* Petals — translucent with overlap blending */}
        <g style={{ mixBlendMode: "multiply" }} opacity="0.95">
          {petals.map((p) => (
            <ellipse
              key={`fill-${p.id}`}
              cx={p.cx}
              cy={p.cy}
              rx={p.rx}
              ry={p.ry}
              fill={`url(#petalFill-${p.id})`}
            />
          ))}
        </g>

        {/* Soft inner contour lines */}
        <g opacity="0.55" filter="url(#petalSoft)">
          {petals.map((p) => (
            <g key={`contour-${p.id}`}>
              <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill="none" stroke={rim} strokeOpacity="0.55" strokeWidth="0.7" />
              <ellipse cx={p.cx} cy={p.cy} rx={p.rx * 0.78} ry={p.ry * 0.78} fill="none" stroke={rim} strokeOpacity="0.28" strokeWidth="0.5" />
              <ellipse cx={p.cx} cy={p.cy} rx={p.rx * 0.55} ry={p.ry * 0.55} fill="none" stroke={rim} strokeOpacity="0.18" strokeWidth="0.5" />
            </g>
          ))}
        </g>

        {/* Highlight crescent on each petal (delicate sheen) */}
        <g opacity="0.55">
          {petals.map((p) => {
            const dx = (p.cx - cx) * 0.18;
            const dy = (p.cy - cy) * 0.18;
            return (
              <ellipse
                key={`hi-${p.id}`}
                cx={p.cx - dx}
                cy={p.cy - dy}
                rx={p.rx * 0.55}
                ry={p.ry * 0.35}
                fill={`color-mix(in oklab, ${pop} 8%, white)`}
                opacity="0.6"
              />
            );
          })}
        </g>

        {/* Central anchor disc */}
        <circle cx={cx} cy={cy} r="58" fill={`color-mix(in oklab, ${pop} 14%, white)`} opacity="0.92" />
        <circle cx={cx} cy={cy} r="58" fill="none" stroke={rim} strokeOpacity="0.5" strokeWidth="0.7" />
        <circle cx={cx} cy={cy} r="46" fill="none" stroke={rim} strokeOpacity="0.25" strokeWidth="0.5" />
      </svg>

      {/* Petal labels — sit inside the outer portion of each petal */}
      {petals.map((p) => (
        <div
          key={`lbl-${p.id}`}
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2 px-2 text-center"
          style={{
            left: `${(p.tx / 600) * 100}%`,
            top: `${(p.ty / 460) * 100}%`,
            width: "26%",
            color: ink,
          }}
        >
          <p className="text-[11px] font-semibold uppercase leading-snug tracking-[0.12em] sm:text-[12px]">
            {p.label}
          </p>
        </div>
      ))}

      {/* Centre anchor text */}
      <div
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2 text-center"
        style={{ left: "50%", top: "50%", color: ink }}
      >
        <div className="text-[9.5px] font-semibold uppercase tracking-[0.3em] opacity-75">What</div>
        <div className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.28em]">This</div>
        <div className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.28em]">Enables</div>
      </div>

      {/* Suppress unused var lint */}
      <span className="hidden" style={{ background: inner }} />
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
                {card.index === "01" ? (
                  <article
                    className="group/he relative flex flex-col overflow-hidden rounded-[28px] border border-emerald-900/5 min-h-[500px] lg:min-h-[540px] shadow-[0_30px_80px_-50px_rgba(16,82,55,0.35),0_2px_6px_-2px_rgba(16,82,55,0.08)]"
                    style={{
                      background: `
                        radial-gradient(120% 90% at 85% 15%, color-mix(in oklab, ${card.pop} 14%, white) 0%, transparent 55%),
                        radial-gradient(100% 80% at 10% 95%, color-mix(in oklab, ${card.pop} 9%, white) 0%, transparent 60%),
                        linear-gradient(160deg, color-mix(in oklab, ${card.pop} 6%, white) 0%, #fbfdfb 60%, white 100%)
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
                          {card.index} · {card.pillar}
                        </div>

                        <h3 className="mt-7 text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[2rem] lg:text-[2.25rem]">
                          {card.title}
                        </h3>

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
                ) : (
                  <article
                    className="relative flex flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-background shadow-[0_30px_80px_-40px_rgba(15,23,42,0.35)] min-h-[500px] lg:min-h-[540px]"
                    style={{
                      background: `linear-gradient(160deg, color-mix(in oklab, ${card.aura} 28%, white) 0%, color-mix(in oklab, ${card.aura} 8%, white) 55%, white 100%)`,
                    }}
                  >
                    <div className="grid flex-1 gap-10 p-8 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14 lg:p-14">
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
                        <p className="mt-5 text-[15px] leading-relaxed text-foreground/75 sm:text-base">
                          {card.body}
                        </p>
                      </div>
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
