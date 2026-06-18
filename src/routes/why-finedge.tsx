import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

import { BusinessModelMattersSection } from "@/components/business-model-matters";
import { InvestorOutcomesBanner } from "@/components/investor-outcomes-banner";
import { OperatingSystemVisual } from "@/components/operating-system-visual";
import { BionicStackCards } from "@/components/bionic-stack-cards";
import { GlobalReachSection } from "@/components/global-reach";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useEffect, useRef, useState } from "react";
import fold1Bg from "@/assets/fold1-hero-bg-v2.png.asset.json";
import icon1 from "@/assets/tradeoff_42.png.asset.json";
import icon2 from "@/assets/tradeoff_43.png.asset.json";
import icon3 from "@/assets/tradeoff_44.png.asset.json";
import icon4 from "@/assets/tradeoff_45.png.asset.json";
import icon5 from "@/assets/tradeoff_46.png.asset.json";
import yasserAsset from "@/assets/testimonials/yasser-khan-hd-thumb.png.asset.json";
import rituAsset from "@/assets/testimonials/ritu-sirohi-hd-thumb.png.asset.json";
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
      "Based in Dubai, Yasser shares how FinEdge helped him invest confidently from abroad through a personalized, goal-based process and disciplined portfolio management.",
    badge: "NRI Investing",
    image: yasserAsset.url,
    accent: "mint",
  },
  {
    name: "Ritu Sirohi",
    title: "Investing for Defence Families",
    tagline: "Service & Stability",
    description:
      "Ritu shares how FinEdge's customized guidance helped her manage investments effectively as a defence spouse, balancing long-term goals with a dynamic lifestyle.",
    badge: "Defence Families",
    image: rituAsset.url,
    accent: "lavender",
  },
];

function TestimonialCard({ t, index }: { t: Testimonial; index: number }) {
  return (
    <article
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
      style={{
        animation: `service-card-in 700ms ${index * 90}ms cubic-bezier(0.22,1,0.36,1) both`,
      }}
    >
      {/* Thumbnail image */}
      <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
        <img
          src={t.image}
          alt={`${t.name} – ${t.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Text content */}
      <div className="flex flex-col p-5 sm:p-6">
        <h4 className="text-lg font-semibold tracking-tight text-foreground">
          {t.name}
        </h4>
        <p className="mt-0.5 text-sm font-medium text-muted-foreground">
          {t.title}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground/90">
          {t.description}
        </p>
      </div>
    </article>
  );
}

function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden px-4 pt-2 pb-10 sm:px-6 sm:pt-3 sm:pb-12 lg:px-8">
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
          <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2rem]">
            Hear It From The People Who Matter Most
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Every investor's journey is different. Hear from clients who trusted us with some of their most important financial goals.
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

function TypewriterText({
  text,
  delay = 0,
  speed = 40,
  className,
}: {
  text: string;
  delay?: number;
  speed?: number;
  className?: string;
}) {
  const [displayed, setDisplayed] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    if (displayed.length >= text.length) return;
    const timer = setTimeout(() => {
      setDisplayed(text.slice(0, displayed.length + 1));
    }, speed);
    return () => clearTimeout(timer);
  }, [started, displayed, text, speed]);

  useEffect(() => {
    if (displayed.length < text.length) return;
    const hide = setTimeout(() => setCursorVisible(false), 800);
    return () => clearTimeout(hide);
  }, [displayed, text]);

  return (
    <span className={className}>
      {displayed}
      <span
        className="inline-block w-[2px] bg-current align-middle transition-opacity duration-500"
        style={{
          height: "1em",
          marginLeft: "1px",
          opacity: cursorVisible ? 1 : 0,
        }}
        aria-hidden
      />
    </span>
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
    const t = setTimeout(() => setCardsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scale = 0.82 + progress * 0.38;
  const opacity = 0.5 + progress * 0.5;

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-cover bg-no-repeat"
      style={{ backgroundImage: `url(${fold1Bg.url})`, backgroundPosition: "center 65%" }}
    >
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-center px-5 pt-8 pb-12 text-center sm:px-8 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16">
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
                ? "wf-line-grow 1200ms 0ms cubic-bezier(0.22,1,0.36,1) both"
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
                    ? `wf-card-in 700ms ${i * 200}ms cubic-bezier(0.22,1,0.36,1) both`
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

        <p className="mt-10 inline-block text-xl font-bold tracking-tight text-foreground sm:text-2xl lg:text-[1.6rem]">
          <TypewriterText
            text="FinEdge was built so investors don't have to choose"
            delay={1600}
            speed={40}
          />
        </p>

      </div>

      {/* Bottom gradient fade so the crest blends into the white background */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent"
      />

      <style>{`
        @keyframes wf-fade-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes wf-card-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes wf-bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
        @keyframes wf-line-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) {
          [style*="wf-card-in"] { animation: none !important; opacity: 1 !important; transform: none !important; }
          [style*="wf-headline-reveal"] { animation: none !important; opacity: 1 !important; transform: none !important; filter: none !important; }
          [style*="wf-line-grow"] { animation: none !important; transform: none !important; }
        }
      `}</style>
    </section>
  );
}

const PAGE_SECTIONS = [
  { label: "Trade-Offs", id: "trade-offs" },
  { label: "Business Model", id: "business-model" },
  { label: "Operating System", id: "operating-system" },
  { label: "Outcomes", id: "outcomes" },
  { label: "The Model", id: "bionic-model" },
  { label: "Global Reach", id: "global-reach" },
  { label: "Stories", id: "testimonials" },
  { label: "FAQs", id: "faqs" },
];

const FAQS = [
  {
    question: "How do I choose the right investment advisor?",
    answer:
      "Look beyond products and returns. A good investment advisor should understand your goals, follow a disciplined process, provide ongoing guidance, and keep your interests at the centre of every recommendation.",
  },
  {
    question: "What makes FinEdge different from other investment firms?",
    answer:
      "FinEdge combines human expertise, proprietary technology, and AI within a goal-based investing framework. The model is built around investor outcomes, with zero sales targets, no product pushing, and a long-term focus on helping clients achieve their financial goals.",
  },
  {
    question: "How should I review my investment portfolio?",
    answer:
      "A portfolio review should go beyond checking returns. It should assess whether your investments remain aligned with your goals, timelines, risk comfort, and changing life circumstances. The objective is not to react to short-term market movements, but to ensure your portfolio continues to support what you're trying to achieve.",
  },
  {
    question: "Is FinEdge a trusted investment platform?",
    answer:
      "FinEdge serves more than 22,000 clients across 1,800+ cities and 90+ countries. We have also received 2,000+ Google reviews from clients sharing their experiences with our approach, service, and long-term guidance. Combined with our client-first philosophy and goal-based investing framework, these relationships have helped us earn the trust of investors in India and around the world.",
  },
];

function FaqSection() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleValueChange = (value: string) => {
    if (!value) return;
    const index = parseInt(value.replace("faq-", ""), 10);
    const el = itemRefs.current[index];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <section
      id="faqs"
      aria-label="Frequently asked questions"
      className="relative overflow-hidden px-4 pt-14 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2rem]">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            Clear answers to the questions that matter most to serious investors.
          </p>
        </div>

        <div className="mt-10 sm:mt-12">
          <Accordion
            type="single"
            collapsible
            aria-label="Frequently asked questions"
            onValueChange={handleValueChange}
            className="w-full"
          >
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                ref={(el) => { itemRefs.current[i] = el; }}
                value={`faq-${i}`}
                className="overflow-hidden rounded-2xl border border-border/60 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md mb-4 last:mb-0"
              >
                <AccordionTrigger className="min-h-11 px-5 py-5 text-left text-base font-semibold text-foreground hover:no-underline sm:px-6 sm:py-5.5 sm:text-[1.05rem]">
                  <span className="pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5 text-[0.95rem] leading-relaxed text-muted-foreground sm:px-6 sm:pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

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

        <OperatingSystemVisual />

        <div id="business-model" />
        <BusinessModelMattersSection />

        <div id="outcomes" />
        <InvestorOutcomesBanner />

        <div id="bionic-model" />
        <BionicStackCards />

        <div id="global-reach" />
        <GlobalReachSection />

        <div id="testimonials" />
        <TestimonialsSection />

        <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-2xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-3xl lg:text-[2rem]">
              Let's build an investing journey around what truly matters to you.
            </h2>
            <div className="mt-6 flex justify-center">
              <a
                href="https://www.finedge.in/sign-up"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background shadow-[0_10px_30px_-12px_rgba(20,30,60,0.45)] transition-transform hover:-translate-y-0.5"
              >
                Get Your Investment Plan <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <FaqSection />

      </main>
      <SiteFooter />
    </div>
  );
}
