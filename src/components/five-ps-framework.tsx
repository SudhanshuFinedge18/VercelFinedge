import { useEffect, useRef, useState } from "react";

/* ---------------- 5P Investing Framework ---------------- */

const FIVE_PS = [
  {
    n: "01",
    title: "People",
    body: "Expert-led guidance from dedicated Investment Managers.",
  },
  {
    n: "02",
    title: "Personalisation",
    body: "Portfolios aligned to your life, goals, timelines, cash flows and risk comfort.",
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
    <section ref={sectionRef} id="five-ps" className="scroll-mt-24 bg-background">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
        {/* Header */}
        <div
          className="mx-auto max-w-3xl text-center transition-all duration-700 ease-out"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <h2 className="text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Our 5P Investing Framework
          </h2>
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            Our bionic model, powered by the 5P investing framework, keeps every
            investment plan goal-led, personalised, process-driven, and aligned
            to the <span className="highlight-pulse">client's best interests</span>, with{" "}
            <span className="highlight-pulse">no sales targets</span> and{" "}
            <span className="highlight-pulse">no product pushing</span>.
          </p>
        </div>


        {/* Desktop (lg+): overlapping squares */}
        <div className="mt-16 hidden lg:block">
          <div className="relative flex items-stretch justify-center">
            {FIVE_PS.map((p, i) => (
              <div
                key={p.n}
                className="relative flex-1 transition-all duration-700 ease-out"
                style={{
                  marginLeft: i === 0 ? 0 : "-3%",
                  zIndex: 10 + i,
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(24px)",
                  transitionDelay: `${i * 120}ms`,
                }}
              >
                <FivePCircle p={p} index={i} isLast={i === FIVE_PS.length - 1} />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile + tablet: stacked / grid cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:hidden">
          {FIVE_PS.map((p, i) => (
            <article
              key={p.n}
              className={`relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-center transition-all duration-700 ease-out ${
                i === 4 ? "sm:col-span-2 sm:mx-auto sm:max-w-[calc(50%-0.75rem)]" : ""
              }`}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <div className="text-sm font-medium text-primary">{p.n}</div>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-foreground">
                {p.title}
              </h3>
              <span aria-hidden className="mx-auto mt-3 block h-px w-10 bg-border-strong" />
              <p className="mt-3 text-[13.5px] leading-[1.6] text-muted-foreground">
                {p.body}
              </p>
            </article>
          ))}
        </div>


      </div>
    </section>
  );
}

const CIRCLE_ACCENT = [
  "oklch(0.92 0.08 165)",   /* mint     — Bionic 01 */
  "oklch(0.88 0.07 290)",   /* lavender — Bionic 02 */
  "oklch(0.90 0.06 230)",   /* sky      — Bionic 03 */
  "oklch(0.92 0.08 165)",   /* mint     */
  "oklch(0.88 0.07 290)",   /* lavender */
];

function FivePCircle({
  p,
  index,
  isLast,
}: {
  p: { n: string; title: string; body: string };
  index: number;
  isLast?: boolean;
}) {
  const tint = CIRCLE_ACCENT[index % CIRCLE_ACCENT.length];
  const padX = isLast ? "pl-[10%] pr-[10%]" : "pl-[8%] pr-[22%]";
  return (
    <div className="group relative aspect-square w-full cursor-default">
      {/* Square */}
      <div
        className="absolute inset-0 rounded-2xl border border-border bg-card transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:border-transparent"
        style={{
          boxShadow: `0 8px 32px -12px rgba(20,30,60,0.18), 0 0 0 1px rgba(20,30,60,0.06)`,
        }}
      />
      {/* Subtle gradient wash on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(160deg, color-mix(in oklab, ${tint} 55%, transparent) 0%, color-mix(in oklab, ${tint} 18%, transparent) 45%, transparent 100%)`,
        }}
      />
      {/* Soft outer glow on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          boxShadow: `0 24px 60px -18px color-mix(in oklab, ${tint} 75%, transparent), inset 0 0 0 1.5px color-mix(in oklab, ${tint} 65%, transparent)`,
        }}
      />
      {/* Content */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-transform duration-500 ease-out group-hover:-translate-y-1 ${padX}`}>
        <div className="text-[11px] font-semibold tracking-[0.2em] text-primary transition-transform duration-500 group-hover:scale-110">
          {p.n}
        </div>
        <h3 className="mt-1.5 font-display text-base font-semibold tracking-tight text-foreground sm:text-lg lg:text-xl">
          {p.title}
        </h3>
        <span aria-hidden className="mt-2 block h-px w-8 bg-border-strong transition-all duration-500 group-hover:w-14 group-hover:bg-primary" />
        <p className="mt-2.5 text-[12.5px] leading-[1.55] text-foreground sm:text-[13px] lg:text-[13.5px]">
          {p.body}
        </p>
      </div>
    </div>

  );
}
