import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FivePsFramework } from "@/components/five-ps-framework";
import { useEffect, useRef, useState } from "react";
import icon1 from "@/assets/tradeoff_42.png.asset.json";
import icon2 from "@/assets/tradeoff_43.png.asset.json";
import icon3 from "@/assets/tradeoff_44.png.asset.json";
import icon4 from "@/assets/tradeoff_45.png.asset.json";
import icon5 from "@/assets/tradeoff_46.png.asset.json";
import yasserAsset from "@/assets/yasser-khan-hd.png.asset.json";
import rituAsset from "@/assets/ritu-sirohi-hd.png.asset.json";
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
      className="group relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-[#0a1a12] shadow-2xl ring-1 ring-white/10 cursor-pointer transition-all duration-500 hover:-translate-y-1"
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
          className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
        />
        {/* Premium scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a12] via-transparent to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1a12]/40 via-transparent to-transparent opacity-60" />
      </div>

      {/* Top header */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-md">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#34d399]"
            style={{ boxShadow: "0 0 8px rgba(52,211,153,0.6)" }}
            aria-hidden
          />
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
            {t.badge}
          </span>
        </div>
        <div className="flex items-center gap-0.5 text-lg font-bold tracking-tight text-[#a3e635]">
          FIN<span className="text-white">EDGE</span>
        </div>
      </div>

      {/* Central narrative */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center sm:p-8">
        <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#a3e635] opacity-90 drop-shadow-sm">
          Client Story
        </span>
        <h3
          className="mb-10 mt-1 text-4xl italic leading-tight text-white drop-shadow-2xl sm:text-5xl"
          style={{ fontFamily: "'Lora', Georgia, serif" }}
        >
          {t.tagline}
        </h3>

        {/* Play affordance */}
        <button
          type="button"
          aria-label={`Play ${t.name}'s story`}
          className="pointer-events-auto relative mt-4 grid h-16 w-16 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-1 group-hover:border-white/50"
          style={{ boxShadow: "0 0 40px rgba(0,0,0,0.3)" }}
        >
          <span className="absolute inset-0 animate-pulse rounded-full bg-white/5" aria-hidden />
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-white drop-shadow-md" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </div>

      {/* Bottom profile identifier */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0a1a12] via-[#0a1a12]/80 to-transparent p-6 pt-24 sm:p-8 sm:pt-28">
        <div className="flex flex-col gap-0.5 border-l-2 border-[#a3e635] pl-5 transition-transform duration-500 group-hover:translate-x-1">
          <h4 className="text-xl font-medium tracking-tight text-white sm:text-2xl">{t.name}</h4>
          <p className="text-xs font-medium tracking-wide text-[#a3e635]/80">{t.title}</p>
        </div>
      </div>

      {/* Aesthetic frame */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/5" />
    </article>
  );
}

function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-28 lg:px-8">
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
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            What Clients Say <em className="not-italic text-foreground/90">About FinEdge</em>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hear from FinEdge clients as they share how goal-based investing helped them stay focused, adapt to life changes, and build wealth with confidence.
          </p>
        </div>

        <div className="relative mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 sm:gap-8">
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
      {/* Circuit pattern — tiled SVG that blends into the background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml;utf8,${encodeURIComponent(
            `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220' viewBox='0 0 220 220'>
              <g fill='none' stroke='%232F6B56' stroke-width='0.9' stroke-linecap='round' stroke-linejoin='round' opacity='0.55'>
                <path d='M0 40 H60 L80 60 H140 L160 40 H220'/>
                <path d='M0 110 H40 L60 90 H120 L140 110 H220'/>
                <path d='M0 180 H80 L100 160 H180 L200 180 H220'/>
                <path d='M40 0 V30 L60 50 V90'/>
                <path d='M110 0 V40 L130 60 V120'/>
                <path d='M180 0 V40 L160 60 V110'/>
                <path d='M70 220 V190 L90 170 V130'/>
                <path d='M150 220 V190 L170 170 V120'/>
              </g>
              <g fill='%232F6B56' opacity='0.6'>
                <circle cx='60' cy='50' r='2.2'/>
                <circle cx='140' cy='110' r='2.2'/>
                <circle cx='80' cy='60' r='2.2'/>
                <circle cx='160' cy='40' r='2.2'/>
                <circle cx='40' cy='110' r='2.2'/>
                <circle cx='130' cy='60' r='2.2'/>
                <circle cx='170' cy='170' r='2.2'/>
                <circle cx='90' cy='170' r='2.2'/>
                <circle cx='100' cy='160' r='2.2'/>
                <circle cx='180' cy='180' r='2.2'/>
              </g>
              <g fill='none' stroke='%232F6B56' stroke-width='0.9' opacity='0.5'>
                <rect x='105' y='95' width='14' height='10' rx='1.5'/>
                <rect x='55' y='155' width='18' height='8' rx='1.5'/>
                <rect x='165' y='65' width='12' height='12' rx='1.5'/>
              </g>
            </svg>`
          )}")`,
          backgroundRepeat: "repeat",
          backgroundSize: "220px 220px",
          opacity: 0.22,
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 55%, rgba(0,0,0,0.95), rgba(0,0,0,0.55) 60%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 55%, rgba(0,0,0,0.95), rgba(0,0,0,0.55) 60%, rgba(0,0,0,0) 100%)",
        }}
      />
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

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col items-center justify-center px-5 py-16 text-center sm:px-8 sm:py-20 lg:py-24">
        <h1
          className="max-w-5xl text-balance text-3xl font-semibold leading-[1.15] tracking-tight text-foreground opacity-0 sm:text-4xl lg:text-[2.75rem]"
          style={{ animation: "wf-fade-up 1200ms 600ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          Most investing platforms are forced to choose between these{" "}
          <span className="font-bold text-[#2F6B56]">trade-offs</span>
        </h1>

        <div
          className="relative mt-14 w-full max-w-6xl opacity-0"
          style={{ animation: "wf-fade-up 1200ms 1300ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          {/* Dashed connector line — desktop only */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-px lg:block"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(47,107,86,0.45) 50%, transparent 0%)",
              backgroundSize: "10px 1px",
              backgroundRepeat: "repeat-x",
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

        <TestimonialsSection />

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
