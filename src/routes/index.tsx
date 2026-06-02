import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useEffect, useRef, useState } from "react";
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
  Users,
  UserCog,
  ClipboardCheck,
  MonitorSmartphone,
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
  // Narrative-ordered blocker groups. Each chip's animationDelay is set from
  // its position in this list, so they enter as three storytelling beats.
  type Blocker = { label: string; top: string; left: string; from: "left" | "right" };
  // Placed along the widening gap between income (upper) and wealth (lower) lines.
  const noiseGroup: Blocker[] = [
    { label: "Too much market noise", top: "76%", left: "4%", from: "left" },
    { label: "Finfluencer-driven choices", top: "62%", left: "8%", from: "left" },
    { label: "Comparison and FOMO", top: "54%", left: "28%", from: "left" },
  ];
  const behaviourGroup: Blocker[] = [
    { label: "Return chasing", top: "66%", left: "40%", from: "left" },
    { label: "Emotional decisions", top: "44%", left: "44%", from: "right" },
  ];
  const structureGroup: Blocker[] = [
    { label: "Product-first advice", top: "56%", left: "60%", from: "right" },
    { label: "No clear structure", top: "36%", left: "62%", from: "right" },
    { label: "Delayed reviews", top: "26%", left: "74%", from: "right" },
  ];

  // Narrative timeline (ms). Single source of truth so order stays readable.
  const T = {
    eyebrow: 0,
    headline: 300,
    income: 1100,
    wealth1: 2300,
    wealth2: 2700,
    wealth3: 3050,
    gap: 3400,
    paradox: 3400,
    question: 5400,
    noise: 7400,
    behaviour: 8000,
    structure: 8450,
  };
  const chipStagger = 160;

  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const renderChip = (b: Blocker, delay: number) => (
    <span
      key={b.label}
      className="fold2-blocker absolute inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/80 px-3 py-1.5 text-[0.7rem] font-medium text-foreground/80 shadow-[0_14px_30px_-22px_rgba(30,50,90,0.55),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md"
      style={{
        top: b.top,
        left: b.left,
        ["--blk-dx" as string]: b.from === "left" ? "-14px" : "14px",
        animationDelay: `${delay}ms`,
      }}
    >
      <span
        aria-hidden
        className="h-1 w-1 rounded-full bg-foreground/30"
      />
      {b.label}
    </span>
  );

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div
          ref={wrapRef}
          data-active={active ? "true" : "false"}
          className="fold2-stage grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16"
        >
          {/* LEFT — Narrative beats */}
          <div className="max-w-xl">
            <span
              className="fold2-beat mb-5 inline-block text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground"
              style={{ animationDelay: `${T.eyebrow}ms` }}
            >
              The investor paradox
            </span>
            <h2
              className="fold2-beat fold2-beat-slow text-balance font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[2.75rem]"
              style={{ animationDelay: `${T.headline}ms` }}
            >
              Isn’t it frustrating when your income grows, but your wealth doesn’t seem to keep pace?
            </h2>
            <p
              className="fold2-beat fold2-beat-slow mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
              style={{ animationDelay: `${T.paradox}ms` }}
            >
              Information, tools, and investment access are everywhere. Investing has never been easier.
            </p>
            <p
              className="fold2-beat fold2-beat-slow mt-5 text-pretty font-display text-xl font-medium tracking-[-0.01em] text-foreground sm:text-2xl"
              style={{ animationDelay: `${T.question}ms` }}
            >
              Then why does creating wealth <span className="text-[color:var(--pop-mint)]">feel so difficult</span>?
            </p>
          </div>

          {/* RIGHT — Wealth-journey visual */}
          <div
            className="fold2-stage-visual relative h-[400px] w-full overflow-hidden rounded-3xl border border-border/60 bg-[radial-gradient(120%_80%_at_20%_15%,#F1F7F5_0%,#EEF3FA_55%,#F8FAFC_100%)] shadow-[0_30px_80px_-50px_rgba(40,70,110,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-[450px]"
          >
            {/* soft grid */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.3]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(80,110,140,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(80,110,140,0.07) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
                maskImage:
                  "radial-gradient(120% 80% at 50% 50%, #000 40%, transparent 95%)",
              }}
            />
            {/* premium ambient glows */}
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full blur-2xl"
              style={{ background: "radial-gradient(circle, rgba(127,184,172,0.35), transparent 70%)" }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -bottom-10 h-96 w-96 rounded-full blur-2xl"
              style={{ background: "radial-gradient(circle, rgba(63,108,181,0.22), transparent 70%)" }}
            />
            {/* subtle vignette */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 80% at 50% 50%, transparent 60%, rgba(20,30,55,0.06) 100%)",
              }}
            />

            {/* paths */}
            <svg
              viewBox="0 0 600 480"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7FB8AC" stopOpacity="0.25" />
                  <stop offset="60%" stopColor="#3FA38C" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#1F7A63" stopOpacity="1" />
                </linearGradient>
                <linearGradient id="wealthGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6F8FC8" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#3F6CB5" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="gapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7FB8AC" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#3F6CB5" stopOpacity="0.08" />
                </linearGradient>
                <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Gap band — the visible delta between income & wealth */}
              <path
                d="M 20 360 C 160 320, 260 230, 360 160 S 540 70, 580 50
                   L 580 320 C 500 335, 420 345, 340 355
                   C 240 368, 140 378, 20 388 Z"
                fill="url(#gapGrad)"
                className="fold2-gap"
              />

              {/* Income — smooth premium rising curve */}
              <path
                d="M 20 360 C 160 320, 260 230, 360 160 S 540 70, 580 50"
                fill="none"
                stroke="url(#incomeGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                filter="url(#lineGlow)"
                className="fold2-line-income"
              />

              {/* Wealth — lags, flattens, then fragments */}
              <path
                d="M 20 388 C 140 378, 230 360, 320 348"
                fill="none"
                stroke="url(#wealthGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="fold2-line-wealth"
                style={{ animationDelay: `${T.wealth1}ms` }}
              />
              <path
                d="M 330 348 C 380 344, 410 338, 450 332"
                fill="none"
                stroke="url(#wealthGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="6 7"
                className="fold2-line-wealth"
                style={{ animationDelay: `${T.wealth2}ms` }}
              />
              <path
                d="M 462 331 C 500 327, 540 324, 580 320"
                fill="none"
                stroke="url(#wealthGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="2 9"
                className="fold2-line-wealth"
                style={{ animationDelay: `${T.wealth3}ms` }}
              />

              {/* end dots with halo */}
              <circle cx="580" cy="50" r="9" fill="#2E8C77" opacity="0.15" className="fold2-endpoint" style={{ animationDelay: `${T.wealth3 + 200}ms` }} />
              <circle cx="580" cy="50" r="4" fill="#1F7A63" className="fold2-endpoint" style={{ animationDelay: `${T.wealth3 + 200}ms` }} />
              <circle cx="580" cy="320" r="8" fill="#3F6CB5" opacity="0.15" className="fold2-endpoint" style={{ animationDelay: `${T.wealth3 + 400}ms` }} />
              <circle cx="580" cy="320" r="4" fill="#3F6CB5" className="fold2-endpoint" style={{ animationDelay: `${T.wealth3 + 400}ms` }} />
            </svg>

            {/* line labels */}
            <span
              className="fold2-beat absolute right-5 top-5 rounded-full border border-white/70 bg-white/85 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#1F7A63] shadow-sm backdrop-blur"
              style={{ animationDelay: `${T.income + 600}ms` }}
            >
              Income
            </span>
            <span
              className="fold2-beat absolute right-5 rounded-full border border-white/70 bg-white/85 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#3F6CB5] shadow-sm backdrop-blur"
              style={{ top: "calc(320/480 * 100% - 28px)", animationDelay: `${T.wealth3 + 500}ms` }}
            >
              Wealth
            </span>


            {/* Blocker chips — narrative groups */}
            {noiseGroup.map((b, i) => renderChip(b, T.noise + i * chipStagger))}
            {behaviourGroup.map((b, i) => renderChip(b, T.behaviour + i * chipStagger))}
            {structureGroup.map((b, i) => renderChip(b, T.structure + i * chipStagger))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 3. Bionic Model ---------------- */

const BIONIC_LAYERS = [
  {
    color: "#2E8C5A", // FinEdge green
    soft: "rgba(46,140,90,0.12)",
    number: "01",
    tag: "Dedicated Investment Managers",
    label: "Human Expertise",
    bullets: [
      "Personalised guidance",
      "Goal understanding",
      "Behavioural insight",
      "Collaborative decision-making",
    ],
  },
  {
    color: "#6D58A8", // muted purple/blue
    soft: "rgba(109,88,168,0.12)",
    number: "02",
    tag: "Proprietary Tech Stack",
    label: "Structured Technology",
    bullets: [
      "Goal planning",
      "Portfolio reviews",
      "Process discipline",
      "Visibility & continuity",
    ],
  },
  {
    color: "#2BB6A6", // aqua / soft green
    soft: "rgba(43,182,166,0.14)",
    number: "03",
    tag: "Enterprise-Wide AI Deployment",
    label: "Intelligence Layer",
    bullets: [
      "AI-assisted review quality",
      "Pattern detection",
      "Contextual nudges",
      "Prioritised engagement",
    ],
  },
] as const;

const BIONIC_OUTCOMES = [
  { label: "Better Context", color: "#2E8C5A" },
  { label: "Stronger Structure", color: "#6D58A8" },
  { label: "Deeper Insights", color: "#3F8FCB" },
  { label: "More Consistent Portfolio Guidance", color: "#2BB6A6" },
] as const;

function BionicIcon({ kind, color }: { kind: "people" | "stack" | "brain"; color: string }) {
  const common = { fill: "none", stroke: color, strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (kind === "people") {
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14">
        <ellipse cx="32" cy="50" rx="22" ry="4" fill={color} opacity="0.06" />
        <circle cx="22" cy="22" r="5" {...common} />
        <circle cx="42" cy="22" r="5" {...common} />
        <circle cx="32" cy="17" r="6" {...common} />
        <path d="M12 42c2-7 8-10 14-10s12 3 14 10" {...common} />
        <path d="M32 40c-3-7-9-10-15-10" {...common} opacity="0.6" />
        <path d="M52 42c-2-7-8-10-14-10" {...common} />
      </svg>
    );
  }
  if (kind === "stack") {
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14">
        <ellipse cx="32" cy="52" rx="22" ry="4" fill={color} opacity="0.06" />
        <path d="M32 12 L52 22 L32 32 L12 22 Z" {...common} />
        <path d="M32 22 L52 32 L32 42 L12 32 Z" {...common} opacity="0.75" />
        <path d="M32 32 L52 42 L32 52 L12 42 Z" {...common} opacity="0.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14">
      <ellipse cx="32" cy="52" rx="20" ry="3.5" fill={color} opacity="0.06" />
      <path d="M22 18c-5 0-9 4-9 9 0 3 1.5 5.5 4 7-1 2-0.5 5 2 6 1 3 4 5 7 4 2 2 6 2 8 0 3 1 6-1 7-4 2.5-1 3-4 2-6 2.5-1.5 4-4 4-7 0-5-4-9-9-9-2-3-7-3-9 0-2-3-7-3-9 0Z" {...common} />
      <path d="M26 28 v6 M32 24 v14 M38 28 v6" {...common} opacity="0.55" />
      <path d="M32 42 v8 M28 46 v4 M36 46 v4" {...common} opacity="0.4" />
    </svg>
  );
}

function OutcomeIcon({ idx, color }: { idx: number; color: string }) {
  const common = { fill: "none", stroke: color, strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <span
      className="flex h-9 w-9 flex-none items-center justify-center rounded-full"
      style={{ background: `${color}1A` }}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5">
        {idx === 0 && (<><circle cx="12" cy="12" r="8" {...common} /><circle cx="12" cy="12" r="4" {...common} /><circle cx="12" cy="12" r="1.2" fill={color} stroke="none" /></>)}
        {idx === 1 && (<><path d="M4 9 L12 5 L20 9 L12 13 Z" {...common} /><path d="M4 14 L12 18 L20 14" {...common} opacity="0.65" /></>)}
        {idx === 2 && (<><path d="M5 19 V12 M10 19 V8 M15 19 V14 M20 19 V6" {...common} /></>)}
        {idx === 3 && (<><path d="M12 4 L19 7 V12 C19 16 16 19 12 20 C8 19 5 16 5 12 V7 Z" {...common} /><path d="M9 12 l2 2 l4 -4" {...common} /></>)}
      </svg>
    </span>
  );
}

function BionicCore() {
  // Layered 3D glass hub: stacked translucent planes with perspective + circuit tracings
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center">
      {/* Soft atmospheric color wash */}
      <span
        aria-hidden
        className="absolute -inset-12 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 28%, rgba(46,140,90,0.20) 0%, transparent 55%), radial-gradient(circle at 75% 30%, rgba(63,143,203,0.18) 0%, transparent 55%), radial-gradient(circle at 55% 82%, rgba(109,88,168,0.20) 0%, transparent 55%), radial-gradient(circle at 75% 70%, rgba(43,182,166,0.16) 0%, transparent 55%)",
        }}
      />

      {/* Circuit tracings radiating from the hub */}
      <svg
        aria-hidden
        viewBox="0 0 340 340"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="bcTraceG" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2E8C5A" stopOpacity="0" />
            <stop offset="40%" stopColor="#2E8C5A" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2E8C5A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bcTraceB" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#3F8FCB" stopOpacity="0" />
            <stop offset="40%" stopColor="#3F8FCB" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#3F8FCB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bcTraceP" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#6D58A8" stopOpacity="0" />
            <stop offset="50%" stopColor="#6D58A8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#6D58A8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bcTraceT" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2BB6A6" stopOpacity="0" />
            <stop offset="50%" stopColor="#2BB6A6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#2BB6A6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* horizontal traces */}
        <path d="M10 170 L120 170 L138 152" stroke="url(#bcTraceG)" strokeWidth="1.2" fill="none" />
        <path d="M330 170 L220 170 L202 188" stroke="url(#bcTraceB)" strokeWidth="1.2" fill="none" />
        {/* diagonal feeds */}
        <path d="M40 60 L110 130 L130 130" stroke="url(#bcTraceT)" strokeWidth="1" fill="none" />
        <path d="M300 60 L230 130 L210 130" stroke="url(#bcTraceG)" strokeWidth="1" fill="none" />
        <path d="M40 280 L110 210 L130 210" stroke="url(#bcTraceP)" strokeWidth="1" fill="none" />
        <path d="M300 280 L230 210 L210 210" stroke="url(#bcTraceP)" strokeWidth="1" fill="none" />
        {/* node dots */}
        {[
          [10, 170, "#2E8C5A"],
          [330, 170, "#3F8FCB"],
          [40, 60, "#2BB6A6"],
          [300, 60, "#2E8C5A"],
          [40, 280, "#6D58A8"],
          [300, 280, "#6D58A8"],
        ].map(([cx, cy, c], i) => (
          <circle key={i} cx={cx as number} cy={cy as number} r="2.2" fill={c as string} opacity="0.7" />
        ))}
      </svg>

      {/* Stacked 3D glass planes (isometric feel) */}
      <div
        aria-hidden
        className="absolute inset-[16%]"
        style={{ perspective: "900px" }}
      >
        {/* Base plane (deepest) */}
        <div
          className="absolute inset-0 rounded-[28px]"
          style={{
            transform: "rotateX(54deg) rotateZ(45deg) translateZ(-22px) scale(0.92)",
            background:
              "linear-gradient(135deg, rgba(46,140,90,0.16), rgba(63,143,203,0.14) 50%, rgba(109,88,168,0.16))",
            boxShadow:
              "0 1px 0 rgba(255,255,255,0.7) inset, 0 0 0 1px rgba(255,255,255,0.5) inset, 0 28px 50px -28px rgba(26,35,71,0.28)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
        />
        {/* Mid plane */}
        <div
          className="absolute inset-[6%] rounded-[24px]"
          style={{
            transform: "rotateX(54deg) rotateZ(45deg) translateZ(0px)",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.85), rgba(248,246,253,0.7) 60%, rgba(232,242,238,0.78))",
            boxShadow:
              "0 1px 0 rgba(255,255,255,0.95) inset, 0 0 0 1px rgba(255,255,255,0.7) inset, 0 18px 40px -22px rgba(26,35,71,0.22)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
          }}
        />
        {/* Top plane (raised) */}
        <div
          className="absolute inset-[14%] rounded-[20px]"
          style={{
            transform: "rotateX(54deg) rotateZ(45deg) translateZ(26px)",
            background:
              "linear-gradient(135deg, #ffffff 0%, #f6f4fb 55%, #eef4f1 100%)",
            boxShadow:
              "0 1px 0 rgba(255,255,255,1) inset, 0 0 0 1px rgba(255,255,255,0.9) inset, 0 -10px 24px -12px rgba(109,88,168,0.22) inset, 0 18px 36px -18px rgba(26,35,71,0.28), 0 8px 18px -12px rgba(43,182,166,0.32)",
          }}
        />
        {/* Circuit grid on top plane */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-[14%] h-[72%] w-[72%]"
          style={{ transform: "rotateX(54deg) rotateZ(45deg) translateZ(27px)" }}
        >
          <g stroke="#1a2347" strokeWidth="0.3" opacity="0.18" fill="none">
            <path d="M20 50 H45 V30 H70" />
            <path d="M20 70 H40 V80 H75" />
            <path d="M50 20 V42 H80" />
            <path d="M30 30 H50" />
          </g>
          <g fill="#2E8C5A" opacity="0.7">
            <circle cx="45" cy="30" r="1.1" />
            <circle cx="70" cy="30" r="1.1" />
          </g>
          <g fill="#3F8FCB" opacity="0.7">
            <circle cx="40" cy="80" r="1.1" />
            <circle cx="75" cy="80" r="1.1" />
          </g>
          <g fill="#6D58A8" opacity="0.7">
            <circle cx="50" cy="42" r="1.1" />
            <circle cx="80" cy="42" r="1.1" />
          </g>
        </svg>
      </div>

      {/* Soft inner glow disc behind label */}
      <div
        aria-hidden
        className="absolute inset-[34%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(43,182,166,0.35), rgba(109,88,168,0.18) 55%, transparent 75%)",
        }}
      />

      {/* Center label (crisp, in front) */}
      <div className="relative z-10 text-center">
        <div className="font-display text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-[#1a2347]/60">
          Bionic
        </div>
        <div className="font-display text-[1rem] font-semibold tracking-[-0.01em] text-[#1a2347]">
          Operating Model
        </div>
        <div className="mx-auto mt-1.5 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#2E8C5A] via-[#6D58A8] to-[#2BB6A6] opacity-90" />
      </div>
    </div>
  );
}

function BionicModuleCard({
  layer,
  align,
}: {
  layer: (typeof BIONIC_LAYERS)[number];
  align: "left" | "right" | "center";
}) {
  const iconKind = layer.label === "Human Expertise" ? "people" : layer.label === "Structured Technology" ? "stack" : "brain";
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/70 p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-0.5 ${align === "center" ? "items-center text-center" : ""}`}
      style={{
        background: `linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.82) 55%, ${layer.color}0D 100%)`,
        boxShadow: `0 1px 0 rgba(255,255,255,0.95) inset, 0 0 0 1px ${layer.color}1F inset, 0 24px 50px -28px ${layer.color}66, 0 10px 28px -18px rgba(26,35,71,0.12)`,
      }}
    >
      {/* corner gradient sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-70 blur-2xl"
        style={{ background: `radial-gradient(circle, ${layer.color}33 0%, ${layer.color}00 70%)` }}
      />
      {/* inner top highlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${layer.color}55, transparent)` }}
      />

      <div className={`relative flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        <span
          className="relative flex h-11 w-11 flex-none items-center justify-center rounded-xl"
          style={{
            background: `linear-gradient(140deg, ${layer.color}26 0%, ${layer.color}0A 100%)`,
            boxShadow: `0 1px 0 rgba(255,255,255,0.9) inset, 0 0 0 1px ${layer.color}2A inset, 0 6px 14px -8px ${layer.color}66`,
          }}
        >
          <span className="scale-[0.62]">
            <BionicIcon kind={iconKind} color={layer.color} />
          </span>
        </span>
        <div className={align === "center" ? "text-center" : ""}>
          <div
            className="text-[0.6rem] font-semibold uppercase tracking-[0.2em]"
            style={{ color: layer.color }}
          >
            {layer.number} · {layer.tag}
          </div>
          <h3 className="font-display text-[1.05rem] font-semibold leading-tight tracking-[-0.01em] text-[#1a2347]">
            {layer.label}
          </h3>
        </div>
      </div>

      <ul className={`relative mt-4 grid gap-2 ${align === "center" ? "sm:grid-cols-2" : ""}`}>
        {layer.bullets.map((b) => (
          <li
            key={b}
            className="flex items-start gap-2 text-[0.85rem] font-light leading-snug text-[#1a2347]/80"
          >
            <svg viewBox="0 0 16 16" className="mt-[3px] h-[13px] w-[13px] flex-none" style={{ color: layer.color }}>
              <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
              <path d="M5 8.2 L7.2 10.3 L11 6.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function OperatingModel() {
  const human = BIONIC_LAYERS[0];
  const tech = BIONIC_LAYERS[1];
  const intel = BIONIC_LAYERS[2];

  return (
    <section className="relative overflow-hidden border-y border-[#ece9f3] bg-gradient-to-b from-white via-[#fafbff] to-white">
      {/* Scoped animations for the radar */}
      <style>{`
        @keyframes bm-radar-sweep {
          0%   { transform: rotate(-62deg); }
          18%  { transform: rotate(-62deg); }
          26%  { transform: rotate(0deg); }
          44%  { transform: rotate(0deg); }
          52%  { transform: rotate(62deg); }
          70%  { transform: rotate(62deg); }
          88%  { transform: rotate(-62deg); }
          100% { transform: rotate(-62deg); }
        }
        @keyframes bm-card-pulse-human {
          0%, 17%, 27%, 100% { opacity: 0; transform: scale(0.96); }
          19%, 25%           { opacity: 1; transform: scale(1); }
        }
        @keyframes bm-card-pulse-tech {
          0%, 43%, 53%, 100% { opacity: 0; transform: scale(0.96); }
          45%, 51%           { opacity: 1; transform: scale(1); }
        }
        @keyframes bm-card-pulse-intel {
          0%, 69%, 79%, 100% { opacity: 0; transform: scale(0.96); }
          71%, 77%           { opacity: 1; transform: scale(1); }
        }
        @keyframes bm-ring-pulse {
          0%   { transform: scale(0.6); opacity: 0.55; }
          100% { transform: scale(1.25); opacity: 0; }
        }
        .bm-sweep        { animation: bm-radar-sweep 16s ease-in-out infinite; transform-origin: 50% 100%; transform-box: fill-box; }
        .bm-glow-human   { animation: bm-card-pulse-human 16s ease-in-out infinite; }
        .bm-glow-tech    { animation: bm-card-pulse-tech 16s ease-in-out infinite; }
        .bm-glow-intel   { animation: bm-card-pulse-intel 16s ease-in-out infinite; }
        .bm-pulse-human  { animation: bm-ring-pulse 2.2s ease-out infinite; animation-delay: 3s; }
        .bm-pulse-tech   { animation: bm-ring-pulse 2.2s ease-out infinite; animation-delay: 7.2s; }
        .bm-pulse-intel  { animation: bm-ring-pulse 2.2s ease-out infinite; animation-delay: 11.4s; }
        @media (prefers-reduced-motion: reduce) {
          .bm-sweep, .bm-glow-human, .bm-glow-tech, .bm-glow-intel,
          .bm-pulse-human, .bm-pulse-tech, .bm-pulse-intel { animation: none; }
        }
      `}</style>

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        {/* Header */}
        <header className="relative z-20 mx-auto max-w-4xl text-center">
          <h2 className="text-balance font-display text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-[#1a2347] sm:text-5xl lg:text-[3.1rem]">
            How Our Bionic Model Helps<br className="hidden sm:block" /> You Become a Better Investor
          </h2>
          <span aria-hidden className="mx-auto mt-4 block h-[3px] w-40 rounded-full bg-gradient-to-r from-[#2E8C5A] via-[#6D58A8] to-[#2BB6A6] opacity-70" />
          <p className="mx-auto mt-5 max-w-3xl text-pretty text-base font-light leading-relaxed text-[#1a2347]/70 sm:text-[1.05rem]">
            FinEdge combines dedicated investment managers, intelligent technology, and enterprise-wide AI deployment to bring{" "}
            <span className="font-medium text-[#2E8C5A]">better context</span>,{" "}
            <span className="font-medium text-[#6D58A8]">stronger structure</span>,{" "}
            <span className="font-medium text-[#3F8FCB]">deeper insights</span>, and{" "}
            <span className="font-medium text-[#2BB6A6]">more consistent portfolio guidance</span>.
          </p>
        </header>

        {/* Radar + cards */}
        <div className="relative mt-14">
          {/* Semicircular radar backdrop — desktop */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 top-0 hidden lg:block">
          {/* Semicircular radar — desktop, prominent */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
            {/* Soft color wash anchored at the radar origin */}
            <div
              className="absolute left-1/2 bottom-[-10%] h-[110%] w-[95%] -translate-x-1/2 rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(ellipse 55% 60% at 50% 100%, rgba(43,182,166,0.22), transparent 65%), radial-gradient(ellipse 65% 55% at 28% 95%, rgba(46,140,90,0.16), transparent 65%), radial-gradient(ellipse 65% 55% at 72% 95%, rgba(63,143,203,0.16), transparent 65%), radial-gradient(ellipse 45% 45% at 50% 80%, rgba(109,88,168,0.14), transparent 65%)",
              }}
            />
            <svg
              viewBox="0 0 1000 620"
              preserveAspectRatio="xMidYMax meet"
              className="absolute inset-x-0 bottom-0 h-full w-full"
            >
              <defs>
                <linearGradient id="bmArcG" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2E8C5A" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#2BB6A6" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#6D58A8" stopOpacity="0.85" />
                </linearGradient>
                <linearGradient id="bmArcSoft" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2E8C5A" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#3F8FCB" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#6D58A8" stopOpacity="0.45" />
                </linearGradient>
                <linearGradient id="bmSweepGrad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#2BB6A6" stopOpacity="0.0" />
                  <stop offset="55%" stopColor="#2BB6A6" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#2BB6A6" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="bmSweepEdge" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#2BB6A6" stopOpacity="0.0" />
                  <stop offset="60%" stopColor="#2BB6A6" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#2BB6A6" stopOpacity="0.0" />
                </linearGradient>
                <radialGradient id="bmCenterGlow" cx="50%" cy="100%" r="55%">
                  <stop offset="0%" stopColor="#2BB6A6" stopOpacity="0.55" />
                  <stop offset="55%" stopColor="#6D58A8" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Center glow at radar origin */}
              <circle cx="500" cy="620" r="280" fill="url(#bmCenterGlow)" />

              {/* Concentric semicircular arcs — strong + visible */}
              {[
                { r: 180, sw: 1.6, op: 0.95, dash: "0" },
                { r: 280, sw: 1.4, op: 0.85, dash: "0" },
                { r: 380, sw: 1.3, op: 0.75, dash: "0" },
                { r: 480, sw: 1.2, op: 0.6,  dash: "4 6" },
                { r: 580, sw: 1.1, op: 0.45, dash: "4 8" },
              ].map(({ r, sw, op, dash }, i) => (
                <path
                  key={r}
                  d={`M ${500 - r} 620 A ${r} ${r} 0 0 1 ${500 + r} 620`}
                  fill="none"
                  stroke={i < 3 ? "url(#bmArcG)" : "url(#bmArcSoft)"}
                  strokeWidth={sw}
                  strokeDasharray={dash}
                  opacity={op}
                  strokeLinecap="round"
                />
              ))}

              {/* Radial guides to the three capabilities */}
              {[-62, 0, 62].map((deg) => {
                const rad = (deg - 90) * (Math.PI / 180);
                const x2 = 500 + Math.cos(rad) * 580;
                const y2 = 620 + Math.sin(rad) * 580;
                return (
                  <line
                    key={deg}
                    x1="500"
                    y1="620"
                    x2={x2}
                    y2={y2}
                    stroke="#1a2347"
                    strokeOpacity="0.12"
                    strokeWidth="1"
                    strokeDasharray="2 7"
                  />
                );
              })}

              {/* Sweep beam — visible wedge with bright leading edge */}
              <g className="bm-sweep" style={{ transformOrigin: "500px 620px" }}>
                <path
                  d="M 500 620 L 500 40 A 580 580 0 0 1 620 52 Z"
                  fill="url(#bmSweepGrad)"
                />
                <line x1="500" y1="620" x2="500" y2="40" stroke="url(#bmSweepEdge)" strokeWidth="2" />
              </g>

              {/* Capability nodes + outward pulses (on radius 480 = outer arc behind cards) */}
              {[
                { deg: -62, color: "#2E8C5A", cls: "bm-pulse-human" },
                { deg: 0,   color: "#6D58A8", cls: "bm-pulse-tech" },
                { deg: 62,  color: "#3F8FCB", cls: "bm-pulse-intel" },
              ].map(({ deg, color, cls }) => {
                const rad = (deg - 90) * (Math.PI / 180);
                const cx = 500 + Math.cos(rad) * 480;
                const cy = 620 + Math.sin(rad) * 480;
                return (
                  <g key={deg}>
                    <circle cx={cx} cy={cy} r="28" fill="none" stroke={color} strokeOpacity="0.55" strokeWidth="1.2" className={cls} style={{ transformOrigin: `${cx}px ${cy}px`, transformBox: "fill-box" as const }} />
                    <circle cx={cx} cy={cy} r="5.5" fill={color} fillOpacity="0.9" />
                    <circle cx={cx} cy={cy} r="11" fill="none" stroke={color} strokeOpacity="0.35" />
                  </g>
                );
              })}

              {/* Center hub */}
              <circle cx="500" cy="620" r="8" fill="#1a2347" fillOpacity="0.65" />
              <circle cx="500" cy="620" r="18" fill="none" stroke="#1a2347" strokeOpacity="0.18" />
              <circle cx="500" cy="620" r="30" fill="none" stroke="#1a2347" strokeOpacity="0.08" />
            </svg>
          </div>

          {/* Cards row (desktop) — sit on top of the radar arcs */}
          <div className="relative z-10 hidden min-h-[460px] lg:block">
            <div className="grid grid-cols-3 items-start gap-6 pt-2">
              <div className="relative">
                <span aria-hidden className="bm-glow-human pointer-events-none absolute -inset-3 -z-10 rounded-3xl" style={{ background: `radial-gradient(circle at 50% 50%, ${human.color}40, transparent 70%)`, opacity: 0 }} />
                <BionicModuleCard layer={human} align="left" />
              </div>
              <div className="relative">
                <span aria-hidden className="bm-glow-tech pointer-events-none absolute -inset-3 -z-10 rounded-3xl" style={{ background: `radial-gradient(circle at 50% 50%, ${tech.color}40, transparent 70%)`, opacity: 0 }} />
                <BionicModuleCard layer={tech} align="left" />
              </div>
              <div className="relative">
                <span aria-hidden className="bm-glow-intel pointer-events-none absolute -inset-3 -z-10 rounded-3xl" style={{ background: `radial-gradient(circle at 50% 50%, ${intel.color}40, transparent 70%)`, opacity: 0 }} />
                <BionicModuleCard layer={intel} align="left" />
              </div>
            </div>
          </div>


          {/* Mobile/tablet: stacked, no radar */}
          <div className="space-y-6 lg:hidden">
            <BionicModuleCard layer={human} align="left" />
            <BionicModuleCard layer={tech} align="left" />
            <BionicModuleCard layer={intel} align="left" />
          </div>
        </div>

        {/* Outcomes bar — elevated glass */}
        <div
          className="relative z-20 mt-12 overflow-hidden rounded-2xl border border-white/70 px-6 py-6 backdrop-blur-xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(250,251,255,0.85) 100%)",
            boxShadow:
              "0 1px 0 rgba(255,255,255,0.95) inset, 0 0 0 1px rgba(26,35,71,0.04) inset, 0 18px 50px -28px rgba(26,35,71,0.18), 0 8px 20px -14px rgba(109,88,168,0.18)",
          }}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(46,140,90,0.5), rgba(109,88,168,0.5), rgba(43,182,166,0.5), transparent)" }}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -left-20 -top-16 h-48 w-48 rounded-full opacity-50 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(46,140,90,0.20), transparent 70%)" }}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -right-20 -bottom-16 h-48 w-48 rounded-full opacity-50 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(63,143,203,0.18), transparent 70%)" }}
          />
          <h3 className="relative text-center font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-[#1a2347]">
            Better Investor Outcomes
          </h3>
          <div className="relative mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BIONIC_OUTCOMES.map((o, i) => (
              <div
                key={o.label}
                className="flex items-center gap-3 rounded-xl border border-white/60 px-3 py-2.5"
                style={{
                  background: `linear-gradient(135deg, rgba(255,255,255,0.9) 0%, ${o.color}0D 100%)`,
                  boxShadow: `0 1px 0 rgba(255,255,255,0.9) inset, 0 0 0 1px ${o.color}1A inset, 0 8px 18px -12px ${o.color}55`,
                }}
              >
                <OutcomeIcon idx={i} color={o.color} />
                <span className="text-[0.95rem] font-medium leading-snug" style={{ color: o.color }}>
                  {o.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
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

      <div className="relative flex items-baseline gap-2">
        <span
          className="font-display text-[0.85rem] font-medium tabular-nums text-[#1a2347]/45 group-hover:text-white/70"
        >
          {layer.number}
        </span>
        <span
          className="h-1 w-1 rounded-full transition-all duration-500 group-hover:bg-white"
          style={{ background: layer.color, boxShadow: `0 0 8px ${layer.color}` }}
          aria-hidden
        />
      </div>

      <h3 className="relative mt-2 font-display text-[1.05rem] font-medium leading-[1.2] tracking-[-0.01em] text-[#1a2347] group-hover:text-white">
        {layer.label}
      </h3>
      <p className="relative mt-1.5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-[#1a2347]/55 group-hover:text-white/80">
        {layer.tag}
      </p>
      <ul className="relative mt-3 space-y-1.5">
        {layer.bullets.map((b) => (
          <li
            key={b}
            className="flex items-start gap-2 text-[0.8rem] font-light leading-[1.45] text-[#1a2347]/75 group-hover:text-white/90"
          >
            <svg
              aria-hidden
              viewBox="0 0 16 16"
              className="mt-[3px] h-[13px] w-[13px] flex-none"
              style={{ color: layer.color }}
            >
              <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.55" className="group-hover:opacity-90" />
              <path d="M5 8.2 L7.2 10.3 L11 6.2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{b}</span>
          </li>
        ))}
      </ul>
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

/* ---------------- 5P Investing Framework ---------------- */

const FIVE_PS = [
  {
    n: "01",
    title: "People",
    body: "Expert-led guidance from dedicated Investment Managers.",
    Icon: Users,
  },
  {
    n: "02",
    title: "Personalisation",
    body: "Portfolios aligned to your life, goals, and financial reality.",
    Icon: UserCog,
  },
  {
    n: "03",
    title: "Purpose",
    body: "Goal-based investing brings clarity, commitment, and better decisions.",
    Icon: Target,
  },
  {
    n: "04",
    title: "Process",
    body: "A disciplined review and decision framework reduces noise and impulsive action.",
    Icon: ClipboardCheck,
  },
  {
    n: "05",
    title: "Platform",
    body: "Technology that enables visibility, collaboration, continuity, and intelligent support.",
    Icon: MonitorSmartphone,
  },
];

function FivePsFramework() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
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
    <section ref={sectionRef} className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8 lg:py-24">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            The 5P Investing Framework
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            The thinking behind our bionic model and the discipline behind better investing outcomes.
          </p>
        </div>

        {/* Desktop: cards with arrow connectors */}
        <div className="mt-14 hidden lg:flex lg:items-stretch lg:justify-between">
          {FIVE_PS.map((p, i) => (
            <Fragment key={p.n}>
              <FivePCard p={p} index={i} inView={inView} />
              {i < FIVE_PS.length - 1 && (
                <div
                  className="flex flex-1 items-center px-2 transition-opacity duration-700 ease-out"
                  style={{
                    opacity: inView ? 1 : 0,
                    transitionDelay: `${i * 120 + 200}ms`,
                  }}
                  aria-hidden
                >
                  <span className="h-px flex-1 bg-border" />
                  <span className="mx-1 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-[#4FA896] shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
              )}
            </Fragment>
          ))}
        </div>

        {/* Mobile / tablet stacked cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
          {FIVE_PS.map((p, i) => (
            <FivePCard key={p.n} p={p} index={i} inView={inView} />
          ))}
        </div>


        {/* Footer gradient line + tagline */}
        <div className="mt-16 flex flex-col items-center">
          <div className="flex w-full max-w-4xl items-center gap-3">
            <span
              className="h-px flex-1"
              style={{
                background:
                  "linear-gradient(to right, transparent, #6FBFAE 50%, #4FA896)",
              }}
            />
            <svg width="22" height="22" viewBox="0 0 24 24" className="text-[#4FA896]">
              <path
                d="M12 2 L13.6 10.4 L22 12 L13.6 13.6 L12 22 L10.4 13.6 L2 12 L10.4 10.4 Z"
                fill="currentColor"
                opacity="0.9"
              />
            </svg>
            <span
              className="h-px flex-1"
              style={{
                background:
                  "linear-gradient(to right, #4FA896, #6B8DC9 50%, transparent)",
              }}
            />
          </div>
          <p className="mt-6 max-w-2xl text-center text-[15px] leading-relaxed text-muted-foreground">
            Together, these five pillars help transform investing from scattered activity into a structured wealth-creation journey.
          </p>
        </div>
      </div>
    </section>
  );
}

function FivePCard({
  p,
  index = 0,
  inView = true,
}: {
  p: { n: string; title: string; body: string; Icon: React.ComponentType<{ className?: string; strokeWidth?: number }> };
  index?: number;
  inView?: boolean;
}) {
  const Icon = p.Icon;
  return (
    <article
      className="group relative flex w-full flex-col items-center rounded-2xl border border-border bg-white p-6 text-center transition-all duration-700 ease-out hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-25px_rgba(20,20,50,0.18)] lg:w-[180px] lg:flex-none xl:w-[200px]"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-32px)",
        transitionDelay: `${index * 120}ms`,
        transitionProperty: "opacity, transform, box-shadow",
      }}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F2F6FB] text-[#4FA896]">
        <Icon className="h-7 w-7" strokeWidth={1.6} />
      </div>
      <div className="mt-5 text-[15px] font-medium text-[#4FA896]">{p.n}</div>
      <h3 className="mt-1 font-display text-[20px] font-semibold tracking-tight text-foreground">
        {p.title}
      </h3>
      <span aria-hidden className="mt-3 block h-px w-6 bg-border" />
      <p className="mt-4 text-[13.5px] leading-[1.6] text-muted-foreground">
        {p.body}
      </p>
    </article>
  );
}



