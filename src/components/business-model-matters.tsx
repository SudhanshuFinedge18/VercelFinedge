import { ShieldCheck, Target, UserCog, Workflow, Sparkles, ArrowRight } from "lucide-react";

const QUESTIONS = [
  {
    icon: ShieldCheck,
    title: "How are your interests protected?",
    accent: "var(--pop-mint)",
  },
  {
    icon: Target,
    title: "Are investment decisions driven by goals or products?",
    accent: "var(--pop-lavender)",
  },
  {
    icon: UserCog,
    title: "Is your plan truly personalised or one-size-fits-all?",
    accent: "var(--pop-sky)",
  },
  {
    icon: Workflow,
    title: "Is advice transactional or process-driven?",
    accent: "var(--pop-peach)",
  },
] as const;

export function BusinessModelMattersSection() {
  return (
    <section
      aria-labelledby="bmm-heading"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      {/* Ambient background — consistent with rest of page */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 12% 0%, color-mix(in oklab, var(--pop-mint) 14%, transparent), transparent 60%), radial-gradient(55% 45% at 90% 100%, color-mix(in oklab, var(--pop-lavender) 16%, transparent), transparent 60%), linear-gradient(to bottom, hsl(var(--background)), color-mix(in oklab, var(--pop-mint) 4%, hsl(var(--background))))",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, color-mix(in oklab, var(--foreground) 8%, transparent) 1px, transparent 0)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground backdrop-blur">
            <Sparkles className="h-3 w-3" style={{ color: "var(--pop-mint)" }} />
            The Foundation
          </span>
          <h2
            id="bmm-heading"
            className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Why the Business Model{" "}
            <em className="not-italic text-foreground/90">Behind Your Investments</em>{" "}
            Matters
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            The way an investment business is built often shapes the experience
            and outcomes investors receive.
          </p>
        </div>

        {/* Three-column layout */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-7">
          {/* LEFT: Intro panel */}
          <article
            className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/70 p-7 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md sm:p-8 lg:col-span-4"
            style={{
              animation: "bmm-in 700ms cubic-bezier(0.22,1,0.36,1) both",
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-60 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, color-mix(in oklab, var(--pop-mint) 35%, transparent), transparent 70%)",
              }}
            />
            <div className="relative">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Intro
              </span>
              <h3 className="mt-3 text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                This is Why the Business Model Behind Your Investments Matters
              </h3>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                <p>
                  Most investors focus on returns, products, or market performance.
                </p>
                <p>
                  But few stop to ask:{" "}
                  <span className="font-medium italic text-foreground/85">
                    How is the business behind my investments actually designed?
                  </span>
                </p>
                <p>
                  Because the structure, incentives, and philosophy of an
                  investment business can directly influence the advice,
                  guidance, and experience investors receive.
                </p>
              </div>

              {/* Subtle illustration */}
              <div
                aria-hidden
                className="relative mt-7 h-32 overflow-hidden rounded-xl border border-border/60"
                style={{
                  background:
                    "linear-gradient(135deg, color-mix(in oklab, var(--pop-mint) 10%, hsl(var(--background))), color-mix(in oklab, var(--pop-lavender) 10%, hsl(var(--background))))",
                }}
              >
                <svg
                  viewBox="0 0 320 120"
                  className="absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="bmm-line" x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0%" stopColor="color-mix(in oklab, var(--pop-mint) 85%, transparent)" />
                      <stop offset="100%" stopColor="color-mix(in oklab, var(--pop-lavender) 85%, transparent)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,95 C60,80 90,40 140,50 C190,60 220,20 280,30 L320,28"
                    fill="none"
                    stroke="url(#bmm-line)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    style={{ animation: "bmm-draw 2.4s ease-out both" }}
                  />
                  {[
                    { cx: 40, cy: 88 },
                    { cx: 140, cy: 50 },
                    { cx: 220, cy: 33 },
                    { cx: 300, cy: 29 },
                  ].map((p, i) => (
                    <circle
                      key={i}
                      cx={p.cx}
                      cy={p.cy}
                      r="4"
                      fill="hsl(var(--background))"
                      stroke="color-mix(in oklab, var(--pop-mint) 80%, transparent)"
                      strokeWidth="2"
                      style={{
                        animation: `bmm-pop 600ms ${0.6 + i * 0.18}s cubic-bezier(0.22,1,0.36,1) both`,
                      }}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </article>

          {/* CENTER: 2x2 question cards */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {QUESTIONS.map((q, i) => (
                <article
                  key={q.title}
                  className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-border hover:shadow-md"
                  style={{
                    animation: `bmm-in 700ms ${120 + i * 90}ms cubic-bezier(0.22,1,0.36,1) both`,
                  }}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${q.accent}, transparent)`,
                    }}
                  />
                  <div
                    className="grid h-11 w-11 place-items-center rounded-xl"
                    style={{
                      background: `color-mix(in oklab, ${q.accent} 14%, transparent)`,
                      border: `1px solid color-mix(in oklab, ${q.accent} 28%, transparent)`,
                      color: q.accent as string,
                    }}
                  >
                    <q.icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    <span>Q{i + 1}</span>
                    <span
                      aria-hidden
                      className="h-px w-6"
                      style={{
                        background: `color-mix(in oklab, ${q.accent} 60%, transparent)`,
                      }}
                    />
                  </div>
                  <h3 className="mt-2 text-[17px] font-semibold leading-snug text-foreground sm:text-lg">
                    {q.title}
                  </h3>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT: Key insight */}
          <article
            className="group relative overflow-hidden rounded-2xl border p-7 shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md sm:p-8 lg:col-span-3"
            style={{
              animation: "bmm-in 700ms 240ms cubic-bezier(0.22,1,0.36,1) both",
              borderColor: "color-mix(in oklab, var(--pop-mint) 35%, hsl(var(--border)))",
              background:
                "linear-gradient(160deg, color-mix(in oklab, var(--pop-mint) 14%, hsl(var(--card))), color-mix(in oklab, var(--pop-lavender) 8%, hsl(var(--card))))",
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full opacity-60 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, color-mix(in oklab, var(--pop-mint) 40%, transparent), transparent 70%)",
              }}
            />
            <div className="relative flex h-full flex-col">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/70">
                Key Insight
              </span>
              <h3 className="mt-3 text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                Why This Matters
              </h3>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-foreground/80">
                <p>
                  When you're trusting someone with your money and your future,
                  <span className="font-semibold text-foreground">
                    {" "}conflict-free investing is not an option.
                  </span>
                </p>
                <p>It's critical to long-term investing success.</p>
              </div>

              <div className="mt-auto pt-6">
                <div
                  className="flex items-center gap-2 text-sm font-medium"
                  style={{ color: "color-mix(in oklab, var(--pop-mint) 70%, var(--foreground))" }}
                >
                  <span>See how FinEdge solves this</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>

      <style>{`
        @keyframes bmm-in {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bmm-draw {
          from { stroke-dasharray: 600; stroke-dashoffset: 600; }
          to { stroke-dasharray: 600; stroke-dashoffset: 0; }
        }
        @keyframes bmm-pop {
          from { opacity: 0; transform: scale(0.4); transform-origin: center; }
          to { opacity: 1; transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="bmm-in"], [style*="bmm-draw"], [style*="bmm-pop"] { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
