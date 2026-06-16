
import icon1 from "@/assets/wfe-icon-1.png.asset.json";
import icon2 from "@/assets/wfe-icon-2.png.asset.json";
import icon3 from "@/assets/wfe-icon-3.png.asset.json";
import icon4 from "@/assets/wfe-icon-4.png.asset.json";

const QUESTIONS = [
  {
    icon: icon1.url,
    title: "How are your interests protected?",
    accent: "var(--pop-mint)",
  },
  {
    icon: icon2.url,
    title: "Are investment decisions driven by goals or products?",
    accent: "var(--pop-lavender)",
  },
  {
    icon: icon3.url,
    title: "Is your plan truly personalised or one-size-fits-all?",
    accent: "var(--pop-sky)",
  },
  {
    icon: icon4.url,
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
      {/* Mint waves background — same as Google Reviews section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `url(/__l5e/assets-v1/1dc8dfbc-6471-4dcf-9e93-0d462fd794ea/bionic-waves-mint.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.5,
          WebkitMaskImage:
            "radial-gradient(ellipse 110% 80% at 50% 50%, black 35%, transparent 95%)",
          maskImage:
            "radial-gradient(ellipse 110% 80% at 50% 50%, black 35%, transparent 95%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{ background: "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0) 100%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0) 100%)" }}
      />

      <div
        className="mx-auto max-w-5xl"
        style={{ animation: "bmm-in 700ms cubic-bezier(0.22,1,0.36,1) both" }}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {QUESTIONS.map((q, i) => (
            <div
              key={q.title}
              className="group relative overflow-hidden rounded-xl border border-border/70 bg-background/70 p-5 shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:border-border hover:shadow-md"
              style={{
                animation: `bmm-in 600ms ${160 + i * 90}ms cubic-bezier(0.22,1,0.36,1) both`,
              }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, transparent, ${q.accent}, transparent)`,
                }}
              />
              <div className="flex items-start gap-3">
                <div
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                  style={{
                    background: `color-mix(in oklab, ${q.accent} 14%, transparent)`,
                    border: `1px solid color-mix(in oklab, ${q.accent} 28%, transparent)`,
                  }}
                >
                  <img
                    src={q.icon}
                    alt=""
                    className="h-6 w-6 object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    <span>Q{i + 1}</span>
                    <span
                      aria-hidden
                      className="h-px w-6"
                      style={{
                        background: `color-mix(in oklab, ${q.accent} 60%, transparent)`,
                      }}
                    />
                  </div>
                  <h4 className="mt-1.5 text-[15px] font-semibold leading-snug text-foreground sm:text-base">
                    {q.title}
                  </h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes bmm-in {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="bmm-in"] { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
