import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  BrainCircuit,
  Cpu,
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
  { word: "AI", color: "var(--pop-mint)" },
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
    { label: "Products", top: "6%", left: "4%", rotate: "-6deg" },
    { label: "Returns", top: "22%", left: "38%", rotate: "3deg" },
    { label: "Hot Tips", top: "44%", left: "10%", rotate: "-2deg" },
    { label: "Apps", top: "58%", left: "52%", rotate: "5deg" },
    { label: "Comparisons", top: "74%", left: "18%", rotate: "-4deg" },
    { label: "Market Noise", top: "86%", left: "44%", rotate: "2deg" },
  ];

  const clarity = [
    "Clarity",
    "Structure",
    "Discipline",
    "Guidance",
    "Continuity",
    "Goal Alignment",
  ];

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-5xl">
            Investing is easy. <span className="text-muted-foreground">Staying invested is hard.</span>
          </h2>
          <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Today, investors have more products, platforms, opinions, and data than ever before.
            But wealth is rarely created by access alone. It is created by staying aligned to a
            plan through market cycles, emotions, comparisons, and uncertainty.
          </p>
        </div>

        <div className="relative mt-16 grid gap-10 lg:mt-20 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6">
          {/* LEFT — noise */}
          <div className="relative h-[420px] overflow-hidden rounded-3xl border border-border/70 bg-[radial-gradient(circle_at_30%_30%,#F4F1FA_0%,#FAFBFC_70%)] sm:h-[460px]">
            <span className="absolute left-6 top-5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              What surrounds the investor
            </span>
            {noise.map((n) => (
              <span
                key={n.label}
                className="absolute inline-flex items-center rounded-full border border-border/70 bg-white/85 px-4 py-2 text-sm text-foreground/80 shadow-[0_8px_24px_-16px_rgba(80,70,140,0.25)] backdrop-blur"
                style={{ top: n.top, left: n.left, transform: `rotate(${n.rotate})` }}
              >
                {n.label}
              </span>
            ))}
            {/* faint scattered dots */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.5]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(150,140,190,0.18) 1px, transparent 1.5px)",
                backgroundSize: "22px 22px",
              }}
            />
          </div>

          {/* TRANSITION arrow */}
          <div className="hidden lg:flex lg:flex-col lg:items-center lg:justify-center lg:px-2">
            <div
              className="h-px w-24"
              style={{
                background:
                  "linear-gradient(90deg, rgba(180,170,210,0.0), rgba(150,180,210,0.6), rgba(140,200,190,0.8))",
              }}
            />
            <div
              className="my-3 flex h-10 w-10 items-center justify-center rounded-full text-foreground/80"
              style={{
                background:
                  "linear-gradient(135deg, #E6EEF8 0%, #DDF1EA 100%)",
              }}
            >
              <ArrowRight size={16} />
            </div>
            <div
              className="h-px w-24"
              style={{
                background:
                  "linear-gradient(90deg, rgba(180,170,210,0.0), rgba(150,180,210,0.6), rgba(140,200,190,0.8))",
              }}
            />
          </div>

          {/* RIGHT — clarity */}
          <div className="relative h-[420px] overflow-hidden rounded-3xl border border-border/70 bg-[linear-gradient(180deg,#F2F8F6_0%,#FAFBFC_100%)] sm:h-[460px]">
            <span className="absolute left-6 top-5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              What investors actually need
            </span>
            <ul className="absolute inset-x-6 bottom-6 top-16 flex flex-col justify-center gap-3">
              {clarity.map((c, i) => (
                <li
                  key={c}
                  className="flex items-center gap-3 rounded-xl border border-border/70 bg-white px-4 py-3 text-sm font-medium text-foreground shadow-[0_4px_14px_-10px_rgba(60,90,120,0.25)]"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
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
    </section>
  );
}

/* ---------------- 3. Operating model (centerpiece) ---------------- */

function OperatingModel() {
  const layers = [
    {
      Icon: Users,
      tag: "Layer 01",
      title: "Human Expertise",
      desc: "Seasoned advisors who own the relationship, the goals, and the behavioral discipline. The human is never optional in your financial journey.",
      points: ["Goal-based planning", "Behavioral coaching", "Personalised guidance"],
    },
    {
      Icon: BrainCircuit,
      tag: "Layer 02",
      title: "AI Intelligence",
      desc: "Applied AI that supports advisors with portfolio analytics, risk diagnostics, and personalisation at scale — so every recommendation is sharper.",
      points: ["Portfolio analytics", "Risk diagnostics", "Personalisation at scale"],
    },
    {
      Icon: Cpu,
      tag: "Layer 03",
      title: "Technology Infrastructure",
      desc: "A modern investing infrastructure — including DiA, our proprietary co-browsing platform — that lets advisor and investor work together in real time.",
      points: ["DiA co-browsing platform", "Secure transactions", "Always-on access"],
    },
  ];

  return (
    <section className="border-b border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-32">
        <SectionLead
          eyebrow="The FinEdge operating model"
          title="Three interlocking layers, built around the investor."
          intro="Each layer reinforces the others. Human expertise sets the direction, AI intelligence sharpens the decisions, and the technology infrastructure makes the entire system available to you, every day."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {layers.map(({ Icon, tag, title, desc, points }) => (
            <article
              key={title}
              className="group relative flex flex-col rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-border-strong"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Icon size={20} />
                </span>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {tag}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-foreground/90">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-border-strong bg-background px-5 py-2.5 text-sm text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
            Orchestrated around <span className="font-semibold text-foreground">you</span>, the investor
          </div>
        </div>
      </div>
    </section>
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
