import { Check } from "lucide-react";

function HumanJudgementDiagram({ outcomes, pop }: { outcomes: string[]; pop: string }) {
  // Annotation points positioned around an abstract "judgement lens" in the
  // centre-right of the canvas. Each annotation = leader line + dot + label.
  // Coordinates use a 600x460 viewBox so the lens sits slightly right of centre.
  const lensCx = 360;
  const lensCy = 230;
  const lensRx = 170;
  const lensRy = 150;

  const annotations = [
    // Top-left  -> upper-left of lens
    {
      label: outcomes[0], // More informed decision-making
      anchor: { x: 250, y: 110 },
      leaderTo: { x: 305, y: 145 },
      align: "right" as const,
      pos: { left: "6%", top: "14%", width: "38%" },
    },
    // Top-right -> upper-right of lens
    {
      label: outcomes[1], // Greater confidence during market volatility
      anchor: { x: 470, y: 100 },
      leaderTo: { x: 430, y: 140 },
      align: "left" as const,
      pos: { left: "62%", top: "10%", width: "36%" },
    },
    // Bottom-right -> lower-right of lens
    {
      label: outcomes[2], // Long-term relationship continuity
      anchor: { x: 480, y: 360 },
      leaderTo: { x: 432, y: 320 },
      align: "left" as const,
      pos: { left: "62%", top: "76%", width: "36%" },
    },
    // Bottom-left -> lower-left of lens
    {
      label: outcomes[3], // Ongoing behavioural guidance
      anchor: { x: 245, y: 360 },
      leaderTo: { x: 300, y: 320 },
      align: "right" as const,
      pos: { left: "4%", top: "78%", width: "38%" },
    },
  ];

  const stroke = `color-mix(in oklab, ${pop} 45%, white)`;
  const fine = `color-mix(in oklab, ${pop} 28%, white)`;
  const ink = `color-mix(in oklab, ${pop} 80%, black)`;
  const muted = `color-mix(in oklab, ${pop} 50%, black)`;

  return (
    <div className="group/lens relative flex min-h-[460px] items-center justify-center overflow-hidden">
      <svg viewBox="0 0 600 460" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="lensFill" cx="45%" cy="40%" r="70%">
            <stop offset="0%" stopColor={`color-mix(in oklab, ${pop} 30%, white)`} stopOpacity="0.85" />
            <stop offset="55%" stopColor={`color-mix(in oklab, ${pop} 12%, white)`} stopOpacity="0.55" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lensHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={`color-mix(in oklab, ${pop} 18%, white)`} stopOpacity="0.55" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lensRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={`color-mix(in oklab, ${pop} 50%, white)`} stopOpacity="0.7" />
            <stop offset="100%" stopColor={`color-mix(in oklab, ${pop} 20%, white)`} stopOpacity="0.1" />
          </linearGradient>
          <pattern id="lensGrid" width="14" height="14" patternUnits="userSpaceOnUse">
            <path d="M 14 0 L 0 0 0 14" fill="none" stroke={fine} strokeOpacity="0.18" strokeWidth="0.5" />
          </pattern>
          <clipPath id="lensClip">
            <ellipse cx={lensCx} cy={lensCy} rx={lensRx} ry={lensRy} />
          </clipPath>
          <filter id="lensBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.4" />
          </filter>
        </defs>

        {/* Outer atmospheric halo */}
        <circle cx={lensCx} cy={lensCy} r="240" fill="url(#lensHalo)" />

        {/* Faint grid texture, clipped to lens */}
        <g clipPath="url(#lensClip)" opacity="0.7">
          <rect x={lensCx - lensRx} y={lensCy - lensRy} width={lensRx * 2} height={lensRy * 2} fill="url(#lensGrid)" />
        </g>

        {/* Lens fill */}
        <ellipse cx={lensCx} cy={lensCy} rx={lensRx} ry={lensRy} fill="url(#lensFill)" />

        {/* Contour rings inside lens */}
        <g clipPath="url(#lensClip)" opacity="0.85">
          {[0.85, 0.7, 0.55, 0.4, 0.25].map((s, i) => (
            <ellipse
              key={`ring-${i}`}
              cx={lensCx}
              cy={lensCy}
              rx={lensRx * s}
              ry={lensRy * s}
              fill="none"
              stroke={fine}
              strokeOpacity={0.35 - i * 0.04}
              strokeWidth="0.6"
            />
          ))}
        </g>

        {/* Signal arcs flowing through the lens */}
        <g opacity="0.55" filter="url(#lensBlur)">
          <path
            d={`M ${lensCx - lensRx - 30} ${lensCy - 40} Q ${lensCx} ${lensCy - 110} ${lensCx + lensRx + 30} ${lensCy - 10}`}
            fill="none"
            stroke={stroke}
            strokeWidth="0.8"
            strokeDasharray="2 5"
          />
          <path
            d={`M ${lensCx - lensRx - 20} ${lensCy + 60} Q ${lensCx + 10} ${lensCy + 130} ${lensCx + lensRx + 20} ${lensCy + 30}`}
            fill="none"
            stroke={stroke}
            strokeWidth="0.8"
            strokeDasharray="2 5"
          />
          <path
            d={`M ${lensCx - lensRx - 40} ${lensCy + 20} Q ${lensCx} ${lensCy} ${lensCx + lensRx + 40} ${lensCy - 30}`}
            fill="none"
            stroke={stroke}
            strokeWidth="0.6"
          />
        </g>

        {/* Lens rim — two stacked translucent ellipses */}
        <ellipse cx={lensCx} cy={lensCy} rx={lensRx} ry={lensRy} fill="none" stroke="url(#lensRim)" strokeWidth="1" />
        <ellipse cx={lensCx} cy={lensCy} rx={lensRx - 18} ry={lensRy - 16} fill="none" stroke={fine} strokeOpacity="0.4" strokeWidth="0.6" />

        {/* Glow points along the lens rim */}
        {[
          { x: lensCx + lensRx - 8, y: lensCy - 14 },
          { x: lensCx - lensRx + 14, y: lensCy + 10 },
          { x: lensCx - 30, y: lensCy - lensRy + 6 },
          { x: lensCx + 40, y: lensCy + lensRy - 8 },
        ].map((p, i) => (
          <g key={`gp-${i}`}>
            <circle cx={p.x} cy={p.y} r="6" fill={stroke} opacity="0.18" />
            <circle cx={p.x} cy={p.y} r="2" fill={`color-mix(in oklab, ${pop} 70%, white)`} />
          </g>
        ))}

        {/* Leader lines + anchor dots for annotations */}
        {annotations.map((a, i) => (
          <g key={`an-${i}`} className="transition-opacity duration-700">
            <line
              x1={a.anchor.x}
              y1={a.anchor.y}
              x2={a.leaderTo.x}
              y2={a.leaderTo.y}
              stroke={muted}
              strokeOpacity="0.55"
              strokeWidth="0.6"
            />
            <circle cx={a.leaderTo.x} cy={a.leaderTo.y} r="2" fill={`color-mix(in oklab, ${pop} 70%, white)`} />
            <circle cx={a.anchor.x} cy={a.anchor.y} r="1.6" fill={muted} opacity="0.7" />
          </g>
        ))}
      </svg>

      {/* Central understated label */}
      <div
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2 text-center"
        style={{ left: `${(lensCx / 600) * 100}%`, top: `${(lensCy / 460) * 100}%` }}
      >
        <div
          className="text-[10px] font-semibold uppercase tracking-[0.32em]"
          style={{ color: ink }}
        >
          Human Judgement
        </div>
        <div
          className="mt-1.5 text-[10.5px] tracking-[0.15em]"
          style={{ color: muted }}
        >
          Context · Perspective · Discipline
        </div>
      </div>

      {/* Outcome annotations as small editorial labels */}
      {annotations.map((a, i) => (
        <div
          key={`lbl-${i}`}
          className="absolute z-10"
          style={{ left: a.pos.left, top: a.pos.top, width: a.pos.width }}
        >
          <p
            className={`text-[10.5px] font-medium uppercase tracking-[0.14em] leading-snug sm:text-[11px] ${a.align === "right" ? "text-right" : "text-left"}`}
            style={{ color: ink }}
          >
            {a.label}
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
