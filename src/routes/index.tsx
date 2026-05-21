import { createFileRoute } from "@tanstack/react-router";
import type * as React from "react";
import { useState } from "react";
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

function OperatingModel() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-5xl">
            How our bionic model is built to help you{" "}
            <span className="text-muted-foreground">stay invested.</span>
          </h2>
          <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Human expertise, structured technology, and AI-enabled intelligence
            work together to deliver a superior investing experience and successful
            investor outcomes.
          </p>
        </div>

        <BionicOrbital />

        <p className="mx-auto mt-20 max-w-2xl text-pretty text-center text-base leading-relaxed text-muted-foreground sm:mt-28 sm:text-lg">
          Helping investors achieve meaningful life goals, from retirement and
          children's education to long-term wealth creation.
        </p>
      </div>
    </section>
  );
}

function BionicOrbital() {
  const [active, setActive] = useState<number | null>(null);

  const rings = [
    {
      color: "#6B8DC9", // soft blue
      label: "Dedicated Investment Managers",
      desc: "Personal conversations, judgement, and behavioural guidance.",
      tiltZ: 0,
      tiltY: 68,
      duration: 28,
    },
    {
      color: "#4FA896", // aqua green
      label: "Structured Technology",
      desc: "Planning, tracking, reviews, and continuity across the investing journey.",
      tiltZ: 62,
      tiltY: 74,
      duration: 36,
    },
    {
      color: "#8E7CB8", // muted purple
      label: "AI-Driven Insights",
      desc: "Monitoring, consistency, intelligent support, and timely nudges.",
      tiltZ: -58,
      tiltY: 62,
      duration: 44,
    },
  ];

  return (
    <div className="relative mx-auto mt-14 grid w-full max-w-5xl items-center gap-10 lg:grid-cols-3 lg:gap-6">
      {/* Top block — spans full row on desktop */}
      <div className="order-2 lg:order-1 lg:col-span-3 lg:flex lg:justify-center">
        <ContentBlock
          {...rings[0]}
          index={0}
          active={active}
          setActive={setActive}
          align="center"
        />
      </div>

      {/* Bottom-left block */}
      <div className="order-3 lg:order-3 lg:col-start-1 lg:row-start-3 lg:flex lg:justify-end">
        <ContentBlock
          {...rings[1]}
          index={1}
          active={active}
          setActive={setActive}
          align="right"
        />
      </div>

      {/* Atom — center */}
      <div className="order-1 lg:order-2 lg:col-start-2 lg:row-start-2 lg:row-span-2">
        <Atom rings={rings} active={active} />
      </div>

      {/* Bottom-right block */}
      <div className="order-4 lg:order-4 lg:col-start-3 lg:row-start-3 lg:flex lg:justify-start">
        <ContentBlock
          {...rings[2]}
          index={2}
          active={active}
          setActive={setActive}
          align="left"
        />
      </div>
    </div>
  );
}

type RingDef = {
  color: string;
  label: string;
  desc: string;
  tiltZ: number;
  tiltY: number;
  duration: number;
};

function Atom({ rings, active }: { rings: RingDef[]; active: number | null }) {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[500px] sm:max-w-[560px]"
      style={{ perspective: "1800px" }}
    >
      {/* Ambient layered halos — blue, aqua hint, purple hint */}
      <div
        aria-hidden
        className="absolute inset-[-12%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(170,200,235,0.32), rgba(170,200,235,0.08) 45%, transparent 70%)",
          filter: "blur(34px)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-[-8%] rounded-full mix-blend-multiply"
        style={{
          background:
            "radial-gradient(circle at 30% 70%, rgba(111,191,174,0.18), transparent 55%), radial-gradient(circle at 75% 30%, rgba(169,155,203,0.16), transparent 55%)",
          filter: "blur(28px)",
        }}
      />

      {/* Atom assembly — tilted + gentle wobble for 3D feel */}
      <div
        className="absolute inset-0"
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateX(14deg)",
          animation: "atom-wobble 22s ease-in-out infinite",
        }}
      >
        {rings.map((r, i) => (
          <Ring
            key={i}
            color={r.color}
            tiltZ={r.tiltZ}
            tiltY={r.tiltY}
            duration={r.duration}
            depthIndex={i}
            active={active === i}
            dim={active !== null && active !== i}
          />
        ))}

        {/* Glowing core — multi-layer for depth, centered via flex like the rings */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ transform: "translateZ(2px)" }}
        >
          {/* Outer soft blue-white glow */}
          <div
            aria-hidden
            className="absolute h-56 w-56 rounded-full sm:h-64 sm:w-64"
            style={{
              background:
                "radial-gradient(circle, rgba(150,185,230,0.55) 0%, rgba(150,185,230,0.20) 38%, transparent 72%)",
              filter: "blur(22px)",
            }}
          />
          {/* Inner bright halo */}
          <div
            aria-hidden
            className="absolute h-36 w-36 rounded-full sm:h-40 sm:w-40"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(200,220,245,0.4) 45%, transparent 75%)",
              filter: "blur(10px)",
            }}
          />
          {/* Core sphere */}
          <div
            className="relative h-28 w-28 rounded-full sm:h-32 sm:w-32"
            style={{
              background:
                "radial-gradient(circle at 32% 26%, #ffffff 0%, #e8f0fb 28%, #b6cce6 70%, #87a3c6 100%)",
              boxShadow: [
                "0 18px 40px -10px rgba(60,90,140,0.45)",
                "0 0 70px 14px rgba(150,185,230,0.55)",
                "0 0 140px 30px rgba(150,185,230,0.25)",
                "inset -10px -14px 26px rgba(90,120,165,0.45)",
                "inset 8px 10px 20px rgba(255,255,255,1)",
              ].join(", "),
            }}
          >
            {/* Specular highlight */}
            <div
              aria-hidden
              className="absolute left-[20%] top-[16%] h-5 w-7 rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(255,255,255,1), rgba(255,255,255,0) 70%)",
                filter: "blur(1.5px)",
              }}
            />
            {/* Rim light bottom-right */}
            <div
              aria-hidden
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 78% 80%, rgba(160,190,225,0.55), transparent 45%)",
                mixBlendMode: "screen",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Ring({
  color,
  tiltZ,
  tiltY,
  duration,
  depthIndex,
  active,
  dim,
}: {
  color: string;
  tiltZ: number;
  tiltY: number;
  duration: number;
  depthIndex: number;
  active: boolean;
  dim: boolean;
}) {
  const pathOpacity = active ? 1 : dim ? 0.35 : 0.85;
  const glow = active
    ? `0 0 28px ${color}aa, 0 0 60px ${color}55, inset 0 0 22px ${color}66`
    : `0 0 14px ${color}55, inset 0 0 18px ${color}33`;

  // Slight z-offset per ring for visible depth layering
  const z = depthIndex * 6;

  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{
        transform: `translateZ(${z}px) rotateZ(${tiltZ}deg) rotateY(${tiltY}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Orbit path — clean continuous ring */}
      <div
        className="h-full w-full rounded-full transition-all duration-700 ease-in-out"
        style={{
          border: `2px solid ${color}`,
          opacity: pathOpacity,
          boxShadow: glow,
        }}
      />

      {/* Spinning electron with soft trail */}
      <div
        className="absolute inset-0"
        style={{ animation: `atom-spin ${duration}s linear infinite` }}
      >
        {/* Trail */}
        <div
          aria-hidden
          className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: color,
            opacity: dim ? 0.15 : 0.45,
            filter: "blur(8px)",
          }}
        />
        {/* Electron */}
        <div
          className="absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 30% 30%, #ffffff, ${color} 70%)`,
            opacity: dim ? 0.5 : 1,
            boxShadow: active
              ? `0 0 18px ${color}, 0 0 36px ${color}aa`
              : `0 0 12px ${color}cc`,
          }}
        />
      </div>
    </div>
  );
}

function ContentBlock({
  color,
  label,
  desc,
  index,
  active,
  setActive,
  align,
}: {
  color: string;
  label: string;
  desc: string;
  index: number;
  active: number | null;
  setActive: (i: number | null) => void;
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
      onMouseEnter={() => setActive(index)}
      onMouseLeave={() => setActive(null)}
      onFocus={() => setActive(index)}
      onBlur={() => setActive(null)}
      tabIndex={0}
      className={`group flex max-w-[280px] flex-col gap-2 outline-none transition-all duration-500 ${textAlign}`}
    >
      <div
        className={`flex items-center gap-2 ${align === "right" ? "flex-row-reverse" : ""}`}
      >
        <span
          className="h-1.5 w-1.5 rounded-full transition-all duration-500"
          style={{
            background: color,
            boxShadow: isActive ? `0 0 10px ${color}` : "none",
            transform: isActive ? "scale(1.4)" : "scale(1)",
          }}
        />
        <span
          className="h-px w-10 transition-all duration-500"
          style={{
            background: `linear-gradient(${align === "right" ? "270deg" : "90deg"}, ${color}, transparent)`,
            opacity: isActive ? 1 : 0.4,
          }}
        />
      </div>
      <h3
        className="font-display text-base font-semibold tracking-[-0.01em] text-foreground transition-colors duration-500 sm:text-lg"
        style={{ color: isActive ? color : undefined }}
      >
        {label}
      </h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}


/* ---------------- 3b. 5Ps Investing Framework ---------------- */

const FIVE_PS = [
  {
    title: "People",
    desc: "Our investment managers are guided by what is right for the investor, not sales targets or product incentives.",
    color: "#6B8DC9",
    soft: "rgba(107,141,201,0.14)",
  },
  {
    title: "Personalisation",
    desc: "Every plan is shaped around the investor's life stage, goals, risk comfort, and financial reality.",
    color: "#4FA896",
    soft: "rgba(79,168,150,0.14)",
  },
  {
    title: "Purpose",
    desc: "Investing begins with goals — retirement, children's future, wealth creation, long-term security — helping investors stay aligned through market volatility.",
    color: "#8E7CB8",
    soft: "rgba(142,124,184,0.14)",
  },
  {
    title: "Process",
    desc: "Ongoing guidance, nudges, portfolio reviews, and tracking help investors stay disciplined through changing market conditions.",
    color: "#7AA8C9",
    soft: "rgba(122,168,201,0.14)",
  },
  {
    title: "Products",
    desc: "Products are an outcome of the process, selected based on what best fits the investor — never the starting point.",
    color: "#6FBFAE",
    soft: "rgba(111,191,174,0.14)",
  },
];

function FivePsFramework() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 45%, rgba(200,220,240,0.35) 0%, rgba(200,220,240,0) 65%), radial-gradient(ellipse 50% 40% at 25% 80%, rgba(196,228,220,0.30) 0%, rgba(196,228,220,0) 65%), radial-gradient(ellipse 45% 40% at 80% 20%, rgba(214,202,232,0.25) 0%, rgba(214,202,232,0) 65%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionLead
          eyebrow="Our Investing Philosophy"
          title={
            <>
              The{" "}
              <span className="italic" style={{ color: "var(--pop-sky)" }}>
                5Ps
              </span>{" "}
              Investing Framework
            </>
          }
          intro="Five disciplined principles that work together as one continuous investing philosophy — starting with people and purpose, anchored by process, and ending with products."
        />

        <div className="mt-14 hidden lg:block">
          <FivePsOrbit active={active} setActive={setActive} />
        </div>

        <div className="mt-12 lg:hidden">
          <FivePsStepFlow />
        </div>
      </div>
    </section>
  );
}

function FivePsOrbit({
  active,
  setActive,
}: {
  active: number | null;
  setActive: (i: number | null) => void;
}) {
  const radiusPct = 38;
  const positions = FIVE_PS.map((_, i) => {
    const angle = (-90 + i * 72) * (Math.PI / 180);
    return {
      x: 50 + radiusPct * Math.cos(angle),
      y: 50 + radiusPct * Math.sin(angle),
    };
  });

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[760px]">
      <div
        aria-hidden
        className="absolute inset-[-6%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(180,205,235,0.30) 0%, rgba(180,205,235,0.08) 45%, transparent 72%)",
          filter: "blur(28px)",
        }}
      />

      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <linearGradient id="orbit-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6B8DC9" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#4FA896" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#8E7CB8" stopOpacity="0.55" />
          </linearGradient>
          <marker
            id="flow-arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="4"
            markerHeight="4"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" fill="#9AB3D4" />
          </marker>
        </defs>

        <circle
          cx="50"
          cy="50"
          r={radiusPct + 4}
          fill="none"
          stroke="rgba(150,175,210,0.18)"
          strokeWidth="0.35"
        />
        <circle
          cx="50"
          cy="50"
          r={radiusPct}
          fill="none"
          stroke="url(#orbit-stroke)"
          strokeWidth="0.6"
          strokeDasharray="1.2 1.4"
          strokeLinecap="round"
        />

        {positions.map((_, i) => {
          const cur = positions[i];
          const next = positions[(i + 1) % positions.length];
          const mx = (cur.x + next.x) / 2;
          const my = (cur.y + next.y) / 2;
          const dx = mx - 50;
          const dy = my - 50;
          const len = Math.hypot(dx, dy) || 1;
          const cpx = 50 + (dx / len) * (radiusPct - 4);
          const cpy = 50 + (dy / len) * (radiusPct - 4);

          const shorten = 0.14;
          const sx = cur.x + (cpx - cur.x) * shorten;
          const sy = cur.y + (cpy - cur.y) * shorten;
          const ex = next.x + (cpx - next.x) * shorten;
          const ey = next.y + (cpy - next.y) * shorten;

          return (
            <path
              key={i}
              d={`M ${sx} ${sy} Q ${cpx} ${cpy} ${ex} ${ey}`}
              fill="none"
              stroke="#9AB3D4"
              strokeOpacity="0.45"
              strokeWidth="0.4"
              markerEnd="url(#flow-arrow)"
            />
          );
        })}
      </svg>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(150,185,230,0.40) 0%, rgba(150,185,230,0.10) 50%, transparent 78%)",
              filter: "blur(18px)",
            }}
          />
          <div
            className="relative grid h-36 w-36 place-items-center rounded-full text-center sm:h-40 sm:w-40"
            style={{
              background:
                "radial-gradient(circle at 32% 28%, #ffffff 0%, #f3f7fc 45%, #e3ecf6 100%)",
              boxShadow: [
                "0 18px 40px -16px rgba(60,90,140,0.30)",
                "0 0 0 1px rgba(150,180,215,0.30) inset",
                "0 0 50px rgba(160,190,225,0.30)",
              ].join(", "),
            }}
          >
            <div>
              <div className="font-display text-2xl font-semibold tracking-tight text-foreground">
                5Ps
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Framework
              </div>
            </div>
          </div>
        </div>
      </div>

      {FIVE_PS.map((p, i) => (
        <FivePsNode
          key={p.title}
          {...p}
          index={i}
          x={positions[i].x}
          y={positions[i].y}
          active={active}
          setActive={setActive}
        />
      ))}
    </div>
  );
}

function FivePsNode({
  title,
  desc,
  color,
  soft,
  index,
  x,
  y,
  active,
  setActive,
}: {
  title: string;
  desc: string;
  color: string;
  soft: string;
  index: number;
  x: number;
  y: number;
  active: number | null;
  setActive: (i: number | null) => void;
}) {
  const isActive = active === index;
  const dim = active !== null && !isActive;

  const side: "left" | "right" =
    x < 45 ? "left" : x > 55 ? "right" : index === 0 ? "right" : "left";

  return (
    <div
      className="absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div
        onMouseEnter={() => setActive(index)}
        onMouseLeave={() => setActive(null)}
        onFocus={() => setActive(index)}
        onBlur={() => setActive(null)}
        tabIndex={0}
        className="group relative flex items-center outline-none"
        style={{ flexDirection: side === "left" ? "row-reverse" : "row" }}
      >
        <div
          className="relative grid h-20 w-20 shrink-0 place-items-center rounded-full transition-all duration-500 sm:h-24 sm:w-24"
          style={{
            background: `radial-gradient(circle at 32% 28%, #ffffff 0%, #fbfdff 50%, ${soft} 100%)`,
            boxShadow: isActive
              ? `0 0 0 1px ${color}55 inset, 0 18px 38px -14px ${color}55, 0 0 40px ${color}33`
              : `0 0 0 1px rgba(150,170,200,0.18) inset, 0 10px 24px -14px rgba(60,90,140,0.25)`,
            transform: isActive ? "scale(1.06)" : "scale(1)",
            opacity: dim ? 0.55 : 1,
          }}
        >
          <span
            className="font-display text-sm font-semibold tracking-tight transition-colors duration-500"
            style={{ color }}
          >
            {title}
          </span>
        </div>

        <div
          className="pointer-events-none transition-all duration-500"
          style={{
            width: "200px",
            marginLeft: side === "right" ? "14px" : 0,
            marginRight: side === "left" ? "14px" : 0,
            opacity: isActive ? 1 : 0.7,
          }}
        >
          <p
            className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]"
            style={{
              textAlign: side === "left" ? "right" : "left",
              color: isActive ? "var(--foreground)" : undefined,
            }}
          >
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
}

function FivePsStepFlow() {
  return (
    <ol className="relative mx-auto max-w-md space-y-3">
      {FIVE_PS.map((p, i) => (
        <li key={p.title} className="relative">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_8px_24px_-18px_rgba(60,90,140,0.35)]">
            <div className="flex items-center gap-3">
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-semibold"
                style={{
                  background: p.soft,
                  color: p.color,
                  boxShadow: `0 0 0 1px ${p.color}33 inset`,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className="font-display text-base font-semibold tracking-tight"
                style={{ color: p.color }}
              >
                {p.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {p.desc}
            </p>
          </div>
          {i < FIVE_PS.length - 1 && (
            <div
              aria-hidden
              className="mx-auto my-1 h-4 w-px"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(120,150,190,0.45), transparent)",
              }}
            />
          )}
        </li>
      ))}
    </ol>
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
  title: React.ReactNode;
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
