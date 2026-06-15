import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FivePsFramework } from "@/components/five-ps-framework";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/why-finedge")({
  head: () => ({
    meta: [
      { title: "Why FinEdge — A Human + AI + Technology Investing Ecosystem" },
      {
        name: "description",
        content:
          "Wealth management has always been built around trade-offs. At FinEdge, we believe investors should not have to choose between client-first values, scale, technology, and personalisation.",
      },
      { property: "og:title", content: "Why FinEdge — A Human + AI + Technology Investing Ecosystem" },
      {
        property: "og:description",
        content:
          "Wealth management has always been built around trade-offs. We believe investors should not have to choose.",
      },
    ],
  }),
  component: WhyFinEdgePage,
});

const POST_SECTIONS = [
  "Differentiation Framework",
  "Proof & Trust Signals",
  "Closing CTA",
];

function Placeholder({ label, index }: { label: string; index: number }) {
  return (
    <div
      className="flex flex-col justify-center rounded-xl border border-dashed border-border bg-surface-2/30 p-6"
      style={{ minHeight: "180px" }}
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full border border-border px-2 text-xs font-medium text-muted-foreground">
          {String(index).padStart(2, "0")}
        </span>
        <span className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">
          {label}
        </span>
      </div>
    </div>
  );
}

function WhyFinEdgeHero() {
  const ref = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const seen = Math.min(vh, Math.max(0, vh - rect.top));
      const p = Math.min(1, seen / vh);
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scale = 0.82 + progress * 0.38;
  const opacity = 0.5 + progress * 0.5;

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "#FAFBFC" }}
    >
      {/* Soft atmospheric U-shaped colour field — diffused green→white→lavender wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
        style={{
          height: "60%",
          opacity: opacity * 0.9,
          transition: "opacity 250ms ease-out",
          background:
            "linear-gradient(to top, rgba(167,224,206,0.28) 0%, rgba(220,228,244,0.18) 40%, rgba(250,251,252,0) 88%)",
          filter: "blur(20px)",
        }}
      />
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-x-[-10%] bottom-[-6rem] z-0 h-[62%] w-[120%] overflow-visible"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        style={{
          opacity: 0.85 + progress * 0.15,
          transform: `scale(${0.98 + progress * 0.04})`,
          transformOrigin: "50% 100%",
          transition: "transform 300ms ease-out, opacity 300ms ease-out",
          filter: "blur(36px)",
        }}
      >
        <defs>
          <linearGradient id="wf-u-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(167,224,206,0)" />
            <stop offset="15%" stopColor="rgba(167,224,206,0.55)" />
            <stop offset="50%" stopColor="rgba(232,236,246,0.55)" />
            <stop offset="85%" stopColor="rgba(212,200,236,0.55)" />
            <stop offset="100%" stopColor="rgba(212,200,236,0)" />
          </linearGradient>
        </defs>
        {/* Filled bowl shape — gives the U colour-field, no visible outline */}
        <path
          d="M -120 80 C 180 380 1020 380 1320 80 L 1320 400 L -120 400 Z"
          fill="url(#wf-u-gradient)"
        />
      </svg>

      {/* Top fade to white */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-40"
        style={{
          background:
            "linear-gradient(to bottom, #FAFBFC 0%, rgba(250,251,252,0) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col items-center justify-center px-5 py-16 text-center sm:px-8 sm:py-20 lg:py-24">
        <p
          className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#2F6B56]/80 opacity-0"
          style={{ animation: "wf-fade-up 1100ms 200ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          Why FinEdge
        </p>

        <h1
          className="mt-5 max-w-4xl text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-foreground opacity-0 sm:text-4xl lg:text-5xl"
          style={{ animation: "wf-fade-up 1200ms 600ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          Wealth management has always been built around{" "}
          <span className="font-bold text-[#2F6B56]">trade-offs</span>
        </h1>

        <p
          className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/70 opacity-0 sm:text-lg"
          style={{ animation: "wf-fade-up 1200ms 1300ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          Investors are often forced to choose between things they shouldn't have to.
        </p>

        <div className="mt-9 grid w-full max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {[
            { q: "Can a business be client-first and still profitable?", border: "rgba(127,209,185,0.28)", bg: "rgba(127,209,185,0.10)" },
            { q: "Can it scale while staying deeply personalised?", border: "rgba(200,211,240,0.34)", bg: "rgba(200,211,240,0.10)" },
            { q: "Can technology and AI enable empathy, not replace it?", border: "rgba(212,200,236,0.28)", bg: "rgba(212,200,236,0.10)" },
            { q: "Can growth happen without product targets driving behaviour?", border: "rgba(191,227,219,0.30)", bg: "rgba(191,227,219,0.12)" },
          ].map((card, i) => (
            <div
              key={card.q}
              className="flex items-center justify-center rounded-2xl border px-4 py-4 text-center opacity-0 shadow-[0_1px_0_rgba(255,255,255,0.6),0_8px_24px_-16px_rgba(20,30,60,0.18)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(255,255,255,0.8),0_14px_30px_-16px_rgba(20,30,60,0.28)]"
              style={{
                borderColor: card.border,
                background: card.bg,
                animation: `wf-card-in 1400ms ${2200 + i * 900}ms cubic-bezier(0.22,1,0.36,1) both`,
              }}
            >
              <p className="text-[0.85rem] leading-snug text-foreground/85 sm:text-[0.9rem]">
                {card.q}
              </p>
            </div>
          ))}
        </div>

        <p
          className="mt-10 inline-block overflow-hidden whitespace-nowrap text-xl font-bold tracking-tight text-foreground sm:text-2xl lg:text-[1.6rem]"
          style={{
            animation: "wf-typewriter 4800ms 6800ms steps(48,end) both",
            maxWidth: "100%",
            width: "0",
          }}
        >
          We believe investors should not have to choose.
        </p>

        <div
          className="mt-10 flex flex-col items-center gap-2 opacity-0"
          style={{ animation: "wf-fade-up 900ms 9200ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.32em] text-foreground/55">
            Scroll
          </span>
          <a
            href="#finedge-model"
            aria-label="Scroll to FinEdge model"
            className="flex flex-col items-center text-foreground/40 transition-colors hover:text-foreground/80"
            style={{ animation: "wf-bounce 2200ms 10000ms ease-in-out infinite" }}
          >
            <svg width="22" height="14" viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 3l7 6 7-6" />
              <path d="M5 9l7 6 7-6" />
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes wf-fade-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes wf-card-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes wf-typewriter { from { width: 0; } to { width: 100%; } }
        @keyframes wf-bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
      `}</style>
    </section>
  );
}

const TRADEOFFS = [
  { n: "01", q: "Hyper-customisation or scale?" },
  { n: "02", q: "Human expertise or technology & AI?" },
  { n: "03", q: "Collaboration or convenience?" },
  { n: "04", q: "Advice-free or conflict-free?" },
  { n: "05", q: "Goal-led or product-led?" },
];

function TradeOffsSection() {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#0F2A22] py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 80% at 50% 0%, rgba(115,255,184,0.10) 0%, rgba(15,42,34,0) 60%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <h2
          className="mx-auto max-w-4xl text-balance text-center font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.5rem]"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 800ms ease-out, transform 800ms ease-out",
          }}
        >
          Because wealth management has always been built around{" "}
          <span className="text-[#73FFB8]">trade-offs</span>
        </h2>

        <div className="relative mt-16 lg:mt-20">
          {/* Dashed connecting line — desktop */}
          <div
            aria-hidden
            className="absolute left-[10%] right-[10%] top-[28px] hidden h-px lg:block"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(115,255,184,0.45) 50%, transparent 50%)",
              backgroundSize: "10px 1px",
              backgroundRepeat: "repeat-x",
              opacity: inView ? 1 : 0,
              transition: "opacity 900ms 300ms ease-out",
            }}
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {TRADEOFFS.map((t, i) => (
              <div
                key={t.n}
                className="relative flex flex-col items-center text-center"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 700ms ${400 + i * 140}ms cubic-bezier(0.22,1,0.36,1), transform 700ms ${400 + i * 140}ms cubic-bezier(0.22,1,0.36,1)`,
                }}
              >
                <div className="relative">
                  <span
                    aria-hidden
                    className="absolute inset-0 -m-2 rounded-2xl"
                    style={{
                      background:
                        "radial-gradient(closest-side, rgba(115,255,184,0.35), transparent 70%)",
                      filter: "blur(8px)",
                    }}
                  />
                  <div
                    className="relative flex h-14 w-14 items-center justify-center rounded-xl border"
                    style={{
                      background:
                        i % 2 === 0
                          ? "linear-gradient(160deg, #C8FFE0 0%, #73FFB8 100%)"
                          : "rgba(255,255,255,0.04)",
                      borderColor:
                        i % 2 === 0
                          ? "rgba(115,255,184,0.6)"
                          : "rgba(115,255,184,0.35)",
                      boxShadow:
                        "0 8px 24px -10px rgba(115,255,184,0.45), inset 0 1px 0 rgba(255,255,255,0.15)",
                    }}
                  >
                    <span
                      className="font-display text-sm font-semibold tracking-[0.12em]"
                      style={{ color: i % 2 === 0 ? "#0F2A22" : "#73FFB8" }}
                    >
                      {t.n}
                    </span>
                  </div>
                </div>

                <div className="mt-5 inline-flex items-center rounded-full border border-[rgba(115,255,184,0.25)] bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#A7E0CE]">
                  Trade-off {t.n}
                </div>

                <p className="mt-3 max-w-[14rem] text-balance text-[15px] font-medium leading-snug text-[#73FFB8] sm:text-base">
                  {t.q}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyFinEdgePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <WhyFinEdgeHero />

        <TradeOffsSection />

        <div id="finedge-model" />
        <FivePsFramework />

        <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:pb-24">
          <div className="space-y-6">
            {POST_SECTIONS.map((label, i) => (
              <Placeholder key={label} label={label} index={i + 1} />
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
