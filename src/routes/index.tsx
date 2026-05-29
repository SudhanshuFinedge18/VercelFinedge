import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Target,
  Compass,
  Shield,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Globe2,
  Briefcase,
  Home,
  UserCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const SIGNUP_URL = "https://www.finedge.in/sign-up";
const CONTACT_URL = "https://www.finedge.in/contact-us";

const META_TITLE =
  "FinEdge — A modern intelligent investing ecosystem";
const META_DESCRIPTION =
  "FinEdge is a human-led, AI-enabled, technology-powered investing ecosystem built for long-term wealth creation. Combining expert advisors, AI intelligence, and our proprietary DiA platform.";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: META_TITLE },
      { name: "description", content: META_DESCRIPTION },
      { property: "og:title", content: META_TITLE },
      { property: "og:description", content: META_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:site_name", content: "FinEdge" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: META_TITLE },
      { name: "twitter:description", content: META_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "FinEdge",
          legalName: "Financial Edge Fintech Private Ltd.",
          url: "https://www.finedge.in",
          description: META_DESCRIPTION,
          email: "info@finedge.in",
          telephone: "+91-124-6619500",
          foundingDate: "2011-10",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Plot no. 14, 3rd Floor, Sector – 44",
            addressLocality: "Gurgaon",
            postalCode: "122003",
            addressCountry: "IN",
          },
          identifier: {
            "@type": "PropertyValue",
            propertyID: "AMFI ARN",
            value: "83676",
          },
          sameAs: [
            "https://www.facebook.com/finedge",
            "https://www.instagram.com/finedge",
            "https://www.linkedin.com/company/finedge",
            "https://www.youtube.com/@finedge",
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "FinEdge",
          url: "https://www.finedge.in",
        }),
      },
    ],
  }),
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ProblemSection />
        <OperatingModel />
        <FivePsFramework />
        <OutcomePillars />

        <WhoFor />
        <ProofTrust />
        <FromTheDesk />
        <FinalCTA />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ---------------- 1. Hero ---------------- */

const ROTATING_WORDS = [
  { word: "human expertise", color: "var(--pop-lavender)" },
  { word: "technology", color: "var(--pop-peach)" },
  { word: "artificial intelligence", color: "var(--pop-mint)" },
];

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <HeroAura />
      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:pb-28 lg:pt-28">
        <h1 className="max-w-5xl text-balance font-display text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[4.75rem]">
          Investing powered by{" "}
          <RotatingWords />
        </h1>

        <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Built to help investors stay invested, stay disciplined, and build
          long-term wealth with clarity and confidence.
        </p>

        <div className="mt-10 flex">
          <a
            href={SIGNUP_URL}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background shadow-[0_10px_30px_-12px_oklch(0.20_0.02_260/0.45)] transition-transform hover:-translate-y-0.5"
          >
            Get an Investment Plan <ArrowRight size={16} />
          </a>
        </div>


        <dl className="mt-20 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-10 border-t border-border pt-12 sm:grid-cols-4">
          {[
            { v: "1,600 Cr+", l: "Assets Under Management" },
            { v: "22,000+", l: "Clients Investing With Purpose" },
            { v: "1,800+", l: "Cities with Our Clients" },
            { v: "2,000+", l: "Google Reviews" },
          ].map((s) => (
            <div key={s.l} className="text-left">
              <dt className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {s.v}
              </dt>
              <dd className="mt-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {s.l}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function RotatingWords() {
  const longest = ROTATING_WORDS.reduce((a, b) =>
    a.word.length >= b.word.length ? a : b,
  ).word;

  return (
    <span
      className="relative inline-block align-baseline"

      style={{ minWidth: `${longest.length}ch` }}
      aria-label={ROTATING_WORDS.map((w) => w.word).join(", ")}
    >
      <span aria-hidden className="invisible">
        {longest}
      </span>
      {ROTATING_WORDS.map((w, i) => (
        <span
          key={w.word}
          aria-hidden
          className="word-cycle absolute inset-0 text-left"
          style={{
            color: w.color,
            animationDelay: `${i * 3}s`,
          }}
        >
          {w.word}
        </span>
      ))}
    </span>
  );
}

function HeroAura() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      {/* Clean off-white base */}
      <div className="absolute inset-0 bg-[#FAFBFC]" />

      {/* Atmospheric glow blobs — soft aqua, blue, muted purple */}
      <div
        className="absolute -right-[10%] top-[20%] h-[55%] w-[55%] rounded-full opacity-60 blur-[110px] sm:opacity-70"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #BFE3DB 0%, rgba(191,227,219,0) 70%)",
        }}
      />
      <div
        className="absolute right-[5%] top-[45%] h-[60%] w-[60%] rounded-full opacity-50 blur-[120px] sm:opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #C8D3F0 0%, rgba(200,211,240,0) 70%)",
        }}
      />
      <div
        className="absolute -bottom-[15%] right-[15%] h-[50%] w-[55%] rounded-full opacity-40 blur-[120px] sm:opacity-50"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #D4C8EC 0%, rgba(212,200,236,0) 70%)",
        }}
      />

      {/* Abstract glassy ribbon — rising from lower-left to upper-right */}
      <svg
        className="absolute inset-0 h-full w-full opacity-80 sm:opacity-90"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ribbon-a" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#A8D8CD" stopOpacity="0" />
            <stop offset="35%" stopColor="#A8D8CD" stopOpacity="0.55" />
            <stop offset="70%" stopColor="#9FB4E8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#B9A8E0" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="ribbon-b" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#C9E4DC" stopOpacity="0" />
            <stop offset="50%" stopColor="#B6C9EE" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#D2C2EC" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="ribbon-c" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#DDEFE6" stopOpacity="0" />
            <stop offset="60%" stopColor="#DCE5F6" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#E5DCF2" stopOpacity="0.6" />
          </linearGradient>
          <filter id="ribbon-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="ribbon-blur-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
        </defs>

        {/* Wide diffused base ribbon */}
        <path
          d="M-50,720 C300,680 560,580 820,460 C1080,340 1280,240 1500,160 L1500,820 L-50,820 Z"
          fill="url(#ribbon-c)"
          filter="url(#ribbon-blur-soft)"
        />
        {/* Mid ribbon */}
        <path
          d="M-50,680 C280,640 540,540 800,420 C1060,300 1280,190 1500,110 L1500,820 L-50,820 Z"
          fill="url(#ribbon-b)"
          filter="url(#ribbon-blur)"
        />
        {/* Foreground ribbon — the upward arc */}
        <path
          d="M-50,640 C260,620 520,520 780,400 C1040,280 1260,170 1500,90 L1500,820 L-50,820 Z"
          fill="url(#ribbon-a)"
          filter="url(#ribbon-blur)"
        />
      </svg>

      {/* Top fade to keep nav crisp */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#FAFBFC] to-transparent" />
    </div>
  );
}




/* ---------------- 2. Problem ---------------- */

function ProblemSection() {
  const problems = [
    { label: "Too many products", top: "8%", left: "6%", rotate: "-6deg", from: "left", tone: "lavender" },
    { label: "Return chasing", top: "14%", left: "56%", rotate: "5deg", from: "right", tone: "sky" },
    { label: "Market noise", top: "34%", left: "20%", rotate: "-3deg", from: "left", tone: "mint" },
    { label: "Emotional decisions", top: "44%", left: "54%", rotate: "4deg", from: "right", tone: "lavender" },
    { label: "Comparing with others", top: "62%", left: "8%", rotate: "-5deg", from: "left", tone: "sky" },
    { label: "Past-performance traps", top: "70%", left: "50%", rotate: "3deg", from: "right", tone: "mint" },
    { label: "Scattered investments", top: "86%", left: "22%", rotate: "-2deg", from: "left", tone: "lavender" },
    { label: "Mis-sold products", top: "26%", left: "52%", rotate: "-4deg", from: "right", tone: "lavender" },
    { label: "Ad hoc decisions", top: "54%", left: "14%", rotate: "2deg", from: "left", tone: "sky" },
    { label: "Information overload", top: "76%", left: "48%", rotate: "-3deg", from: "right", tone: "mint" },
  ] as const;

  const needs = [
    { label: "Goal clarity", dot: "#7FB8AC" },
    { label: "Behavioural guidance", dot: "#8AA7D6" },
    { label: "Disciplined investing", dot: "#A99BCB" },
    { label: "Portfolio structure", dot: "#7FB8AC" },
    { label: "Periodic reviews", dot: "#8AA7D6" },
    { label: "Long-term alignment", dot: "#A99BCB" },
  ];

  const toneBg: Record<string, string> = {
    lavender: "rgba(169,155,203,0.10)",
    sky: "rgba(138,167,214,0.10)",
    mint: "rgba(127,184,172,0.12)",
  };
  const toneBorder: Record<string, string> = {
    lavender: "rgba(169,155,203,0.40)",
    sky: "rgba(138,167,214,0.40)",
    mint: "rgba(127,184,172,0.45)",
  };

  // Trigger sequenced animation when section scrolls into view.
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          setActive(e.isIntersecting);
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Chips finish entering ~ (n-1)*180 + 700 = ~1980ms; right starts at 2100ms.
  const chipStep = 180;
  const chipDuration = 700;
  const rightStart = (problems.length - 1) * chipStep + chipDuration + 120;
  const needStep = 130;

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div
          ref={wrapRef}
          data-active={active ? "true" : "false"}
          className="problem-stage grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14"
        >
          {/* LEFT — Header copy */}
          <div className="max-w-xl">
            <span className="mb-3 inline-block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Why Choose Us?
            </span>
            <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-5xl">
              Investing is easy.{" "}
              <span className="text-muted-foreground">Staying invested is hard.</span>
            </h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Today, investors have more tools, platforms, opinions, and past-return data than
              ever before. But wealth is rarely created by access alone. It is created by
              staying disciplined when emotions, comparisons, and market noise get in the way.
            </p>
          </div>

          {/* RIGHT — Two compact stacked panels */}
          <div className="grid gap-4">
            {/* Problems */}
            <div className="relative flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-border/70 bg-[radial-gradient(circle_at_30%_20%,#F4F1FA_0%,#FAFBFC_70%)] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  The noise
                </span>
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--pop-lavender)]/60" aria-hidden />
              </div>
              <h3 className="mt-1 font-display text-base font-semibold tracking-[-0.01em] text-foreground sm:text-lg">
                Problems investors face
              </h3>

              <div className="relative mt-3 flex-1 min-h-[200px]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.4]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, rgba(150,140,190,0.18) 1px, transparent 1.5px)",
                    backgroundSize: "16px 16px",
                  }}
                />
                {problems.map((p, i) => (
                  <span
                    key={p.label}
                    className="problem-chip absolute inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.68rem] font-medium text-foreground/80 backdrop-blur"
                    style={{
                      top: p.top,
                      left: p.left,
                      background: toneBg[p.tone],
                      border: `1px solid ${toneBorder[p.tone]}`,
                      boxShadow: "0 6px 16px -14px rgba(80,70,140,0.35)",
                      ["--chip-rot" as string]: p.rotate,
                      ["--chip-dx" as string]: p.from === "left" ? "-14px" : "14px",
                      animationDelay: `${i * chipStep}ms`,
                    }}
                  >
                    {p.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Needs */}
            <div className="relative flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-border/70 bg-[linear-gradient(180deg,#F2F8F6_0%,#FAFBFC_100%)] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  The clarity
                </span>
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--pop-mint)]/70" aria-hidden />
              </div>
              <h3 className="mt-1 font-display text-base font-semibold tracking-[-0.01em] text-foreground sm:text-lg">
                What investors actually need
              </h3>

              <ul className="mt-3 grid grid-cols-2 gap-1.5">
                {needs.map((n, i) => (
                  <li
                    key={n.label}
                    className="clarity-card flex items-center gap-2 rounded-md border border-border/70 bg-white px-2.5 py-1.5 text-[0.72rem] font-medium text-foreground shadow-[0_4px_12px_-10px_rgba(60,90,120,0.30)]"
                    style={{ animationDelay: `${rightStart + i * needStep}ms` }}
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: n.dot }}
                      aria-hidden
                    />
                    {n.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 3. Bionic Model ---------------- */

const BIONIC_LAYERS = [
  {
    color: "#3F6CB5", // richer soft blue
    soft: "rgba(63,108,181,0.12)",
    tag: "Human",
    label: "Dedicated Investment Managers",
    desc: "Understanding cash flows, setting expectations, prioritising goals, creating customised portfolios, reviewing progress, and supporting the journey.",
  },
  {
    color: "#2E8C77", // richer aqua green
    soft: "rgba(46,140,119,0.12)",
    tag: "Technology",
    label: "Intelligent Tech Stack",
    desc: "Powered by DiA to enable collaborative decision-making, goal-based planning, process-driven investing, personalised tracking, and transaction visibility.",
  },
  {
    color: "#6D58A8", // richer muted purple
    soft: "rgba(109,88,168,0.14)",
    tag: "Intelligence",
    label: "Enterprise-Wide AI Deployment",
    desc: "Supports deeper research, data-pattern detection, product-fit frameworks, portfolio monitoring, guardrails, and timely nudges.",
  },
] as const;

/* Three labels distributed around the operational ring (Layer 2) */
const BIONIC_BANDS = [
  "Human Expertise",
  "Technology",
  "Artificial Intelligence",
] as const;


/* Lower-arc node bubbles */
const BIONIC_NODES = [
  "People",
  "Personalisation",
  "Purpose",
  "Process",
  "Products",
] as const;

function OperatingModel() {
  return (
    <section
      className="relative overflow-hidden border-y border-[#e8e6f0] bg-white"
    >
      {/* Subtle grain only — color comes from the diagram itself */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.7'/%3E%3C/svg%3E\")",
        }}
      />



      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <header className="mx-auto max-w-4xl text-center">
          <h2 className="text-balance font-display text-4xl font-medium leading-[1.06] tracking-[-0.025em] text-[#1a2347] sm:text-5xl lg:text-[3.4rem]">
            The Bionic Model
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base font-light leading-relaxed text-[#1a2347]/70 sm:text-[1.08rem]">
            FinEdge combines dedicated investment managers, intelligent
            technology, and enterprise-wide AI deployment to bring better
            context, stronger structure, deeper insights, and more consistent
            portfolio guidance.
          </p>
        </header>


        <BionicCenterpiece />

      </div>
    </section>
  );
}


/**
 * Tiered amphitheater platform with three stepped ring bands, small node
 * bubbles around the outer rim, a glowing core orb at the apex, and three
 * floating glass panels (top-center, left, right) connected to the platform
 * edge via thin curved lines.
 */
function BionicCenterpiece() {
  return (
    <div className="relative mt-12 lg:mt-16">
      {/* DESKTOP / TABLET */}
      <div className="relative mx-auto hidden h-[520px] w-full max-w-[1040px] md:block">
        {/* Single soft connector — top panel to orb */}
        <svg
          aria-hidden
          viewBox="0 0 1040 520"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        >
          <defs>
            <linearGradient id="bConnT" x1="0.5" y1="1" x2="0.5" y2="0">
              <stop offset="0%" stopColor="#CBB6FF" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#CBB6FF" stopOpacity="0.04" />
            </linearGradient>
            <filter id="bConnGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path d="M 520 230 Q 520 170 520 120" stroke="url(#bConnT)" strokeWidth="1.2" fill="none" filter="url(#bConnGlow)" className="bionic-line-pulse" />
          <path d="M 520 230 Q 520 170 520 120" stroke="#EEE4FF" strokeOpacity="0.85" strokeWidth="1.4" fill="none" strokeLinecap="round" filter="url(#bConnGlow)" className="bionic-line-travel" />
        </svg>


        {/* Stage — anchored in the lower-middle so full base is visible */}
        <div className="absolute left-1/2 bottom-2 z-10 -translate-x-1/2">
          <BionicStage />
        </div>

        {/* Top center panel — Intelligence */}
        <div className="absolute left-1/2 top-4 z-30 w-[320px] -translate-x-1/2 bionic-panel-float">
          <BionicPanel layer={BIONIC_LAYERS[2]} align="center" />
        </div>
        {/* Left panel — Human */}
        <div className="absolute left-[60px] top-[150px] z-30 w-[260px] bionic-panel-float" style={{ animationDelay: "2.1s" }}>
          <BionicPanel layer={BIONIC_LAYERS[0]} align="left" />
        </div>
        {/* Right panel — Technology */}
        <div className="absolute right-[60px] top-[150px] z-30 w-[260px] bionic-panel-float" style={{ animationDelay: "4.2s" }}>
          <BionicPanel layer={BIONIC_LAYERS[1]} align="right" />
        </div>
      </div>


      {/* MOBILE only */}
      <div className="md:hidden">
        <div className="mx-auto flex justify-center">
          <BionicStage compact />
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {BIONIC_LAYERS.map((layer) => (
            <BionicPanel key={layer.label} layer={layer} align="left" />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Tiered amphitheater built from three stacked elliptical "step" rings
 * (using CSS perspective tilt), each carrying a label band along its inner
 * face. Small spherical node bubbles ring the outer step. A raised pedestal
 * disc sits at the center, topped by a glowing intelligence orb.
 */
function BionicStage({ compact = false }: { compact?: boolean }) {
  const scale = compact ? 0.5 : 0.83;
  const W = 760 * scale;
  const H = 360 * scale;

  // 4-layer hierarchy (outer → inner)
  // Layer 3 — Ecosystem ring (subtle, rotating sweep, faintest border)
  // Layer 2 — Operational ring (medium, carries 3 labels)
  // Layer 1 — Core platform (innermost, brightest, thicker rim directly under orb)
  const steps = [
    {
      key: "ecosystem",
      r: 1.0,
      color: "rgba(170,150,210,0.42)",
      glow: "rgba(180,160,215,0.12)",
      tone: "rgba(245,242,252,0.45)",
      labels: [] as string[],
      thickness: 1,
      rotate: true,
    },
    {
      key: "operational",
      r: 0.74,
      color: "rgba(120,190,180,0.50)",
      glow: "rgba(150,210,200,0.18)",
      tone: "rgba(240,247,245,0.60)",
      labels: [],
      thickness: 1.2,
      rotate: false,
    },
    {
      key: "core",
      r: 0.50,
      color: "rgba(150,165,200,0.60)",
      glow: "rgba(190,200,225,0.22)",
      tone: "rgba(235,240,250,0.78)",
      labels: [],
      thickness: 1.3,
      rotate: false,
      bright: true,
    },
  ];

  return (
    <div
      className="relative"
      style={{ width: W, height: H, perspective: 1600 }}
      aria-hidden
    >
      {/* Layer 4 — Ambient outer aura (very soft, no border) */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: W * 1.35,
          height: W * 1.35,
          background:
            "radial-gradient(circle, rgba(190,170,225,0.20) 0%, rgba(140,210,200,0.10) 45%, transparent 70%)",
          filter: "blur(36px)",
        }}
      />

      {/* Ground contact glow — sits beneath platform, ties orb light to floor */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[50%]"
        style={{
          top: H * 0.58,
          width: W * 1.0,
          height: H * 0.45,
          background:
            "radial-gradient(ellipse at center, rgba(140,210,200,0.32), rgba(180,160,215,0.10) 45%, transparent 75%)",
          filter: "blur(24px)",
        }}
      />

      {/* Tilted stage stack */}
      <div
        className="absolute inset-0"
        style={{
          transform: "rotateX(70deg)",
          transformStyle: "preserve-3d",
          transformOrigin: "50% 60%",
        }}
      >
        {steps.map((s, i) => {
          const size = W * s.r;
          const z = i * 24;
          return (
            <StageStep
              key={s.key}
              size={size}
              translateZ={z}
              color={s.color}
              glow={s.glow}
              tone={s.tone}
              labels={s.labels}
              thickness={s.thickness}
              rotate={s.rotate}
              bright={s.bright}
              ringIndex={i}
            />
          );
        })}

        {/* Slow ambient light sweep across the platform (Layer 3 motion) */}
        <div
          className="absolute left-1/2 top-1/2 rounded-full bionic-sweep"
          style={{
            width: W,
            height: W,
            marginLeft: -W / 2,
            marginTop: -W / 2,
            transform: "translateZ(2px)",
            background:
              "conic-gradient(from 0deg, transparent 0%, rgba(180,160,215,0.20) 10%, transparent 24%, transparent 100%)",
            mask: "radial-gradient(circle, transparent 30%, #000 40%, #000 96%, transparent 100%)",
            WebkitMask:
              "radial-gradient(circle, transparent 30%, #000 40%, #000 96%, transparent 100%)",
            mixBlendMode: "multiply",
          }}
        />

        {/* (Nodes rendered in a flat overlay below — see after tilted stack) */}


        {/* Pedestal base (sits ON the core ring) */}
        <div
          className="absolute left-1/2 top-1/2 rounded-full"
          style={{
            width: W * 0.20,
            height: W * 0.20,
            marginLeft: -(W * 0.20) / 2,
            marginTop: -(W * 0.20) / 2,
            transform: "translateZ(40px)",
            background:
              "radial-gradient(circle at 50% 38%, #ffffff 0%, #efeaf6 55%, #d9d0e6 100%)",
            boxShadow: [
              "inset 0 2px 6px rgba(255,255,255,0.95)",
              "inset 0 -10px 18px rgba(140,120,180,0.30)",
              "0 0 30px rgba(180,160,215,0.30)",
              "0 18px 28px -12px rgba(70,60,110,0.35)",
            ].join(", "),
            border: "1px solid rgba(190,175,220,0.55)",
          }}
        />
        {/* Pedestal top rim (where orb sits) */}
        <div
          className="absolute left-1/2 top-1/2 rounded-full"
          style={{
            width: W * 0.17,
            height: W * 0.17,
            marginLeft: -(W * 0.17) / 2,
            marginTop: -(W * 0.17) / 2,
            transform: "translateZ(50px)",
            background:
              "radial-gradient(circle at 50% 50%, #ffffff 0%, #f4f0fa 45%, #ddd2ec 100%)",
            boxShadow: [
              "inset 0 0 0 1px rgba(255,255,255,0.85)",
              "inset 0 -6px 12px rgba(140,120,180,0.25)",
              "0 0 22px rgba(190,175,220,0.40)",
            ].join(", "),
          }}
        />
      </div>

      {/* Illuminated pedestal halo — soft ring of light under the orb */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[50%] bionic-orb-breathe"
        style={{
          top: H * 0.43,
          width: W * 0.34,
          height: H * 0.12,
          background:
            "radial-gradient(ellipse at center, rgba(200,180,235,0.55), rgba(150,210,200,0.22) 50%, transparent 78%)",
          filter: "blur(10px)",
        }}
      />
      {/* Contact glow between orb base and pedestal — anchors the orb */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[50%]"
        style={{
          top: H * 0.42,
          width: W * 0.20,
          height: H * 0.08,
          background:
            "radial-gradient(ellipse at center, rgba(190,175,220,0.55), rgba(190,175,220,0.15) 45%, transparent 75%)",
          filter: "blur(5px)",
          mixBlendMode: "multiply",
        }}
      />
      {/* Soft contact shadow under orb (depth) */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[50%]"
        style={{
          top: H * 0.47,
          width: W * 0.16,
          height: H * 0.035,
          background:
            "radial-gradient(ellipse, rgba(40,30,80,0.42), rgba(0,0,0,0) 70%)",
          filter: "blur(6px)",
        }}
      />


      {/* Core orb — small, premium, sits ON the pedestal */}
      <div
        className="absolute left-1/2"
        style={{
          top: H * 0.18,
          width: W * 0.15,
          height: W * 0.15,
          marginLeft: -(W * 0.15) / 2,
        }}
      >
        <CoreOrb />
      </div>

      {/* Flat node overlay — 5 small markers OUTSIDE the outer ring along the lower arc */}
      <div className="pointer-events-none absolute inset-0">
        {BIONIC_NODES.map((label, i) => {
          const total = BIONIC_NODES.length;
          const startDeg = 145;
          const endDeg = 35;
          const deg = startDeg + ((endDeg - startDeg) / (total - 1)) * i;
          const rad = (deg * Math.PI) / 180;
          const cx = W * 0.5;
          const cy = H * 0.55;
          const rx = W * 0.62;
          const ry = W * 0.30;
          const x = cx + rx * Math.cos(rad);
          const y = cy + ry * Math.sin(rad);
          return (
            <div
              key={label}
              className="absolute flex flex-col items-center"
              style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
            >
              <div className="relative">
                {/* soft contact shadow underneath */}
                <div
                  aria-hidden
                  className="absolute left-1/2 -translate-x-1/2 rounded-[50%]"
                  style={{
                    top: 24,
                    width: 22,
                    height: 5,
                    background:
                      "radial-gradient(ellipse, rgba(70,55,110,0.35), rgba(70,55,110,0) 70%)",
                    filter: "blur(3px)",
                  }}
                />
                <div
                  className="h-[30px] w-[30px] rounded-full bionic-node-pulse"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 24%, #ffffff 0%, #f3ebff 26%, #cdb8ea 58%, #8c6fc1 88%, #5b4490 100%)",
                    border: "1px solid rgba(210,195,235,0.75)",
                    boxShadow:
                      "0 8px 20px rgba(95,70,150,0.32), 0 0 22px rgba(180,160,215,0.45), inset 0 2.5px 3.5px rgba(255,255,255,0.95), inset 0 -5px 8px rgba(80,60,130,0.42)",
                    animationDelay: `${i * 0.4}s`,
                  }}
                />
                {/* tiny specular */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute rounded-full"
                  style={{
                    top: 4,
                    left: 7,
                    width: 8,
                    height: 5,
                    background:
                      "radial-gradient(ellipse, rgba(255,255,255,0.95), rgba(255,255,255,0) 70%)",
                    filter: "blur(0.6px)",
                  }}
                />
              </div>
              <span
                className="mt-2 whitespace-nowrap text-[10px] font-semibold tracking-[0.06em] text-[#1a2347]/85"
              >
                {label}
              </span>
            </div>
          );

        })}
      </div>


    </div>
  );
}



/* One tiered step of the amphitheater */
function StageStep({
  size,
  translateZ,
  color,
  glow,
  tone,
  labels,
  thickness,
  rotate,
  bright = false,
  ringIndex,
}: {
  size: number;
  translateZ: number;
  color: string;
  glow: string;
  tone: string;
  labels: string[];
  thickness: number;
  rotate: boolean;
  bright?: boolean;
  ringIndex: number;
}) {
  return (
    <div
      className="absolute left-1/2 top-1/2 rounded-full"
      style={{
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        transform: `translateZ(${translateZ}px)`,
      }}
    >
      {/* Filled disc — light translucent for white bg */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(ellipse at 50% 35%, rgba(255,255,255,0.85) 0%, ${tone} 40%, rgba(248,245,252,0.55) 78%, rgba(235,230,245,0.30) 100%)`,
          boxShadow: [
            `inset 0 0 ${bright ? 70 : 36}px ${glow}`,
            `inset 0 0 0 1px ${color}`,
            `inset 0 6px 14px rgba(255,255,255,0.55)`,
            `inset 0 -10px 22px rgba(120,100,160,0.18)`,
          ].join(", "),
        }}
      />
      {/* Outer crisp ring with subtle thickness */}
      <div
        className="absolute inset-0 rounded-full bionic-ring-drift"
        style={{
          border: `${thickness + 0.4}px solid ${color}`,
          boxShadow: [
            `0 0 ${bright ? 30 : 16}px ${glow}`,
            `inset 0 0 ${bright ? 26 : 12}px ${glow}`,
            `inset 0 2px 0 rgba(255,255,255,0.55)`,
            `inset 0 -2px 0 rgba(80,70,120,0.10)`,
          ].join(", "),
          animationDelay: `${ringIndex * 1.8}s`,
        }}
      />
      {/* Inner rim highlight */}
      <div
        className="absolute inset-[3%] rounded-full"
        style={{
          border: `1px solid rgba(255,255,255,${bright ? 0.45 : 0.30})`,
          boxShadow: `inset 0 0 12px rgba(255,255,255,0.25)`,
        }}
      />
      {/* Faint overlap glow on inner edge */}
      <div
        className="absolute inset-[6%] rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 100%, ${glow}, transparent 55%)`,
          opacity: 0.7,
        }}
      />
      {/* Rotating ecosystem sweep — only outermost ring */}
      {rotate && (
        <div
          className="absolute inset-0 bionic-orb-rot"
          style={{ animationDuration: `${60 + ringIndex * 4}s` }}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: `conic-gradient(from 0deg, transparent 0%, ${glow} 12%, transparent 32%, transparent 100%)`,
              mask: "radial-gradient(circle, transparent 72%, #000 74%, #000 100%)",
              WebkitMask:
                "radial-gradient(circle, transparent 72%, #000 74%, #000 100%)",
            }}
          />
        </div>
      )}

      {/* Ring labels are rendered as a flat overlay outside the tilted stack */}

    </div>
  );
}

/* SVG curved label centered on a given polar angle around the ring */
function StageLabel({
  size,
  label,
  centerDeg,
}: {
  size: number;
  label: string;
  centerDeg: number;
}) {
  const id = `arc-${label.replace(/\s+/g, "-")}-${Math.round(size)}-${Math.round(centerDeg)}`;
  // Arc spans ±20° from centerDeg, drawn on a 100x100 viewBox at radius 38
  const arcSpan = 16;
  const r = 38;
  const cx = 50;
  const cy = 50;
  const a1 = ((centerDeg - arcSpan) * Math.PI) / 180;
  const a2 = ((centerDeg + arcSpan) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const x2 = cx + r * Math.cos(a2);
  const y2 = cy + r * Math.sin(a2);
  const sweep = 0; // text reads upright across the front-bottom arc
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      overflow="visible"
    >

      <defs>
        <path id={id} d={`M ${x2},${y2} A ${r},${r} 0 0 1 ${x1},${y1}`} fill="none" />
      </defs>
      <text
        fill="#0e1530"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "3.6px",
          letterSpacing: "0.3px",
          textTransform: "uppercase",
          fontWeight: 700,
          paintOrder: "stroke",
          stroke: "rgba(255,255,255,0.85)",
          strokeWidth: "0.6px",
          strokeLinejoin: "round",
        }}
      >
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle" textLength="20" lengthAdjust="spacingAndGlyphs">
          {label}
        </textPath>
      </text>
    </svg>
  );
}

/* Glowing node sphere with external label — sits on the outer ring */
function StageNode({
  label,
  x,
  y,
  delay = 0,
}: {
  label: string;
  x: number;
  y: number;
  delay?: number;
}) {
  return (
    <div
      className="absolute"
      style={{
        left: x,
        top: y,
        transform: "translate(-50%, -50%) translateZ(8px) rotateX(-64deg)",
      }}
    >
      <div className="flex flex-col items-center">
        <div
          className="h-[34px] w-[34px] rounded-full bionic-node-pulse"
          style={{
            background:
              "radial-gradient(circle at 35% 28%, #d8f4ff 0%, #7cc6e8 38%, #2779a8 75%, #0d3a5a 100%)",
            border: "1px solid rgba(200,235,255,0.7)",
            animationDelay: `${delay}s`,
          }}
        />
        <span
          className="mt-1.5 text-[10px] font-medium leading-none text-white/85"
          style={{
            textShadow: "0 1px 4px rgba(0,10,30,0.85)",
            letterSpacing: "0.02em",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

function CoreOrb() {
  return (
    <div className="relative h-full w-full">
      {/* Wide diffused aura — white/aqua/lavender blend */}
      <div
        className="absolute inset-[-44%] rounded-full bionic-orb-breathe"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(245,250,255,0.50), transparent 62%), radial-gradient(circle at 25% 75%, rgba(140,220,205,0.30), transparent 60%), radial-gradient(circle at 75% 30%, rgba(190,170,225,0.34), transparent 60%)",
          filter: "blur(30px)",
        }}
      />
      {/* Main glass sphere — stronger highlight, deeper bottom shadow */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 34% 26%, #ffffff 0%, #f6fafd 18%, #dbe6f0 48%, #8c9eba 78%, #3a4868 100%)",
          boxShadow: [
            "inset 0 8px 16px rgba(255,255,255,0.98)",
            "inset 0 -28px 50px rgba(60,55,95,0.55)",
            "inset -16px -10px 34px rgba(170,150,210,0.32)",
            "inset 16px 10px 34px rgba(150,210,200,0.24)",
            "inset 0 0 0 1px rgba(245,248,253,0.85)",
            "0 0 80px rgba(220,230,245,0.60)",
            "0 0 130px rgba(180,160,220,0.26)",
            "0 36px 60px -18px rgba(0,8,28,0.62)",
          ].join(", "),
        }}
      />
      {/* Subtle inner color drift — aqua + lavender + white */}
      <div
        className="absolute inset-[10%] rounded-full bionic-orb-rot"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(240,245,250,0.45), rgba(190,170,225,0.40), rgba(150,215,205,0.38), rgba(240,245,250,0.45))",
          mixBlendMode: "screen",
          opacity: 0.55,
          filter: "blur(12px)",
          animationDuration: "42s",
        }}
      />
      {/* Gliding light reflection — slow sweep across the surface */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full overflow-hidden bionic-orb-rot-rev"
        style={{ animationDuration: "28s" }}
      >
        <div
          className="absolute"
          style={{
            top: "12%",
            left: "20%",
            width: "55%",
            height: "30%",
            background:
              "linear-gradient(115deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 100%)",
            filter: "blur(6px)",
            transform: "rotate(-18deg)",
          }}
        />
      </div>
      {/* Primary specular highlight (bigger, brighter) */}
      <div
        className="absolute left-[22%] top-[16%] h-[26%] w-[34%] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255,255,255,1), rgba(255,255,255,0) 70%)",
          filter: "blur(2px)",
        }}
      />
      {/* Tiny secondary glint */}
      <div
        className="absolute left-[48%] top-[22%] h-[6%] w-[8%] rounded-full"
        style={{
          background: "rgba(255,255,255,0.95)",
          filter: "blur(0.8px)",
        }}
      />
      {/* Lavender edge rim (right side) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at 92% 55%, rgba(190,170,225,0.50), rgba(190,170,225,0) 35%)",
          mixBlendMode: "screen",
          opacity: 0.7,
        }}
      />
      {/* Aqua edge rim (left side) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at 8% 60%, rgba(150,215,205,0.45), rgba(150,215,205,0) 35%)",
          mixBlendMode: "screen",
          opacity: 0.65,
        }}
      />

      {/* Bottom rim light reflecting off pedestal */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(225,235,245,0.55), rgba(225,235,245,0) 38%)",
          mixBlendMode: "screen",
          opacity: 0.55,
        }}
      />
      {/* Centered label — "The Bionic Advantage" */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="text-center"
          style={{
            fontFamily: "var(--font-display)",
            color: "rgba(28,40,68,0.92)",
            fontSize: "9px",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            lineHeight: 1.25,
            textShadow: "0 1px 2px rgba(255,255,255,0.7)",
            padding: "0 10%",
          }}
        >
          <div style={{ fontSize: "7.5px", opacity: 0.7, fontWeight: 500, letterSpacing: "0.22em" }}>The</div>
          <div>Bionic</div>
          <div>Advantage</div>
        </div>
      </div>
    </div>
  );
}

function BionicPanel({
  layer,
  align,
}: {
  layer: (typeof BIONIC_LAYERS)[number];
  align: "left" | "right" | "center";
}) {
  return (
    <article
      className="group relative overflow-hidden rounded-[14px] border border-white/40 px-5 py-4 backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-0.5 hover:scale-[1.03] hover:border-transparent"
      style={
        {
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(248,245,252,0.58) 100%)",
          boxShadow: [
            "0 1px 0 rgba(255,255,255,0.85) inset",
            "0 0 0 1px rgba(255,255,255,0.35) inset",
            "0 22px 44px -28px rgba(70,60,110,0.22)",
            `0 0 28px -16px ${layer.color}55`,
          ].join(", "),
          ["--accent" as never]: layer.color,
        } as React.CSSProperties
      }

      onMouseEnter={(e) => {
        e.currentTarget.style.background = `linear-gradient(145deg, ${layer.color} 0%, ${shadeColor(layer.color, -28)} 100%)`;
        e.currentTarget.style.boxShadow = [
          "0 1px 0 rgba(255,255,255,0.15) inset",
          `0 26px 60px -22px ${layer.color}88`,
          `0 0 42px -12px ${layer.color}AA`,
        ].join(", ");
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background =
          "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(248,245,252,0.80) 100%)";
        e.currentTarget.style.boxShadow = [
          "0 1px 0 rgba(255,255,255,0.7) inset",
          "0 18px 38px -24px rgba(70,60,110,0.20)",
          `0 0 24px -14px ${layer.color}55`,
        ].join(", ");
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-0"
        style={{
          background: `radial-gradient(circle at ${align === "right" ? "92% 0%" : align === "left" ? "8% 0%" : "50% 0%"}, ${layer.color}22, transparent 65%)`,
        }}
      />
      {/* Hover sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.22), transparent 70%)",
        }}
      />

      <div className="relative flex items-center gap-2">
        <span
          className="h-1 w-1 rounded-full transition-all duration-500 group-hover:bg-white"
          style={{ background: layer.color, boxShadow: `0 0 8px ${layer.color}` }}
          aria-hidden
        />
        <span
          className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-[#1a2347]/55 group-hover:text-white/85"
        >
          {layer.tag}
        </span>
      </div>

      <h3 className="relative mt-2 font-display text-[0.98rem] font-medium leading-[1.25] tracking-[-0.01em] text-[#1a2347] group-hover:text-white">
        {layer.label}
      </h3>
      <p className="relative mt-1.5 text-[0.78rem] font-light leading-[1.55] text-[#1a2347]/65 group-hover:text-white/85">
        {layer.desc}
      </p>
    </article>
  );
}

/** Darken or lighten a hex color by percent (-100..100). */
function shadeColor(hex: string, percent: number) {
  const h = hex.replace("#", "");
  const num = parseInt(h, 16);
  let r = (num >> 16) & 0xff;
  let g = (num >> 8) & 0xff;
  let b = num & 0xff;
  const t = percent < 0 ? 0 : 255;
  const p = Math.abs(percent) / 100;
  r = Math.round((t - r) * p) + r * (percent < 0 ? 1 - p : 1);
  g = Math.round((t - g) * p) + g * (percent < 0 ? 1 - p : 1);
  b = Math.round((t - b) * p) + b * (percent < 0 ? 1 - p : 1);
  r = Math.max(0, Math.min(255, Math.round(r)));
  g = Math.max(0, Math.min(255, Math.round(g)));
  b = Math.max(0, Math.min(255, Math.round(b)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}







/* ---------------- 4. Outcome pillars ---------------- */

type OutcomeAccent = "indigo" | "green" | "blue";

const OUTCOME_ACCENTS: Record<OutcomeAccent, { from: string; to: string; ink: string; tag: string }> = {
  indigo: {
    from: "rgba(99,102,241,0.16)",
    to: "rgba(99,102,241,0)",
    ink: "#4f46e5",
    tag: "text-indigo-600",
  },
  green: {
    from: "rgba(16,160,120,0.16)",
    to: "rgba(16,160,120,0)",
    ink: "#0f8a64",
    tag: "text-emerald-700",
  },
  blue: {
    from: "rgba(56,132,222,0.16)",
    to: "rgba(56,132,222,0)",
    ink: "#2f6fd1",
    tag: "text-sky-700",
  },
};

function OutcomePillars() {
  const pillars = [
    {
      title: "No Sales Targets",
      desc: "Our Investment Managers are not driven by sales targets, allowing decisions to remain focused on what is right for the investor.",
      accent: "indigo" as const,
      Visual: OutcomeVisualConcentric,
    },
    {
      title: "No Product Pushing",
      desc: "Products come after the plan. We first understand goals, timelines, cash flows, and investor behaviour before aligning an investment approach.",
      accent: "green" as const,
      Visual: OutcomeVisualMesh,
    },
    {
      title: "Ongoing Guidance Through Market Cycles",
      desc: "FinEdge is not a one-time transaction platform. We continuously review, guide, and support investors through changing markets, emotions, and life priorities.",
      accent: "blue" as const,
      Visual: OutcomeVisualHorizon,
    },
  ];

  return (
    <section className="relative border-b border-border bg-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="h-px w-6 bg-foreground/30" /> What this means for you
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[44px] lg:leading-[1.08]">
            Built around investor outcomes,<br className="hidden sm:block" /> not product targets.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Client centricity is in our DNA. Our investing process is designed to keep every decision aligned with an investor's goals, risk comfort, life stage, and long-term interests — not product targets or short-term transactions.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pillars.map((p) => (
            <OutcomeCard key={p.title} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OutcomeCard({
  title,
  desc,
  accent,
  Visual,
}: {
  title: string;
  desc: string;
  accent: OutcomeAccent;
  Visual: React.ComponentType<{ accent: OutcomeAccent }>;
}) {
  const a = OUTCOME_ACCENTS[accent];
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-white p-7 shadow-[0_1px_0_rgba(15,15,30,0.04),0_20px_50px_-30px_rgba(20,20,50,0.18)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(15,15,30,0.04),0_30px_70px_-30px_rgba(20,20,50,0.28)]"
      style={{ minHeight: 440 }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-90 transition-opacity duration-700 group-hover:opacity-100"
        style={{ background: `radial-gradient(120% 70% at 50% 0%, ${a.from} 0%, ${a.to} 60%)` }}
      />
      {/* Visual blends into the card — no inner box */}
      <div className="relative -mx-7 -mt-7 h-48 overflow-hidden">
        <Visual accent={accent} />
        {/* soft bottom fade to merge into the card body */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
          style={{ background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 100%)" }}
        />
      </div>

      <div className="relative mt-6 flex flex-1 flex-col">
        <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-[22px]">
          {title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{desc}</p>
      </div>
    </article>
  );
}

/* --- Premium abstract visuals: fine linework, soft gradients, subtle motion --- */

function OutcomeVisualConcentric({ accent }: { accent: OutcomeAccent }) {
  const a = OUTCOME_ACCENTS[accent];
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(70% 80% at 60% 40%, ${a.from} 0%, transparent 70%)`,
        }}
      />
      <svg viewBox="0 0 400 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={`con-core-${accent}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a.ink} stopOpacity="0.55" />
            <stop offset="60%" stopColor={a.ink} stopOpacity="0.12" />
            <stop offset="100%" stopColor={a.ink} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`con-stroke-${accent}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor={a.ink} stopOpacity="0.5" />
            <stop offset="100%" stopColor={a.ink} stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <g
          style={{
            transformOrigin: "200px 100px",
            animation: "outcome-drift 60s linear infinite",
          }}
        >
          {Array.from({ length: 14 }).map((_, i) => {
            const r = 18 + i * 11;
            return (
              <circle
                key={i}
                cx="200"
                cy="100"
                r={r}
                fill="none"
                stroke={`url(#con-stroke-${accent})`}
                strokeOpacity={0.85 - i * 0.05}
                strokeWidth={i === 0 ? 1.1 : 0.6}
              />
            );
          })}
        </g>
        <circle cx="200" cy="100" r="60" fill={`url(#con-core-${accent})`} />
        {/* fine reticle lines */}
        <line x1="0" x2="400" y1="100" y2="100" stroke={a.ink} strokeOpacity="0.07" />
        <line x1="200" x2="200" y1="0" y2="200" stroke={a.ink} strokeOpacity="0.07" />
      </svg>
      <style>{`
        @keyframes outcome-drift { from { transform: rotate(0); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

function OutcomeVisualMesh({ accent }: { accent: OutcomeAccent }) {
  const a = OUTCOME_ACCENTS[accent];
  // Concentric arcs converging from edges to a single anchor — "plan before product"
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(80% 90% at 50% 60%, ${a.from} 0%, transparent 72%)`,
        }}
      />
      <svg viewBox="0 0 400 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`mesh-line-${accent}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor={a.ink} stopOpacity="0" />
            <stop offset="55%" stopColor={a.ink} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a.ink} stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`mesh-core-${accent}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a.ink} stopOpacity="0.7" />
            <stop offset="100%" stopColor={a.ink} stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Soft horizon */}
        <line x1="0" x2="400" y1="120" y2="120" stroke={a.ink} strokeOpacity="0.08" />
        {/* Fine converging arcs */}
        <g
          style={{
            transformOrigin: "200px 120px",
            animation: "outcome-breathe 14s ease-in-out infinite",
          }}
        >
          {Array.from({ length: 9 }).map((_, i) => {
            const rx = 60 + i * 30;
            const ry = 18 + i * 8;
            return (
              <ellipse
                key={i}
                cx="200"
                cy="120"
                rx={rx}
                ry={ry}
                fill="none"
                stroke={`url(#mesh-line-${accent})`}
                strokeOpacity={0.9 - i * 0.07}
                strokeWidth="0.7"
              />
            );
          })}
        </g>
        {/* Anchor glow */}
        <circle cx="200" cy="120" r="40" fill={`url(#mesh-core-${accent})`} />
        <circle cx="200" cy="120" r="3.2" fill={a.ink} opacity="0.9" />
      </svg>
      <style>{`
        @keyframes outcome-breathe {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.04); opacity: 0.92; }
        }
      `}</style>
    </div>
  );
}

function OutcomeVisualHorizon({ accent }: { accent: OutcomeAccent }) {
  const a = OUTCOME_ACCENTS[accent];
  // Layered, drifting horizon lines — long-term guidance
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${a.from} 0%, transparent 70%)`,
        }}
      />
      <svg viewBox="0 0 400 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`horizon-${accent}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor={a.ink} stopOpacity="0" />
            <stop offset="50%" stopColor={a.ink} stopOpacity="0.6" />
            <stop offset="100%" stopColor={a.ink} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Stacked, slowly drifting wave lines */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const baseY = 60 + i * 22;
          const amp = 10 + i * 2;
          return (
            <path
              key={i}
              d={`M-50,${baseY} C 60,${baseY - amp} 140,${baseY + amp} 220,${baseY - amp} S 380,${baseY + amp} 470,${baseY}`}
              fill="none"
              stroke={`url(#horizon-${accent})`}
              strokeOpacity={0.9 - i * 0.1}
              strokeWidth="0.8"
              style={{
                transformOrigin: "200px 100px",
                animation: `outcome-flow-${i % 2} ${24 + i * 6}s ease-in-out infinite`,
              }}
            />
          );
        })}
        {/* Subtle vertical time markers */}
        {[80, 160, 240, 320].map((x) => (
          <line key={x} x1={x} x2={x} y1="20" y2="180" stroke={a.ink} strokeOpacity="0.05" />
        ))}
      </svg>
      <style>{`
        @keyframes outcome-flow-0 {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-12px); }
        }
        @keyframes outcome-flow-1 {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(12px); }
        }
      `}</style>
    </div>
  );
}

/* ---------------- 5. Who FinEdge is for ---------------- */

function WhoFor() {
  const segments = [
    {
      Icon: Briefcase,
      title: "Professionals 30+",
      desc: "Senior salaried and self-employed professionals building serious, long-term wealth.",
      href: "https://www.finedge.in/services",
    },
    {
      Icon: Globe2,
      title: "NRIs",
      desc: "NRI investors who want a structured India investing partner with full digital access.",
      href: "https://www.finedge.in/services",
    },
    {
      Icon: UserCheck,
      title: "Experienced DIY investors",
      desc: "Investors who self-managed for years and now want a process and an advisor in the loop.",
      href: "https://www.finedge.in/why-finedge",
    },
    {
      Icon: Home,
      title: "Families planning long-term goals",
      desc: "Households mapping children's education, retirement, and generational wealth as one plan.",
      href: "https://www.finedge.in/blog",
    },
  ];

  return (
    <section className="border-b border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionLead
          eyebrow="Who FinEdge is for"
          title="Built for serious, long-term wealth creators."
          intro="The investors who get the most out of FinEdge are those who value a system over a stock tip, and guidance over guesswork."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {segments.map(({ Icon, title, desc, href }) => (
            <a
              key={title}
              href={href}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Learn more <ArrowUpRight size={14} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 6. Proof & trust ---------------- */

function ProofTrust() {
  const credentials = [
    { label: "AMFI registered since", value: "October 2011" },
    { label: "AMFI ARN", value: "83676" },
    { label: "Registered entity", value: "Financial Edge Fintech Pvt. Ltd." },
    { label: "Headquartered in", value: "Gurgaon, India" },
  ];

  const voices = [
    {
      quote:
        "FinEdge replaced my guesswork with a real system. The combination of an advisor I trust and the DiA platform has changed how I think about my goals.",
      name: "Client name placeholder",
      role: "Senior professional, Bengaluru",
    },
    {
      quote:
        "As an NRI, what I needed was a structured, digital-first partner in India. FinEdge brought clarity, discipline, and follow-through.",
      name: "Client name placeholder",
      role: "NRI investor, Dubai",
    },
    {
      quote:
        "I managed my own portfolio for ten years. The day I moved to FinEdge, I stopped reacting to markets and started planning around my life.",
      name: "Client name placeholder",
      role: "Ex-DIY investor, Mumbai",
    },
  ];

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionLead
          eyebrow="Proof & trust"
          title="A regulated, long-tenured investing partner."
          intro="In a YMYL category, credibility is non-negotiable. Our regulatory posture, tenure, and client voices are how we earn the right to manage your goals."
        />

        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((c) => (
            <div key={c.label} className="bg-surface p-6">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {c.label}
              </dt>
              <dd className="mt-2 font-display text-lg font-semibold text-foreground">{c.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {voices.map((v, i) => (
            <figure
              key={i}
              className="flex flex-col rounded-2xl border border-border bg-surface p-7"
            >
              <svg
                className="h-6 w-6 text-primary"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6.83v-6.83H5.5a3.67 3.67 0 0 1 3.67-3.67V6h-2zm10 0a5.17 5.17 0 0 0-5.17 5.17V18h6.83v-6.83H15.5a3.67 3.67 0 0 1 3.67-3.67V6h-2z" />
              </svg>
              <blockquote className="mt-4 flex-1 text-pretty text-base leading-relaxed text-foreground/90">
                "{v.quote}"
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4 text-sm">
                <div className="font-semibold text-foreground">{v.name}</div>
                <div className="text-muted-foreground">{v.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Client voices shown are representative placeholders pending client-team
          fill. Real attributed quotes will replace these in production.
        </p>
      </div>
    </section>
  );
}

/* ---------------- 7. From the FinEdge desk ---------------- */

function FromTheDesk() {
  const posts = [
    { tag: "Investing principles", title: "Why a goal-based plan beats a portfolio of tips", href: "https://www.finedge.in/blog" },
    { tag: "Behavioral finance", title: "The discipline gap: why most DIY investors underperform", href: "https://www.finedge.in/blog" },
    { tag: "NRI investing", title: "A structured framework for NRIs investing back in India", href: "https://www.finedge.in/blog" },
  ];

  return (
    <section className="border-b border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionLead
            eyebrow="From the FinEdge desk"
            title="Perspectives from our advisors and research."
            intro="Our Investing Insights ecosystem deepens the topics introduced on this page — written by the same team that manages your goals."
            className="max-w-2xl"
          />
          <a
            href="https://www.finedge.in/blog"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
          >
            All Investing Insights <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {posts.map((p) => (
            <a
              key={p.title}
              href={p.href}
              className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-primary"
            >
              <div>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-primary">
                  {p.tag}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                  {p.title}
                </h3>
              </div>
              <span className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                Read on the FinEdge blog <ArrowUpRight size={14} />
              </span>
            </a>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Featured posts shown are placeholders pending editorial pick. Final
          URLs and titles will replace these.
        </p>
      </div>
    </section>
  );
}

/* ---------------- 8. Final CTA ---------------- */

function FinalCTA() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-surface p-10 sm:p-14 lg:p-20">
          <div
            className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full opacity-30 blur-3xl"
            style={{ background: "radial-gradient(circle, oklch(0.92 0.18 122 / 0.45), transparent 60%)" }}
            aria-hidden
          />
          <div className="relative max-w-3xl">
            <h2 className="text-balance font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Start investing inside a system built for the next thirty years.
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Human Expertise. AI Intelligence. Technology Infrastructure. One
              disciplined ecosystem, orchestrated around your goals.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={SIGNUP_URL}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
              >
                Get an Investment Plan <ArrowRight size={16} />
              </a>
              <a
                href={CONTACT_URL}
                className="text-sm font-medium text-foreground underline-offset-4 hover:text-secondary hover:underline"
              >
                Or talk to an advisor →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Shared bits ---------------- */

function SectionLead({
  eyebrow,
  title,
  intro,
  className = "",
}: {
  eyebrow: string;
  title: string;
  intro: string;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-balance font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
        {intro}
      </p>
    </div>
  );
}

/* ---------------- 5Ps Investing Framework ---------------- */

const FIVE_PS = [
  {
    n: "01",
    title: "People",
    body:
      "Our investment managers are guided by what is right for the investor, not sales targets or product incentives.",
    color: "#6FBFAE",
    // node y in 0–100 viewBox
    y: 56,
  },
  {
    n: "02",
    title: "Personalisation",
    body:
      "Every plan is shaped around the investor's life stage, goals, risk comfort, and financial reality.",
    color: "#6B8DC9",
    y: 40,
  },
  {
    n: "03",
    title: "Purpose",
    body:
      "Investing begins with goals like retirement, children's future, wealth creation, and long-term financial security, helping investors stay aligned even during market volatility.",
    color: "#4FA896",
    y: 60,
  },
  {
    n: "04",
    title: "Process",
    body:
      "Ongoing guidance, nudges, portfolio reviews, and tracking help investors stay disciplined through changing market conditions.",
    color: "#8E7CB8",
    y: 42,
  },
  {
    n: "05",
    title: "Products",
    body:
      "Products are an outcome of the process, selected based on what best fits the investor, never the starting point.",
    color: "#D69A7A",
    y: 54,
  },
];

function FivePsFramework() {
  const [active, setActive] = React.useState(0);
  const panelRefs = React.useRef<Array<HTMLDivElement | null>>([]);

  React.useEffect(() => {
    const observers: IntersectionObserver[] = [];
    panelRefs.current.forEach((el, i) => {
      if (!el) return;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(i);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
      );
      io.observe(el);
      observers.push(io);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (i: number) => {
    panelRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8 lg:py-24">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-12 bg-border sm:w-16" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Our Investing Philosophy
            </span>
            <span aria-hidden className="h-px w-12 bg-border sm:w-16" />
          </div>
          <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3rem]">
            The 5Ps Investing Framework
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            Five core principles that shape every FinEdge investing journey —
            from the people guiding you to the products selected around your goals.
          </p>
        </div>

        {/* Scroll storytelling: sticky stepper + scrolling panels */}
        <div className="mt-14 lg:mt-20 lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Sticky stepper rail (desktop) */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28">
              <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                The Five Pillars
              </p>
              <ol className="relative space-y-1">
                <span
                  aria-hidden
                  className="absolute left-[15px] top-2 bottom-2 w-px bg-border"
                />
                {FIVE_PS.map((p, i) => {
                  const isActive = active === i;
                  return (
                    <li key={p.n}>
                      <button
                        type="button"
                        onClick={() => scrollTo(i)}
                        className="group relative flex w-full items-center gap-4 rounded-lg py-2.5 pr-3 text-left transition-colors"
                      >
                        <span
                          className="relative z-10 flex h-8 w-8 flex-none items-center justify-center rounded-full border bg-background text-[11px] font-medium transition-all duration-500"
                          style={{
                            borderColor: isActive ? p.color : "hsl(var(--border))",
                            color: isActive ? p.color : "hsl(var(--muted-foreground))",
                            boxShadow: isActive
                              ? `0 0 0 4px ${p.color}1f`
                              : "none",
                          }}
                        >
                          {p.n}
                        </span>
                        <span
                          className="font-display text-[1.05rem] font-medium tracking-tight transition-colors duration-500"
                          style={{
                            color: isActive
                              ? "hsl(var(--foreground))"
                              : "hsl(var(--muted-foreground))",
                          }}
                        >
                          {p.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-8 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
                Scroll to explore each pillar, or click to jump.
              </p>
            </div>
          </aside>

          {/* Scrolling panels */}
          <div className="lg:col-span-8 space-y-10 lg:space-y-24">
            {FIVE_PS.map((p, i) => (
              <div
                key={p.n}
                ref={(el) => {
                  panelRefs.current[i] = el;
                }}
                className="relative"
              >
                <article
                  className="relative overflow-hidden rounded-3xl border border-border bg-surface/40 p-8 sm:p-10 lg:p-12"
                  style={{ ['--accent' as string]: p.color }}
                >
                  {/* Accent radial wash */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(130% 80% at 0% 0%, ${p.color}22 0%, ${p.color}10 30%, rgba(255,255,255,0) 70%)`,
                    }}
                  />
                  {/* Soft outer glow */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] opacity-25 blur-3xl"
                    style={{ backgroundColor: p.color }}
                  />

                  <div className="relative">
                    <div className="flex items-center gap-4">
                      <span
                        className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                        style={{ color: p.color }}
                      >
                        Pillar {p.n}
                      </span>
                      <span aria-hidden className="h-px w-10" style={{ backgroundColor: p.color }} />
                    </div>

                    <h3 className="mt-4 font-display text-[2.25rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-[2.75rem]">
                      {p.title}
                    </h3>

                    <p className="mt-5 max-w-2xl text-pretty text-[16px] leading-[1.65] text-muted-foreground sm:text-[17px]">
                      {p.body}
                    </p>

                    {/* Oversized faint numeral */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -bottom-10 -right-4 select-none font-display text-[10rem] font-semibold leading-none tracking-tighter opacity-[0.06] sm:text-[13rem]"
                      style={{ color: p.color }}
                    >
                      {p.n}
                    </span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

