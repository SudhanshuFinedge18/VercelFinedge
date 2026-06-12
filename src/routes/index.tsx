import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Target,
  Globe2,
  Briefcase,
  Home,
  UserCheck,
  Users,
  UserCog,
  ClipboardCheck,
  MonitorSmartphone,
  Linkedin,
  BadgeCheck,
  Building2,
  Sparkles,
  CalendarCheck,
  Compass,
  Flag,
  Lightbulb,
  Layers,
  RefreshCw,
  Cpu,
  Trophy,
  ChevronsDown,
  Brain,
  MessageSquare,
  BarChart3,
  Send,
  Link2,
  Handshake,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import etbfsiLogo from "@/assets/awards/etbfsi.png.asset.json";
import franklinLogo from "@/assets/awards/franklin.png.asset.json";
import iimcLogo from "@/assets/awards/iimc.png.asset.json";
import cnbcLogo from "@/assets/awards/cnbc.png.asset.json";
import gptwLogo from "@/assets/awards/gptw.png.asset.json";
import journeyIcon01 from "@/assets/journey/journey-19.png.asset.json";
import journeyIcon02 from "@/assets/journey/journey-20.png.asset.json";
import journeyIcon03 from "@/assets/journey/journey-21-new.png.asset.json";
import journeyIcon04 from "@/assets/journey/journey-22.png.asset.json";
import journeyIcon05 from "@/assets/journey/journey-23.png.asset.json";
import journeyIcon06 from "@/assets/journey/journey-24.png.asset.json";
import etedgeLogo from "@/assets/awards/etedge.png.asset.json";
import coreAiBrainIcon from "@/assets/core-ai-brain.png.asset.json";
import aiAnalyticsIcon from "@/assets/ai-analytics.png";
import aiRelationshipIcon from "@/assets/ai-relationship.png";
import aiConversationIcon from "@/assets/conversation-behaviour-v2.png.asset.json";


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
  const [bionicReady, setBionicReady] = useState(false);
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
        <ProblemSection onFinalActive={() => setBionicReady(true)} />

        <div
          aria-hidden={!bionicReady}
          style={{
            opacity: bionicReady ? 1 : 0,
            transform: bionicReady ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 500ms ease-out, transform 500ms ease-out",
            pointerEvents: bionicReady ? "auto" : "none",
          }}
        >
          <BionicAIModelSection />
        </div>
        
        <BridgeToFiveP />
        <FivePsFramework />
        <ProofIntroSection />


        <RecognitionsMarquee />
        <GoogleReviewsSection />
        <IndustryLeadersSection />
        <FeaturedInStrip />
        <TrustCredentialsSection />
        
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
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-10 pt-10 sm:px-8 sm:pt-16 lg:pb-14 lg:pt-20">
        <h1 className="max-w-5xl text-balance font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.8rem]">
          Investing powered by{" "}
          <RotatingWords />
        </h1>

        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Built to help investors stay invested, stay disciplined, and meet
          long-term financial goals with clarity and confidence.
        </p>

        <div className="mt-8 flex">
          <a
            href={SIGNUP_URL}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background shadow-[0_10px_30px_-12px_oklch(0.20_0.02_260/0.45)] transition-transform hover:-translate-y-0.5"
          >
            Get your Investment Plan <ArrowRight size={16} />
          </a>
        </div>


        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-border pt-10 sm:grid-cols-4">
          {[
            { n: 1600, suffix: " Cr+", l: "Assets Under Management" },
            { n: 22000, suffix: "+", l: "Clients Investing With Purpose" },
            { n: 1800, suffix: "+", l: "Cities with Our Clients" },
            { n: 2000, suffix: "+", l: "Google Reviews" },
          ].map((s) => (
            <div key={s.l} className="text-left">
              <dt className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                <AnimatedCounter to={s.n} suffix={s.suffix} />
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

import khaleejTimes from "@/assets/press/khaleej-times.png.asset.json";
import businessStandard from "@/assets/press/business-standard.png.asset.json";
import cnbcTv18 from "@/assets/press/cnbc-tv18.png.asset.json";
import moneycontrol from "@/assets/press/moneycontrol.png.asset.json";
import bwBusinessworld from "@/assets/press/bw-businessworld.png.asset.json";
import news18 from "@/assets/press/news18.png.asset.json";

const FEATURED_IN = [
  { name: "Khaleej Times", src: khaleejTimes.url },
  { name: "Business Standard", src: businessStandard.url },
  { name: "CNBC TV18", src: cnbcTv18.url },
  { name: "Moneycontrol", src: moneycontrol.url },
  { name: "BW Businessworld", src: bwBusinessworld.url },
  { name: "News18", src: news18.url },
];

function FeaturedInStrip() {
  const items = [...FEATURED_IN, ...FEATURED_IN];
  return (
    <section
      aria-label="Featured in"
      className="relative z-10 bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-6 sm:pt-8 lg:pt-10 pb-2 sm:pb-3 lg:pb-4">
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-balance text-center font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[36px]">
            Featured In
          </h2>
          <div className="h-px w-40 bg-gradient-to-r from-transparent via-[rgba(20,30,60,0.20)] to-transparent" />
        </div>

        <div className="featured-in-mask relative overflow-hidden py-4 sm:py-5 lg:py-6">
          <div className="featured-in-track flex w-max items-center gap-16 sm:gap-24 lg:gap-32">
            {items.map((logo, i) => (
              <div
                key={`${logo.name}-${i}`}
                className="flex shrink-0 items-center justify-center px-6 sm:px-8 lg:px-10"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-24 sm:h-28 lg:h-32 w-auto max-w-[320px] sm:max-w-[400px] lg:max-w-[480px] object-contain opacity-90 transition-opacity duration-300 hover:opacity-100"
                  loading="lazy"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}



function AnimatedCounter({
  to,
  suffix = "",
  duration = 2000,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const tick = (now: number) => {
              const p = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              setValue(Math.round(to * eased));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  return (
    <span ref={ref}>
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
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

function ProblemSection({ onFinalActive }: { onFinalActive?: () => void } = {}) {
  // Scroll-synchronised narrative fold. The section is taller than the viewport
  // and pins a centered word-stack via `position: sticky`. As the user scrolls
  // through the section, scroll progress directly drives which line is active,
  // so fast scrolling advances highlights fast and slow scrolling advances
  // them slowly — never out of sync with the page movement.
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const finalFiredRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  const lines: string[] = [
    "Investing has never been easier.",
    "Information, tools, and access are everywhere.",
    "Yet, creating wealth feels more difficult.",
    "That's why we built India's first AI-enabled bionic investing model built to deliver better investor outcomes.",
  ];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = sectionRef.current;
    if (!el) return;

    if (reduceMotion) {
      setActive(lines.length - 1);
      if (!finalFiredRef.current) {
        finalFiredRef.current = true;
        onFinalActive?.();
      }
      return;
    }

    let raf = 0;
    const compute = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = Math.max(1, rect.height - vh);
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const progress = scrolled / total; // 0 → 1 across the section
      const n = lines.length;
      // Reserve the last ~12% of scroll as a brief settle window on the
      // final line so the Bionic Model below can emerge without a dead zone.
      const lineProgress = Math.min(1, progress / 0.88);
      const idx = Math.min(n - 1, Math.floor(lineProgress * n));
      setActive(idx);
      if (idx >= n - 1 && !finalFiredRef.current) {
        finalFiredRef.current = true;
        onFinalActive?.();
      }
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduceMotion, lines.length, onFinalActive]);


  return (
    <section
      ref={sectionRef}
      aria-label="Why investing still feels difficult"
      className="relative bg-white"
      style={{ minHeight: reduceMotion ? "100vh" : "360vh" }}
    >
      {/* SEO: full narrative present in DOM from page load */}
      <div className="sr-only">
        {lines.map((l, i) => (
          <p key={i}>{l}</p>
        ))}
      </div>

      <div className="sticky top-0 flex h-screen w-full items-center justify-center px-5 sm:px-8">
        <div
          className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-8 sm:gap-10 lg:gap-12"
          aria-hidden="true"
        >
          {lines.map((line, i) => {
            const isActive = !reduceMotion && i === active;
            const isPast = !reduceMotion && i < active;
            // Past lines stay clearly readable; future lines are dim but visible.
            const opacity = reduceMotion ? 1 : isActive ? 1 : isPast ? 0.55 : 0.22;
            return (
              <p
                key={i}
                className={
                  "text-balance text-center font-display leading-[1.18] tracking-[-0.02em] " +
                  (i === lines.length - 1
                    ? "text-xl sm:text-3xl lg:text-[2.4rem]"
                    : "text-2xl sm:text-4xl lg:text-[3rem]")
                }
                style={{
                  opacity,
                  fontWeight: isActive ? 600 : 500,
                  color: "var(--color-foreground)",
                  transform: isActive ? "scale(1.035)" : "scale(1)",
                  transformOrigin: "center",
                  textShadow: isActive
                    ? "0 0 24px color-mix(in oklab, var(--color-primary) 35%, transparent)"
                    : "none",
                  transition: reduceMotion
                    ? "none"
                    : "opacity 500ms cubic-bezier(0.22, 1, 0.36, 1), transform 500ms cubic-bezier(0.22, 1, 0.36, 1), font-weight 400ms ease-out, text-shadow 500ms ease-out",
                }}
              >
                {line}
              </p>
            );
          })}
        </div>

        {/* Scroll cue — appears once the final line is active */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-2 text-muted-foreground transition-opacity duration-500"
          style={{
            opacity: reduceMotion ? 1 : active === lines.length - 1 ? 1 : 0,
          }}
        >
          <button
            onClick={() => {
              document
                .getElementById("bionic-ai-model")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            aria-label="Scroll to bionic AI model"
            className="flex flex-col items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Scroll</span>
            <ChevronsDown className="fold2-scroll-cue h-5 w-5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}



/* ---------------- 3. Bionic Model ---------------- */

function Reveal({
  children,
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const t = window.setTimeout(() => setShown(true), delay);
            io.disconnect();
            return () => window.clearTimeout(t);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(14px)",
        transition:
          "opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)",
        ...(style || {}),
      }}
    >
      {children}
    </div>
  );
}


const BIONIC_LAYERS = [
  {
    color: "#2E8C5A", // FinEdge green
    soft: "rgba(46,140,90,0.12)",
    number: "01",
    tag: "Human Expertise",
    label: "Dedicated Investment Managers",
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
    tag: "Structured Technology",
    label: "Proprietary Tech Stack",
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
    tag: "Intelligence Layer",
    label: "Enterprise-Wide AI Deployment",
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
        className="absolute inset-0 h-full w-full opacity-45"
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
  index,
}: {
  layer: (typeof BIONIC_LAYERS)[number];
  index: number;
}) {
  const iconKind =
    layer.tag === "Human Expertise"
      ? "people"
      : layer.tag === "Structured Technology"
        ? "stack"
        : "brain";
  return (
    <article
      className="bm-card group relative flex flex-col overflow-hidden rounded-2xl p-5 transition-[transform,box-shadow,background] duration-300 ease-out will-change-transform hover:-translate-y-1.5"
      style={
        {
          "--bm-accent": layer.color,
          animationDelay: `${index * 160}ms`,
          background:
            "linear-gradient(155deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.74) 60%, rgba(255,255,255,0.62) 100%)",
          border: `1px solid ${layer.color}55`,
          backdropFilter: "blur(18px) saturate(140%)",
          WebkitBackdropFilter: "blur(18px) saturate(140%)",
          boxShadow: `0 1px 0 rgba(255,255,255,0.95) inset, 0 0 0 1px ${layer.color}1A inset, 0 18px 40px -22px ${layer.color}55, 0 8px 22px -16px rgba(26,35,71,0.18)`,
        } as React.CSSProperties
      }
    >
      {/* hover dark navy overlay */}
      <span
        aria-hidden
        className="bm-card-hover pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 ease-out"
        style={{
          background:
            "linear-gradient(150deg, #0f1b3d 0%, #14224a 55%, #1a2a5e 100%)",
        }}
      />
      {/* corner sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-70 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
        style={{
          background: `radial-gradient(circle, ${layer.color}38 0%, ${layer.color}00 70%)`,
        }}
      />
      {/* top highlight line */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${layer.color}66, transparent)`,
        }}
      />

      <div className="bm-card-content relative flex items-center gap-3">
        <span
          className="relative flex h-11 w-11 flex-none items-center justify-center rounded-xl transition-colors duration-300"
          style={{
            background: `linear-gradient(140deg, ${layer.color}2E 0%, ${layer.color}0F 100%)`,
            boxShadow: `0 1px 0 rgba(255,255,255,0.9) inset, 0 0 0 1px ${layer.color}33 inset, 0 6px 14px -8px ${layer.color}66`,
          }}
        >
          <span className="scale-[0.62]">
            <BionicIcon kind={iconKind} color={layer.color} />
          </span>
        </span>
        <div>
          <div
            className="bm-card-tag text-[0.6rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300"
            style={{ color: layer.color }}
          >
            {layer.number} · {layer.tag}
          </div>
          <h3 className="bm-card-title font-display text-[1.05rem] font-semibold leading-tight tracking-[-0.01em] text-[#1a2347] transition-colors duration-300">
            {layer.label}
          </h3>
        </div>
      </div>

      <ul className="bm-card-content relative mt-4 grid gap-2">
        {layer.bullets.map((b) => (
          <li
            key={b}
            className="bm-card-bullet flex items-start gap-2 text-[0.88rem] font-light leading-snug text-[#1a2347]/80 transition-colors duration-300"
          >
            <svg
              viewBox="0 0 16 16"
              className="bm-card-tick mt-[3px] h-[13px] w-[13px] flex-none transition-colors duration-300"
              style={{ color: layer.color }}
            >
              <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
              <path d="M5 8.2 L7.2 10.3 L11 6.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function EcosystemBackground() {
  // Premium calm background: off-white base with soft upward-flowing wave lines.
  // FinEdge palette only — muted green, aqua/teal, soft blue, subtle violet.
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Off-white base wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #fafcfb 45%, #f6faf9 100%)",
        }}
      />

      {/* Soft color auras — very low opacity, FinEdge tones */}
      <div
        className="absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full blur-3xl opacity-35"
        style={{ background: "radial-gradient(circle, rgba(46,140,90,0.10), transparent 70%)" }}
      />
      <div
        className="absolute -right-40 top-10 h-[560px] w-[560px] rounded-full blur-3xl opacity-35"
        style={{ background: "radial-gradient(circle, rgba(63,143,203,0.10), transparent 70%)" }}
      />
      <div
        className="absolute left-1/2 -bottom-48 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-3xl opacity-30"
        style={{ background: "radial-gradient(ellipse, rgba(109,88,168,0.08), transparent 70%)" }}
      />
      <div
        className="absolute right-1/3 bottom-20 h-[360px] w-[360px] rounded-full blur-3xl opacity-30"
        style={{ background: "radial-gradient(circle, rgba(43,182,166,0.10), transparent 70%)" }}
      />

      {/* Flowing wave lines — calm upward-moving intelligence layer */}
      <svg
        viewBox="0 0 1400 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-25"
      >
        <defs>
          <linearGradient id="bm-wave-green" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2E8C5A" stopOpacity="0" />
            <stop offset="50%" stopColor="#2E8C5A" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#2BB6A6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bm-wave-teal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2BB6A6" stopOpacity="0" />
            <stop offset="50%" stopColor="#2BB6A6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#3F8FCB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bm-wave-blue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3F8FCB" stopOpacity="0" />
            <stop offset="50%" stopColor="#3F8FCB" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#6D58A8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bm-wave-violet" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6D58A8" stopOpacity="0" />
            <stop offset="50%" stopColor="#6D58A8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2BB6A6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Stacked, gently rising waves — each slightly higher and lighter than the last */}
        <g fill="none" strokeLinecap="round">
          <path
            d="M -50 680 C 240 600, 520 720, 780 600 S 1240 520, 1500 560"
            stroke="url(#bm-wave-green)" strokeWidth="1.4"
          />
          <path
            d="M -50 640 C 260 560, 540 680, 800 560 S 1260 480, 1500 520"
            stroke="url(#bm-wave-teal)" strokeWidth="1.2" opacity="0.9"
          />
          <path
            d="M -50 600 C 280 520, 560 640, 820 520 S 1280 440, 1500 480"
            stroke="url(#bm-wave-blue)" strokeWidth="1.1" opacity="0.85"
          />
          <path
            d="M -50 560 C 300 480, 580 600, 840 480 S 1300 400, 1500 440"
            stroke="url(#bm-wave-teal)" strokeWidth="1" opacity="0.75"
          />
          <path
            d="M -50 520 C 320 440, 600 560, 860 440 S 1320 360, 1500 400"
            stroke="url(#bm-wave-violet)" strokeWidth="0.9" opacity="0.7"
          />
          <path
            d="M -50 480 C 340 400, 620 520, 880 400 S 1340 320, 1500 360"
            stroke="url(#bm-wave-blue)" strokeWidth="0.9" opacity="0.6"
          />
          <path
            d="M -50 440 C 360 360, 640 480, 900 360 S 1360 280, 1500 320"
            stroke="url(#bm-wave-green)" strokeWidth="0.8" opacity="0.5"
          />
          <path
            d="M -50 400 C 380 320, 660 440, 920 320 S 1380 240, 1500 280"
            stroke="url(#bm-wave-teal)" strokeWidth="0.7" opacity="0.4"
          />
        </g>
      </svg>
    </div>
  );
}

function OrbitalCore() {
  return (
    <a
      href="https://www.finedge.in/why-finedge"
      className="group relative flex h-[280px] w-[280px] items-center justify-center transition-all duration-300 ease-out hover:scale-[1.03] active:scale-[0.98]"
    >
      {/* Hover glow ring */}
      <span
        aria-hidden
        className="absolute inset-[-4px] rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: "conic-gradient(from 0deg, rgba(46,140,90,0.35), rgba(43,182,166,0.35), rgba(63,143,203,0.35), rgba(109,88,168,0.35), rgba(46,140,90,0.35))",
          WebkitMask: "radial-gradient(circle, transparent 66%, #000 67%, #000 100%)",
          mask: "radial-gradient(circle, transparent 66%, #000 67%, #000 100%)",
        }}
      />
      {/* Soft atmospheric glow */}
      <span
        aria-hidden
        className="bm-core-pulse absolute -inset-10 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(46,140,90,0.20) 0%, rgba(43,182,166,0.16) 36%, rgba(63,143,203,0.10) 62%, transparent 80%)",
        }}
      />
      {/* Outer conic ring */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(46,140,90,0.22), rgba(43,182,166,0.22), rgba(63,143,203,0.22), rgba(109,88,168,0.22), rgba(46,140,90,0.22))",
          WebkitMask: "radial-gradient(circle, transparent 66%, #000 67%, #000 100%)",
          mask: "radial-gradient(circle, transparent 66%, #000 67%, #000 100%)",
        }}
      />
      {/* Outer dashed ring */}
      <span
        aria-hidden
        className="absolute inset-[8%] rounded-full"
        style={{ border: "1px dashed rgba(26,35,71,0.16)" }}
      />
      {/* Mid dashed ring */}
      <span
        aria-hidden
        className="absolute inset-[18%] rounded-full"
        style={{ border: "1px dashed rgba(26,35,71,0.12)" }}
      />
      {/* Glass disc */}
      <span
        aria-hidden
        className="absolute inset-[24%] rounded-full"
        style={{
          background:
            "linear-gradient(150deg, rgba(255,255,255,0.97) 0%, rgba(248,250,253,0.88) 60%, rgba(238,246,242,0.92) 100%)",
          boxShadow:
            "0 1px 0 rgba(255,255,255,1) inset, 0 0 0 1px rgba(255,255,255,0.85) inset, 0 22px 44px -20px rgba(26,35,71,0.28), 0 8px 22px -10px rgba(43,182,166,0.32)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      />
      {/* Label */}
      <div className="relative z-10 text-center">
        <div className="mx-auto mb-2.5 flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
          style={{
            background: "linear-gradient(135deg, #2E8C5A 0%, #2BB6A6 50%, #3F8FCB 100%)",
            boxShadow: "0 6px 14px -2px rgba(43,182,166,0.55)",
          }}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
          </svg>
        </div>
        <div className="font-display text-[1.22rem] font-bold tracking-[0.02em] text-[#1a2347] transition-colors duration-300 group-hover:text-[#2E8C5A]">
          BIONIC CORE
        </div>
        <div className="mt-1.5 text-[0.78rem] font-medium leading-tight text-[#1a2347]/65 transition-colors duration-300 group-hover:text-[#1a2347]/85">
          Human + Tech + AI
        </div>
      </div>
    </a>
  );
}

/* ---------------- Bionic AI Model Diagram ---------------- */

function BionicAIModelSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const [autoIdx, setAutoIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!active || paused) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = window.setInterval(() => {
      setAutoIdx((i) => (i + 1) % 3);
    }, 2200);
    return () => window.clearInterval(id);
  }, [active, paused]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const intel = [
    {
      key: "analytics",
      number: "01",
      color: "#2E8C5A",
      title: "Analytics & Predictive Intelligence",
      desc: "Monitors patterns, trends, and portfolio data continuously to surface insights that support smarter, more timely decision-making.",
      Icon: BarChart3,
      iconSrc: aiAnalyticsIcon,
    },
    {
      key: "relationship",
      number: "02",
      color: "#2BB6A6",
      title: "Relationship Intelligence",
      desc: "Deeper context and intelligent prioritisation, enabling more personalised guidance and consistent support.",
      Icon: Handshake,
      iconSrc: aiRelationshipIcon,
    },
    {
      key: "conversation",
      number: "03",
      color: "#6D58A8",
      title: "Conversation & Behaviour AI",
      desc: "Learns from interactions and behavioural patterns to help identify concerns early, improve communication, and strengthen long-term investing discipline.",
      Icon: MessageSquare,
      iconSrc: aiConversationIcon.url,
    },
  ] as const;


  return (
    <section
      id="bionic-ai-model"
      className="relative overflow-hidden bg-white"
    >
      {/* Mint waves background — softly blended into the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `url(/__l5e/assets-v1/1dc8dfbc-6471-4dcf-9e93-0d462fd794ea/bionic-waves-mint.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.5,
          WebkitMaskImage:
            "radial-gradient(ellipse 110% 80% at 50% 50%, black 35%, transparent 95%)",
          maskImage:
            "radial-gradient(ellipse 110% 80% at 50% 50%, black 35%, transparent 95%)",
        }}
      />
      {/* Top + bottom fade to seamlessly merge with surrounding white */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{ background: "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0) 100%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0) 100%)" }}
      />



      <div
        ref={stageRef}
        data-active={active ? "true" : "false"}
        className="bionic-eco-stage relative z-10 mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-12 lg:pt-16"
      >
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="bionic-eco-fade text-balance font-display text-[1.85rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0B1220] sm:text-[2.2rem] lg:text-[2.6rem]"
            style={{ animationDelay: "80ms" }}
          >
            How Our Bionic Model Helps You Become a{" "}
            <span className="text-[#2f6b56]">Better Investor</span>
          </h2>
          <p
            className="bionic-eco-fade mx-auto mt-5 max-w-2xl text-pretty text-[0.98rem] font-light leading-relaxed text-muted-foreground lg:text-[1.02rem]"
            style={{ animationDelay: "220ms" }}
          >
            FinEdge combines dedicated investment managers, intelligent technology, and enterprise-wide AI deployment to bring better context, stronger structure, deeper insights, and more consistent portfolio guidance.
          </p>
          <div
            className="bionic-eco-fade mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-3 px-2 sm:gap-x-5"
            style={{ animationDelay: "340ms" }}
          >
            {["Your Interest First", "Zero Sales Targets", "Conflict Free", "Collaborative Digital Environment"].map((label, i, arr) => (
              <div key={label} className="flex items-center gap-x-3 sm:gap-x-5">
                <span className="font-display text-sm font-medium tracking-tight text-[#0B1220] sm:text-base">
                  {label}
                </span>
                {i < arr.length - 1 && (
                  <span aria-hidden="true" className="h-4 w-px bg-foreground/50" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── TOP CONNECTED SYSTEM — Ecosystem Hub ── */}
        <div className="relative mx-auto mt-14 max-w-6xl">
          {/* Desktop: Client ── Hub ── Investment Manager */}
          <div className="hidden lg:flex items-stretch justify-between gap-0 relative">
            {/* You */}
            <div className="bionic-eco-fade relative z-10 w-[240px] xl:w-[260px] shrink-0 self-center" style={{ animationDelay: "320ms" }}>
              <BionicSysCard
                eyebrow=""
                title="You"
                desc="Your aspirations, needs, and requirements"
                accent="#5fb6a8"
              />
            </div>

            {/* Connector: You → Hub */}
            <div className="relative flex-1 mx-2 self-center h-px">
              <div
                aria-hidden
                className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(95,182,168,0) 0%, rgba(95,182,168,0.45) 50%, rgba(95,182,168,0.55) 100%)",
                }}
              />
              <span aria-hidden className="bionic-flow-particle bionic-flow-l2r absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full" />
            </div>

            {/* Shared Collaborative Environment — the Hub */}
            <div className="bionic-eco-fade relative z-20 w-[400px] xl:w-[460px] shrink-0" style={{ animationDelay: "560ms" }}>
              <div
                className="relative overflow-hidden rounded-[32px] border p-7"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(127,209,185,0.05) 0%, rgba(184,226,211,0.06) 100%)",
                  borderColor: "rgba(95,182,168,0.32)",
                  boxShadow:
                    "0 1px 0 rgba(255,255,255,0.95) inset, 0 14px 38px -24px rgba(11,30,24,0.14)",
                }}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -left-24 h-56 w-56 rounded-full blur-3xl"
                  style={{ background: "rgba(127,209,185,0.16)" }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-24 -right-24 h-56 w-56 rounded-full blur-3xl"
                  style={{ background: "rgba(184,226,211,0.18)" }}
                />

                <div className="relative z-10 mb-6 text-center">
                  <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#2f6b56]/70">
                    &nbsp;
                  </span>
                  <h3 className="mt-1.5 text-[0.92rem] font-semibold uppercase tracking-[0.14em] text-[#0b1e18]">
                    Shared Collaborative Environment
                  </h3>
                </div>

                <div className="relative z-10 grid grid-cols-2 gap-3">
                  <div
                    className="flex items-center justify-center rounded-2xl border bg-white/85 px-3 py-3 text-center backdrop-blur-sm"
                    style={{
                      borderColor: "rgba(255,255,255,0.9)",
                      boxShadow: "0 6px 18px -10px rgba(11,30,24,0.18)",
                    }}
                  >
                    <p className="text-[0.82rem] font-semibold text-[#0b1e18]">
                      Dreams into Action (DiA)
                    </p>
                  </div>
                  <div
                    className="flex items-center justify-center rounded-2xl border bg-white/85 px-3 py-3 text-center backdrop-blur-sm"
                    style={{
                      borderColor: "rgba(255,255,255,0.9)",
                      boxShadow: "0 6px 18px -10px rgba(11,30,24,0.18)",
                    }}
                  >
                    <p className="text-[0.82rem] font-semibold text-[#0b1e18]">
                      Advisor Central
                    </p>
                  </div>
                </div>
                <p className="relative z-10 mt-5 text-center text-[0.95rem] font-medium leading-relaxed text-[#0b1e18]/85">
                  Absorbing and structuring data for meaningful outcomes.
                </p>
              </div>
            </div>

            {/* Connector: Hub ← Investment Manager */}
            <div className="relative flex-1 mx-2 self-center h-px">
              <div
                aria-hidden
                className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(95,182,168,0.55) 0%, rgba(95,182,168,0.45) 50%, rgba(95,182,168,0) 100%)",
                }}
              />
              <span aria-hidden className="bionic-flow-particle bionic-flow-r2l absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full" />
            </div>

            {/* Investment Manager */}
            <div className="bionic-eco-fade relative z-10 w-[240px] xl:w-[260px] shrink-0 self-center" style={{ animationDelay: "440ms" }}>
              <BionicSysCard
                eyebrow=""
                title="Investment Manager"
                desc="Expertise, judgement, and guidance"
                accent="#5fb6a8"
                align="right"
              />
            </div>
          </div>

          {/* Mobile: stacked Client → Hub → Investment Manager */}
          <div className="flex flex-col gap-5 lg:hidden max-w-xl mx-auto">
            <div className="bionic-eco-fade" style={{ animationDelay: "320ms" }}>
              <BionicSysCard
                eyebrow=""
                title="You"
                desc="Your aspirations, needs, and requirements"
                accent="#5fb6a8"
              />
            </div>
            <div aria-hidden className="mx-auto h-8 w-px" style={{ background: "linear-gradient(180deg, rgba(47,107,86,0.4) 0%, rgba(47,107,86,0) 100%)" }} />
            <div
              className="bionic-eco-fade relative overflow-hidden rounded-[28px] border p-6"
              style={{
                animationDelay: "560ms",
                background:
                  "linear-gradient(180deg, rgba(95,182,168,0.06) 0%, rgba(95,182,168,0.07) 100%)",
                borderColor: "rgba(47,107,86,0.18)",
              }}
            >
              <div className="mb-5 text-center">
                <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-[#2f6b56]/70">
                  &nbsp;
                </span>
                <h3 className="mt-1.5 text-[0.85rem] font-semibold uppercase tracking-[0.14em] text-[#0b1e18]">
                  Shared Collaborative Environment
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-center rounded-2xl border border-white bg-white/85 px-3 py-3 text-center shadow-sm">
                  <p className="text-[0.82rem] font-semibold text-[#0b1e18]">Dreams into Action (DiA)</p>
                </div>
                <div className="flex items-center justify-center rounded-2xl border border-white bg-white/85 px-3 py-3 text-center shadow-sm">
                  <p className="text-[0.82rem] font-semibold text-[#0b1e18]">Advisor Central</p>
                </div>
              </div>
              <p className="mt-5 text-center text-[0.95rem] font-medium leading-relaxed text-[#0b1e18]/85">
                Absorbing and structuring data for meaningful outcomes.
              </p>
            </div>
            <div aria-hidden className="mx-auto h-8 w-px" style={{ background: "linear-gradient(180deg, rgba(47,107,86,0.4) 0%, rgba(47,107,86,0) 100%)" }} />
            <div className="bionic-eco-fade" style={{ animationDelay: "700ms" }}>
              <BionicSysCard
                eyebrow=""
                title="Investment Manager"
                desc="Expertise, judgement, and guidance"
                accent="#5fb6a8"
              />
            </div>
          </div>

          {/* Supporting line removed */}

          {/* Vertical thread: Hub → Core AI Operating Brain */}
          <div className="relative mx-auto mt-3 h-12 w-px">
            <div
              aria-hidden
              className="bionic-eco-thread absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(95,182,168,0.55) 0%, rgba(47,107,86,0.35) 60%, rgba(47,107,86,0) 100%)",
              }}
            />
            <span aria-hidden className="bionic-flow-particle bionic-flow-t2b absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full" />
          </div>
        </div>




        {/* ── AI INTELLIGENCE LAYER HUB (3 cards) ── */}
        <div className="relative mx-auto -mt-8 max-w-6xl">
          {/* Mobile + tablet: stacked core + cards */}
          <div className="lg:hidden">
            <div className="flex justify-center py-6">
              <BionicAICore />
            </div>
            <div className="mt-6 flex flex-col gap-4 px-1">
              {intel.map((n, i) => (
                <BionicIntelCard
                  key={n.key}
                  n={n}
                  delay={1040 + i * 110}
                  active={autoIdx === i}
                  onHoverChange={setPaused}
                />
              ))}
            </div>
          </div>

          {/* Desktop: AI core centered, three cards in a row below connected by spokes */}
          <div className="relative hidden lg:block" style={{ height: 490 }}>
            {/* Symmetrical CSS connector lines from brain edge → card edge */}
            {/* Left connector: brain left edge → left card right edge */}
            <div
              aria-hidden
              className="pointer-events-none absolute"
              style={{ top: 124, left: "30%", right: "calc(50% + 75px)", height: 1.5 }}
            >
              <div
                className="bionic-sys-line absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(95,182,168,0.18) 0%, rgba(95,182,168,0.55) 100%)",
                }}
              />
              <span
                aria-hidden
                className="bionic-flow-particle bionic-flow-l2r absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full"
              />
            </div>

            {/* Right connector: brain right edge → right card left edge */}
            <div
              aria-hidden
              className="pointer-events-none absolute"
              style={{ top: 124, left: "calc(50% + 75px)", right: "30%", height: 1.5 }}
            >
              <div
                className="bionic-sys-line absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(95,182,168,0.55) 0%, rgba(95,182,168,0.18) 100%)",
                }}
              />
              <span
                aria-hidden
                className="bionic-flow-particle bionic-flow-r2l absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full"
              />
            </div>

            {/* Bottom connector: brain bottom → bottom card top */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2"
              style={{ top: 199, height: 81, width: 1.5, transform: "translateX(-50%)" }}
            >
              <div
                className="bionic-sys-line absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(95,182,168,0.55) 0%, rgba(95,182,168,0.18) 100%)",
                }}
              />
              <span
                aria-hidden
                className="bionic-flow-particle bionic-flow-t2b absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full"
              />
            </div>

            {/* AI core — centered */}
            <div
              className="bionic-eco-fade absolute left-1/2 top-[66px] z-10 -translate-x-1/2"
              style={{ animationDelay: "860ms" }}
            >
              <BionicAICore />
            </div>

            {/* U-shape: left + right beside brain, middle below */}
            <div className="absolute left-0 top-[60px] w-[28%] pl-[2%]">
              <BionicIntelCard n={intel[0]} delay={1040} compact active={autoIdx === 0} onHoverChange={setPaused} />
            </div>
            <div className="absolute right-0 top-[60px] w-[28%] pr-[2%]">
              <BionicIntelCard n={intel[2]} delay={1260} compact active={autoIdx === 2} onHoverChange={setPaused} />
            </div>
            <div className="absolute left-1/2 top-[280px] w-[28%] -translate-x-1/2">
              <BionicIntelCard n={intel[1]} delay={1150} compact active={autoIdx === 1} onHoverChange={setPaused} />
            </div>
          </div>



        </div>
      </div>

      <style>{`
        .bionic-eco-fade { opacity: 0; transform: translateY(10px); }
        .bionic-eco-stage[data-active="true"] .bionic-eco-fade {
          animation: bionicEcoFade 760ms cubic-bezier(0.22,1,0.36,1) forwards;
        }
        @keyframes bionicEcoFade { to { opacity: 1; transform: translateY(0); } }

        .bionic-eco-thread { transform: scaleY(0); transform-origin: top; opacity: 0; }
        .bionic-eco-stage[data-active="true"] .bionic-eco-thread {
          animation: bionicEcoThread 700ms cubic-bezier(0.22,1,0.36,1) 600ms forwards;
        }
        @keyframes bionicEcoThread { to { transform: scaleY(1); opacity: 1; } }

        .bionic-eco-core-pulse { animation: bionicEcoHalo 5.5s ease-in-out infinite; }
        @keyframes bionicEcoHalo {
          0%, 100% { transform: translate(-50%,-50%) scale(1); opacity: 0.75; }
          50%      { transform: translate(-50%,-50%) scale(1.08); opacity: 1; }
        }

        .bionic-sys-line { opacity: 0; }
        .bionic-eco-stage[data-active="true"] .bionic-sys-line {
          animation: bionicSysLine 1200ms ease-out 500ms forwards;
        }
        @keyframes bionicSysLine { to { opacity: 0.9; } }

        /* Slow, premium halo breathing on the Core AI */
        .bionic-core-halo { animation: bionicCoreHalo 7s ease-in-out infinite; will-change: opacity, transform; }
        @keyframes bionicCoreHalo {
          0%, 100% { opacity: 0.85; transform: translate(-50%, -50%) scale(1); }
          50%      { opacity: 1;    transform: translate(-50%, -50%) scale(1.04); }
        }

        /* Flow particles travelling along connector lines */
        .bionic-flow-particle {
          background: radial-gradient(circle, rgba(95,182,168,0.95) 0%, rgba(95,182,168,0.4) 60%, rgba(95,182,168,0) 100%);
          box-shadow: 0 0 6px rgba(95,182,168,0.55);
          opacity: 0;
          will-change: transform, opacity;
        }
        .bionic-eco-stage[data-active="true"] .bionic-flow-l2r {
          animation: bionicFlowL2R 4.6s ease-in-out 900ms infinite;
        }
        .bionic-eco-stage[data-active="true"] .bionic-flow-r2l {
          animation: bionicFlowR2L 4.6s ease-in-out 1400ms infinite;
        }
        .bionic-eco-stage[data-active="true"] .bionic-flow-t2b {
          animation: bionicFlowT2B 3.4s ease-in-out 1700ms infinite;
        }
        @keyframes bionicFlowL2R {
          0%   { left: 0%;  opacity: 0; }
          15%  { opacity: 1; }
          85%  { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        @keyframes bionicFlowR2L {
          0%   { right: 0%; left: auto; opacity: 0; }
          15%  { opacity: 1; }
          85%  { opacity: 1; }
          100% { right: 100%; left: auto; opacity: 0; }
        }
        @keyframes bionicFlowT2B {
          0%   { top: 100%; opacity: 0; }
          15%  { opacity: 1; }
          85%  { opacity: 1; }
          100% { top: 0%;   opacity: 0; }
        }
        .bionic-eco-stage[data-active="true"] .bionic-flow-t2b-down {
          animation: bionicFlowT2BDown 4.6s ease-in-out 2100ms infinite;
        }
        @keyframes bionicFlowT2BDown {
          0%   { top: 0%;   opacity: 0; }
          15%  { opacity: 1; }
          85%  { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }

        .bionic-human-bridge-pulse {
          left: 0;
          animation: bionicHumanBridge 6.5s ease-in-out infinite;
          will-change: left, opacity;
        }
        @keyframes bionicHumanBridge {
          0%   { left: 4%;  opacity: 0; }
          12%  { opacity: 0.95; }
          50%  { left: 96%; opacity: 0.95; }
          62%  { opacity: 0; }
          63%  { left: 4%;  opacity: 0; }
          100% { left: 4%;  opacity: 0; }
        }
        .bionic-human-bridge-glow {
          animation: bionicHumanBridgeGlow 6.5s ease-in-out infinite;
        }
        @keyframes bionicHumanBridgeGlow {
          0%, 100% { opacity: 0.55; }
          50%      { opacity: 0.95; }
        }
        .bionic-human-glow {
          animation: bionicHumanHalo 7.5s ease-in-out infinite;
        }
        @keyframes bionicHumanHalo {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50%      { opacity: 0.75; transform: scale(1.02); }
        }

        @media (prefers-reduced-motion: reduce) {
          .bionic-eco-fade, .bionic-eco-thread, .bionic-eco-core-pulse, .bionic-sys-line,
          .bionic-human-bridge-pulse, .bionic-human-bridge-glow, .bionic-human-glow,
          .bionic-core-halo, .bionic-flow-particle {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}

function BionicAICore() {
  return (
    <div className="relative">
      {/* Outer ambient bloom — wide, very soft mint glow */}
      <div
        aria-hidden
        className="bionic-core-halo pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(95,182,168,0.22) 0%, rgba(95,182,168,0.10) 40%, rgba(95,182,168,0) 72%)",
          filter: "blur(18px)",
        }}
      />
      {/* Faint outermost ring — barely-there contour */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[178px] w-[178px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          border: "1px solid rgba(95,182,168,0.18)",
        }}
      />
      {/* Defined mint ring — gradient stroke for subtle highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "conic-gradient(from 140deg, rgba(95,182,168,0.85) 0deg, rgba(127,209,185,0.45) 90deg, rgba(95,182,168,0.25) 180deg, rgba(127,209,185,0.55) 270deg, rgba(95,182,168,0.85) 360deg)",
          padding: "1.5px",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          boxShadow:
            "0 0 0 6px rgba(127,209,185,0.06), 0 10px 30px -14px rgba(63,169,114,0.35)",
        }}
      />
      <div
        className="relative flex h-[116px] w-[116px] items-center justify-center rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, #ffffff 0%, #f6fbf9 60%, #ecf6f1 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -10px 24px rgba(95,182,168,0.10), 0 0 0 1px rgba(95,182,168,0.22), 0 14px 30px -18px rgba(11,30,24,0.16)",
        }}
      >
        <div className="flex flex-col items-center text-center">
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center"
          >
            <img src={coreAiBrainIcon.url} alt="" className="h-7 w-7 object-contain" />
          </span>
          <div className="mt-1.5 font-display text-[0.8rem] font-semibold leading-tight tracking-tight text-[#0B1220]">
            Core AI
          </div>
          <div className="font-display text-[0.8rem] font-semibold leading-tight tracking-tight text-[#0B1220]">
            Operating Brain
          </div>
        </div>
      </div>
    </div>
  );
}

function BionicIntelCard({
  n,
  delay,
  compact = false,
  active = false,
  onHoverChange,
}: {
  n: {
    key: string;
    number?: string;
    color?: string;
    title: string;
    desc: string;
    Icon: React.ComponentType<{ className?: string }>;
    iconSrc?: string;
  };
  delay: number;
  compact?: boolean;
  active?: boolean;
  onHoverChange?: (hovered: boolean) => void;
}) {
  const color = n.color ?? "#2E8C5A";
  return (
    <article
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
      data-active={active ? "true" : "false"}
      className={`bionic-eco-fade bionic-intel-card group relative flex flex-col overflow-hidden rounded-2xl backdrop-blur-md transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.035] hover:border-transparent ${compact ? "p-5" : "p-6"}`}
      style={{
        animationDelay: `${delay}ms`,
        background:
          "linear-gradient(155deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.95) 60%, rgba(255,255,255,0.92) 100%)",
        border: `1px solid ${color}33`,
        boxShadow: `0 1px 0 rgba(255,255,255,0.95) inset, 0 10px 28px -22px ${color}33, 0 6px 18px -16px rgba(26,35,71,0.12)`,
        ...(active
          ? {
              transform: "translateY(-8px) scale(1.035)",
              boxShadow: `0 1px 0 rgba(255,255,255,0.95) inset, 0 18px 44px -22px color-mix(in oklab, ${color} 32%, transparent), 0 0 0 1px color-mix(in oklab, ${color} 26%, transparent) inset`,
            }
          : null),
      }}
    >
      {/* Subtle gradient wash on hover / when auto-active */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-data-[active=true]:opacity-100"
        style={{
          background: `linear-gradient(160deg, color-mix(in oklab, ${color} 12%, transparent) 0%, color-mix(in oklab, ${color} 4%, transparent) 45%, transparent 100%)`,
        }}
      />
      {/* Soft outer glow on hover / when auto-active */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-data-[active=true]:opacity-100"
        style={{
          boxShadow: `0 18px 44px -22px color-mix(in oklab, ${color} 28%, transparent), inset 0 0 0 1px color-mix(in oklab, ${color} 22%, transparent)`,
        }}
      />
      {/* corner sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl transition-opacity duration-300 group-hover:opacity-25"
        style={{ background: `radial-gradient(circle, ${color}1A 0%, ${color}00 70%)` }}
      />
      {/* top accent line */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${color}88, transparent)` }}
      />

      {/* Number eyebrow with rule */}
      {n.number && (
        <div className="relative flex items-center gap-2">
          <span
            className="font-display text-[0.7rem] font-semibold tracking-[0.2em]"
            style={{ color }}
          >
            {n.number}
          </span>
          <span
            aria-hidden
            className="h-px flex-1"
            style={{ background: `linear-gradient(90deg, ${color}55, ${color}00)` }}
          />
        </div>
      )}

      {/* Icon */}
      <span
        aria-hidden
        className={`relative mt-3 flex items-center justify-center rounded-xl ${compact ? "h-11 w-11" : "h-12 w-12"}`}
        style={{
          background: `linear-gradient(140deg, ${color}2E 0%, ${color}0F 100%)`,
          boxShadow: `0 1px 0 rgba(255,255,255,0.9) inset, 0 0 0 1px ${color}33 inset, 0 6px 14px -8px ${color}66`,
          color,
        }}
      >
        {n.iconSrc ? (
          <img
            src={n.iconSrc}
            alt=""
            className={compact ? "h-6 w-6 object-contain" : "h-7 w-7 object-contain"}
            style={{ filter: `drop-shadow(0 1px 0 rgba(255,255,255,0.6))` }}
          />
        ) : (
          <n.Icon className={compact ? "h-4 w-4" : "h-[18px] w-[18px]"} />
        )}
      </span>

      <h3 className={`relative font-display font-semibold leading-snug tracking-[-0.01em] text-[#1a2347] ${compact ? "mt-3 text-[0.95rem]" : "mt-4 text-[1.05rem]"}`}>
        {n.title}
      </h3>
      <p className={`relative leading-relaxed text-[#1a2347]/70 ${compact ? "mt-1.5 text-[0.8rem]" : "mt-2 text-[0.86rem]"}`}>
        {n.desc}
      </p>
    </article>
  );
}



function BionicSysCard({
  eyebrow,
  title,
  desc,
  accent,
  align = "left",
  variant = "platform",
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  accent: string;
  align?: "left" | "right";
  variant?: "platform" | "human";
}) {
  const isHuman = variant === "human";
  const topAccent = isHuman
    ? `linear-gradient(90deg, rgba(47,107,86,0), ${accent} 35%, #c9a96a 65%, rgba(201,169,106,0))`
    : `linear-gradient(90deg, rgba(47,107,86,0), ${accent}, rgba(47,107,86,0))`;
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border p-5 backdrop-blur-md transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:border-transparent sm:p-6 ${align === "right" ? "sm:text-right" : ""} ${isHuman ? "bionic-human-card" : "bg-white/85"}`}
      style={{
        borderColor: isHuman ? "rgba(124,107,46,0.18)" : "rgba(11,18,32,0.08)",
        background: isHuman
          ? "linear-gradient(155deg, #fbf6ec 0%, #fdfaf2 45%, #f4f7ee 100%)"
          : undefined,
        boxShadow: isHuman
          ? "0 1px 0 rgba(255,255,255,0.95) inset, 0 0 0 1px rgba(63,169,114,0.10), 0 8px 22px -14px rgba(201,169,106,0.45), 0 30px 60px -28px rgba(47,107,86,0.32), 0 50px 90px -50px rgba(11,30,24,0.30)"
          : "0 1px 0 rgba(255,255,255,0.95) inset, 0 22px 50px -32px rgba(11,30,24,0.28)",
        transform: isHuman ? "translateZ(0)" : undefined,
      }}
    >
      {isHuman && (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-2xl bionic-human-glow"
          style={{
            background:
              "conic-gradient(from 140deg at 50% 50%, rgba(63,169,114,0) 0deg, rgba(63,169,114,0.18) 70deg, rgba(201,169,106,0.22) 180deg, rgba(63,169,114,0.18) 290deg, rgba(63,169,114,0) 360deg)",
            filter: "blur(10px)",
            opacity: 0.55,
            zIndex: -1,
          }}
        />
      )}
      {/* Subtle gradient wash on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(160deg, color-mix(in oklab, ${accent} 28%, transparent) 0%, color-mix(in oklab, ${accent} 10%, transparent) 45%, transparent 100%)`,
        }}
      />
      {/* Soft outer glow on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          boxShadow: `0 24px 60px -18px color-mix(in oklab, ${accent} 40%, transparent), inset 0 0 0 1.5px color-mix(in oklab, ${accent} 30%, transparent)`,
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{ background: topAccent }}
      />
      <div className={`flex items-center gap-2 ${align === "right" ? "sm:justify-end" : ""}`}>
        <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
        <span className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {eyebrow}
        </span>
      </div>
      <h3 className="mt-3 font-display text-[1.15rem] font-semibold leading-tight tracking-tight text-[#0B1220]">
        {title}
      </h3>
      {desc ? (
        <p className="mt-2 text-[0.9rem] leading-relaxed text-muted-foreground">
          {desc}
        </p>
      ) : null}
    </div>
  );
}


function BionicPillarCard({

  index,
  title,
  tag,
  bullets,
  accent,
}: {
  index: string;
  title: string;
  tag: string;
  bullets: string[];
  accent: string;
}) {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl border bg-white/85 p-5 backdrop-blur-md transition-all duration-500 hover:-translate-y-0.5 sm:p-6"
      style={{
        borderColor: "rgba(11,18,32,0.08)",
        boxShadow:
          "0 1px 0 rgba(255,255,255,0.95) inset, 0 22px 50px -32px rgba(11,30,24,0.28)",
      }}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{
          background: `linear-gradient(90deg, rgba(47,107,86,0), ${accent}, rgba(47,107,86,0))`,
        }}
      />
      <div className="flex items-center justify-between">
        <span className="text-[0.7rem] font-medium tracking-[0.2em] text-muted-foreground">
          {index}
        </span>
        <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
      </div>
      <h3 className="mt-3 font-display text-[1.15rem] font-semibold leading-tight tracking-tight text-[#0B1220]">
        {title}
      </h3>
      <span
        className="mt-3 inline-flex items-center rounded-md px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em]"
        style={{
          color: accent,
          background: `color-mix(in oklab, ${accent} 12%, transparent)`,
          boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${accent} 30%, transparent)`,
        }}
      >
        {tag}
      </span>
      <ul className="mt-4 space-y-2">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-[0.88rem] leading-relaxed text-[#0B1220]/80">
            <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BionicRelationshipCard({
  title,
  desc,
  Icon,
  align,
}: {
  title: string;
  desc: string;
  Icon: typeof Brain;
  align: "left" | "right";
}) {
  const isRight = align === "right";
  return (
    <div
      className="relative h-full overflow-hidden rounded-2xl border bg-white/90 px-5 py-5 backdrop-blur-md sm:px-6 sm:py-6"
      style={{
        borderColor: "rgba(47,107,86,0.18)",
        boxShadow:
          "0 1px 0 rgba(255,255,255,0.95) inset, 0 26px 56px -32px rgba(11,30,24,0.30), 0 2px 6px -4px rgba(47,107,86,0.10)",
      }}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(47,107,86,0.55), transparent)",
        }}
      />
      <div
        className={`flex items-center gap-4 ${
          isRight ? "flex-row-reverse text-right sm:text-right" : "text-left"
        }`}
      >
        <span
          aria-hidden
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
          style={{
            color: "#2f6b56",
            background:
              "linear-gradient(140deg, rgba(63,169,114,0.18), rgba(255,255,255,0))",
            boxShadow: "inset 0 0 0 1px rgba(47,107,86,0.22)",
          }}
        >
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="font-display text-[1.05rem] font-semibold leading-tight tracking-tight text-[#0B1220] sm:text-[1.12rem]">
            {title}
          </div>
          <div className="mt-1 text-[0.84rem] leading-snug text-muted-foreground sm:text-[0.88rem]">
            {desc}
          </div>
        </div>
      </div>
    </div>
  );
}

function BionicPlatformCard({
  title,
  Icon,
}: {
  title: string;
  Icon: typeof Brain;
}) {
  return (
    <div
      className="relative flex items-center gap-3 rounded-xl border bg-white/85 px-4 py-3.5 backdrop-blur-md sm:px-5 sm:py-4"
      style={{
        borderColor: "rgba(47,107,86,0.16)",
        boxShadow:
          "0 1px 0 rgba(255,255,255,0.9) inset, 0 12px 28px -22px rgba(11,30,24,0.22)",
      }}
    >
      <span
        aria-hidden
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
        style={{
          color: "#2f6b56",
          background:
            "linear-gradient(140deg, rgba(63,169,114,0.16), rgba(255,255,255,0))",
          boxShadow: "inset 0 0 0 1px rgba(47,107,86,0.20)",
        }}
      >
        <Icon className="h-4 w-4" />
      </span>
      <div className="font-display text-[0.98rem] font-semibold leading-tight tracking-tight text-[#0B1220] sm:text-[1.02rem]">
        {title}
      </div>
    </div>
  );
}



function OperatingModel() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [autoIdx, setAutoIdx] = useState(0);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !active || hovered !== null) return;
    const id = window.setInterval(() => {
      setAutoIdx((i) => (i + 1) % 6);
    }, 1400);
    return () => window.clearInterval(id);
  }, [active, hovered]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const milestones = [
    {
      num: "01",
      title: "Understanding You",
      desc: "We start by understanding your goals, responsibilities, cash flows, and aspirations so every recommendation is grounded in your reality.",
      Icon: Compass,
      iconSrc: journeyIcon01.url,
      accent: "#3FA972",
      position: "above" as const,
    },
    {
      num: "02",
      title: "Defining Your Goals",
      desc: "We help you define what matters most: retirement, children's education, financial independence, wealth creation. Your goals drive our plan.",
      Icon: Flag,
      iconSrc: journeyIcon02.url,
      accent: "#2BB6A6",
      position: "below" as const,
    },
    {
      num: "03",
      title: "Planning with DiA",
      desc: "Collaborate with investing experts, visualise outcomes, and analyze scenarios through DiA, our award-winning investment platform.",
      Icon: Lightbulb,
      iconSrc: journeyIcon03.url,
      accent: "#4FA8E0",
      position: "above" as const,
    },
    {
      num: "04",
      title: "Aligning Portfolio",
      desc: "We align the right investment products to your goals and risk appetite and build a portfolio designed for success.",
      Icon: Layers,
      iconSrc: journeyIcon04.url,
      accent: "#6D74D8",
      position: "below" as const,
    },
    {
      num: "05",
      title: "Review and Realign",
      desc: "Timebound reviews to track your progress and keep your investments aligned as markets evolve.",
      Icon: RefreshCw,
      iconSrc: journeyIcon05.url,
      accent: "#8B6CD8",
      position: "above" as const,
    },
    {
      num: "06",
      title: "AI Enabled Processes",
      desc: "Enterprise-wide AI deployment identifies patterns, strengthens review quality, continuity, and supports timely engagement.",
      Icon: Cpu,
      iconSrc: journeyIcon06.url,
      accent: "#E08A4F",
      position: "below" as const,
    },
  ];


  return (
    <section id="bionic-model" className="relative overflow-hidden bg-gradient-to-b from-[#fafbfc] via-white to-[#f7f8fb]">
      {/* Soft background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 60%, rgba(109,116,216,0.05) 0%, rgba(255,255,255,0) 70%)",
          }}
        />
        {/* Subtle flowing lines — premium, calm background texture */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1600 900"
          preserveAspectRatio="none"
          style={{ filter: "blur(0.6px)" }}
        >
          <defs>
            <linearGradient id="bg-line-mint" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3FA972" stopOpacity="0" />
              <stop offset="50%" stopColor="#3FA972" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#3FA972" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="bg-line-aqua" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2BB6A6" stopOpacity="0" />
              <stop offset="50%" stopColor="#2BB6A6" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#2BB6A6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="bg-line-blue" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4FA8E0" stopOpacity="0" />
              <stop offset="50%" stopColor="#4FA8E0" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#4FA8E0" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="bg-line-purple" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B6CD8" stopOpacity="0" />
              <stop offset="50%" stopColor="#8B6CD8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#8B6CD8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M -50 120 C 350 60, 700 200, 1100 130 S 1700 80, 1700 80" fill="none" stroke="url(#bg-line-mint)" strokeWidth="0.7" />
          <path d="M -50 220 C 300 160, 750 300, 1150 220 S 1700 180, 1700 180" fill="none" stroke="url(#bg-line-aqua)" strokeWidth="0.7" />
          <path d="M -50 340 C 380 270, 720 420, 1120 340 S 1700 300, 1700 300" fill="none" stroke="url(#bg-line-blue)" strokeWidth="0.7" />
          <path d="M -50 460 C 320 400, 780 540, 1180 460 S 1700 420, 1700 420" fill="none" stroke="url(#bg-line-purple)" strokeWidth="0.7" />
          <path d="M -50 580 C 360 520, 740 660, 1140 580 S 1700 540, 1700 540" fill="none" stroke="url(#bg-line-mint)" strokeWidth="0.7" />
          <path d="M -50 700 C 340 640, 760 780, 1160 700 S 1700 660, 1700 660" fill="none" stroke="url(#bg-line-aqua)" strokeWidth="0.7" />
          <path d="M -50 820 C 380 760, 720 880, 1120 800 S 1700 760, 1700 760" fill="none" stroke="url(#bg-line-blue)" strokeWidth="0.7" />
        </svg>
      </div>


      <div
        ref={stageRef}
        className="journey-stage relative z-10 mx-auto max-w-7xl px-5 pt-8 sm:px-8 sm:pt-10"
        data-active={active ? "true" : "false"}
      >
        {/* Editorial header — heading left, subheading right */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10 lg:items-end">
          <Reveal delay={0} className="lg:col-span-7">
            <h2 className="text-balance font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-[#0B1220] sm:text-[2.4rem] lg:text-[2.85rem]">
              How Our Bionic Model Helps You Become a{" "}
              <span className="font-semibold text-[#2f6b56]">Better Investor</span>
            </h2>
          </Reveal>
          <Reveal delay={220} className="lg:col-span-5">
            <p className="max-w-md text-pretty text-[0.95rem] font-light leading-relaxed text-muted-foreground lg:text-[1rem]">
              FinEdge combines dedicated investment managers, intelligent technology, and enterprise-wide AI deployment to bring better context, stronger structure, deeper insights, and more consistent portfolio guidance.
            </p>
          </Reveal>
        </div>

        {/* Desktop journey: wave + editorial steps */}
        <div className="relative mx-auto mt-14 hidden lg:block w-full max-w-6xl">
          {/* Soft wave path */}
          <svg
            aria-hidden
            viewBox="0 0 1200 140"
            preserveAspectRatio="none"
            className="block h-[120px] w-full"
          >
            <defs>
              <linearGradient id="journey-rail" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3FA972" stopOpacity="0.55" />
                <stop offset="35%" stopColor="#2BB6A6" stopOpacity="0.6" />
                <stop offset="70%" stopColor="#6D74D8" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#E08A4F" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            {/* Base ghost wave */}
            <path
              d="M 40 80 C 240 20, 440 130, 600 75 S 960 20, 1160 80"
              fill="none"
              stroke="rgba(20,30,60,0.10)"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            {/* Animated wave on top */}
            <path
              d="M 40 80 C 240 20, 440 130, 600 75 S 960 20, 1160 80"
              fill="none"
              stroke="url(#journey-rail)"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="journey-rail-line"
              pathLength={1}
            />
          </svg>

          {/* Steps row */}
          <div className="grid grid-cols-6 gap-4 pt-7 xl:gap-5">
            {milestones.map((m, i) => {
              const isHighlighted = hovered === i || (hovered === null && autoIdx === i);
              return (
              <div
                key={m.num}
                className="journey-step group relative rounded-2xl border bg-white/70 px-4 pb-5 pt-9 xl:px-5 xl:pt-10 backdrop-blur-sm transition-all duration-500"
                style={{
                  animationDelay: `${550 + i * 130}ms`,
                  ['--accent' as never]: m.accent,
                  transform: isHighlighted ? 'translateY(-7px)' : 'translateY(0)',
                  borderColor: isHighlighted ? `${m.accent}66` : 'rgba(20,30,60,0.08)',
                  background: isHighlighted ? '#ffffff' : 'rgba(255,255,255,0.7)',
                  boxShadow: isHighlighted
                    ? `0 20px 44px -22px ${m.accent}55, 0 0 0 1px ${m.accent}22, 0 8px 24px -16px rgba(20,30,60,0.18)`
                    : '0 0 0 0 transparent',
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Floating circular icon badge */}
                <div
                  aria-hidden
                  className="pointer-events-none mx-auto -mt-[60px] mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white transition-all duration-500"
                  style={{
                    border: `1.5px solid ${m.accent}`,
                    transform: isHighlighted ? 'scale(1.08)' : 'scale(1)',
                    boxShadow: isHighlighted
                      ? `0 8px 22px -8px ${m.accent}80, 0 0 0 4px ${m.accent}14`
                      : `0 4px 12px -6px ${m.accent}55`,
                  }}
                >
                  <img
                    src={m.iconSrc}
                    alt=""
                    aria-hidden
                    className="block h-7 w-7 object-contain object-center transition-transform duration-300"
                  />
                </div>

                <div
                  className="text-[11px] font-medium tracking-[0.18em] transition-all duration-300"
                  style={{
                    color: m.accent,
                    textShadow: isHighlighted ? `0 0 12px ${m.accent}55` : 'none',
                  }}
                >
                  {m.num}
                </div>
                <h3 className="mt-2 font-display text-[1.02rem] font-semibold leading-snug tracking-tight text-[#0B1220]">
                  {m.title}
                </h3>
                <div
                  className="mt-2 h-px transition-all duration-500"
                  style={{
                    background: m.accent,
                    opacity: isHighlighted ? 0.85 : 0.6,
                    width: isHighlighted ? '3.5rem' : '2rem',
                  }}
                />
                <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
                  {m.desc}
                </p>
              </div>
              );
            })}
          </div>

        </div>


        {/* Mobile/tablet vertical stack */}
        <div className="mt-10 grid gap-3 lg:hidden">
          {milestones.map((m, i) => (
            <Reveal key={m.num} delay={400 + i * 120}>
              <div
                className="rounded-2xl border bg-white/80 p-4 backdrop-blur-sm"
                style={{
                  borderColor: "rgba(20,30,60,0.08)",
                  boxShadow: "0 8px 24px -18px rgba(20,30,60,0.18)",
                }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
                    style={{
                      background: `linear-gradient(135deg, ${m.accent}26, ${m.accent}10)`,
                      color: m.accent,
                    }}
                  >
                    <img src={m.iconSrc} alt="" aria-hidden className="h-5 w-5 object-contain" />
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.12em]" style={{ color: m.accent }}>
                    {m.num}
                  </span>
                  <span className="font-display text-[0.98rem] font-semibold tracking-tight text-[#0B1220]">
                    {m.title}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{m.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Outcomes strip — mobile/tablet only (desktop has the destination pill) */}
        <Reveal delay={2400} className="relative z-10 mt-8 lg:hidden">
          <div
            className="outcomes-strip mx-auto max-w-5xl rounded-2xl border px-5 py-4 sm:px-7 sm:py-5 backdrop-blur-sm"
            style={{
              borderColor: "rgba(20,30,60,0.10)",
              background:
                "linear-gradient(90deg, rgba(168,230,207,0.18) 0%, rgba(214,200,255,0.16) 50%, rgba(168,222,232,0.18) 100%)",
              backgroundSize: "200% 100%",
              boxShadow:
                "0 1px 0 rgba(255,255,255,0.7) inset, 0 10px 30px -18px rgba(20,30,60,0.25)",
            }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="outcomes-badge inline-flex h-8 w-8 items-center justify-center rounded-full text-[15px]"
                  style={{
                    background: "linear-gradient(135deg,#A8E6CF,#7FD1B9)",
                    color: "#0f3d2e",
                  }}
                  aria-hidden
                >
                  ✦
                </span>
                <div className="text-[15px] sm:text-base font-semibold tracking-tight text-[#0B1220]">
                  Better Investor Outcomes
                </div>
              </div>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] sm:text-sm text-[#1d2740]">
                {[
                  "Better Context",
                  "Stronger Structure",
                  "Deeper Insights",
                  "More Consistent Portfolio Guidance",
                ].map((item, i) => (
                  <li
                    key={item}
                    className="outcomes-item flex items-center gap-2"
                    style={{ animationDelay: `${300 + i * 120}ms` }}
                  >
                    <span
                      className="outcomes-dot h-1.5 w-1.5 rounded-full"
                      style={{
                        background: ["#7FD1B9", "#B7A6F0", "#7CC6E8", "#F0C28E"][i],
                        animationDelay: `${600 + i * 200}ms`,
                      }}
                      aria-hidden
                    />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="h-4 lg:h-6" />

      <style>{`
        .journey-stage[data-active="true"] .journey-rail-line {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: journeyDraw 1600ms cubic-bezier(0.4, 0, 0.2, 1) 350ms forwards;
        }
        @keyframes journeyDraw {
          to { stroke-dashoffset: 0; }
        }
        .journey-stage .journey-dot {
          opacity: 0;
          transform: scale(0.4);
        }
        .journey-stage[data-active="true"] .journey-dot {
          animation: journeyDotIn 420ms cubic-bezier(0.2,0.8,0.2,1) forwards;
        }
        @keyframes journeyDotIn {
          to { opacity: 1; transform: scale(1); }
        }
        .journey-stage .journey-step {
          opacity: 0;
          transform: translateY(10px);
        }
        .journey-stage[data-active="true"] .journey-step {
          animation: journeyStepIn 560ms cubic-bezier(0.2,0.8,0.2,1) forwards;
        }
        @keyframes journeyStepIn {
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .journey-stage .journey-rail-line,
          .journey-stage .journey-dot,
          .journey-stage .journey-step {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
            stroke-dashoffset: 0 !important;
          }
        }
      `}</style>

    </section>
  );
}

function ValuePropositionStrip() {
  const bullets = [
    { label: "Zero Sales Targets", color: "#3FA972" },
    { label: "Conflict Free", color: "#4FA8E0" },
    { label: "Collaborative Digital Environment", color: "#8B6CD8" },
  ];

  return (
    <section
      aria-labelledby="client-first-model-heading"
      className="relative mt-4 overflow-hidden bg-white sm:mt-6 lg:mt-8"
    >
      <div className="mx-auto max-w-7xl px-5 pt-2 pb-12 sm:px-8 sm:pt-4 sm:pb-14 lg:pt-6 lg:pb-16">
        <div
          className="relative flex flex-col items-start gap-5 rounded-[28px] border bg-white/80 px-6 py-6 backdrop-blur-sm lg:flex-row lg:items-center lg:gap-10 lg:px-10 lg:py-7"
          style={{
            borderColor: "rgba(63,169,114,0.18)",
            boxShadow:
              "0 1px 0 rgba(255,255,255,0.9) inset, 0 14px 40px -28px rgba(20,30,60,0.18)",
          }}
        >
          {/* Leading badge + title */}
          <div className="flex shrink-0 items-center gap-4">
            <span
              aria-hidden="true"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full"
              style={{
                background: "linear-gradient(135deg, #3FA97233, #3FA97211)",
                color: "#2F8A5C",
              }}
            >
              <Sparkles className="h-5 w-5" />
            </span>
            <h2
              id="client-first-model-heading"
              className="font-display text-base font-semibold tracking-tight text-[#0B1220] sm:text-lg"
            >
              A Client-First Model for Long-Term Wealth Creation
            </h2>
          </div>

          {/* Divider on desktop */}
          <span
            aria-hidden
            className="hidden h-8 w-px shrink-0 lg:block"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(11,18,32,0.12), transparent)" }}
          />

          {/* Bullets */}
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 lg:flex-1">
            {bullets.map((b) => (
              <li
                key={b.label}
                className="flex items-center gap-2 text-[0.92rem] text-[#3a4456]"
              >
                <span
                  aria-hidden
                  className="inline-block h-2 w-2 shrink-0 rounded-full"
                  style={{ background: b.color, boxShadow: `0 0 0 3px ${b.color}1F` }}
                />
                <span className="font-medium text-[#0B1220]">{b.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const RECOGNITIONS = [
  {
    name: "ETBFSI FinNext Awards 2025",
    logo: etbfsiLogo.url,
    description: "Honoured DiA as the Most Innovative Wealth Planning Tool.",
  },
  {
    name: "Franklin Templeton",
    logo: franklinLogo.url,
    description: "Advisor of the Year (2018) Most Innovative Investing Platform (2024)",
  },
  {
    name: "CNBCTV - 2018",
    logo: cnbcLogo.url,
    description: "Received the Jury Award for Financial Advisory.",
  },
  {
    name: "IIM Calcutta - 2019",
    logo: iimcLogo.url,
    description: "Our bionic investing model was featured as a case study in their curriculum.",
  },
  {
    name: "Great Place to Work - 2023",
    logo: gptwLogo.url,
    description: "Certified as one of India's most trusted workplaces.",
  },
  {
    name: "ET Edge - Bharat's Best to a Billion 2026",
    logo: etedgeLogo.url,
    description: "Recognised by ET Edge as a high growth brand.",
  },
];

function RecognitionsMarquee() {
  const items = [...RECOGNITIONS, ...RECOGNITIONS];
  return (
    <div id="recognitions" className="relative z-10 mt-6 scroll-mt-24 lg:mt-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-3">
          <h3 className="text-balance text-center font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[36px]">
            Awards Won by Our Bionic Investment Platform
          </h3>
          <div className="h-px w-40 bg-gradient-to-r from-transparent via-[rgba(20,30,60,0.20)] to-transparent" />
        </div>

        <div
          className="recognitions-mask relative mt-5 overflow-hidden rounded-2xl border py-5"
          style={{
            borderColor: "rgba(20,30,60,0.08)",
            background:
              "linear-gradient(90deg, rgba(168,222,232,0.10) 0%, rgba(214,200,255,0.08) 50%, rgba(168,230,207,0.10) 100%)",
          }}
        >
          <div className="recognitions-track flex w-max items-stretch gap-4 sm:gap-6 lg:gap-8">
            {items.map((item, i) => (
              <div
                key={`${item.name}-${i}`}
                className="group flex items-center gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border border-[rgba(20,30,60,0.08)] bg-white px-4 sm:px-5 py-3 sm:py-3.5 w-[300px] sm:w-[340px] lg:w-[380px] shrink-0 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_8px_24px_-6px_rgba(20,30,60,0.12)] hover:border-[rgba(20,30,60,0.18)] cursor-pointer"
              >
                <div className="flex h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 sm:p-2">
                  <img src={item.logo} alt={item.name} className="max-h-full max-w-full object-contain rounded-lg" />
                </div>
                <div className="flex min-w-0 flex-col justify-center">
                  <div className="text-sm sm:text-base font-semibold text-[#0B1220] leading-tight whitespace-normal">
                    {item.name}
                  </div>
                  <p className="mt-1 text-xs sm:text-[13px] leading-snug text-[#0B1220]/70 break-words line-clamp-2 overflow-hidden">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}



function BionicCard({
  num,
  title,
  kicker,
  points,
  accent,
  accentSoft,
  ring,
}: {
  num: string;
  title: string;
  kicker: string;
  points: string[];
  accent: string;
  accentSoft: string;
  ring: string;
}) {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl border bg-white/85 p-5 backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-3"
      style={{
        borderColor: `${accent}55`,
        background: `linear-gradient(180deg, ${accentSoft} 0%, rgba(255,255,255,0.94) 55%, rgba(255,255,255,0.97) 100%)`,
        boxShadow: `0 1px 0 rgba(255,255,255,0.9) inset, 0 0 0 1px ${accent}22, 0 18px 44px -20px ${accent}55, 0 0 28px -10px ${accent}40`,
      }}
    >
      {/* Soft coloured glow that intensifies on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
        style={{
          boxShadow: `0 0 0 1.5px ${accent}80 inset, 0 28px 64px -18px ${accent}66, 0 0 60px -14px ${accent}70`,
        }}
      />
      {/* Top accent line — always visible, brighter on hover */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl opacity-90 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />

      <div className="flex items-center gap-3">
        <span
          className="font-display text-[0.7rem] font-semibold tracking-[0.18em] transition-transform duration-300 ease-out group-hover:scale-110"
          style={{ color: accent }}
        >
          {num}
        </span>
        <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${ring}, transparent)` }} />
      </div>
      <h3 className="mt-2 font-display text-[1.15rem] font-semibold leading-tight tracking-[-0.01em] text-[#101935]">
        {title}
      </h3>
      <div
        className="mt-1.5 inline-flex items-center rounded-full px-2 py-0.5 text-[0.56rem] font-semibold tracking-[0.14em]"
        style={{ background: accentSoft, color: accent }}
      >
        {kicker}
      </div>
      <ul className="mt-3 space-y-1.5">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2 text-[0.82rem] text-[#3a4566]">
            <span
              aria-hidden
              className="mt-[0.5rem] h-1.5 w-1.5 flex-none rounded-full transition-transform duration-300 ease-out group-hover:scale-125"
              style={{ background: accent, boxShadow: `0 0 0 3px ${accentSoft}` }}
            />
            <span className="leading-snug">{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BionicCoreOrb() {
  return (
    <div className="relative h-[170px] w-[170px]" style={{ animation: "om-orb-pulse 6s ease-in-out infinite" }}>
      {/* Soft outer halo */}
      <div
        aria-hidden
        className="absolute -inset-10 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(109,116,216,0.22) 0%, rgba(63,169,114,0.12) 45%, rgba(43,182,166,0.0) 75%)",
          filter: "blur(10px)",
        }}
      />
      {/* Tri-tone soft gradient ring (static, no spinning) */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(from 210deg, rgba(63,169,114,0.45), rgba(109,116,216,0.45), rgba(43,182,166,0.45), rgba(63,169,114,0.45))",
          mask: "radial-gradient(circle, transparent 64%, #000 65%, #000 100%)",
          WebkitMask: "radial-gradient(circle, transparent 64%, #000 65%, #000 100%)",
          opacity: 0.85,
        }}
      />
      {/* Inner ring outline */}
      <div aria-hidden className="absolute inset-3 rounded-full border" style={{ borderColor: "rgba(20,30,60,0.08)" }} />
      {/* Inner glass core */}
      <div
        className="absolute inset-6 flex items-center justify-center rounded-full"
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(248,250,253,0.85))",
          backdropFilter: "blur(12px)",
          boxShadow:
            "0 1px 0 rgba(255,255,255,0.95) inset, 0 -1px 0 rgba(20,30,60,0.05) inset, 0 22px 60px -22px rgba(20,30,60,0.28)",
        }}
      >
        <div className="text-center">
          <div className="font-display text-[1rem] font-bold tracking-[0.01em] text-[#101935]">
            Bionic Model
          </div>
          <div className="mt-0.5 text-[0.6rem] font-medium tracking-[0.18em] text-[#101935]/55">
            HUMAN · TECH · AI
          </div>
        </div>
      </div>

      <style>{`
        @keyframes om-orb-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
      `}</style>
    </div>
  );
}


function BionicCenter() {
  return (
    <div className="relative h-[240px] w-[240px]">
      {/* Outer halo */}
      <div
        aria-hidden
        className="absolute -inset-6 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(109,88,168,0.18) 0%, rgba(46,140,90,0.10) 45%, rgba(43,182,166,0.0) 75%)",
          filter: "blur(6px)",
        }}
      />
      <svg
        aria-hidden
        viewBox="0 0 240 240"
        className="om-core-ring absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="om-ring-grad-c" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2E8C5A" />
            <stop offset="50%" stopColor="#6D58A8" />
            <stop offset="100%" stopColor="#2BB6A6" />
          </linearGradient>
        </defs>
        <circle cx="120" cy="120" r="114" fill="none" stroke="url(#om-ring-grad-c)" strokeWidth="1.2" strokeDasharray="4 7" opacity="0.7" />
      </svg>
      <div
        className="om-core-orb absolute inset-4 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 28%, #ffffff 0%, #f0f4ff 28%, #d9e1f5 58%, #b9c5e8 100%)",
          boxShadow:
            "0 0 0 1px rgba(26,35,71,0.10) inset, 0 0 60px -8px rgba(109,88,168,0.50), 0 24px 60px -20px rgba(26,35,71,0.40), 0 0 90px -12px rgba(43,182,166,0.35)",
        }}
      >
        <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-[#1a2347]/55">
            The
          </span>
          <span className="font-display text-[1.55rem] font-semibold leading-tight tracking-[-0.015em] text-[#1a2347]">
            Bionic Model
          </span>
          <span className="mt-2 h-px w-12 bg-gradient-to-r from-transparent via-[#6D58A8]/70 to-transparent" />
          <span className="mt-2 max-w-[160px] text-[0.7rem] font-light leading-snug text-[#1a2347]/60">
            One unified operating core
          </span>
        </div>
      </div>
      {/* Three accent nodes anchored to top, left, right — matching the three inputs */}
      {[
        { angle: -90, color: structuredColor },
        { angle: 180, color: humanColor },
        { angle: 0, color: intelColor },
      ].map((n, i) => {
        const r = 114;
        const x = 120 + r * Math.cos((n.angle * Math.PI) / 180);
        const y = 120 + r * Math.sin((n.angle * Math.PI) / 180);
        return (
          <span
            key={i}
            className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: x,
              top: y,
              background: n.color,
              boxShadow: `0 0 10px ${n.color}, 0 0 0 4px ${n.color}22`,
            }}
          />
        );
      })}
    </div>
  );
}

const humanColor = "#2E8C5A";
const structuredColor = "#6D58A8";
const intelColor = "#2BB6A6";

function OutcomeFoundation() {
  return (
    <div
      className="relative overflow-hidden px-6 py-7 sm:px-10 sm:py-8"
      style={{
        background:
          "linear-gradient(180deg, #0f1b3d 0%, #14224a 60%, #1a2a5e 100%)",
        borderRadius: "20px",
        boxShadow:
          "0 -20px 50px -30px rgba(26,35,71,0.35), 0 30px 60px -30px rgba(15,27,61,0.45), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
    >
      {/* Top accent rule — receiving the flow */}
      <span
        aria-hidden
        className="absolute left-0 right-0 top-0 h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #2E8C5A 25%, #6D58A8 50%, #2BB6A6 75%, transparent 100%)",
          opacity: 0.85,
        }}
      />
      {/* Soft inner glow at top-center */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-32 w-72 -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(109,88,168,0.30) 0%, rgba(43,182,166,0.10) 50%, transparent 80%)",
          filter: "blur(2px)",
        }}
      />

      <div className="relative flex flex-col items-center gap-1 text-center">
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-white/55">
          The Foundation
        </span>
        <h3 className="font-display text-[1.45rem] font-semibold tracking-[-0.015em] text-white sm:text-[1.65rem]">
          Better Investor Outcomes
        </h3>
      </div>
      <div className="relative mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
        {BIONIC_OUTCOMES.map((o) => (
          <span
            key={o.label}
            className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-[0.82rem] font-medium text-white/95"
            style={{
              background: `${o.color}22`,
              border: `1px solid ${o.color}55`,
              backdropFilter: "blur(6px)",
            }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: o.color, boxShadow: `0 0 8px ${o.color}` }} />
            {o.label}
          </span>
        ))}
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
    <section className="relative bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:py-20">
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
    <section className="relative overflow-hidden bg-background">
      {/* Soft ambient FinEdge aura — mint → lavender wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--aura-mint) 55%, transparent), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--aura-lavender) 55%, transparent), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:py-20">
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
              className="group flex flex-col rounded-2xl border border-border bg-white/70 p-6 shadow-[0_1px_2px_rgba(30,50,90,0.04),0_12px_32px_-20px_rgba(30,50,90,0.18)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_2px_4px_rgba(30,50,90,0.05),0_18px_40px_-18px_rgba(30,50,90,0.25)]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/20">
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
    <section className="relative overflow-hidden bg-background">
      {/* Soft ambient aura — sky glow centered behind credentials */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--aura-sky) 45%, transparent), transparent 72%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-[360px] w-[360px] rounded-full opacity-45 blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--aura-mint) 50%, transparent), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:py-20">
        <SectionLead
          eyebrow="Proof & trust"
          title="A regulated, long-tenured investing partner."
          intro="In a YMYL category, credibility is non-negotiable. Our regulatory posture, tenure, and client voices are how we earn the right to manage your goals."
        />

        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border/60 shadow-[0_1px_2px_rgba(30,50,90,0.04),0_20px_50px_-30px_rgba(30,50,90,0.25)] backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((c) => (
            <div key={c.label} className="bg-white/85 p-6 backdrop-blur-md">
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
              className="flex flex-col rounded-2xl border border-border bg-white/75 p-7 shadow-[0_1px_2px_rgba(30,50,90,0.04),0_14px_36px_-22px_rgba(30,50,90,0.22)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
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
    <section className="relative overflow-hidden bg-background">
      {/* Soft ambient aura — peach + lavender wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-10 h-[420px] w-[420px] rounded-full opacity-45 blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--aura-peach) 45%, transparent), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full opacity-45 blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--aura-lavender) 45%, transparent), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionLead
            eyebrow="From the FinEdge desk"
            title="Perspectives from our advisors and research."
            intro="Our Investing Insights ecosystem deepens the topics introduced on this page — written by the same team that manages your goals."
            className="max-w-2xl"
          />
          <a
            href="https://www.finedge.in/blog"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-white/70 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:border-primary/40 hover:bg-white"
          >
            All Investing Insights <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {posts.map((p) => (
            <a
              key={p.title}
              href={p.href}
              className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-white/75 p-7 shadow-[0_1px_2px_rgba(30,50,90,0.04),0_14px_36px_-22px_rgba(30,50,90,0.22)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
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
    <section className="relative overflow-hidden bg-background">
      {/* Section-wide soft gradient wash so CTA feels connected to the sections above */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-full"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--aura-mint) 22%, transparent) 0%, transparent 55%), linear-gradient(180deg, transparent 45%, color-mix(in oklab, var(--aura-lavender) 18%, transparent) 100%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:py-16">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-white/75 p-10 shadow-[0_1px_2px_rgba(30,50,90,0.04),0_30px_80px_-40px_rgba(30,50,90,0.3)] backdrop-blur-md sm:p-14 lg:p-20">
          {/* Faint radial glow behind the headline area */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[680px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-60 blur-3xl"
            style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--aura-mint) 50%, transparent), transparent 70%)" }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full opacity-50 blur-3xl"
            style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 28%, transparent), transparent 70%)" }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full opacity-45 blur-3xl"
            style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--aura-lavender) 45%, transparent), transparent 70%)" }}
            aria-hidden
          />
          <div className="relative max-w-3xl">
            <h2 className="text-balance font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Every good investment journey starts with a conversation.
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Speak with us about your goals, priorities, and the investing decisions you want to make with greater clarity.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={CONTACT_URL}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background shadow-[0_10px_30px_-12px_rgba(30,50,90,0.4)] transition-transform hover:-translate-y-0.5"
              >
                Connect With Us <ArrowRight size={16} />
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

function BridgeToFiveP() {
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
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-background">
      <div className="mx-auto max-w-3xl px-5 pt-4 pb-10 text-center sm:px-8 sm:pt-6 sm:pb-14 lg:pt-8 lg:pb-18">
        <p
          className="text-balance font-display text-lg font-medium tracking-tight transition-all duration-700 ease-out sm:text-xl lg:text-2xl"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
          }}
        >
          Here are the core beliefs that drive our bionic model
        </p>

        <a
          href="#five-ps"
          aria-label="Scroll to 5P Investing Framework"
          className="mt-6 inline-flex flex-col items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 700ms ease-out, transform 700ms ease-out",
            transitionDelay: "200ms",
          }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">SCROLL</span>
          <ChevronsDown className="fold2-scroll-cue h-4 w-4" strokeWidth={2.5} />
        </a>
      </div>
    </section>
  );
}


function ProofIntroSection() {
  const lines = ["Don't Just Take Our Word For It", "See what the world says about us"];
  const [active, setActive] = useState(0);
  const reduceMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduceMotion) {
      setActive(lines.length - 1);
      return;
    }
    const STEP = 1800;
    const id = window.setTimeout(
      () => setActive((a) => (a + 1) % lines.length),
      active === lines.length - 1 ? STEP * 1.6 : STEP,
    );
    return () => window.clearTimeout(id);
  }, [active, reduceMotion, lines.length]);

  return (
    <section aria-labelledby="proof-heading" className="relative bg-background">
      <div className="mx-auto max-w-3xl px-5 pt-4 pb-10 text-center sm:px-8 sm:pt-6 sm:pb-14 lg:pt-8 lg:pb-18">
        {lines.map((text, i) => {
          const isActive = i === active;
          return (
            <p
              key={i}
              id={i === 0 ? "proof-heading" : undefined}
              className={`text-balance font-display text-lg font-medium tracking-tight transition-all duration-700 ease-out sm:text-xl lg:text-2xl ${
                i === 0 ? "" : "mt-3"
              } ${isActive ? "scale-[1.03] text-foreground" : "text-foreground/40"}`}
            >
              {text}
            </p>
          );
        })}
        <a
          href="#recognitions"
          aria-label="Scroll to recognitions"
          className="mt-6 inline-flex flex-col items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">SCROLL</span>
          <ChevronsDown className="fold2-scroll-cue h-4 w-4" strokeWidth={2.5} />
        </a>
      </div>
    </section>
  );
}


/* ---------------- 5P Investing Framework ---------------- */

const FIVE_PS = [
  {
    n: "01",
    title: "People",
    body: "Expert-led guidance from dedicated Investment Managers.",
  },
  {
    n: "02",
    title: "Personalisation",
    body: "Portfolios aligned to your life, goals, timelines, cash flows and risk comfort.",
  },
  {
    n: "03",
    title: "Purpose",
    body: "Goal-based investing brings clarity, commitment, and better decisions.",
  },
  {
    n: "04",
    title: "Process",
    body: "A disciplined review and decision framework helps reduce noise, emotional reactions, and impulsive action.",
  },
  {
    n: "05",
    title: "Platform",
    body: "Technology that enables visibility, collaboration, continuity, and intelligent support throughout the investing journey.",
  },
];

const FIVEP_ROTATE_WORDS = [
  "retirement planning",
  "child education",
  "NRI investing",
  "wealth creation",
  "portfolio reviews",
];

function FivePsFramework() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [rotateIdx, setRotateIdx] = useState(0);
  const rotationMs = 4200;
  const flipMs = 1600;

  useEffect(() => {
    const id = setInterval(() => {
      setRotateIdx((i) => (i + 1) % FIVEP_ROTATE_WORDS.length);
    }, rotationMs);
    return () => clearInterval(id);
  }, [rotationMs]);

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
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="five-ps" className="scroll-mt-24 bg-background">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
        {/* Header */}
        <div
          className="mx-auto max-w-3xl text-center transition-all duration-700 ease-out"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <h2 className="text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Our 5P Investing Framework
          </h2>
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            Our bionic model, powered by the 5P investing framework, keeps every
            investment plan goal-led, personalised, process-driven, and aligned
            to the <span className="highlight-pulse">client's best interests</span>, with{" "}
            <span className="highlight-pulse">no sales targets</span> and{" "}
            <span className="highlight-pulse">no product pushing</span>.
          </p>
        </div>


        {/* Desktop (lg+): overlapping squares */}
        <div className="mt-16 hidden lg:block">
          <div className="relative flex items-stretch justify-center">
            {FIVE_PS.map((p, i) => (
              <div
                key={p.n}
                className="relative flex-1 transition-all duration-700 ease-out"
                style={{
                  marginLeft: i === 0 ? 0 : "-3%",
                  zIndex: 10 + i,
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(24px)",
                  transitionDelay: `${i * 120}ms`,
                }}
              >
                <FivePCircle p={p} index={i} isLast={i === FIVE_PS.length - 1} />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile + tablet: stacked / grid cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:hidden">
          {FIVE_PS.map((p, i) => (
            <article
              key={p.n}
              className={`relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-center transition-all duration-700 ease-out ${
                i === 4 ? "sm:col-span-2 sm:mx-auto sm:max-w-[calc(50%-0.75rem)]" : ""
              }`}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <div className="text-sm font-medium text-primary">{p.n}</div>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-foreground">
                {p.title}
              </h3>
              <span aria-hidden className="mx-auto mt-3 block h-px w-10 bg-border-strong" />
              <p className="mt-3 text-[13.5px] leading-[1.6] text-muted-foreground">
                {p.body}
              </p>
            </article>
          ))}
        </div>


      </div>
    </section>
  );
}

const CIRCLE_ACCENT = [
  "oklch(0.92 0.08 165)",   /* mint     — Bionic 01 */
  "oklch(0.88 0.07 290)",   /* lavender — Bionic 02 */
  "oklch(0.90 0.06 230)",   /* sky      — Bionic 03 */
  "oklch(0.92 0.08 165)",   /* mint     */
  "oklch(0.88 0.07 290)",   /* lavender */
];

function FivePCircle({
  p,
  index,
  isLast,
}: {
  p: { n: string; title: string; body: string };
  index: number;
  isLast?: boolean;
}) {
  const tint = CIRCLE_ACCENT[index % CIRCLE_ACCENT.length];
  // Non-last cards are overlapped on the right by the next square (~3%),
  // so shift content rightward by adding extra right padding to keep text
  // visible inside the safe area.
  const padX = isLast ? "pl-[10%] pr-[10%]" : "pl-[8%] pr-[22%]";
  return (
    <div className="group relative aspect-square w-full cursor-default">
      {/* Square */}
      <div
        className="absolute inset-0 rounded-2xl border border-border bg-card transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:border-transparent"
        style={{
          boxShadow: `0 8px 32px -12px rgba(20,30,60,0.18), 0 0 0 1px rgba(20,30,60,0.06)`,
        }}
      />
      {/* Subtle gradient wash on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(160deg, color-mix(in oklab, ${tint} 55%, transparent) 0%, color-mix(in oklab, ${tint} 18%, transparent) 45%, transparent 100%)`,
        }}
      />
      {/* Soft outer glow on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          boxShadow: `0 24px 60px -18px color-mix(in oklab, ${tint} 75%, transparent), inset 0 0 0 1.5px color-mix(in oklab, ${tint} 65%, transparent)`,
        }}
      />
      {/* Content */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-transform duration-500 ease-out group-hover:-translate-y-1 ${padX}`}>
        <div className="text-[11px] font-semibold tracking-[0.2em] text-primary transition-transform duration-500 group-hover:scale-110">
          {p.n}
        </div>
        <h3 className="mt-1.5 font-display text-base font-semibold tracking-tight text-foreground sm:text-lg lg:text-xl">
          {p.title}
        </h3>
        <span aria-hidden className="mt-2 block h-px w-8 bg-border-strong transition-all duration-500 group-hover:w-14 group-hover:bg-primary" />
        <p className="mt-2.5 text-[12.5px] leading-[1.55] text-foreground sm:text-[13px] lg:text-[13.5px]">
          {p.body}
        </p>
      </div>
    </div>

  );
}


/* ---------------- Google Reviews ---------------- */

import vanshajPhoto from "@/assets/reviews/vanshaj.png.asset.json";
import niharikaPhoto from "@/assets/reviews/niharika.png.asset.json";
import dilnawazPhoto from "@/assets/reviews/dilnawaz.png.asset.json";
import venkatPhoto from "@/assets/reviews/venkat.png.asset.json";

type GoogleReview = {
  name: string;
  initials: string;
  body: string;
  accent: string; // avatar background tint
  photo: string;
};

const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Niharika Sharma",
    initials: "NS",
    body:
      "I've been managing my SIP investments through FinEdge for a while now and the experience has been excellent. A big part of that is thanks to my advisor,",
    accent: "oklch(0.92 0.08 165)",
    photo: niharikaPhoto.url,
  },
  {
    name: "Vanshaj Kumar",
    initials: "VK",
    body:
      "Vibhuti Jyotishi has been my advisor for over two years, and her depth of knowledge is truly commendable. She possesses a strong command",
    accent: "oklch(0.88 0.07 290)",
    photo: vanshajPhoto.url,
  },
  {
    name: "Dilnawaz Khan",
    initials: "DK",
    body:
      "I've been a client of FinEdge for the past 7 years, and I've consistently received professional service from every advisor I've worked with. Currently, I'm being",
    accent: "oklch(0.90 0.09 85)",
    photo: dilnawazPhoto.url,
  },
  {
    name: "venkat kumar",
    initials: "VK",
    body:
      "I have been associated with Finedge from past 10 years. I am fully satisfied with their service as financial advisor. They help you to plan your financial goals",
    accent: "oklch(0.90 0.08 220)",
    photo: venkatPhoto.url,
  },
  {
    name: "Rohan Mehta",
    initials: "RM",
    body:
      "FinEdge has completely changed the way I think about long-term investing. Their goal-based planning is structured, transparent, and genuinely client-first",
    accent: "oklch(0.90 0.08 160)",
    photo: niharikaPhoto.url,
  },
  {
    name: "Ananya Iyer",
    initials: "AI",
    body:
      "What stands out is the discipline and process. My advisor reviews my portfolio regularly and explains every decision clearly without any pressure to transact",
    accent: "oklch(0.90 0.08 40)",
    photo: vanshajPhoto.url,
  },
  {
    name: "Suresh Pillai",
    initials: "SP",
    body:
      "Highly recommend FinEdge for serious long-term investors. Their team is knowledgeable, responsive, and focused on outcomes rather than products",
    accent: "oklch(0.90 0.08 260)",
    photo: dilnawazPhoto.url,
  },
];


function GoogleReviewsSection() {
  const aggregateRating = { ratingValue: "4.7", reviewCount: "2000" };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FinEdge",
    url: "https://finedge.in",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: aggregateRating.ratingValue,
      reviewCount: aggregateRating.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
    review: GOOGLE_REVIEWS.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewBody: r.body,
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
        worstRating: "1",
      },
      publisher: { "@type": "Organization", name: "Google" },
    })),
  };

  const reviews = GOOGLE_REVIEWS;
  return (
    <section
      id="google-reviews"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white"
      itemScope
      itemType="https://schema.org/Organization"
      aria-label="Google Reviews from FinEdge clients"
    >
      {/* Mint waves background — softly blended into the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `url(/__l5e/assets-v1/1dc8dfbc-6471-4dcf-9e93-0d462fd794ea/bionic-waves-mint.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.5,
          WebkitMaskImage:
            "radial-gradient(ellipse 110% 80% at 50% 50%, black 35%, transparent 95%)",
          maskImage:
            "radial-gradient(ellipse 110% 80% at 50% 50%, black 35%, transparent 95%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{ background: "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0) 100%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0) 100%)" }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <meta itemProp="name" content="FinEdge" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
        {/* Heading + subheading — centered */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[36px]">
            Google Reviews from Our Clients
          </h2>
          <p
            className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base"
            itemProp="aggregateRating"
            itemScope
            itemType="https://schema.org/AggregateRating"
          >
            <meta itemProp="bestRating" content="5" />
            <meta itemProp="worstRating" content="1" />
            <span itemProp="reviewCount">2,000</span>+ investors rate{" "}
            <span className="font-semibold text-foreground">
              FinEdge <span itemProp="ratingValue">4.7</span>
              <span className="ml-0.5 text-[#f5b301]" aria-hidden>★</span>
            </span>{" "}
            on Google for goal-based investing and disciplined wealth creation.
          </p>
        </div>

        {/* Rotating carousel — 3 visible on desktop, loops through all reviews */}
        <ReviewsCarousel reviews={reviews} />


        {/* CTA */}
        <div className="mt-12 flex justify-center sm:mt-14">
          <a
            href="https://www.google.com/search?q=finedge&sourceid=chrome&ie=UTF-8#lrd=0x390d031e8cfb578b:0xd9f76ffd878d79fe,1,,,,"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-b border-foreground/40 pb-0.5 text-[15px] font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            View all Google Reviews <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}



function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <article
      className="group relative flex h-full flex-col justify-between rounded-2xl border border-border/70 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-border hover:shadow-[0_20px_50px_-24px_rgba(20,30,60,0.18)] sm:p-8"
      style={{
        boxShadow: "0 4px 18px -10px rgba(20,30,60,0.10)",
      }}
      itemProp="review"
      itemScope
      itemType="https://schema.org/Review"
    >
      <meta itemProp="publisher" content="Google" />
      <div>
        {/* Stars */}
        <div
          aria-label="5 star rating"
          className="flex gap-0.5 text-[#f5b301]"
          itemProp="reviewRating"
          itemScope
          itemType="https://schema.org/Rating"
        >
          <meta itemProp="ratingValue" content="5" />
          <meta itemProp="bestRating" content="5" />
          <meta itemProp="worstRating" content="1" />
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="text-[15px] leading-none" aria-hidden>★</span>
          ))}
        </div>
        {/* Body */}
        <p
          className="mt-4 text-[14.5px] leading-relaxed text-foreground/80"
          itemProp="reviewBody"
        >
          {review.body}…
        </p>
        <button
          type="button"
          className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-primary transition-colors hover:text-foreground"
        >
          Read more <span aria-hidden>→</span>
        </button>
      </div>

      {/* Author */}
      <div
        className="mt-6 flex items-center gap-3 border-t border-border/60 pt-5"
        itemProp="author"
        itemScope
        itemType="https://schema.org/Person"
      >
        <img
          src={review.photo}
          alt={review.name}
          loading="lazy"
          className="h-9 w-9 rounded-full border border-border object-cover"
          itemProp="image"
        />
        <span className="text-[13.5px] font-semibold text-foreground" itemProp="name">
          {review.name}
        </span>
      </div>
    </article>
  );
}

function ReviewsCarousel({ reviews }: { reviews: GoogleReview[] }) {
  const VISIBLE = 3;
  const total = reviews.length;
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [animate, setAnimate] = useState(true);

  // extended track for seamless loop: original + first VISIBLE cloned at end
  const track = [...reviews, ...reviews.slice(0, VISIBLE)];

  useEffect(() => {
    if (isPaused) return;
    const id = window.setTimeout(() => setIndex((i) => i + 1), 2500);
    return () => window.clearTimeout(id);
  }, [index, isPaused]);

  // when we cross into cloned region, snap back without animation
  useEffect(() => {
    if (index === total) {
      const id = window.setTimeout(() => {
        setAnimate(false);
        setIndex(0);
      }, 900);
      return () => window.clearTimeout(id);
    }
    if (!animate) {
      const id = window.requestAnimationFrame(() => setAnimate(true));
      return () => window.cancelAnimationFrame(id);
    }
  }, [index, total, animate]);

  const go = (next: number) => {
    setAnimate(true);
    setIndex(((next % total) + total) % total);
  };

  return (
    <div
      className="mt-12 sm:mt-14 lg:mt-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative py-6" style={{ overflowX: "hidden", overflowY: "visible" }}>
        <div
          className="flex"
          style={{
            transform: `translateX(-${(index * 100) / VISIBLE}%)`,
            transition: animate ? "transform 900ms cubic-bezier(0.22, 1, 0.36, 1)" : "none",
          }}
        >
          {track.map((r, i) => {
            const isCenter = i === index + 1;
            return (
              <div
                key={`${r.name}-${i}`}
                className="w-full shrink-0 px-3 sm:w-1/2 lg:w-1/3 lg:px-4"
              >
                <div
                  className="transition-all duration-700 ease-out"
                  style={{
                    transform: isCenter ? "scale(1.05) translateY(-6px)" : "scale(0.96)",
                    opacity: isCenter ? 1 : 0.72,
                    filter: isCenter
                      ? "drop-shadow(0 24px 40px rgba(20,30,60,0.18))"
                      : "none",
                  }}
                >
                  <ReviewCard review={r} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dots */}
      <div className="mt-10 flex items-center justify-center gap-2">
        {reviews.map((_, i) => {
          const active = i === index % total;
          return (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active ? "w-6 bg-foreground" : "w-1.5 bg-foreground/25 hover:bg-foreground/50"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}



/* ---------------- Industry Leaders ---------------- */

import radhikaPhoto from "@/assets/leaders/radhika-gupta.png.asset.json";
import kalpenPhoto from "@/assets/leaders/kalpen-parekh.png.asset.json";
import avinashPhoto from "@/assets/leaders/avinash-satwalekar.png.asset.json";
import nileshPhoto from "@/assets/leaders/nilesh-shah.png.asset.json";
import saurabhPhoto from "@/assets/leaders/saurabh-nanavati.png.asset.json";
import linkedinLogo from "@/assets/linkedin.png.asset.json";
import bionicWavesBg from "@/assets/bionic-waves-bg.png.asset.json";
import bionicDotsBg from "@/assets/bionic-dots-hd.jpg.asset.json";
import { cn } from "@/lib/utils";

type LeaderQuote = {
  name: string;
  role: string;
  company: string;
  linkedin?: string;
  photo?: string;
  /** Array of text segments. Mark highlighted parts with { hl: true }. */
  quote: Array<string | { hl: true; text: string }>;
};

const INDUSTRY_LEADERS: LeaderQuote[] = [
  {
    name: "Radhika Gupta",
    role: "MD & CEO",
    company: "Edelweiss Mutual Fund",
    linkedin: "https://www.linkedin.com/in/radhikagupta2/",
    photo: radhikaPhoto.url,
    quote: [
      "FinEdge's commitment to delivering elite service and their focus on putting clients first, distinguishes them in the industry. By consistently prioritizing their clients and providing investment platforms that cater to individual financial goals, FinEdge empowers people to achieve their aspirations.",
    ],
  },
  {
    name: "Kalpen Parekh",
    role: "MD & CEO",
    company: "DSP Mutual Fund",
    linkedin: "https://www.linkedin.com/in/kalpen-parekh-3a9a047/",
    photo: kalpenPhoto.url,
    quote: [
      "Being digital is easy, building trust in digital is not. FinEdge has achieved this by bringing human touch in their interactions with investors around things that matter to consumers – their objectives & life purpose, their dreams, their anxieties and how money and right investing can help them achieve their goals.",
    ],
  },
  {
    name: "Avinash Satwalekar",
    role: "President",
    company: "Franklin Templeton",
    linkedin: "https://www.linkedin.com/in/avinash-satwalekar-7732292/",
    photo: avinashPhoto.url,
    quote: [
      "The choice for FinEdge was never about 'Technology or Humans' but always 'Technology and Humans' or Hutech. This unique 'Bionic' business model christened as 'Dreams into Action (DiA)' investing platform, was a perfect answer for building a scalable, conversational, and personalized goal based financial planning culture in the country.",
    ],
  },
  {
    name: "Nilesh Shah",
    role: "President and MD",
    company: "Kotak Mutual Fund",
    linkedin: "https://www.linkedin.com/in/nilesh-shah-8831191b/",
    photo: nileshPhoto.url,
    quote: [
      "The company's 'Dreams into Action' platform revolutionizes the investment process, making it accessible and interactive. Coupled with their top-notch team that provides hyper-customized financial solutions, they set an example for others in the industry.",
    ],
  },
  {
    name: "Saurabh Nanavati",
    role: "Chief Executive Officer",
    company: "Invesco Mutual Fund",
    linkedin: "https://www.linkedin.com/in/saurabh-nanavati-11a91a/",
    photo: saurabhPhoto.url,
    quote: [
      "FinEdge's relentless commitment to excellence, their proprietary 'Dreams into Action' investing platform and outstanding client centric approach is helping them to deliver superior investment experience to clients and helping them achieve their financial goals.",
    ],
  },
];


function IndustryLeadersSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const leader = INDUSTRY_LEADERS[active];

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % INDUSTRY_LEADERS.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);



  return (
    <section
      id="industry-leaders"
      aria-labelledby="industry-leaders-heading"
      className="relative overflow-hidden bg-white py-6 sm:py-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Soft tinted wash — feathered radially so there are no hard edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, color-mix(in oklab, var(--aura-mint) 30%, transparent) 0%, color-mix(in oklab, var(--aura-lavender) 22%, transparent) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 34%, black 50%, transparent 68%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 34%, black 50%, transparent 68%)",
        }}
      />
      {/* Brand aura accents — kept well inside the section so they don't touch the bottom edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-[340px] w-[340px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--aura-peach) 0%, transparent 65%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-[12%] h-[380px] w-[380px] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--aura-sky) 0%, transparent 65%)" }}
      />
      {/* Top + bottom fade into white — taller so the wash dissolves completely */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-56"
        style={{ background: "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0.6) 55%, rgba(255,255,255,0) 100%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28rem]"
        style={{ background: "linear-gradient(to top, #ffffff 0%, #ffffff 60%, rgba(255,255,255,0.85) 80%, rgba(255,255,255,0) 100%)" }}
      />


      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="industry-leaders-heading"
            className="text-balance font-semibold leading-tight text-foreground text-2xl sm:text-3xl lg:text-[36px]"
          >
            AMC CEOs Take on <span className="text-foreground">FinEdge</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            AMC CEOs have recognised FinEdge for combining human expertise, technology, and a client-first investing process to make goal-based investing more structured, scalable, and trustworthy.
          </p>
        </div>

        {/* Body */}
        <div className="mt-6 flex flex-col items-center gap-3 sm:gap-4 lg:gap-5">
          {/* Unified portrait row — active sits centered, expanded ~2x */}
          <div
            role="tablist"
            aria-label="Select an industry leader"
            className="relative flex w-full justify-center"
          >
            <div className="flex flex-row items-center justify-center gap-3">
              {(() => {
                // Rotate the array so the active leader is centered.
                // Using position-based keys keeps DOM nodes stable across clicks
                // so width/size changes animate smoothly via CSS transitions.
                const n = INDUSTRY_LEADERS.length;
                const center = Math.floor(n / 2);
                const ordered = INDUSTRY_LEADERS.map((_, slot) => {
                  const sourceIndex = (active - center + slot + n) % n;
                  return { leader: INDUSTRY_LEADERS[sourceIndex], sourceIndex, slot };
                });
                return ordered.map(({ leader: l, sourceIndex, slot }) => {
                  const isActive = sourceIndex === active;
                  return (
                    <button
                      key={slot}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="leader-quote-panel"
                      onClick={() => setActive(sourceIndex)}
                      aria-label={`Show quote from ${l.name}`}
                      className={[
                        "group relative shrink-0 overflow-hidden bg-white transition-all duration-500 ease-out",
                        isActive
                          ? "h-[140px] w-[110px] rounded-[1.2rem] p-1.5 ring-2 ring-primary/70 sm:h-[160px] sm:w-[128px] lg:h-[170px] lg:w-[136px]"
                          : "h-[60px] w-[60px] rounded-2xl p-1 opacity-60 hover:opacity-100 hover:scale-105 lg:h-[70px] lg:w-[70px]",
                      ].join(" ")}
                      style={
                        isActive
                          ? {
                              boxShadow:
                                "0 24px 60px -18px color-mix(in oklab, var(--secondary) 45%, transparent), 0 8px 24px -8px color-mix(in oklab, var(--primary) 30%, transparent)",
                            }
                          : {
                              boxShadow:
                                "0 4px 12px -4px color-mix(in oklab, var(--secondary) 25%, transparent)",
                            }
                      }
                    >
                      {l.photo && (
                        <img
                          src={l.photo}
                          alt={l.name}
                          loading="lazy"
                          decoding="async"
                          width={400}
                          height={500}
                          className={[
                            "h-full w-full object-cover object-top transition-all duration-500",
                            isActive
                              ? "rounded-[1.1rem]"
                              : "rounded-xl grayscale group-hover:grayscale-0",
                          ].join(" ")}
                        />
                      )}
                    </button>
                  );
                });
              })()}
            </div>
          </div>


          {/* Featured quote card — wide & short, frosted editorial */}
          <article
            id="leader-quote-panel"
            role="tabpanel"
            key={`card-${active}`}
            className="relative mx-auto w-full max-w-3xl rounded-3xl border border-white/40 bg-white/70 pt-3 pb-5 px-5 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-500 sm:pt-4 sm:pb-6 sm:px-6 lg:max-w-[1120px] lg:pt-7 lg:pb-10 lg:px-10"
            style={{
              boxShadow:
                "0 24px 60px -28px color-mix(in oklab, var(--secondary) 35%, transparent), 0 1px 0 rgba(255,255,255,0.6) inset",
            }}
          >
            <svg
              aria-hidden
              viewBox="0 0 32 32"
              className="mb-3 h-6 w-6 text-primary/70"
              fill="currentColor"
            >
              <path d="M9 8c-3.3 0-6 2.7-6 6v10h10V14H7c0-2.2 1.8-4 4-4V8H9zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-2.2 1.8-4 4-4V8h-2z" />
            </svg>
            <blockquote className="line-clamp-5 mx-auto max-w-[780px] text-[14.5px] font-medium leading-[1.65] text-foreground/90 sm:text-[15.5px] sm:leading-[1.7]">
              {leader.quote.map((seg, idx) =>
                typeof seg === "string" ? (
                  <span key={idx}>{seg}</span>
                ) : (
                  <span key={idx} className="text-primary">
                    {seg.text}
                  </span>
                ),
              )}
            </blockquote>

            <div className="mt-5 flex items-center justify-between gap-4 border-t border-border/40 pt-4">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-[14.5px] font-semibold text-foreground">
                    {leader.name}
                  </p>
                  {leader.linkedin && (
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                      className="inline-flex shrink-0 transition-transform hover:scale-110"
                    >
                      <img
                        src={linkedinLogo.url}
                        alt=""
                        width={16}
                        height={16}
                        loading="lazy"
                        decoding="async"
                        className="h-4 w-4"
                      />
                    </a>
                  )}
                </div>
                <p className="mt-0.5 truncate text-[12.5px] text-muted-foreground">
                  {leader.role}
                  {leader.company !== "—" && (
                    <>
                      {" · "}
                      <span className="text-foreground/70">{leader.company}</span>
                    </>
                  )}
                </p>
              </div>

              <a
                href="#industry-leaders"
                className="group inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-primary transition-colors hover:text-secondary"
              >
                Read Full Perspective
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 6. Regulatory Information ---------------- */

function TrustCredentialsSection() {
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
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const items = [
    { label: "AMFI Registered Since", value: "October 2011" },
    { label: "ARN Number", value: "83676" },
    { label: "Registered Entity", value: "Financial Edge Fintech Pvt. Ltd." },
    { label: "Registered Trademarks", value: "FinEdge & Dreams into Action" },
  ];

  const stats = [
    { label: "Single Office" },
    { label: "50 Employees", highlight: "50" },
    { label: "100% Digital", highlight: "100%" },
    { label: "Bootstrapped" },
  ];

  return (
    <section
      ref={sectionRef}
      id="trust-credentials"
      aria-labelledby="trust-credentials-heading"
      className="bg-background pt-2 sm:pt-3 lg:pt-4 pb-8 sm:pb-10 lg:pb-12"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <div
          className={`text-center transition-all duration-700 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h2
            id="trust-credentials-heading"
            className={`font-display text-xl font-semibold leading-tight tracking-tight text-foreground sm:text-2xl md:text-3xl lg:text-[38px] transition-all duration-700 ease-out ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: inView ? "100ms" : "0ms" }}
          >
            Regulatory Information
          </h2>
          <p
            className={`mx-auto mt-5 max-w-4xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg transition-all duration-700 ease-out ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: inView ? "200ms" : "0ms" }}
          >
            We are an AMFI-registered Mutual Fund &amp; SIF distributor operating under Financial Edge Fintech Private Ltd.
            <br className="hidden md:block" />
            Mutual Fund registration valid until 21 Oct 2029; SIF registration valid until 25 Aug 2028.
          </p>
        </div>

        <dl className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ label, value }, idx) => (
            <div
              key={label}
              className={`rounded-xl border border-border bg-card px-5 py-4 transition-all duration-700 ease-out ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: inView ? `${300 + idx * 120}ms` : "0ms" }}
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {label}
              </dt>
              <dd className="mt-1.5 font-display text-base font-semibold leading-snug text-foreground sm:text-[17px]">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <div
          className={`mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-3 px-6 py-5 text-center transition-all duration-700 ease-out sm:gap-x-5 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: inView ? "800ms" : "0ms" }}
        >
          {stats.map((s, i) => (
            <div key={s.label} className="flex items-center gap-x-3 sm:gap-x-5">
              <span className="font-display text-base font-medium tracking-tight text-foreground sm:text-lg">
                {s.highlight ? (
                  <>
                    <span className="text-primary font-semibold">{s.highlight}</span>
                    {s.label.replace(s.highlight, "")}
                  </>
                ) : (
                  s.label
                )}
              </span>
              {i < stats.length - 1 && (
                <span aria-hidden="true" className="h-5 w-px bg-foreground/50" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}











