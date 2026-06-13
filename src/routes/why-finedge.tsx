import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FivePsFramework } from "@/components/five-ps-framework";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/why-finedge")({
  head: () => ({
    meta: [
      { title: "Why FinEdge — A Human + AI + Technology Investing Ecosystem" },
      {
        name: "description",
        content:
          "Wealth management has always been built around trade-offs. At FinEdge, we don't believe investors should have to choose between client-first values, scale, technology, and personalisation.",
      },
      { property: "og:title", content: "Why FinEdge — A Human + AI + Technology Investing Ecosystem" },
      {
        property: "og:description",
        content:
          "Wealth management has always been built around trade-offs. We don't believe investors should have to choose.",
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
      {/* Dome / U-shaped gradient glow rising from the bottom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
        style={{
          height: "120%",
          transform: `translateY(12%) scale(${scale})`,
          transformOrigin: "50% 100%",
          opacity,
          transition: "transform 250ms ease-out, opacity 250ms ease-out",
          background:
            "radial-gradient(ellipse 70% 65% at 50% 100%, rgba(127,209,185,0.55) 0%, rgba(127,209,185,0.30) 22%, rgba(200,211,240,0.42) 45%, rgba(212,200,236,0.32) 62%, rgba(250,251,252,0) 80%)",
          filter: "blur(6px)",
        }}
      />
      {/* Secondary softer wash for depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
        style={{
          height: "90%",
          opacity: 0.7,
          background:
            "radial-gradient(ellipse 50% 50% at 50% 100%, rgba(191,227,219,0.45) 0%, rgba(200,211,240,0.25) 50%, rgba(255,255,255,0) 80%)",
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

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 pb-32 pt-24 text-center sm:px-8 sm:pb-40 sm:pt-32 lg:pb-48 lg:pt-40">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#2F6B56]/80">
          Why FinEdge
        </p>

        <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem]">
          Wealth management has always been built around{" "}
          <span className="italic text-[#2F6B56]">trade-offs</span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-relaxed text-foreground/70 sm:text-lg">
          Investors are often forced to choose between things they shouldn't
          have to.
        </p>

        <div className="mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <div className="flex items-center justify-center rounded-2xl border border-[rgba(127,209,185,0.22)] bg-[rgba(127,209,185,0.10)] px-6 py-5 text-center backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5">
            <p className="text-sm leading-relaxed text-foreground/80 sm:text-[0.95rem]">
              Can a business be client-first and still profitable?
            </p>
          </div>
          <div className="flex items-center justify-center rounded-2xl border border-[rgba(200,211,240,0.28)] bg-[rgba(200,211,240,0.10)] px-6 py-5 text-center backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5">
            <p className="text-sm leading-relaxed text-foreground/80 sm:text-[0.95rem]">
              Can it scale while staying deeply personalised?
            </p>
          </div>
          <div className="flex items-center justify-center rounded-2xl border border-[rgba(212,200,236,0.22)] bg-[rgba(212,200,236,0.10)] px-6 py-5 text-center backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5">
            <p className="text-sm leading-relaxed text-foreground/80 sm:text-[0.95rem]">
              Can technology and AI enable empathy, not replace it?
            </p>
          </div>
          <div className="flex items-center justify-center rounded-2xl border border-[rgba(191,227,219,0.24)] bg-[rgba(191,227,219,0.10)] px-6 py-5 text-center backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5">
            <p className="text-sm leading-relaxed text-foreground/80 sm:text-[0.95rem]">
              Can growth happen without product targets driving behaviour?
            </p>
          </div>
        </div>

        <p className="mt-10 max-w-2xl text-lg font-medium text-foreground sm:text-xl">
          We don't believe investors should have to choose.
        </p>

        <a
          href="#finedge-model"
          className="group mt-12 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background shadow-[0_10px_30px_-10px_rgba(20,30,60,0.35)] transition-transform hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-12px_rgba(20,30,60,0.4)]"
        >
          Explore the FinEdge Model
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </a>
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
