import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FivePsFramework } from "@/components/five-ps-framework";
import { GlobalReachSection } from "@/components/global-reach";
import { BusinessModelMattersSection } from "@/components/business-model-matters";
import { InvestorOutcomesBanner } from "@/components/investor-outcomes-banner";
import { OperatingSystemVisual } from "@/components/operating-system-visual";
import { BionicStackCards } from "@/components/bionic-stack-cards";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useEffect, useRef, useState } from "react";
import fold1Bg from "@/assets/fold1-bg.png.asset.json";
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
      style={{ backgroundColor: "#ffffff" }}
    >
      {/* Fold 1 background — Zova-inspired: clean white with a soft pastel wash at the bottom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to bottom, #ffffff 0%, #ffffff 45%, #f4f7fb 70%, #e8eef8 88%, #dfe7f3 100%)",
        }}
      />
      {/* Soft lateral aura blobs for depth, very subtle */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 40% at 15% 95%, rgba(167,196,232,0.35), transparent 70%), radial-gradient(55% 38% at 85% 100%, rgba(196,182,224,0.28), transparent 70%), radial-gradient(70% 50% at 50% 110%, rgba(180,210,225,0.30), transparent 70%)",
        }}
      />
      <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-6xl flex-col items-center justify-center px-5 pt-8 pb-4 text-center sm:px-8 sm:pt-10 sm:pb-6 lg:pt-12 lg:pb-8">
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

        <div id="bionic-model" />
        <BionicStackCards />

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
