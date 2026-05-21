import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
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
  const noise = [
    { label: "Products", top: "8%", left: "6%", rotate: "-7deg" },
    { label: "Returns", top: "20%", left: "54%", rotate: "4deg" },
    { label: "Tips", top: "38%", left: "20%", rotate: "-3deg" },
    { label: "Comparisons", top: "52%", left: "48%", rotate: "5deg" },
    { label: "Market Noise", top: "72%", left: "10%", rotate: "-4deg" },
    { label: "Opinions", top: "84%", left: "52%", rotate: "3deg" },
  ];

  const clarity = ["Clarity", "Structure", "Discipline", "Guidance"];

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
          {/* LEFT — copy */}
          <div className="max-w-xl">
            <span className="mb-3 inline-block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Why Choose Us?
            </span>
            <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-5xl">
              Investing is easy.{" "}
              <span className="text-muted-foreground">Staying invested is hard.</span>
            </h2>
            <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Today, investors have more products, platforms, opinions, and data than
              ever before. But wealth is rarely created by access alone. It is created
              by staying aligned to a plan through market cycles, emotions, comparisons,
              and uncertainty.
            </p>
          </div>

          {/* RIGHT — compact noise → clarity visual */}
          <div className="relative">
            <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-3 sm:gap-4">
              {/* noise */}
              <div className="relative h-[360px] overflow-hidden rounded-2xl border border-border/70 bg-[radial-gradient(circle_at_30%_30%,#F4F1FA_0%,#FAFBFC_70%)]">
                <span className="absolute left-4 top-3 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Noise
                </span>
                {noise.map((n) => (
                  <span
                    key={n.label}
                    className="absolute inline-flex items-center rounded-full border border-border/70 bg-white/85 px-2.5 py-1 text-[0.7rem] text-foreground/75 shadow-[0_6px_18px_-14px_rgba(80,70,140,0.3)] backdrop-blur"
                    style={{ top: n.top, left: n.left, transform: `rotate(${n.rotate})` }}
                  >
                    {n.label}
                  </span>
                ))}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.45]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, rgba(150,140,190,0.18) 1px, transparent 1.5px)",
                    backgroundSize: "18px 18px",
                  }}
                />
              </div>

              {/* arrow */}
              <div className="flex flex-col items-center justify-center px-1">
                <div
                  className="h-px w-6"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(180,170,210,0), rgba(140,200,190,0.7))",
                  }}
                />
                <div
                  className="my-2 flex h-8 w-8 items-center justify-center rounded-full text-foreground/80"
                  style={{
                    background: "linear-gradient(135deg, #E6EEF8 0%, #DDF1EA 100%)",
                  }}
                >
                  <ArrowRight size={14} />
                </div>
                <div
                  className="h-px w-6"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(180,170,210,0), rgba(140,200,190,0.7))",
                  }}
                />
              </div>

              {/* clarity */}
              <div className="relative h-[360px] overflow-hidden rounded-2xl border border-border/70 bg-[linear-gradient(180deg,#F2F8F6_0%,#FAFBFC_100%)]">
                <span className="absolute left-4 top-3 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Clarity
                </span>
                <ul className="absolute inset-x-4 bottom-4 top-10 flex flex-col justify-center gap-2.5">
                  {clarity.map((c, i) => (
                    <li
                      key={c}
                      className="flex items-center gap-2.5 rounded-lg border border-border/70 bg-white px-3 py-2 text-[0.8rem] font-medium text-foreground shadow-[0_4px_12px_-10px_rgba(60,90,120,0.25)]"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{
                          background:
                            i % 3 === 0
                              ? "#7FB8AC"
                              : i % 3 === 1
                                ? "#8AA7D6"
                                : "#A99BCB",
                        }}
                        aria-hidden
                      />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 3. Bionic Model ---------------- */

const RADAR_NODES = [
  {
    color: "#6B8DC9", // soft blue
    label: "Dedicated Investment Managers",
    desc: "Understanding cash flows, setting expectations, prioritising goals, creating customised portfolios, reviewing progress, and supporting the journey.",
    angle: 215, // upper-left of radar
  },
  {
    color: "#4FA896", // aqua green
    label: "Intelligent Tech Stack",
    desc: "Powered by DiA to enable collaborative decision-making, goal-based planning, process-driven investing, personalised tracking, and transaction visibility.",
    angle: 180, // left of radar
  },
  {
    color: "#8E7CB8", // muted purple
    label: "Enterprise-Wide AI Deployment",
    desc: "Supports deeper research, data-pattern detection, product-fit frameworks, portfolio monitoring, guardrails, and timely nudges.",
    angle: 145, // lower-left of radar
  },
] as const;

const SWEEP_PERIOD_MS = 18000; // one full revolution with pauses at each node

function OperatingModel() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [swept, setSwept] = useState<number>(0);

  useEffect(() => {
    const step = SWEEP_PERIOD_MS / RADAR_NODES.length;
    const id = setInterval(() => {
      setSwept((s) => (s + 1) % RADAR_NODES.length);
    }, step);
    return () => clearInterval(id);
  }, []);

  const active = hovered ?? swept;

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-5xl">
            The Bionic Model That Helps You{" "}
            <span className="text-muted-foreground">Become a Better Investor.</span>
          </h2>
          <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            FinEdge combines dedicated investment managers, intelligent
            technology, and enterprise-wide AI deployment to bring better
            context, stronger structure, deeper insights, and more consistent
            portfolio guidance.
          </p>
        </div>

        <BionicRadarLayout active={active} setHovered={setHovered} />

        <p className="mx-auto mt-24 max-w-3xl text-pretty text-center text-base leading-relaxed text-muted-foreground sm:text-lg">
          So you can plan with clarity, invest with discipline, and work towards
          meaningful goals — from a comfortable retirement to your child's
          future and long-term wealth creation.
        </p>
      </div>
    </section>
  );
}

function BionicRadarLayout({
  active,
  setHovered,
}: {
  active: number;
  setHovered: (i: number | null) => void;
}) {
  return (
    <div className="relative mx-auto mt-20 grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
      {/* Top — Dedicated Investment Managers */}
      <div className="order-2 lg:order-1 lg:col-span-3 lg:flex lg:justify-center">
        <RadarBlock node={RADAR_NODES[0]} index={0} active={active} setHovered={setHovered} align="center" />
      </div>

      {/* Bottom-left — Enterprise-Wide AI */}
      <div className="order-4 lg:order-3 lg:col-start-1 lg:row-start-2 lg:flex lg:justify-end">
        <RadarBlock node={RADAR_NODES[2]} index={2} active={active} setHovered={setHovered} align="right" />
      </div>

      {/* Radar — center */}
      <div className="order-1 lg:order-2 lg:col-start-2 lg:row-start-2">
        <Radar active={active} />
      </div>

      {/* Bottom-right — Intelligent Tech Stack */}
      <div className="order-3 lg:order-4 lg:col-start-3 lg:row-start-2 lg:flex lg:justify-start">
        <RadarBlock node={RADAR_NODES[1]} index={1} active={active} setHovered={setHovered} align="left" />
      </div>
    </div>
  );
}

function Radar({ active }: { active: number }) {
  const node = RADAR_NODES[active];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px] sm:max-w-[720px] lg:max-w-[820px]">
      {/* Outer ambient halo — large bleed for premium presence */}
      <div
        aria-hidden
        className="absolute inset-[-18%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(150,185,230,0.42), rgba(150,185,230,0.10) 45%, transparent 72%)",
          filter: "blur(60px)",
        }}
      />
      {/* Tri-color soft wash — aqua + purple bleeds */}
      <div
        aria-hidden
        className="absolute inset-[-12%] rounded-full mix-blend-multiply"
        style={{
          background:
            "radial-gradient(circle at 28% 72%, rgba(79,168,150,0.28), transparent 55%), radial-gradient(circle at 75% 28%, rgba(142,124,184,0.26), transparent 55%), radial-gradient(circle at 50% 50%, rgba(107,141,201,0.18), transparent 60%)",
          filter: "blur(44px)",
        }}
      />

      {/* Outer thin chrome ring — adds intentional framing */}
      <div
        aria-hidden
        className="absolute inset-[2%] rounded-full"
        style={{
          background:
            "conic-gradient(from 220deg, rgba(107,141,201,0.35), rgba(79,168,150,0.35), rgba(142,124,184,0.35), rgba(107,141,201,0.35))",
          padding: "1px",
          WebkitMask:
            "radial-gradient(circle, transparent calc(50% - 1.5px), black calc(50% - 0.5px), black 50%, transparent calc(50% + 0.5px))",
          mask: "radial-gradient(circle, transparent calc(50% - 1.5px), black calc(50% - 0.5px), black 50%, transparent calc(50% + 0.5px))",
        }}
      />

      {/* Glass disc — primary radar face */}
      <div
        aria-hidden
        className="absolute inset-[5%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 32% 26%, rgba(255,255,255,0.98), rgba(245,250,255,0.85) 50%, rgba(228,238,250,0.7) 100%)",
          boxShadow: [
            "inset 0 2px 4px rgba(255,255,255,0.95)",
            "inset 0 -20px 60px rgba(140,170,210,0.18)",
            "0 30px 80px -28px rgba(70,100,150,0.4)",
            "0 0 0 1px rgba(140,170,210,0.18)",
          ].join(", "),
          backdropFilter: "blur(8px)",
        }}
      />

      {/* Inner specular highlight */}
      <div
        aria-hidden
        className="absolute left-[12%] top-[10%] h-[26%] w-[36%] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255,255,255,0.7), rgba(255,255,255,0) 70%)",
          filter: "blur(8px)",
        }}
      />

      {/* Rings + sweep + nodes */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <radialGradient id="radarSweep" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={node.color} stopOpacity="0" />
            <stop offset="50%" stopColor={node.color} stopOpacity="0" />
            <stop offset="80%" stopColor={node.color} stopOpacity="0.32" />
            <stop offset="100%" stopColor={node.color} stopOpacity="0.7" />
          </radialGradient>
          <linearGradient id="ringStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6B8DC9" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#4FA896" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#8E7CB8" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="ringStrokeSoft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6B8DC9" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#4FA896" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8E7CB8" stopOpacity="0.4" />
          </linearGradient>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="40%" stopColor={node.color} stopOpacity="0.55" />
            <stop offset="100%" stopColor={node.color} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Central soft glow */}
        <circle cx="100" cy="100" r="46" fill="url(#coreGlow)" style={{ transition: "all 1s ease" }} />

        {/* Concentric rings — layered weights for depth */}
        {[88, 72, 56, 40, 24].map((r, idx) => (
          <circle
            key={r}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke={idx % 2 === 0 ? "url(#ringStroke)" : "url(#ringStrokeSoft)"}
            strokeWidth={idx === 0 ? 0.9 : 0.6}
          />
        ))}
        {/* Tick marks on outermost ring — adds precision/instrument feel */}
        {Array.from({ length: 36 }).map((_, i) => {
          const a = (i * 10 * Math.PI) / 180;
          const x1 = 100 + Math.cos(a) * 88;
          const y1 = 100 + Math.sin(a) * 88;
          const x2 = 100 + Math.cos(a) * (i % 3 === 0 ? 84 : 86);
          const y2 = 100 + Math.sin(a) * (i % 3 === 0 ? 84 : 86);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="rgba(110,135,175,0.45)"
              strokeWidth="0.4"
            />
          );
        })}
        {/* Crosshairs */}
        <line x1="100" y1="12" x2="100" y2="188" stroke="rgba(110,135,175,0.22)" strokeWidth="0.4" strokeDasharray="1.5 2.5" />
        <line x1="12" y1="100" x2="188" y2="100" stroke="rgba(110,135,175,0.22)" strokeWidth="0.4" strokeDasharray="1.5 2.5" />

        {/* Rotating sweep group — pauses at each node */}
        <g
          style={{
            transformOrigin: "100px 100px",
            transformBox: "fill-box" as React.CSSProperties["transformBox"],
            animation: `radar-sweep ${SWEEP_PERIOD_MS}ms ease-in-out infinite`,
          }}
        >
          {/* Sweep wedge — wide soft cone with trailing fade */}
          <path
            d="M100,100 L100,12 A88,88 0 0 1 162.2,37.8 Z"
            fill="url(#radarSweep)"
            opacity="0.95"
            style={{ transition: "fill 1.2s ease" }}
          />
          {/* Leading edge — crisp line */}
          <line
            x1="100"
            y1="100"
            x2="162.2"
            y2="37.8"
            stroke={node.color}
            strokeOpacity="0.65"
            strokeWidth="0.9"
            style={{ transition: "stroke 1.2s ease" }}
          />
        </g>

        {/* Center core — layered: outer halo, white disc, colored pulse */}
        <circle cx="100" cy="100" r="9" fill="#ffffff" opacity="0.6" />
        <circle cx="100" cy="100" r="6" fill="#ffffff" stroke="rgba(120,145,185,0.45)" strokeWidth="0.6" />
        <circle
          cx="100"
          cy="100"
          r="2.6"
          fill={node.color}
          style={{ transition: "fill 1s ease", filter: `drop-shadow(0 0 4px ${node.color})` }}
        />

        {/* Three nodes on outer ring */}
        {RADAR_NODES.map((n, i) => {
          const rad = (n.angle * Math.PI) / 180;
          const cx = 100 + Math.cos(rad) * 88;
          const cy = 100 + Math.sin(rad) * 88;
          const isActive = i === active;
          return (
            <g key={i}>
              {/* Outer pulse halo */}
              <circle
                cx={cx}
                cy={cy}
                r={isActive ? 14 : 7}
                fill={n.color}
                opacity={isActive ? 0.22 : 0.08}
                style={{ transition: "all 1s ease" }}
              />
              {/* Inner halo */}
              <circle
                cx={cx}
                cy={cy}
                r={isActive ? 7 : 4.5}
                fill={n.color}
                opacity={isActive ? 0.35 : 0.18}
                style={{ transition: "all 1s ease" }}
              />
              {/* Node dot */}
              <circle
                cx={cx}
                cy={cy}
                r={isActive ? 4.2 : 3}
                fill="#ffffff"
                stroke={n.color}
                strokeWidth={isActive ? 1.6 : 1.1}
                style={{
                  transition: "all 1s ease",
                  filter: isActive ? `drop-shadow(0 0 6px ${n.color})` : `drop-shadow(0 0 2px ${n.color}88)`,
                }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function RadarBlock({
  node,
  index,
  active,
  setHovered,
  align,
}: {
  node: (typeof RADAR_NODES)[number];
  index: number;
  active: number;
  setHovered: (i: number | null) => void;
  align: "left" | "right" | "center";
}) {
  const isActive = active === index;
  const textAlign =
    align === "center"
      ? "text-center items-center"
      : align === "right"
        ? "text-right items-end"
        : "text-left items-start";

  return (
    <div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      onFocus={() => setHovered(index)}
      onBlur={() => setHovered(null)}
      tabIndex={0}
      className={`group flex max-w-[300px] flex-col gap-2 rounded-2xl p-4 outline-none transition-all duration-700 ${textAlign}`}
      style={{
        background: isActive
          ? `linear-gradient(180deg, ${node.color}10, transparent)`
          : "transparent",
        boxShadow: isActive ? `0 0 0 1px ${node.color}22` : "none",
      }}
    >
      <div className={`flex items-center gap-2 ${align === "right" ? "flex-row-reverse" : ""}`}>
        <span
          className="h-1.5 w-1.5 rounded-full transition-all duration-700"
          style={{
            background: node.color,
            boxShadow: isActive ? `0 0 10px ${node.color}` : "none",
            transform: isActive ? "scale(1.5)" : "scale(1)",
          }}
        />
        <span
          className="h-px w-10 transition-all duration-700"
          style={{
            background: `linear-gradient(${align === "right" ? "270deg" : "90deg"}, ${node.color}, transparent)`,
            opacity: isActive ? 1 : 0.35,
          }}
        />
      </div>
      <h3
        className="font-display text-base font-semibold tracking-[-0.01em] transition-colors duration-700 sm:text-lg"
        style={{ color: isActive ? node.color : "var(--foreground)" }}
      >
        {node.label}
      </h3>
      <p
        className="text-sm leading-relaxed transition-colors duration-700"
        style={{
          color: isActive
            ? "var(--foreground)"
            : "var(--muted-foreground)",
        }}
      >
        {node.desc}
      </p>
    </div>
  );
}


/* ---------------- 4. Outcome pillars ---------------- */

function OutcomePillars() {
  const pillars = [
    { Icon: Target, title: "Goal-based planning", desc: "Every rupee invested is mapped to a defined life goal with a defined horizon." },
    { Icon: Shield, title: "Behavioral discipline", desc: "Advisor + system together protect you from the biggest enemy of returns — your own behavior." },
    { Icon: Compass, title: "Personalized portfolios", desc: "Portfolios built around your goals, risk profile, and timelines — not off-the-shelf model funds." },
    { Icon: TrendingUp, title: "Long-term wealth creation", desc: "Process-led investing that compounds quietly across decades, not quarters." },
  ];

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionLead
          eyebrow="What this means for you"
          title="An investing system designed for outcomes — not transactions."
          intro="The model exists to deliver four investor outcomes. Every advisor conversation, every AI signal, every DiA session ladders up to one of these."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ Icon, title, desc }) => (
            <article key={title} className="rounded-2xl border border-border bg-surface p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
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
  // Smooth curved path through the 5 node points (x: 10,30,50,70,90)
  const pts = FIVE_PS.map((p, i) => ({ x: 10 + i * 20, y: p.y }));
  const curvePath = (() => {
    let d = `M ${pts[0].x},${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx1 = p0.x + (p1.x - p0.x) / 2;
      const cx2 = p0.x + (p1.x - p0.x) / 2;
      d += ` C ${cx1},${p0.y} ${cx2},${p1.y} ${p1.x},${p1.y}`;
    }
    return d;
  })();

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

        {/* Curved journey line + numbered nodes (desktop only) */}
        <div className="relative mt-12 hidden h-28 lg:block" aria-hidden>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="fivePsCurve" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6FBFAE" />
                <stop offset="25%" stopColor="#6B8DC9" />
                <stop offset="50%" stopColor="#4FA896" />
                <stop offset="75%" stopColor="#8E7CB8" />
                <stop offset="100%" stopColor="#D69A7A" />
              </linearGradient>
            </defs>
            <path
              d={curvePath}
              fill="none"
              stroke="url(#fivePsCurve)"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              opacity="0.85"
            />
          </svg>
          {FIVE_PS.map((p, i) => (
            <div
              key={p.n}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${10 + i * 20}%`, top: `${p.y}%` }}
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 bg-background text-[13px] font-medium tracking-wide text-foreground shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                style={{ borderColor: p.color }}
              >
                {p.n}
              </div>
            </div>
          ))}
        </div>

        {/* Cards row */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-6 lg:grid-cols-5 lg:gap-4">
          {FIVE_PS.map((p) => (
            <article
              key={p.n}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/40 p-5 transition-all duration-500 ease-out hover:-translate-y-0.5 hover:scale-[1.03]"
              style={{
                ['--accent' as string]: p.color,
              }}
            >
              {/* Soft radial gradient tint on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                style={{
                  background: `radial-gradient(120% 90% at 0% 0%, ${p.color}33 0%, ${p.color}14 35%, rgba(255,255,255,0) 75%), linear-gradient(180deg, rgba(255,255,255,0.6), rgba(255,255,255,0.9))`,
                }}
              />
              {/* Soft outer glow */}
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl opacity-0 blur-2xl transition-opacity duration-500 ease-out group-hover:opacity-25"
                style={{ backgroundColor: p.color }}
              />

              <div className="relative">
                {/* Mobile number badge */}
                <div
                  className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border text-xs font-medium text-foreground/70 transition-colors duration-500 lg:hidden"
                  style={{ borderColor: p.color }}
                >
                  {p.n}
                </div>

                <h3 className="font-display text-[1.35rem] font-semibold tracking-tight text-foreground transition-colors duration-500">
                  {p.title}
                </h3>

                <span
                  aria-hidden
                  className="mt-2.5 block h-px w-10 transition-all duration-500 group-hover:w-16 group-hover:opacity-90"
                  style={{ backgroundColor: p.color }}
                />

                <p className="mt-3 text-[13.5px] leading-[1.55] text-muted-foreground transition-colors duration-500 group-hover:text-foreground/80">
                  {p.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

