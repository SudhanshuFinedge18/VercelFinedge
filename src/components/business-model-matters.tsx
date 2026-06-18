import { useEffect, useRef, useState } from "react";
import icon1 from "@/assets/wfe-icon-1.png.asset.json";
import icon2 from "@/assets/wfe-icon-2.png.asset.json";
import icon3 from "@/assets/wfe-icon-3.png.asset.json";
import icon4 from "@/assets/wfe-icon-4.png.asset.json";

const QUESTIONS = [
  {
    icon: icon1.url,
    title: "How are your interests protected?",
    alt: "Conflict-free investment planning focused on investor interests, transparency and long-term outcomes",
    accent: "var(--pop-mint)",
  },
  {
    icon: icon2.url,
    title: "Are investment decisions driven by goals or products?",
    alt: "Goal-based investing approach aligned with financial goals rather than product recommendations",
    accent: "var(--pop-lavender)",
  },
  {
    icon: icon3.url,
    title: "Are your investments truly personalised or one-size-fits-all?",
    alt: "Personalized investment portfolios tailored to individual goals, timelines and financial priorities",
    accent: "var(--pop-sky)",
  },
  {
    icon: icon4.url,
    title: "Is advice transactional or process-driven?",
    alt: "Disciplined investment process supporting consistent decisions and long-term wealth creation",
    accent: "var(--pop-peach)",
  },
] as const;


function animStyle(
  visible: boolean,
  name: string,
  duration: number,
  delay: number
): React.CSSProperties {
  // Content is always rendered visible in the initial HTML/CSS state.
  // When the section scrolls into view we layer on a CSS animation as a
  // progressive enhancement; without JS, the content simply renders.
  if (!visible) return {};
  return {
    animation: `${name} ${duration}ms ${delay}ms cubic-bezier(0.22,1,0.36,1) both`,
  };
}

export function BusinessModelMattersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="bmm-heading"
      className="relative isolate px-4 pt-4 pb-16 sm:px-6 sm:pt-6 sm:pb-20 lg:px-8 lg:pt-8 lg:pb-24"
    >
      {/* Mint waves background — dissolves fully into the page on all sides */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-0 -top-64 -bottom-80 z-0"
        style={{
          backgroundImage: `url(/__l5e/assets-v1/1dc8dfbc-6471-4dcf-9e93-0d462fd794ea/bionic-waves-mint.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center 45%",
          backgroundRepeat: "no-repeat",
          opacity: 0.28,
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.18) 10%, rgba(0,0,0,0.65) 30%, rgba(0,0,0,0.85) 50%, rgba(0,0,0,0.65) 72%, rgba(0,0,0,0.18) 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.18) 10%, rgba(0,0,0,0.65) 30%, rgba(0,0,0,0.85) 50%, rgba(0,0,0,0.65) 72%, rgba(0,0,0,0.18) 90%, transparent 100%)",
        }}
      />
      {/* Top atmospheric fade — matches page bg exactly, extra tall and gradual */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 z-0 h-[28rem]"
        style={{
          background:
            "linear-gradient(to bottom, hsl(var(--background)) 0%, hsl(var(--background)/0.92) 18%, hsl(var(--background)/0.70) 38%, hsl(var(--background)/0.35) 62%, hsl(var(--background)/0) 100%)",
        }}
      />
      {/* Bottom atmospheric fade — matches page bg exactly, extra tall and gradual */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-48 z-0 h-[36rem]"
        style={{
          background:
            "linear-gradient(to top, hsl(var(--background)) 0%, hsl(var(--background)/0.94) 12%, hsl(var(--background)/0.75) 26%, hsl(var(--background)/0.42) 52%, hsl(var(--background)/0.15) 78%, hsl(var(--background)/0) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="text-center">
          <h2
            id="bmm-heading"
            className="text-balance text-2xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-3xl lg:text-[2rem]"
            style={animStyle(visible, "bmm-in", 900, 0)}
          >
            <span className="block">Behind Every Great Investing Experience</span>
            <span className="block">Is a Good Business Model</span>
          </h2>
        </div>

        {/* Connected 3-column composition */}
        <div className="relative mt-10 grid grid-cols-1 items-stretch gap-6 sm:mt-12 lg:mt-14 lg:grid-cols-12 lg:gap-0">
          {/* LEFT panel — slightly recessed */}
          <article
            className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/70 p-7 shadow-sm backdrop-blur-sm sm:p-8 lg:col-span-3 lg:my-6 lg:rounded-r-none lg:border-r-0 lg:py-12"
            style={animStyle(visible, "bmm-in-left", 800, 400)}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-60 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, color-mix(in oklab, var(--pop-mint) 35%, transparent), transparent 70%)",
              }}
            />
            <div className="relative flex h-full flex-col justify-center gap-4">
              <p className="text-[15px] font-bold leading-relaxed text-foreground">
                What gets prioritised?
              </p>
              <p className="text-[15px] font-normal leading-relaxed text-foreground">
                Products, transactions, convenience, or investor outcomes?
              </p>
              <p className="text-[15px] font-normal leading-relaxed text-foreground">
                The answer often lies in the business model itself.
              </p>
            </div>
          </article>

          {/* CENTER panel — elevated, in front */}
          <article
            className="bmm-center group/center relative z-10 rounded-2xl border p-7 transition-all duration-500 hover:-translate-y-1 sm:p-9 lg:col-span-6 lg:-mx-2 lg:py-14"
            style={{
              borderColor:
                "color-mix(in oklab, var(--pop-mint) 30%, hsl(var(--border)))",
              background:
                "linear-gradient(180deg, color-mix(in oklab, var(--pop-mint) 8%, hsl(var(--card))), hsl(var(--card)))",
              boxShadow:
                "0 30px 60px -20px color-mix(in oklab, var(--pop-mint) 30%, transparent), 0 12px 30px -12px rgba(0,0,0,0.10)",
              ...animStyle(visible, "bmm-in", 700, 900),
            }}
          >
            {/* Full-border rotating highlight */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-[-1px] z-0"
              style={{
                borderRadius: "inherit",
                border: "1px solid transparent",
                background: `
                  linear-gradient(transparent, transparent) padding-box,
                  conic-gradient(from 0deg,
                    color-mix(in oklab, var(--pop-mint) 30%, hsl(var(--border))) 0%,
                    color-mix(in oklab, var(--pop-mint) 30%, hsl(var(--border))) 90%,
                    color-mix(in oklab, var(--pop-mint) 55%, transparent) 96%,
                    color-mix(in oklab, var(--pop-mint) 30%, hsl(var(--border))) 100%
                  ) border-box
                `,
                animation: "bmm-border-rotate 7s linear infinite",
              }}
            />
            <div className="relative z-10 overflow-hidden rounded-2xl h-full">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, color-mix(in oklab, var(--pop-mint) 70%, transparent), transparent)",
                }}
              />
              <div className="relative">


                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  {QUESTIONS.map((q, i) => (
                    <div
                      key={q.title}
                      className="bmm-qcard group relative rounded-xl border border-border/70 bg-background/70 p-5 shadow-sm"
                      style={animStyle(
                        visible,
                        "bmm-in",
                        650,
                        1400 + i * 350
                      )}
                    >
                      {/* Animated traveling border outline */}
                      <span
                        aria-hidden
                        className="bmm-trace pointer-events-none absolute inset-0 rounded-xl"
                        style={{
                          ["--bmm-accent" as string]: q.accent,
                          animationDelay: `${-i * 4}s`,
                        }}
                      />
                      <div className="relative flex items-start gap-3">
                        <div
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                          style={{
                            background: `color-mix(in oklab, ${q.accent} 14%, transparent)`,
                            border: `1px solid color-mix(in oklab, ${q.accent} 28%, transparent)`,
                          }}
                        >
                          <img
                            src={q.icon}
                            alt={q.alt}
                            className="h-6 w-6 object-contain"
                          />

                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                            <span
                              aria-hidden
                              className="h-px w-6"
                              style={{
                                background: `color-mix(in oklab, ${q.accent} 60%, transparent)`,
                              }}
                            />
                          </div>
                          <h4 className="mt-1.5 text-[15px] font-bold leading-snug text-foreground sm:text-base">
                            {q.title}
                          </h4>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* RIGHT panel — slightly recessed */}
          <article
            className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/70 p-7 shadow-sm backdrop-blur-sm sm:p-8 lg:col-span-3 lg:my-6 lg:rounded-l-none lg:border-l-0 lg:py-12"
            style={animStyle(visible, "bmm-in-right", 800, 3000)}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full opacity-60 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, color-mix(in oklab, var(--pop-mint) 40%, transparent), transparent 70%)",
              }}
            />
            <div className="relative flex h-full flex-col justify-center">
              <div className="space-y-4 text-[15px] leading-relaxed text-foreground">
                <p className="font-bold">
                  When you're trusting someone with your money and your future,
                  conflict-free investing is not an option.
                </p>
                <p className="font-normal">
                  It's critical to long-term investing success.
                </p>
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
        @keyframes bmm-in-left {
          from { opacity: 0; transform: translateX(-32px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes bmm-in-right {
          from { opacity: 0; transform: translateX(32px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .bmm-center:hover {
          box-shadow: 0 40px 80px -20px color-mix(in oklab, var(--pop-mint) 45%, transparent), 0 18px 40px -12px rgba(0,0,0,0.14) !important;
        }
        @keyframes bmm-border-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @property --bmm-angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        .bmm-trace {
          padding: 1.5px;
          background: conic-gradient(
            from var(--bmm-angle),
            color-mix(in oklab, var(--bmm-accent) 85%, transparent) 0deg,
            color-mix(in oklab, var(--bmm-accent) 55%, transparent) 30deg,
            transparent 90deg,
            transparent 360deg
          );
          -webkit-mask:
            linear-gradient(#000 0 0) content-box,
            linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
                  mask:
            linear-gradient(#000 0 0) content-box,
            linear-gradient(#000 0 0);
                  mask-composite: exclude;
          opacity: 0;
          animation: bmm-trace-cycle 16s linear infinite;
        }
        @keyframes bmm-trace-cycle {
          0%   { --bmm-angle: 0deg;   opacity: 1; }
          24%  { --bmm-angle: 360deg; opacity: 1; }
          25%  { --bmm-angle: 360deg; opacity: 0; }
          100% { --bmm-angle: 360deg; opacity: 0; }
        }
        @keyframes bmm-card-rotate {
          0%, 100% { transform: translateY(-2px) rotate(0deg); }
          25% { transform: translateY(-3px) rotate(0.5deg); }
          75% { transform: translateY(-3px) rotate(-0.5deg); }
        }
        .bmm-qcard {
          transition: border-color 500ms, box-shadow 500ms;
        }
        .bmm-qcard:hover {
          animation: bmm-card-rotate 2.4s ease-in-out infinite;
          border-color: hsl(var(--border));
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.10), 0 2px 4px -1px rgba(0,0,0,0.06);
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="bmm-in"] { animation: none !important; opacity: 1 !important; transform: none !important; }
          .bmm-qcard:hover { animation: none !important; }
          .bmm-center [style*="bmm-border-rotate"] { animation: none !important; }
          .bmm-trace { animation: none !important; opacity: 0 !important; }
        }
      `}</style>
    </section>
  );
}
