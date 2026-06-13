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
      {/* Outer ambient halo — wide soft wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
        style={{
          height: "140%",
          transform: `translateY(28%) scale(${scale})`,
          transformOrigin: "50% 100%",
          opacity: opacity * 0.85,
          transition: "transform 250ms ease-out, opacity 250ms ease-out",
          background:
            "radial-gradient(ellipse 90% 80% at 50% 140%, rgba(212,200,236,0.55) 0%, rgba(200,211,240,0.40) 22%, rgba(191,227,219,0.28) 42%, rgba(250,251,252,0) 65%)",
          filter: "blur(10px)",
        }}
      />
      {/* U-shaped arc: bright rim curving along the bottom, opening upward */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
        style={{
          height: "150%",
          transform: `translateY(32%) scale(${0.95 + progress * 0.12})`,
          transformOrigin: "50% 100%",
          opacity: 0.7 + progress * 0.3,
          transition: "transform 250ms ease-out, opacity 250ms ease-out",
          background:
            "radial-gradient(ellipse 70% 70% at 50% 130%, transparent 0%, transparent 52%, rgba(167,224,206,0.55) 58%, rgba(212,200,236,0.70) 62%, rgba(255,255,255,0.90) 65%, rgba(200,211,240,0.55) 68%, rgba(167,224,206,0.30) 72%, transparent 80%)",
          filter: "blur(2px)",
        }}
      />
      {/* Thin crisp highlight along the U curve */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
        style={{
          height: "150%",
          transform: `translateY(32%) scale(${0.95 + progress * 0.12})`,
          transformOrigin: "50% 100%",
          opacity: 0.55 + progress * 0.35,
          transition: "transform 250ms ease-out, opacity 250ms ease-out",
          background:
            "radial-gradient(ellipse 70% 70% at 50% 130%, transparent 0%, transparent 62%, rgba(255,255,255,0.95) 64%, transparent 67%)",
          mixBlendMode: "screen",
          filter: "blur(0.5px)",
        }}
      />
      {/* Inner valley shadow to deepen the U */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
        style={{
          height: "140%",
          transform: `translateY(34%) scale(${0.95 + progress * 0.1})`,
          transformOrigin: "50% 100%",
          opacity: 0.5,
          background:
            "radial-gradient(ellipse 55% 55% at 50% 135%, rgba(220,225,240,0.45) 0%, rgba(220,225,240,0.20) 35%, transparent 60%)",
        }}
      />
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

function WhyFinEdgePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <WhyFinEdgeHero />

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
