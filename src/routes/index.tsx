import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Target,
  Users,
  Brain,
  MessageSquare,
  BarChart3,
  Handshake,
  Heart,
  ShieldCheck,
  ChevronsDown,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GlobalVar } from "@/components/global-var";
import { globalVariablesQueryOptions, useGlobalText } from "@/lib/global-variables";
import type { PublicGlobalVariable } from "@/lib/global-variables";
import etbfsiLogo from "@/assets/awards/etbfsi.png.asset.json";
import franklinLogo from "@/assets/awards/franklin.png.asset.json";
import iimcLogo from "@/assets/awards/iimc.png.asset.json";
import cnbcLogo from "@/assets/awards/cnbc.png.asset.json";

import etedgeLogo from "@/assets/awards/etedge.png.asset.json";
import coreAiBrainIcon from "@/assets/core-ai-brain.png.asset.json";
import aiAnalyticsIcon from "@/assets/ai-analytics.png";
import aiRelationshipIcon from "@/assets/ai-relationship.png";
import aiConversationIcon from "@/assets/conversation-behaviour-v2.png.asset.json";


const SIGNUP_URL = "/signup";
const CONTACT_URL = "https://www.finedge.in/contact-us";

const META_TITLE =
  "FinEdge — A modern intelligent investing ecosystem";
const META_DESCRIPTION =
  "FinEdge is a human-led, AI-enabled, technology-powered investing ecosystem built for long-term wealth creation. Combining expert advisors, AI intelligence, and our proprietary DiA platform.";

export const Route = createFileRoute("/")({
  component: HomePage,
  // Prefetch global variables so the first paint can render with fresh values.
  // Also expose them to head() so JSON-LD (rating/contact/sameAs) reflects DB.
  // Fails gracefully — if the fetch errors the page still renders with fallbacks.
  loader: async ({ context }) => {
    let vars: PublicGlobalVariable[] = [];
    try {
      vars = (await context.queryClient.ensureQueryData(
        globalVariablesQueryOptions,
      )) as PublicGlobalVariable[];
    } catch {
      // ignore — page renders fallbacks
    }
    const get = (k: string, fb: string) => {
      const v = vars.find((x) => x.key === k);
      return v?.value && v.value !== "" ? v.value : fb;
    };
    return {
      gv: {
        contactEmail: get("contact_email", "info@finedge.in"),
        contactPhone: get("contact_phone", "+91-124-6619500"),
        address: get(
          "office_address",
          "Plot no. 14, 3rd Floor, Sector – 44, Gurugram, Haryana 122003, India",
        ),
        linkedin: get("linkedin_url", "https://www.linkedin.com/company/finedge-official/"),
        youtube: get("youtube_url", "https://www.youtube.com/channel/UCMckWMenhy2YDvaT3r8Le9A"),
        instagram: get("instagram_url", "https://www.instagram.com/finedge_official/"),
        facebook: get("facebook_url", "https://www.facebook.com/FinEdgeOfficial/"),
        twitter: get("twitter_url", "https://twitter.com/FinEdgeOfficial"),
        googleRating: get("google_rating", "4.7"),
        googleReviewsTotal: get("google_reviews_total", "2000"),
      },
    };
  },
  head: ({ loaderData }) => {
    const gv = loaderData?.gv ?? {
      contactEmail: "info@finedge.in",
      contactPhone: "+91-124-6619500",
      address: "Plot no. 14, 3rd Floor, Sector – 44, Gurugram, Haryana 122003, India",
      linkedin: "https://www.linkedin.com/company/finedge-official/",
      youtube: "https://www.youtube.com/channel/UCMckWMenhy2YDvaT3r8Le9A",
      instagram: "https://www.instagram.com/finedge_official/",
      facebook: "https://www.facebook.com/FinEdgeOfficial/",
      twitter: "https://twitter.com/FinEdgeOfficial",
      googleRating: "4.7",
      googleReviewsTotal: "2000",
    };
    return {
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
          "@type": "FinancialService",
          "@id": "https://www.finedge.in/#organization",
          name: "FinEdge",
          legalName: "Financial Edge Fintech Pvt. Ltd.",
          url: "https://www.finedge.in/",
          logo: "https://www.finedge.in/webapp_assets/images/logo.png",
          image: "https://www.finedge.in/webapp_assets/images/logo.png",
          description:
            "Human Expertise + AI Intelligence + Technology Infrastructure for goal-based, long-term investing.",
          foundingDate: "2011",
          email: gv.contactEmail,
          telephone: gv.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Plot no. 14, 3rd Floor, Sector – 44",
            addressLocality: "Gurugram",
            addressRegion: "Haryana",
            postalCode: "122003",
            addressCountry: "IN",
          },
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: gv.contactPhone,
              email: gv.contactEmail,
              contactType: "customer service",
              areaServed: "IN",
              availableLanguage: ["en", "hi"],
            },
          ],
          founder: [
            { "@type": "Person", name: "Harsh Gahlaut", jobTitle: "CEO" },
            { "@type": "Person", name: "Mayank Bhatnagar", jobTitle: "COO" },
          ],
          identifier: {
            "@type": "PropertyValue",
            propertyID: "AMFI ARN",
            value: "83676",
          },
          areaServed: "IN",
          sameAs: [gv.linkedin, gv.youtube, gv.instagram, gv.facebook, gv.twitter],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "FinEdge Services",
            itemListElement: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Goal Based Investing" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Investment Planning" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Retirement Planning" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Portfolio Review" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Child's Education Planning" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "SIP Investing" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "NRI Investing" } },
            ],
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: gv.googleRating,
            reviewCount: gv.googleReviewsTotal,
            bestRating: "5",
            worstRating: "1",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": "https://www.finedge.in/#website",
          url: "https://www.finedge.in/",
          name: "FinEdge",
          publisher: { "@id": "https://www.finedge.in/#organization" },
        }),
      },
    ],
    };
  },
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
          <span aria-hidden="true">
            Investing powered by <RotatingWords />
          </span>
          <span className="sr-only">
            Investing powered by human expertise, technology and artificial intelligence
          </span>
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
            { varKey: "aum_total",            fallback: { n: 1600,  suffix: " Cr+" }, l: "Assets Under Management" },
            { varKey: "clients_total",        fallback: { n: 21000, suffix: "+" },    l: "Clients Investing With Purpose" },
            { varKey: "cities_total",         fallback: { n: 1800,  suffix: "+" },    l: "Cities with Our Clients" },
            { varKey: "google_reviews_total", fallback: { n: 2000,  suffix: "+" },    l: "Google Reviews" },
          ].map((s) => (
            <div key={s.l} className="text-left">
              <dt className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                <GlobalVar
                  varKey={s.varKey}
                  fallback={<AnimatedCounter to={s.fallback.n} suffix={s.fallback.suffix} />}
                >
                  {(formatted, raw) => {
                    const n = raw == null ? null : Number(raw);
                    if (raw == null || n == null || Number.isNaN(n)) {
                      return <AnimatedCounter to={s.fallback.n} suffix={s.fallback.suffix} />;
                    }
                    const suffix = formatted.startsWith(raw)
                      ? formatted.slice(raw.length)
                      : s.fallback.suffix;
                    return <AnimatedCounter to={n} suffix={suffix} />;
                  }}
                </GlobalVar>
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
import mintLogo from "@/assets/press/mint.png.asset.json";
import financialExpress from "@/assets/press/financial-express.png.asset.json";
import etLogo from "@/assets/press/et.png.asset.json";
import businessToday from "@/assets/press/business-today.png.asset.json";

const FEATURED_IN = [
  { name: "Khaleej Times", src: khaleejTimes.url },
  { name: "Business Standard", src: businessStandard.url, scale: 1.05 },
  { name: "CNBC TV18", src: cnbcTv18.url },
  { name: "Moneycontrol", src: moneycontrol.url, scale: 1.05 },
  { name: "BW Businessworld", src: bwBusinessworld.url, scale: 1.05 },
  { name: "News18", src: news18.url },
  { name: "Mint", src: mintLogo.url },
  { name: "Financial Express", src: financialExpress.url },
  { name: "The Economic Times", src: etLogo.url, scale: 0.9 },
  { name: "Business Today", src: businessToday.url, scale: 0.9 },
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
          <h2 className="text-balance text-center font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[2rem]">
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
                  alt={`${logo.name} logo`}
                  className="h-24 sm:h-28 lg:h-32 w-auto max-w-[320px] sm:max-w-[400px] lg:max-w-[480px] object-contain opacity-90 transition-opacity duration-300 hover:opacity-100"
                  style={logo.scale ? { transform: `scale(${logo.scale})` } : undefined}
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
      iconAlt: "Analytics and predictive intelligence supporting portfolio insights and investment decisions",
    },
    {
      key: "relationship",
      number: "02",
      color: "#2BB6A6",
      title: "Relationship Intelligence",
      desc: "Deeper context and intelligent prioritisation, enabling more personalised guidance and consistent support.",
      Icon: Handshake,
      iconSrc: aiRelationshipIcon,
      iconAlt: "Relationship intelligence enabling personalized investment guidance and communication",
    },
    {
      key: "conversation",
      number: "03",
      color: "#6D58A8",
      title: "Conversation & Behaviour AI",
      desc: "Learns from interactions and behavioural patterns to help identify concerns early, improve communication, and strengthen long-term investing discipline.",
      Icon: MessageSquare,
      iconSrc: aiConversationIcon.url,
      iconAlt: "Conversation and behaviour AI supporting investor engagement and long-term discipline",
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
            className="bionic-eco-fade text-balance font-display text-2xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#0B1220] sm:text-3xl lg:text-[2rem]"
            style={{ animationDelay: "80ms" }}
          >
            How Our Bionic Model Helps You Create a{" "}
            <span className="text-[#2f6b56]">Better Portfolio</span>
          </h2>
          <p
            className="bionic-eco-fade mx-auto mt-5 max-w-2xl text-pretty text-[0.98rem] font-light leading-relaxed text-muted-foreground lg:text-[1.02rem]"
            style={{ animationDelay: "220ms" }}
          >
            FinEdge combines investment managers, intelligent technology, and AI to deliver better context, deeper insights, and more consistent portfolio guidance.
          </p>
          <style>{`
            @keyframes trustStripEnter {
              0% { opacity: 0; transform: translateY(20px) scale(0.92); filter: blur(4px); }
              60% { opacity: 1; transform: translateY(-3px) scale(1.02); filter: blur(0); }
              100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
            }
            @keyframes trustIconFloat {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-3px); }
            }
            @keyframes trustIconPulseRing {
              0% { transform: scale(1); opacity: 0.55; }
              80% { transform: scale(1.6); opacity: 0; }
              100% { transform: scale(1.6); opacity: 0; }
            }
            @keyframes trustSheen {
              0% { transform: translateX(-120%) skewX(-18deg); }
              100% { transform: translateX(260%) skewX(-18deg); }
            }
            .trust-strip-item {
              opacity: 0;
              animation: trustStripEnter 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }
            .trust-strip-icon-wrap { position: relative; }
            .trust-strip-icon-wrap::before {
              content: "";
              position: absolute;
              inset: 0;
              border-radius: 9999px;
              border: 1.5px solid rgba(47, 107, 86, 0.45);
              opacity: 0;
              pointer-events: none;
            }
            .trust-strip-item:hover .trust-strip-icon-wrap::before {
              animation: trustIconPulseRing 1.1s cubic-bezier(0.22,1,0.36,1) forwards;
            }
            .trust-strip-icon { animation: trustIconFloat 4.2s ease-in-out infinite; }
            .trust-strip-item:nth-child(2) .trust-strip-icon { animation-delay: 0.5s; }
            .trust-strip-item:nth-child(3) .trust-strip-icon { animation-delay: 1s; }
            .trust-strip-item:nth-child(4) .trust-strip-icon { animation-delay: 1.5s; }
            .trust-strip-item:hover .trust-strip-icon { transform: scale(1.08) rotate(-4deg); transition: transform 500ms cubic-bezier(0.22,1,0.36,1); }
            .trust-strip-sheen {
              position: absolute;
              top: 0; bottom: 0; left: 0;
              width: 40%;
              background: linear-gradient(90deg, transparent, rgba(47,107,86,0.10), transparent);
              transform: translateX(-120%) skewX(-18deg);
              pointer-events: none;
            }
            .trust-strip-item:hover .trust-strip-sheen {
              animation: trustSheen 0.9s cubic-bezier(0.22,1,0.36,1) forwards;
            }
            @media (prefers-reduced-motion: reduce) {
              .trust-strip-item { animation: none; opacity: 1; }
              .trust-strip-icon { animation: none; }
              .trust-strip-item:hover .trust-strip-sheen,
              .trust-strip-item:hover .trust-strip-icon-wrap::before { animation: none; }
            }
          `}</style>
          <div
            className="bionic-eco-fade mt-8 flex flex-wrap items-stretch justify-center gap-3 px-2 sm:gap-4 md:flex-nowrap"
            style={{ animationDelay: "340ms" }}
          >
            {[
              { label: "Your Interest", label2: "First", Icon: Heart, alt: "Client-first investing approach focused on investor goals and long-term wealth creation" },
              { label: "Zero Sales", label2: "Targets", Icon: Target, alt: "Conflict-free investment guidance without sales targets or product-driven incentives" },
              { label: "Conflict", label2: "Free", Icon: ShieldCheck, alt: "Transparent investment process designed to align with investor interests" },
              { label: "Collaborative Digital", label2: "Environment", Icon: Users, alt: "Collaborative digital investing environment connecting investors and investment managers" },
            ].map((item, i) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.label}
                  aria-label={item.alt}
                  className="trust-strip-item group relative overflow-hidden flex flex-1 items-center gap-3 rounded-2xl border border-[#E5EAE7] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-500 hover:-translate-y-1 hover:border-[#2f6b56]/30 hover:shadow-[0_14px_34px_-14px_rgba(47,107,86,0.30)] sm:min-w-[210px]"
                  style={{ animationDelay: `${180 + i * 140}ms` }}
                >
                  <span aria-hidden="true" className="trust-strip-sheen" />
                  <div className="trust-strip-icon-wrap grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#EAF4EE] text-[#2f6b56] transition-colors duration-500 group-hover:bg-[#2f6b56] group-hover:text-white">
                    <Icon className="trust-strip-icon h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 leading-tight">
                    <h3 className="font-display text-[15px] font-semibold tracking-tight text-[#0B1220] sm:text-base">
                      <span className="block">{item.label}</span>
                      <span className="block">{item.label2}</span>
                    </h3>
                  </div>
                </div>
              );
            })}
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

            {/* Our Proprietary Platforms — the Hub */}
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
                  <p className="mt-1.5 text-[0.92rem] font-semibold uppercase tracking-[0.14em] text-[#0b1e18]">
                    Our Proprietary Platforms
                  </p>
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
                  Connecting your goals, portfolio, and conversations so every decision has better context.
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
                <p className="mt-1.5 text-[0.85rem] font-semibold uppercase tracking-[0.14em] text-[#0b1e18]">
                  Our Proprietary Platforms
                </p>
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
                Connecting your goals, portfolio, and conversations so every decision has better context.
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
            <img src={coreAiBrainIcon.url} alt="AI operating brain powering FinEdge's bionic investing model and decision support" className="h-7 w-7 object-contain" />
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
    iconAlt?: string;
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
            alt={n.iconAlt ?? ""}
            className={compact ? "h-6 w-6 object-contain" : "h-7 w-7 object-contain"}
            style={{ filter: `drop-shadow(0 1px 0 rgba(255,255,255,0.6))` }}
          />
        ) : (
          <n.Icon className={compact ? "h-4 w-4" : "h-[18px] w-[18px]"} aria-hidden="true" />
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
      <p className="mt-3 font-display text-[1.15rem] font-semibold leading-tight tracking-tight text-[#0B1220]">
        {title}
      </p>
      {desc ? (
        <p className="mt-2 text-[0.9rem] leading-relaxed text-muted-foreground">
          {desc}
        </p>
      ) : null}
    </div>
  );
}


const RECOGNITIONS = [
  {
    name: "ETBFSI FinNext Awards 2025",
    logo: etbfsiLogo.url,
    alt: "ETBFSI FinNext Awards 2025 recognizing Dreams into Action (DiA) as a leading innovation in wealth planning",
    description: "Honoured DiA as the Most Innovative Wealth Planning Tool.",
    link: "https://www.finedge.in/blog/financial-planning/wealth-planning-platform-dia-et-bfsi-award",
  },
  {
    name: "Franklin Templeton",
    logo: franklinLogo.url,
    alt: "Franklin Templeton recognition for FinEdge's innovation in investment platform and investor experience",
    description: "Advisor of the Year (2018) Most Innovative Investing Platform (2024)",
    link: "https://www.linkedin.com/posts/wealthtech-innovation-investing-ugcPost-7272167314202996736-XFSl/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADxHlxUBCduP-n8mSMmzk5o0M5AGfyCUOYM",
  },
  {
    name: "CNBCTV - 2018",
    logo: cnbcLogo.url,
    alt: "CNBC TV18 recognition of FinEdge for excellence and innovation in wealth management and investing solutions",
    description: "Received the Jury Award for Financial Advisory.",
  },
  {
    name: "IIM Calcutta - 2019",
    logo: iimcLogo.url,
    alt: "IIM Calcutta case study featuring FinEdge's bionic investing model and client-centric investment approach",
    description: "Our bionic investing model was featured as a case study in their curriculum.",
    link: "https://www.iimcal.ac.in/iimc-case-research-centre-launches-%E2%80%9Cfinedge-bionic-advisory-for-digital-india%E2%80%9D-case-study",
  },
  {
    name: "ET Edge - Bharat's Best to a Billion 2026",
    logo: etedgeLogo.url,
    alt: "ET Edge Bharat's Best to a Billion recognition awarded to FinEdge as a high-growth Indian brand",
    description: "Recognised by ET Edge as a high growth brand.",
    link: "https://www.finedge.in/blog/mutual-funds/et-bharats-best-to-a-billion-finedge-recognition",
  },
];

function RecognitionsMarquee() {
  const items = [...RECOGNITIONS, ...RECOGNITIONS];
  return (
    <div id="recognitions" className="relative z-10 mt-6 scroll-mt-24 lg:mt-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-balance text-center font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[2rem]">
            Awards Won by Our Bionic Investment Platform
          </h2>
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
            {items.map((item, i) => {
              const cardBody = (
                <>
                  <div className="flex h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 sm:p-2">
                    <img src={item.logo} alt={item.alt} className="max-h-full max-w-full object-contain rounded-lg" />
                  </div>
                  <div className="flex min-w-0 flex-col justify-center">
                    <div className="text-sm sm:text-base font-semibold text-[#0B1220] leading-tight whitespace-normal">
                      {item.name}
                    </div>
                    <p className="mt-1 text-xs sm:text-[13px] leading-snug text-[#0B1220]/70 break-words line-clamp-2 overflow-hidden">
                      {item.description}
                    </p>
                  </div>
                </>
              );
              const cardClasses = "group flex items-center gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border border-[rgba(20,30,60,0.08)] bg-white px-4 sm:px-5 py-3 sm:py-3.5 w-[300px] sm:w-[340px] lg:w-[380px] shrink-0 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_8px_24px_-6px_rgba(20,30,60,0.12)] hover:border-[rgba(20,30,60,0.18)] cursor-pointer";
              return item.link ? (
                <a
                  key={`${item.name}-${i}`}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${cardClasses} no-underline`}
                >
                  {cardBody}
                </a>
              ) : (
                <div
                  key={`${item.name}-${i}`}
                  className={cardClasses}
                >
                  {cardBody}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}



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
            <p className="text-balance font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Every good investment journey starts with a conversation.
            </p>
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




/* ---------------- Google Reviews ---------------- */

import manmohanPhoto from "@/assets/reviews/manmohan.png.asset.json";
import dilnawazKhanPhoto from "@/assets/reviews/dilnawaz-khan.png.asset.json";
import anilRainaPhoto from "@/assets/reviews/anil-raina.png.asset.json";
import premindaPhoto from "@/assets/reviews/preminda.png.asset.json";
import biswajeetPhoto from "@/assets/reviews/biswajeet.png.asset.json";
import rahulRanjanPhoto from "@/assets/reviews/rahul-ranjan.png.asset.json";
import balkrishnaPhoto from "@/assets/reviews/balkrishna.png.asset.json";

type GoogleReview = {
  name: string;
  initials: string;
  body: string;
  accent: string; // avatar background tint
  photo: string;
  link: string;
};

const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Man Mohan Pareta",
    initials: "MP",
    body:
      "FinEdge is an outstanding wealth management and investing platform. Their team of experts provide thoughtful, personalised advice tailored to individual needs. I have been associated with FinEdge for approximately 10 years and have consistently experienced exceptional service",
    accent: "oklch(0.92 0.08 165)",
    photo: manmohanPhoto.url,
    link: "https://www.google.com/maps/contrib/106414150286345121398/place/ChIJi1f7jB4DDTkR_nmNh_1v99k",
  },
  {
    name: "Dilnawaz Khan",
    initials: "DK",
    body:
      "I've been a client of FinEdge for the past 7 years, and I've consistently received professional service from every advisor I've worked with. Currently, I'm being advised by Archana Lamba. She is super proactive, knowledgeable, and always available",
    accent: "oklch(0.88 0.07 290)",
    photo: dilnawazKhanPhoto.url,
    link: "https://www.google.com/maps/contrib/118335475186587955618/place/ChIJi1f7jB4DDTkR_nmNh_1v99k",
  },
  {
    name: "Anil Raina",
    initials: "AR",
    body:
      "I \"TRUST\" FinEdge for their recommendations and advise on investments, which is the main reason for being associated with this company. The team is professional, know their job and are always ready to respond to any of your queries. Thanks Vishakha and FinEdge for all your guidance",
    accent: "oklch(0.90 0.09 85)",
    photo: anilRainaPhoto.url,
    link: "https://www.google.com/maps/contrib/108922694186954020098/place/ChIJi1f7jB4DDTkR_nmNh_1v99k",
  },
  {
    name: "Preminda Langer",
    initials: "PL",
    body:
      "For a pensioner, it is so important that our funds are preserved and nurtured so we can continue to live the life we planned and worked so hard for. FinEdge not only wisely advised us how to increase our nest-egg a few years before we retired but has continued to advise us",
    accent: "oklch(0.90 0.08 220)",
    photo: premindaPhoto.url,
    link: "https://www.google.com/maps/contrib/111027469131196452301/place/ChIJi1f7jB4DDTkR_nmNh_1v99k",
  },
  {
    name: "Biswajeet Mohanty",
    initials: "BM",
    body:
      "Excellent financial guidance and service! I've had a truly positive experience working with my financial advisor and FinEdge. She has managed my mutual funds and SIPs with great precision and care, always keeping my financial goals in focus",
    accent: "oklch(0.90 0.08 160)",
    photo: biswajeetPhoto.url,
    link: "https://www.google.com/maps/contrib/112551819119091595871/place/ChIJi1f7jB4DDTkR_nmNh_1v99k",
  },
  {
    name: "Rahul Kumar Ranjan",
    initials: "RR",
    body:
      "I started my investment with FinEdge around 7 years ago, with very limited or in fact no knowledge in investment. However, with the guidance, support and knowledge from the experts at FinEdge has helped me a lot in investing. They have been very professional and polite",
    accent: "oklch(0.90 0.08 40)",
    photo: rahulRanjanPhoto.url,
    link: "https://www.google.com/maps/contrib/113228803554942547052/place/ChIJi1f7jB4DDTkR_nmNh_1v99k",
  },
  {
    name: "BalKrishna Kulkarni",
    initials: "BK",
    body:
      "I am investing with FinEdge for last 10 years or so. FinEdge has helped me achieve my financial targets and grow my wealth even during difficult times when the markets faced unprecedented recession. My current advisor Ms. Deepika is very responsive, knowledgeable and target oriented",
    accent: "oklch(0.90 0.08 260)",
    photo: balkrishnaPhoto.url,
    link: "https://www.google.com/maps/contrib/100089444258201140762/place/ChIJi1f7jB4DDTkR_nmNh_1v99k",
  },
];


function GoogleReviewsSection() {
  const ratingValue = useGlobalText("google_rating", "4.7");
  const reviewCountRaw = useGlobalText("google_reviews_total", "2000");
  // strip non-digits so we have a clean number for schema/meta
  const reviewCount = reviewCountRaw.replace(/[^0-9]/g, "") || "2000";
  const reviewCountDisplay = Number(reviewCount).toLocaleString("en-IN");
  const jsonLd = {
    "@context": "https://schema.org",
    "@id": "https://www.finedge.in/#organization",
    "@type": "FinancialService",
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
          <h2 className="text-balance font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[2rem]">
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
            <span itemProp="reviewCount">{reviewCountDisplay}</span>+ investors rate{" "}
            <span className="font-semibold text-foreground">
              FinEdge <span itemProp="ratingValue">{ratingValue}</span>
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
        <a
          href={review.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-primary transition-colors hover:text-foreground"
        >
          Read more <span aria-hidden>→</span>
        </a>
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
  photoAlt?: string;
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
    photoAlt: "Radhika Gupta, MD and CEO of Edelweiss Mutual Fund, sharing her perspective on FinEdge's client-first investing approach and commitment to investor outcomes",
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
    photoAlt: "Kalpen Parekh, MD and CEO of DSP Mutual Fund, recognizing FinEdge's human-centric investing model built around investor goals, aspirations, and long-term wealth creation",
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
    photoAlt: "Avinash Satwalekar, President of Franklin Templeton India, discussing FinEdge's bionic Dreams into Action (DiA) platform and technology-enabled investing model",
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
    photoAlt: "Nilesh Shah, President and Managing Director of Kotak Mutual Fund, highlighting FinEdge's Dreams into Action platform and personalized investment experience",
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
    photoAlt: "Saurabh Nanavati, Chief Executive Officer of Invesco Mutual Fund, recognizing FinEdge's client-centric approach and commitment to delivering superior investor experiences",
    quote: [
      "FinEdge's relentless commitment to excellence, their proprietary 'Dreams into Action' investing platform and outstanding client centric approach is helping them to deliver superior investment experience to clients and helping them achieve their financial goals.",
    ],
  },
];


function IndustryLeadersSection() {
  const [active, setActive] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const [paused, setPaused] = useState(false);
  const leader = INDUSTRY_LEADERS[active];

  useEffect(() => {
    if (!userInteracted || paused) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % INDUSTRY_LEADERS.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused, userInteracted]);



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
            className="text-balance font-semibold leading-tight text-foreground text-2xl sm:text-3xl lg:text-[2rem]"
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
                      onClick={() => { setUserInteracted(true); setActive(sourceIndex); }}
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
                          alt={l.photoAlt ?? l.name}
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


          {/* Active leader identity — directly under portrait */}
          <div
            key={`identity-${active}`}
            className="flex flex-col items-center text-center animate-in fade-in duration-500"
          >
            <div className="flex items-center gap-1.5">
              <p className="text-[15px] font-semibold text-foreground sm:text-base">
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
                    alt="LinkedIn logo"
                    width={16}
                    height={16}
                    loading="lazy"
                    decoding="async"
                    className="h-4 w-4"
                  />
                </a>
              )}
            </div>
            <p className="mt-0.5 text-[12.5px] text-muted-foreground sm:text-[13px]">
              {leader.role}
              {leader.company !== "—" && (
                <>
                  {" · "}
                  <span className="text-foreground/70">{leader.company}</span>
                </>
              )}
            </p>
          </div>

          {/* Featured quote card — wide & short, frosted editorial */}
          <article
            id="leader-quote-panel"
            role="tabpanel"
            key={`card-${active}`}
            className="relative mx-auto w-full max-w-3xl rounded-3xl border border-white/40 bg-white/70 px-5 py-4 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-500 sm:px-6 sm:py-5 lg:max-w-[1120px] lg:px-10 lg:py-6"
            style={{
              boxShadow:
                "0 24px 60px -28px color-mix(in oklab, var(--secondary) 35%, transparent), 0 1px 0 rgba(255,255,255,0.6) inset",
            }}
          >
            <svg
              aria-hidden
              viewBox="0 0 32 32"
              className="mb-2 h-5 w-5 text-primary/70"
              fill="currentColor"
            >
              <path d="M9 8c-3.3 0-6 2.7-6 6v10h10V14H7c0-2.2 1.8-4 4-4V8H9zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-2.2 1.8-4 4-4V8h-2z" />
            </svg>
            <blockquote className="line-clamp-5 mx-auto max-w-[780px] text-[14.5px] font-medium leading-[1.6] text-foreground/90 sm:text-[15.5px] sm:leading-[1.65]">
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

            <div className="mt-3 flex justify-end">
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
            className={`font-display text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-[2rem] transition-all duration-700 ease-out ${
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











