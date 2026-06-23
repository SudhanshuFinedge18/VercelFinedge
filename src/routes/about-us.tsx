import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useGlobalText } from "@/lib/global-variables";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import beliefPeople from "@/assets/belief-people.png.asset.json";
import beliefProcess from "@/assets/belief-process.png.asset.json";
import beliefBehaviour from "@/assets/belief-behaviour.png.asset.json";
import beliefTechnology from "@/assets/belief-technology.png.asset.json";
import meansPeople from "@/assets/means-people.png.asset.json";
import meansGrowth from "@/assets/means-growth.png.asset.json";
import meansSystems from "@/assets/means-systems.png.asset.json";
import meansCoins from "@/assets/means-coins.png.asset.json";
import meansBg from "@/assets/about-means-bg.png.asset.json";
import dataWaveBg from "@/assets/data-wave-bg.png.asset.json";
import fold6Bg from "@/assets/about-us-fold6-bg.png.asset.json";
import harshPhoto from "@/assets/harsh-gahlaut.png.asset.json";
import mayankPhoto from "@/assets/mayank-bhatnagar.png.asset.json";

const SIGNUP_URL = "/signup";
const CONTACT_URL = "https://www.finedge.in/contact-us";

export const Route = createFileRoute("/about-us")({
  head: () => ({
    meta: [
      { title: "About Us — FinEdge" },
      { name: "description", content: "About FinEdge — a modern intelligent investing ecosystem combining human expertise, AI intelligence, and technology infrastructure." },
      { property: "og:title", content: "About Us — FinEdge" },
      { property: "og:description", content: "About FinEdge — a modern intelligent investing ecosystem." },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About FinEdge",
          description: "FinEdge is a human-led, AI-enabled, technology-powered investing ecosystem built for long-term wealth creation.",
          url: "https://www.finedge.in/about-us",
          mainEntity: {
            "@type": "Organization",
            name: "FinEdge",
            legalName: "Financial Edge Fintech Pvt. Ltd.",
            url: "https://www.finedge.in/",
            foundingDate: "2011",
            founder: [
              { "@type": "Person", name: "Harsh Gahlaut", jobTitle: "CEO" },
              { "@type": "Person", name: "Mayank Bhatnagar", jobTitle: "COO" },
            ],
          },
        }),
      },
    ],
  }),
  component: AboutPage,
});

/* ------------------------------------------------------------------ */

function AboutPage() {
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
        <HeroSection />
        <WhyBuiltSection />
        <MeansForClientsSection />
        <EcosystemSection />
        <QuietProofSection />
        <ConvictionSection />
        <NoteSection />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ---------------- Reveal helper: scroll-triggered fade-in ---------------- */

function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Comp = Tag as React.ElementType;
  return (
    <Comp
      ref={ref as React.RefObject<HTMLDivElement>}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
      className={[
        "transition-all duration-700 ease-out motion-reduce:transition-none",
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        className,
      ].join(" ")}
    >
      {children}
    </Comp>
  );
}

/* ---------------- 1. Hero / Identity Statement ---------------- */

function HeroSection() {
  return (
    <section className="relative border-b border-border bg-background pb-20 lg:pb-24">
      {/* Layered gradient pattern background — FinEdge green/teal palette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, color-mix(in oklab, oklch(0.92 0.04 165) 28%, transparent), transparent 70%), radial-gradient(60% 50% at 15% 100%, color-mix(in oklab, oklch(0.90 0.05 175) 22%, transparent), transparent 70%), radial-gradient(55% 45% at 85% 90%, color-mix(in oklab, oklch(0.92 0.06 150) 20%, transparent), transparent 70%), radial-gradient(50% 40% at 70% 20%, color-mix(in oklab, oklch(0.90 0.05 145) 16%, transparent), transparent 70%)",
        }}
      />
      {/* Subtle grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent 80%)",
        }}
      />
      {/* Soft accent blurs — FinEdge greens and soft teal */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, oklch(0.90 0.05 165) 26%, transparent), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-[10%] h-[400px] w-[400px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, oklch(0.88 0.06 175) 22%, transparent), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[30%] -left-[5%] h-[350px] w-[350px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, oklch(0.92 0.06 150) 20%, transparent), transparent 70%)",
        }}
      />

      {/* Full-section wave background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: `url(${dataWaveBg.url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-5 pt-24 pb-10 text-center sm:px-8 lg:pt-32 lg:pb-14">
        <Reveal delay={80}>
          <h1 className="mx-auto mt-6 max-w-4xl text-balance font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Investing is not just numbers;{" "}
            <span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, var(--primary), color-mix(in oklab, var(--primary) 60%, var(--foreground)))",
              }}
            >
              life is not an Excel sheet.
            </span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Great portfolios must account for dreams, emotions, and the realities of the investor.
          </p>
        </Reveal>
      </div>

      {/* Glass card — visible in first fold, centred */}
      <div className="relative mx-auto -mb-16 max-w-5xl px-5 sm:px-8 lg:-mb-20">
        <Reveal delay={200}>
          <div
            className="relative overflow-hidden rounded-2xl border border-border/60 bg-background/90 p-8 shadow-2xl sm:p-12 lg:p-14"
            style={{
              boxShadow:
                "0 30px 80px -20px color-mix(in oklab, var(--primary) 18%, transparent), 0 8px 24px -8px rgba(15,23,42,0.10)",
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  "linear-gradient(135deg, color-mix(in oklab, var(--primary) 6%, transparent), transparent 60%)",
              }}
            />
            <div className="relative text-center">
              <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Why We Built FinEdge
              </h2>
              <div className="mt-6 space-y-4 text-justify text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>
                  We built FinEdge because we believed investing deserved to feel more thoughtful, more aligned, and more human.
                </p>
                <p>
                  For all the access, products, and information available, too many investors were still left to solve the hardest part on their own: how to stay clear, disciplined, and aligned with what really matters over the long term. Too many journeys begin with products, noise, and sales pressure rather than purpose, process, and genuine guidance.
                </p>
                <p>
                  We wanted to build something different, a model that combines human judgement, structured processes, proprietary platforms, and AI-enabled intelligence to serve investors with greater clarity, continuity, and care.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- 2. What We Believe ---------------- */

function WhyBuiltSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startRotation = useCallback((fromIndex: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BELIEFS.length);
    }, 3000);
    setActiveIndex(fromIndex);
  }, []);

  useEffect(() => {
    startRotation(0);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startRotation]);

  const handleCardEnter = (index: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setActiveIndex(index);
  };

  const handleCardLeave = () => {
    startRotation((activeIndex + 1) % BELIEFS.length);
  };

  return (
    <section className="border-b border-border bg-surface-2/30">
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-16 sm:px-8 lg:pt-36 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: heading + intro */}
          <Reveal className="flex items-center">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                What we believe
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                Principles that guide how we advise, how we build, and how we stay aligned with what matters most for every investor we serve.
              </p>
            </div>
          </Reveal>

          {/* Right: 2x2 grid with auto-rotating highlight */}
          <div className="grid gap-5 sm:grid-cols-2">
            {BELIEFS.map((b, i) => {
              const highlighted = i === activeIndex;
              return (
                <Reveal key={b.title} delay={120 + i * 80}>
                  <div
                    onMouseEnter={() => handleCardEnter(i)}
                    onMouseLeave={handleCardLeave}
                    className={[
                      "h-full rounded-2xl p-6 sm:p-7 transition-all duration-500 ease-out cursor-default",
                      highlighted
                        ? "bg-foreground text-background shadow-[0_20px_50px_-18px_color-mix(in_oklab,var(--foreground)_45%,transparent)] scale-[1.02]"
                        : "bg-background text-foreground border border-border/60 hover:border-border-strong/80",
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "flex h-14 w-14 items-center justify-center rounded-xl transition-colors duration-500",
                        highlighted
                          ? "bg-white/10"
                          : "bg-primary/5",
                      ].join(" ")}
                    >
                      <img
                        src={b.icon}
                        alt=""
                        aria-hidden="true"
                        className={[
                          "h-9 w-9 object-contain transition-all duration-500",
                          highlighted ? "brightness-0 invert" : "",
                        ].join(" ")}
                      />
                    </div>
                    <h3 className="mt-6 font-display text-lg font-semibold tracking-tight leading-snug">
                      {b.title}
                    </h3>
                    <p
                      className={[
                        "mt-2 text-sm leading-relaxed transition-colors duration-500",
                        highlighted ? "text-white/75" : "text-muted-foreground",
                      ].join(" ")}
                    >
                      {b.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


const BELIEFS = [
  {
    title: "Advice should begin with people, not products.",
    body: "Goals, responsibilities, and real-life context should shape the journey before any investment decision does.",
    icon: beliefPeople.url,
  },
  {
    title: "Process matters as much as outcomes.",
    body: "Good investing is not built on noise or short-term reactions. It is built on clarity, discipline, and continuity over time.",
    icon: beliefProcess.url,
  },
  {
    title: "Behaviour matters as much as asset allocation.",
    body: "Long-term wealth is shaped not just by what you invest in, but by how steadily and thoughtfully you stay the course.",
    icon: beliefBehaviour.url,
  },
  {
    title: "Technology should support judgement, not replace it.",
    body: "Used well, it should bring structure, continuity, and intelligence to the investing journey while human judgement remains central.",
    icon: beliefTechnology.url,
  },
];


/* ---------------- 4. What This Means For Clients ---------------- */

const CLIENT_MEANS = [
  {
    title: "01 — Your Investment Manager remains central.",
    body: "The relationship begins with a real person who understands your goals, context, concerns, and the decisions that matter most in your life.",
    icon: meansPeople.url,
  },
  {
    title: "02 — Dreams into Action (DiA) brings structure to the journey.",
    body: "Our proprietary platform helps translate goals, priorities, and possibilities into a more collaborative and visible investing experience.",
    icon: meansGrowth.url,
  },
  {
    title: "03 — Continuity is built into the system.",
    body: "Our processes, platforms, and review frameworks help preserve context and keep the journey thoughtful, not fragmented or reactive.",
    icon: meansSystems.url,
  },
  {
    title: "04 — Intelligence helps us stay aligned over time.",
    body: "Our technology and AI-enabled systems help strengthen reviews, communication, and continuity, so the experience remains steady, relevant, and dependable as life and markets evolve.",
    icon: meansCoins.url,
  },
];

function MeansForClientsSection() {
  // Sequence: Top(0) → Left(1) → Right(2) → Bottom(3)
  const SEQUENCE = [0, 1, 2, 3] as const;
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % SEQUENCE.length), 3000);
    return () => clearInterval(id);
  }, []);
  const activePos = SEQUENCE[step]; // 0=top,1=left,2=right,3=bottom

  const cardCls = (isActive: boolean) =>
    `rounded-xl border bg-card p-3.5 transition-all duration-500 ease-out ${
      isActive
        ? "border-primary/60 shadow-[0_10px_32px_-14px_color-mix(in_oklab,var(--primary)_45%,transparent)] scale-[1.015] bg-primary/[0.03]"
        : "border-border shadow-sm"
    }`;
  const iconCls = (isActive: boolean) =>
    `flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 ${
      isActive ? "border-primary bg-primary/10 text-primary" : "border-primary/30 text-primary"
    }`;

  return (
    <section
      className="relative border-b border-border bg-background"
    >
      {/* Background image at reduced opacity (~70%) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-no-repeat bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url(${meansBg.url})` }}
      />
      {/* Mobile / Tablet fallback */}
      <div className="relative z-10 lg:hidden mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">

        <Reveal>
          <div className="text-center mb-10">
            <h2 className="font-display font-semibold tracking-tight">
              The ecosystem around you
            </h2>
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {CLIENT_MEANS.map((item, i) => {
            // Map data index -> position: 0=top,1=left(Reviews),2=right(Guidance),3=bottom
            const posMap = [0, 1, 2, 3];
            const isActive = activePos === posMap[i];
            return (
              <Reveal key={i} delay={i * 90}>
                <div className={`flex items-start gap-4 ${cardCls(isActive)}`}>
                  <div className={iconCls(isActive)}>
                    <img src={item.icon} alt="" aria-hidden="true" className="h-5 w-5 object-contain" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold tracking-tight leading-snug">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Desktop circular hub (xl+) */}
      <div className="relative z-10 hidden lg:block mx-auto max-w-7xl px-8 py-4 xl:py-5">
        <div className="relative mx-auto h-[820px] w-full max-w-[820px]">

          {/* SVG: dotted circular ring */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full text-border"
            viewBox="0 0 820 820"
            aria-hidden="true"
          >
            <circle
              cx="410"
              cy="410"
              r="380"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="3 8"
              strokeLinecap="round"
            />
          </svg>

          {/* Center text */}
          <div className="absolute top-1/2 left-1/2 z-20 w-[240px] -translate-x-1/2 -translate-y-1/2">
            <Reveal className="text-center" delay={0}>
              <h2 className="font-display text-xl font-semibold tracking-tight leading-tight">
                The ecosystem around you
              </h2>
              <div className="mx-auto mt-3 h-[2px] w-10 rounded-full bg-primary" />
            </Reveal>
          </div>

          {/* Top card — Goals (index 0) */}
          <div className="absolute top-[115px] left-1/2 z-10 w-[240px] -translate-x-1/2 -translate-y-1/2">
            <Reveal delay={100} className="h-full">
              <div className={`${cardCls(activePos === 0)}`}>
              <div className="flex items-start gap-3">
                <div className={iconCls(activePos === 0)}>
                  <img src={CLIENT_MEANS[0].icon} alt="" aria-hidden="true" className="h-[18px] w-[18px] object-contain" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-[14px] font-semibold tracking-tight leading-snug">{CLIENT_MEANS[0].title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{CLIENT_MEANS[0].body}</p>
                </div>
              </div>
            </div>
            </Reveal>
          </div>

          {/* Right card — Guidance (index 2) */}
          <div className="absolute top-1/2 right-0 z-10 w-[240px] -translate-y-1/2">
            <Reveal delay={200} className="h-full">
              <div className={`${cardCls(activePos === 2)}`}>
              <div className="flex items-start gap-3">
                <div className={iconCls(activePos === 2)}>
                  <img src={CLIENT_MEANS[2].icon} alt="" aria-hidden="true" className="h-[18px] w-[18px] object-contain" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-[14px] font-semibold tracking-tight leading-snug">{CLIENT_MEANS[2].title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{CLIENT_MEANS[2].body}</p>
                </div>
              </div>
            </div>
            </Reveal>
          </div>

          {/* Bottom card — Investments aligned (index 3) */}
          <div className="absolute bottom-[115px] left-1/2 z-10 w-[240px] -translate-x-1/2 translate-y-1/2">
            <Reveal delay={300} className="h-full">
              <div className={`${cardCls(activePos === 3)}`}>
              <div className="flex items-start gap-3">
                <div className={iconCls(activePos === 3)}>
                  <img src={CLIENT_MEANS[3].icon} alt="" aria-hidden="true" className="h-[18px] w-[18px] object-contain" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-[14px] font-semibold tracking-tight leading-snug">{CLIENT_MEANS[3].title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{CLIENT_MEANS[3].body}</p>
                </div>
              </div>
            </div>
            </Reveal>
          </div>

          {/* Left card — Reviews (index 1) */}
          <div className="absolute top-1/2 left-0 z-10 w-[240px] -translate-y-1/2">
            <Reveal delay={400} className="h-full">
              <div className={`${cardCls(activePos === 1)}`}>
              <div className="flex items-start gap-3">
                <div className={iconCls(activePos === 1)}>
                  <img src={CLIENT_MEANS[1].icon} alt="" aria-hidden="true" className="h-[18px] w-[18px] object-contain" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-[14px] font-semibold tracking-tight leading-snug">{CLIENT_MEANS[1].title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{CLIENT_MEANS[1].body}</p>
                </div>
              </div>
            </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 5. The Ecosystem Around You ---------------- */

const ECOSYSTEM = [
  {
    title: "Conversations begin with your goals, not with a product.",
    body: "We start by understanding what you are trying to build, what you are responsible for, and what decisions matter most in your life.",
  },
  {
    title: "Reviews are built on discipline, not just market noise.",
    body: "Our engagement is designed around continuity and thoughtful review, not only around moments of volatility or reaction.",
  },
  {
    title: "Guidance is supported by judgment, process, and systems.",
    body: "Human expertise remains central, while our platforms and intelligence layers help preserve context, consistency, and clarity over time.",
  },
  {
    title: "The investments stay aligned with your interests.",
    body: "Our client-facing teams do not work under sales, product, or revenue targets, keeping the focus on suitability and long-term alignment.",
  },
];

function EcosystemSection() {
  return (
    <section className="border-b border-border bg-surface-2/30">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <Reveal>
          <h2 className="mt-3 max-w-2xl font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            What this means for you
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A relationship designed around your goals, built on discipline, and supported by systems that keep the journey clear and continuous.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM.map((item, i) => (
            <Reveal key={i} delay={i * 90}>
              <div
                tabIndex={0}
                className="group relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-3xl border border-border bg-background p-7 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-primary/60 hover:bg-primary/5 hover:shadow-[0_30px_60px_-25px_color-mix(in_oklab,var(--primary)_65%,transparent)] focus-visible:-translate-y-2 focus-visible:border-primary/60 focus-visible:bg-primary/5 focus-visible:outline-none active:-translate-y-2 active:border-primary/60 active:bg-primary/5"
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-primary/0 via-primary to-primary/0 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 group-active:scale-x-100" />
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-primary ring-1 ring-primary/25 transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-focus-visible:scale-110 group-focus-visible:bg-primary group-focus-visible:text-primary-foreground group-active:scale-110 group-active:bg-primary group-active:text-primary-foreground">
                  <span className="font-display text-sm font-semibold">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-base font-semibold tracking-tight leading-snug transition-colors duration-500 group-hover:text-primary group-focus-visible:text-primary group-active:text-primary">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 6. Quiet Proof ---------------- */

function useCountUp(target: string, duration = 1500, start = false) {
  const [display, setDisplay] = useState(target);
  useEffect(() => {
    if (!start) return;
    const numericPart = target.replace(/[^0-9]/g, "");
    const suffix = target.replace(/[0-9,]/g, "");
    const targetNum = parseInt(numericPart, 10);
    let startTime: number | null = null;
    let rafId = 0;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(eased * targetNum);
      setDisplay(current.toLocaleString("en-IN") + suffix);
      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration, start]);
  return display;
}

function StatCard({
  n,
  l,
  delay,
}: {
  n: string;
  l: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const count = useCountUp(n, 1800, shown);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
      className={[
        "text-center transition-all duration-700 ease-out motion-reduce:transition-none",
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
      ].join(" ")}
    >
      <p
        className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
        style={{
          backgroundImage:
            "linear-gradient(135deg, var(--foreground), color-mix(in oklab, var(--primary) 70%, var(--foreground)))",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        {count}
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">{l}</p>
    </div>
  );
}

function QuietProofSection() {
  return (
    <section className="relative border-b border-border overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `url(${fold6Bg.url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-8 sm:px-8 lg:pt-24 lg:pb-10">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Trust is never built through positioning alone
            </h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-base leading-relaxed text-muted-foreground">
            <p>
              It is built slowly, through experience, consistency, and the quality of relationships over time.
            </p>
            <QuietProofParagraph />
            <p>
              More than any recognition, what matters most to us is this: that clients feel we are serious about their goals, careful in our guidance, and consistent in how we show up for them.
            </p>
          </div>
        </Reveal>

        <QuietProofStats />
      </div>
    </section>
  );
}

function fmtPlus(raw: string, fb: string): string {
  const n = Number(raw.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(n)) return fb;
  return `${n.toLocaleString("en-IN")}+`;
}

function QuietProofParagraph() {
  const cities = fmtPlus(useGlobalText("cities_total", "1800"), "1,800+");
  const countries = fmtPlus(useGlobalText("countries_served", "90"), "90+");
  return (
    <p>
      Over the years, thousands of people have chosen to invest through FinEdge, including clients across {cities} locations in India and NRIs across {countries} countries. We see that trust reflected not only in our scale, but in the way clients stay with us, review with us, and refer others to us.
    </p>
  );
}

function QuietProofStats() {
  const clients = fmtPlus(useGlobalText("clients_total", "21000"), "21,000+");
  const cities = fmtPlus(useGlobalText("cities_total", "1800"), "1,800+");
  const countries = fmtPlus(useGlobalText("countries_served", "90"), "90+");
  const reviews = fmtPlus(useGlobalText("google_reviews_total", "2000"), "2,000+");
  const items = [
    { n: clients, l: "Clients" },
    { n: cities, l: "Locations in India" },
    { n: countries, l: "Countries" },
    { n: reviews, l: "Google Reviews" },
  ];
  return (
    <div className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-10 sm:grid-cols-4">
      {items.map((s, i) => (
        <StatCard key={s.l} n={s.n} l={s.l} delay={i * 180} />
      ))}
    </div>
  );
}

/* ---------------- 7. The Conviction Behind FinEdge ---------------- */

function ConvictionSection() {
  return (
    <section className="border-b border-border bg-surface-2/30">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <Reveal>
          <h2 className="mx-auto mt-3 max-w-2xl text-center font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            The conviction behind FinEdge
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-center text-base leading-relaxed text-muted-foreground">
            <p>
              FinEdge was built on a simple but deeply held belief: long-term investing deserves better than product-pushing, fragmented guidance, or short-term thinking.
            </p>
            <p>
              What began as a response to the advice gap in investing grew into a broader commitment: to build a model that stays client-first, thoughtful, and deeply aligned even as it scales. That is why our processes, platforms, review culture, and no-sales-target philosophy were all built with intention.
            </p>
            <p>
              The aim was never just to make investing easier. It was to make it more meaningful, more disciplined, and more trustworthy for the people who place their long-term goals in our hands.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <blockquote
            className="relative mt-12 overflow-hidden rounded-2xl border border-border bg-background p-6 sm:p-10 lg:p-12"
            style={{
              boxShadow:
                "0 30px 60px -40px color-mix(in oklab, var(--primary) 55%, transparent)",
            }}
          >
            <span
              aria-hidden
              className="absolute left-0 top-0 h-full w-1"
              style={{
                background:
                  "linear-gradient(180deg, var(--primary), color-mix(in oklab, var(--primary) 20%, transparent))",
              }}
            />


            <p className="mt-5 font-display text-xl font-medium leading-relaxed tracking-tight text-foreground sm:text-2xl">
              &ldquo;Too many investment journeys begin with products instead of purpose. We wanted to build a model that starts where it should, with the person, their goals, and the life they are trying to build.&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img
                src={harshPhoto.url}
                alt="Harsh Gahlaut, Founder & CEO @ FinEdge"
                className="h-12 w-12 rounded-full object-cover"
                loading="lazy"
              />
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-foreground">Harsh Gahlaut</span>
                <span className="text-sm text-muted-foreground">Founder &amp; CEO @ FinEdge</span>
              </div>
            </div>
          </blockquote>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-6 flex items-center gap-3 sm:ml-auto sm:max-w-xs sm:flex-row-reverse sm:text-right">
            <img
              src={mayankPhoto.url}
              alt="Mayank Bhatnagar, Co-founder & Chief Operating Officer at FinEdge"
              className="h-12 w-12 rounded-full object-cover"
              loading="lazy"
            />
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-foreground">Mayank Bhatnagar</span>
              <span className="text-sm text-muted-foreground">Co-founder &amp; Chief Operating Officer at FinEdge</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- 8. A Note From Us ---------------- */

function NoteSection() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 16%, transparent), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              A note from us
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                We know that choosing who to trust with your long-term financial goals is never a small decision.
              </p>
              <p>
                It is shaped not only by performance or technology, but by whether you feel the people behind the model are thoughtful, aligned, and serious about what they are building. That matters to us deeply.
              </p>
              <p>
                If you choose to begin your journey with FinEdge, we hope what you feel over time is simple: that you are being guided with clarity, supported with care, and treated with the seriousness your goals deserve.
              </p>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={SIGNUP_URL}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-[0_14px_36px_-14px_color-mix(in_oklab,var(--primary)_70%,transparent)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-14px_color-mix(in_oklab,var(--primary)_85%,transparent)]"
              >
                Get your Investment Plan
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={CONTACT_URL}
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-foreground"
              >
                Contact Us
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
