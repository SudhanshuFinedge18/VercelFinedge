import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FivePsFramework } from "@/components/five-ps-framework";
import { GlobalReachSection } from "@/components/global-reach";
import { BusinessModelMattersSection } from "@/components/business-model-matters";
import { InvestorOutcomesBanner } from "@/components/investor-outcomes-banner";
import { OperatingSystemVisual } from "@/components/operating-system-visual";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useEffect, useRef, useState } from "react";
import icon1 from "@/assets/tradeoff_42.png.asset.json";
import icon2 from "@/assets/tradeoff_43.png.asset.json";
import icon3 from "@/assets/tradeoff_44.png.asset.json";
import icon4 from "@/assets/tradeoff_45.png.asset.json";
import icon5 from "@/assets/tradeoff_46.png.asset.json";
import yasserAsset from "@/assets/testimonials/yasser-client.png.asset.json";
import rituAsset from "@/assets/testimonials/ritu-client.png.asset.json";
import finedgeLogoNew from "@/assets/finedge-logo-new.png.asset.json";
import circuitBg from "@/assets/finedge-circuit-bg.png.asset.json";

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

function TradeOffIcon({ name }: { name: string }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <circle cx="17" cy="9.5" r="2.2" />
          <path d="M3 19c0-3 3-5 6-5s6 2 6 5" />
          <path d="M15 19c0-2 1.5-3.5 3.5-3.5S22 17 22 19" />
        </svg>
      );
    case "brain":
      return (
        <svg {...common}>
          <path d="M9 5a3 3 0 0 0-3 3v1a3 3 0 0 0-2 3 3 3 0 0 0 2 3v1a3 3 0 0 0 3 3h1V5H9z" />
          <path d="M15 5a3 3 0 0 1 3 3v1a3 3 0 0 1 2 3 3 3 0 0 1-2 3v1a3 3 0 0 1-3 3h-1V5h1z" />
        </svg>
      );
    case "handshake":
      return (
        <svg {...common}>
          <path d="M3 12l3-3 4 3 3-2 4 3 4-3" />
          <path d="M7 14l3 3 3-2 3 2 3-3" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "target":
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
  }
}

const TINT: Record<
  "mint" | "lavender" | "sky" | "peach",
  { wash: string; iconBg: string; iconRing: string; iconFg: string; glow: string }
> = {
  mint: {
    wash:
      "linear-gradient(160deg, color-mix(in oklab, var(--aura-mint) 38%, transparent) 0%, color-mix(in oklab, var(--aura-mint) 10%, transparent) 45%, transparent 100%)",
    iconBg: "color-mix(in oklab, var(--aura-mint) 55%, white)",
    iconRing: "color-mix(in oklab, var(--pop-mint) 35%, transparent)",
    iconFg: "var(--pop-mint)",
    glow: "color-mix(in oklab, var(--pop-mint) 22%, transparent)",
  },
  lavender: {
    wash:
      "linear-gradient(160deg, color-mix(in oklab, var(--aura-lavender) 38%, transparent) 0%, color-mix(in oklab, var(--aura-lavender) 10%, transparent) 45%, transparent 100%)",
    iconBg: "color-mix(in oklab, var(--aura-lavender) 55%, white)",
    iconRing: "color-mix(in oklab, var(--pop-lavender) 35%, transparent)",
    iconFg: "var(--pop-lavender)",
    glow: "color-mix(in oklab, var(--pop-lavender) 22%, transparent)",
  },
  sky: {
    wash:
      "linear-gradient(160deg, color-mix(in oklab, var(--aura-sky) 42%, transparent) 0%, color-mix(in oklab, var(--aura-sky) 12%, transparent) 45%, transparent 100%)",
    iconBg: "color-mix(in oklab, var(--aura-sky) 55%, white)",
    iconRing: "color-mix(in oklab, var(--pop-sky) 35%, transparent)",
    iconFg: "var(--pop-sky)",
    glow: "color-mix(in oklab, var(--pop-sky) 22%, transparent)",
  },
  peach: {
    wash:
      "linear-gradient(160deg, color-mix(in oklab, var(--aura-peach) 38%, transparent) 0%, color-mix(in oklab, var(--aura-peach) 10%, transparent) 45%, transparent 100%)",
    iconBg: "color-mix(in oklab, var(--aura-peach) 55%, white)",
    iconRing: "color-mix(in oklab, var(--pop-peach) 35%, transparent)",
    iconFg: "var(--pop-peach)",
    glow: "color-mix(in oklab, var(--pop-peach) 22%, transparent)",
  },
};

type Testimonial = {
  name: string;
  title: string;
  tagline: string;
  description: string;
  badge: string;
  image: string;
  accent: keyof typeof TINT;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Yasser Khan",
    title: "Investing in India as an NRI",
    tagline: "Global Vision",
    description:
      "Based in Dubai, Yasser shares how FinEdge helped him invest confidently from abroad through a personalised, goal-based process and disciplined portfolio management.",
    badge: "NRI Investing",
    image: yasserAsset.url,
    accent: "mint",
  },
  {
    name: "Ritu Sirohi",
    title: "Investing for Defence Families",
    tagline: "Service & Stability",
    description:
      "Ritu shares how FinEdge's customised guidance helped her manage investments effectively as a defence spouse, balancing long-term goals with a dynamic lifestyle.",
    badge: "Defence Families",
    image: rituAsset.url,
    accent: "lavender",
  },
];

function TestimonialCard({ t, index }: { t: Testimonial; index: number }) {
  return (
    <article
      className="group relative w-full aspect-[16/10] overflow-hidden rounded-2xl bg-[#0a1a12] shadow-2xl ring-1 ring-white/10 cursor-pointer transition-all duration-500 hover:-translate-y-1"
      style={{
        animation: `service-card-in 700ms ${index * 90}ms cubic-bezier(0.22,1,0.36,1) both`,
      }}
    >
      {/* Background portrait */}
      <div className="absolute inset-0">
        <img
          src={t.image}
          alt={`${t.name} – ${t.title}`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top opacity-70 mix-blend-luminosity transition-transform duration-700 group-hover:scale-105"
        />
        {/* Premium scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a12] via-transparent to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1a12]/40 via-transparent to-transparent opacity-60" />
      </div>

      {/* Top header */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-end p-4 sm:p-5">
        <img
          src={finedgeLogoNew.url}
          alt="FinEdge"
          className="h-6 w-auto drop-shadow-md sm:h-7"
          loading="lazy"
        />
      </div>


      {/* Central narrative */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center p-4 text-center sm:p-5">
        <span className="text-[9px] font-semibold uppercase tracking-[0.4em] text-[#a3e635] opacity-90 drop-shadow-sm">
          Client Story
        </span>
        <h3
          className="mb-4 mt-1 text-2xl italic leading-tight text-white drop-shadow-2xl sm:text-3xl"
          style={{ fontFamily: "'Lora', Georgia, serif" }}
        >
          {t.tagline}
        </h3>

        {/* Play affordance */}
        <button
          type="button"
          aria-label={`Play ${t.name}'s story`}
          className="pointer-events-auto relative mt-2 grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-1 group-hover:border-white/50"
          style={{ boxShadow: "0 0 40px rgba(0,0,0,0.3)" }}
        >
          <span className="absolute inset-0 animate-pulse rounded-full bg-white/5" aria-hidden />
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 text-white drop-shadow-md" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </div>

      {/* Bottom profile identifier */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0a1a12] via-[#0a1a12]/80 to-transparent p-4 pt-16 sm:p-5 sm:pt-20">
        <div className="flex flex-col gap-0.5 border-l-2 border-[#a3e635] pl-4 transition-transform duration-500 group-hover:translate-x-1">
          <h4 className="text-lg font-medium tracking-tight text-white sm:text-xl">{t.name}</h4>
          <p className="text-[11px] font-medium tracking-wide text-[#a3e635]/80">{t.title}</p>
        </div>
      </div>

      {/* Aesthetic frame */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/5" />
    </article>
  );
}

function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-16 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-no-repeat bg-cover bg-center opacity-[0.35]"
        style={{ backgroundImage: `url(${circuitBg.url})` }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 45% at 15% 10%, rgba(127,209,185,0.10), transparent 60%), radial-gradient(55% 45% at 85% 90%, rgba(212,200,236,0.14), transparent 60%), linear-gradient(to bottom, hsl(var(--background)/0.7), hsl(var(--background)/0.55))",
        }}
      />
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            What Clients Say <em className="not-italic text-foreground/90">About FinEdge</em>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hear from FinEdge clients as they share how goal-based investing helped them stay focused, adapt to life changes, and build wealth with confidence.
          </p>
        </div>

        <div className="relative mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@1,500;1,600&display=swap');
        @keyframes service-card-in {
          0%   { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="service-card-in"] { animation: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>
    </section>
  );
}

function WhyFinEdgeHero() {
  const ref = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<HTMLOListElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(false);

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

  useEffect(() => {
    const t = setTimeout(() => setCardsVisible(true), 1800);
    return () => clearTimeout(t);
  }, []);

  const scale = 0.82 + progress * 0.38;
  const opacity = 0.5 + progress * 0.5;

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "#FAFBFC" }}
    >
      {/* Ambient background composition — circuit traces (TL), hexagons (TR), wave field (bottom) */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        style={{
          maskImage:
            "radial-gradient(ellipse 95% 90% at 50% 55%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 95% 90% at 50% 55%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0) 100%)",
        }}
      >
        <defs>
          <linearGradient id="wf-trace" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2F6B56" stopOpacity="0" />
            <stop offset="20%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="80%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2F6B56" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="wf-hex" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2F6B56" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#2F6B56" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="wf-wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2F6B56" stopOpacity="0" />
            <stop offset="35%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2F6B56" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Circuit traces — top-left cluster */}
        <g
          stroke="url(#wf-trace)"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.6"
        >
          <path d="M0 120 H140 L180 160 H320 L360 120 H520" />
          <path d="M0 180 H90 L130 220 H260 L300 180 H460" />
          <path d="M0 240 H60 L100 280 H220" />
          <path d="M0 310 H180 L220 270 H360 L400 310 H540" />
          <path d="M0 380 H120 L160 340 H300" />
          <path d="M0 450 H80 L120 490 H240 L280 450 H420" />
          <path d="M60 0 V90 L100 130 V190" />
          <path d="M180 0 V60 L220 100 V160" />
          <path d="M300 0 V100 L340 140 V210" />
          <path d="M420 0 V70 L460 110 V180" />
        </g>
        {/* nodes + chips on the trace cluster */}
        <g fill="#2F6B56" opacity="0.65">
          <circle cx="100" cy="130" r="3" />
          <circle cx="220" cy="100" r="3" />
          <circle cx="340" cy="140" r="3" />
          <circle cx="180" cy="160" r="2.6" />
          <circle cx="300" cy="180" r="2.6" />
          <circle cx="130" cy="220" r="2.6" />
          <circle cx="260" cy="220" r="2.6" />
          <circle cx="220" cy="270" r="2.6" />
          <circle cx="360" cy="310" r="2.6" />
          <circle cx="160" cy="340" r="2.6" />
          <circle cx="120" cy="490" r="2.6" />
          <circle cx="280" cy="450" r="2.6" />
        </g>
        <g fill="none" stroke="#2F6B56" strokeWidth="1" opacity="0.5">
          <rect x="200" y="245" width="34" height="14" rx="2" />
          <rect x="370" y="125" width="22" height="22" rx="2" />
          <rect x="80" y="410" width="40" height="12" rx="2" />
        </g>

        {/* Hexagon honeycomb — top-right */}
        <g
          stroke="url(#wf-hex)"
          strokeWidth="1.1"
          fill="none"
          opacity="0.7"
          transform="translate(1080 40)"
        >
          {/* Each hex is a regular polygon r=42, flat-top oriented */}
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(84 48)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(168 0)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(252 48)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(336 0)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(168 96)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(252 144)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(84 144)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(336 96)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(420 48)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(168 192)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(336 192)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(252 240)" />
        </g>

        {/* Wave field — bottom band of flowing lines */}
        <g
          stroke="url(#wf-wave)"
          strokeWidth="0.8"
          fill="none"
          opacity="0.55"
        >
          {Array.from({ length: 28 }).map((_, i) => {
            const offset = i * 8;
            return (
              <path
                key={i}
                d={`M -50 ${720 + offset} C 280 ${600 + offset}, 720 ${940 + offset}, 1100 ${720 + offset} S 1500 ${640 + offset}, 1700 ${780 + offset}`}
              />
            );
          })}
        </g>

        {/* secondary, denser wave swoosh — left bottom for richness */}
        <g
          stroke="#2F6B56"
          strokeWidth="0.6"
          fill="none"
          opacity="0.28"
        >
          {Array.from({ length: 22 }).map((_, i) => {
            const offset = i * 6;
            return (
              <path
                key={`b-${i}`}
                d={`M -80 ${820 + offset} C 200 ${720 + offset}, 540 ${1000 + offset}, 900 ${820 + offset}`}
              />
            );
          })}
        </g>
      </svg>

      {/* Atmospheric colour wash to keep it merged with the canvas */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 20%, rgba(127,209,185,0.18), transparent 55%), radial-gradient(60% 50% at 80% 80%, rgba(212,200,236,0.20), transparent 55%)",
        }}
      />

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

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col items-center justify-center px-5 py-16 pb-8 text-center sm:px-8 sm:py-20 sm:pb-10 lg:py-24 lg:pb-12">
        <h1
          className="max-w-5xl text-balance text-3xl font-semibold leading-[1.15] tracking-tight text-foreground opacity-0 sm:text-4xl lg:text-[2.75rem]"
          style={{ animation: "wf-fade-up 1200ms 600ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          Most investing platforms are forced to choose between these{" "}
          <span className="font-bold text-[#2F6B56]">trade-offs</span>
        </h1>

        <div className="relative mt-14 w-full max-w-6xl">
          {/* Dashed connector line — desktop only, grows left → right with the cards */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-px lg:block"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(47,107,86,0.45) 50%, transparent 0%)",
              backgroundSize: "10px 1px",
              backgroundRepeat: "repeat-x",
              transformOrigin: "left center",
              transform: cardsVisible ? undefined : "scaleX(0)",
              animation: cardsVisible
                ? "wf-line-grow 3400ms 120ms cubic-bezier(0.22,1,0.36,1) both"
                : undefined,
            }}
          />

          <ol ref={cardsRef} className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-5 lg:gap-5">
            {[
              { q: "Hyper-customisation or scale?", img: icon1.url },
              { q: "Human expertise or technology & AI?", img: icon2.url },
              { q: "Collaboration or convenience?", img: icon3.url },
              { q: "Advice-free or conflict-free?", img: icon4.url },
              { q: "Goal-led or product-led?", img: icon5.url },
            ].map((item, i) => (
              <li
                key={item.q}
                className="relative flex flex-col items-center text-center"
                style={{
                  opacity: cardsVisible ? undefined : 0,
                  animation: cardsVisible
                    ? `wf-card-in 1300ms ${i * 680}ms cubic-bezier(0.22,1,0.36,1) both`
                    : undefined,
                }}
              >
                <div
                  className="relative flex h-14 w-14 items-center justify-center rounded-xl border bg-white shadow-[0_1px_0_rgba(255,255,255,0.7),0_10px_24px_-14px_rgba(20,60,40,0.35)] transition-transform duration-300 hover:-translate-y-0.5"
                  style={{ borderColor: "rgba(47,107,86,0.22)" }}
                >
                  <img src={item.img} alt="" className="h-8 w-8 object-contain" />
                </div>
                <p className="mt-5 max-w-[16rem] text-[0.95rem] font-medium leading-snug text-foreground/85">
                  {item.q}
                </p>
              </li>
            ))}
          </ol>
        </div>


        <p
          className="mt-10 inline-block overflow-hidden whitespace-nowrap text-xl font-bold tracking-tight text-foreground sm:text-2xl lg:text-[1.6rem]"
          style={{
            animation: "wf-typewriter 3000ms 5400ms steps(48,end) both",
            maxWidth: "100%",
            width: "0",
          }}
        >
          FinEdge was built to break the restrictive choices investors face.
        </p>

        <div
          className="mt-10 flex flex-col items-center gap-2 opacity-0"
          style={{ animation: "wf-fade-up 900ms 8600ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.32em] text-foreground/55">
            Scroll
          </span>
          <a
            href="#finedge-model"
            aria-label="Scroll to FinEdge model"
            className="flex flex-col items-center text-foreground/40 transition-colors hover:text-foreground/80"
            style={{ animation: "wf-bounce 2200ms 9400ms ease-in-out infinite" }}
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
        @keyframes wf-line-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
      `}</style>
    </section>
  );
}

const PAGE_SECTIONS = [
  { label: "Trade-Offs", id: "trade-offs" },
  { label: "Business Model", id: "business-model" },
  { label: "Outcomes", id: "outcomes" },
  { label: "The Model", id: "finedge-model" },
  { label: "Global Reach", id: "global-reach" },
  { label: "Stories", id: "testimonials" },
];

function PageBreadcrumbs() {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      let current: string | null = null;
      for (const s of PAGE_SECTIONS) {
        const el = document.getElementById(s.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            current = s.id;
          }
        }
      }
      setActiveId(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="sticky top-16 z-40 border-b border-border/60 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:px-8 sm:py-2.5">
        <Breadcrumb>
          <BreadcrumbList className="gap-1.5 sm:gap-2">
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/" className="text-xs font-medium text-muted-foreground hover:text-foreground sm:text-sm">
                  Home
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-xs font-medium text-foreground sm:text-sm">
                Why FinEdge
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <nav aria-label="Page sections" className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:ml-auto">
          {PAGE_SECTIONS.map((s) => {
            const isActive = activeId === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`text-xs transition-colors ${
                  isActive
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {s.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

function WhyFinEdgePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <PageBreadcrumbs />
      <main>
        <div id="trade-offs" />
        <WhyFinEdgeHero />

        <div id="business-model" />
        <BusinessModelMattersSection />

        <div id="outcomes" />
        <InvestorOutcomesBanner />

        <div id="finedge-model" />
        <FivePsFramework />

        <div id="global-reach" />
        <GlobalReachSection />

        <div id="testimonials" />
        <TestimonialsSection />

        <OperatingSystemVisual />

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
