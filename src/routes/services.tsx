import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import financialGoalsDotmap from "@/assets/financial-goals-dotmap.png";
import serviceIcon32 from "@/assets/service-icon-32.png.asset.json";
import serviceIcon33 from "@/assets/service-icon-33.png.asset.json";
import serviceIcon34 from "@/assets/service-icon-34.png.asset.json";
import serviceIcon35 from "@/assets/service-icon-35.png.asset.json";
import serviceIcon36 from "@/assets/service-icon-36.png.asset.json";
import serviceIcon37 from "@/assets/service-icon-37.png.asset.json";
import audienceIcon38 from "@/assets/audience-icon-38.png.asset.json";
import audienceIcon39 from "@/assets/audience-icon-39.png.asset.json";
import audienceIcon40 from "@/assets/audience-icon-40.png.asset.json";
import audienceIcon41 from "@/assets/audience-icon-41.png.asset.json";
import goalRetirement from "@/assets/goal-retirement.png.asset.json";
import goalBasedInvesting from "@/assets/goal-based-investing.png.asset.json";


import goalEducation from "@/assets/goal-education.png.asset.json";
import goalWealth from "@/assets/goal-wealth.png.asset.json";
import goalEmergency from "@/assets/goal-emergency.png.asset.json";
import goalHome from "@/assets/goal-home.png.asset.json";
import goalLoan from "@/assets/goal-loan.png.asset.json";

import serviceImg1 from "@/assets/service-card-1-goal.jpg";
import serviceImg2 from "@/assets/service-card-2-plan.jpg";
import serviceImg3Asset from "@/assets/service-card-3-digital.png.asset.json";
import serviceImg4Asset from "@/assets/service-card-4-review.png.asset.json";
import serviceImg5Asset from "@/assets/service-card-5-behaviour.png.asset.json";
import serviceImg6Asset from "@/assets/service-card-6-nri.png.asset.json";
const serviceImg3 = serviceImg3Asset.url;
const serviceImg4 = serviceImg4Asset.url;
const serviceImg5 = serviceImg5Asset.url;
const serviceImg6 = serviceImg6Asset.url;



import {
  Compass,
  Flag,
  Hourglass,
  Plane,
  Sailboat,
  GraduationCap,
  TrendingUp,
  LifeBuoy,
  Home,
  Banknote,
  type LucideIcon,
} from "lucide-react";



export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — How FinEdge Enables Goal-Based Investing" },
      {
        name: "description",
        content:
          "Goal-based investing, customised plans, the DiA platform, periodic portfolio reviews, behavioural coaching through market cycles, and NRI investing — the services that make up the FinEdge ecosystem.",
      },
      { property: "og:title", content: "Services — FinEdge" },
      {
        property: "og:description",
        content:
          "How FinEdge enables goal-based investing through a Human + AI + Technology operating model.",
      },
    ],
  }),
  component: ServicesPage,
});

type Service = {
  title: string;
  description: string;
  iconSrc: string;
  image: string;
  tint: "mint" | "lavender" | "sky" | "peach";
};

const SERVICES: Service[] = [
  {
    title: "Goal-Based Investing Framework",
    description:
      "Every investment is linked to a specific financial goal, not short-term market noise.",
    iconSrc: serviceIcon32.url,
    image: goalBasedInvesting.url,
    tint: "mint",
  },
  {
    title: "Personalised Investment Planning",
    description:
      "Your investment plan is built around your aspirations, timelines, priorities, and risk comfort.",
    iconSrc: serviceIcon33.url,
    image: serviceImg2,
    tint: "lavender",
  },
  {
    title: "Digital Wealth Management",
    description:
      "Our proprietary platforms, DiA and Advisor Central connects your goals, portfolio, reviews, and investing journey in one collaborative environment.",
    iconSrc: serviceIcon34.url,
    image: serviceImg3,
    tint: "sky",
  },
  {
    title: "Time Bound Portfolio Reviews",
    description:
      "Regular reviews help keep your investments aligned with changing goals, markets, and life priorities.",
    iconSrc: serviceIcon35.url,
    image: serviceImg4,
    tint: "peach",
  },
  {
    title: "Behavioural Guidance & Investing Discipline",
    description:
      "We help you stay focused through market volatility, avoid impulsive decisions, and remain committed to your plan.",
    iconSrc: serviceIcon36.url,
    image: serviceImg5,
    tint: "mint",
  },
  {
    title: "NRI Investment Support",
    description:
      "For global Indians who want to invest back home with structure, clarity, and long-term purpose.",
    iconSrc: serviceIcon37.url,
    image: serviceImg6,
    tint: "lavender",
  },
];



const TINT: Record<
  Service["tint"],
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

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const tint = TINT[service.tint];
  const iconSrc = service.iconSrc;
  return (
    <div
      className="group relative isolate flex flex-col overflow-hidden border border-border bg-white shadow-[0_1px_0_rgba(20,30,60,0.04),0_12px_30px_-18px_rgba(20,30,60,0.18)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_2px_0_rgba(20,30,60,0.04),0_24px_50px_-22px_rgba(20,30,60,0.25)]"
      style={{
        animation: `service-card-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${
          index * 70
        }ms both`,
      }}
    >
      {/* Tinted hover wash behind content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: tint.wash }}
      />
      {/* Corner glow on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: tint.glow }}
      />

      {/* Image + icon wrapper — icon bridges image and content */}
      <div className="relative">
        <div className="aspect-[16/10] w-full overflow-hidden">
          <img
            src={service.image}
            alt=""
            width={1024}
            height={640}
            loading="lazy"
            aria-hidden
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          {/* Soft gradient overlay for legibility */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0) 55%, rgba(255,255,255,0.35) 100%)",
            }}
          />
        </div>

        {/* Overlapping circular icon badge — 50/50 over image and content */}
        <div
          className="absolute -bottom-7 right-5 z-20 grid h-14 w-14 place-items-center rounded-full ring-4 ring-white transition-transform duration-500 group-hover:scale-105 group-hover:rotate-[-3deg]"
          style={{
            background: tint.iconBg,
            boxShadow: `0 10px 28px -8px rgba(20,30,60,0.25), 0 0 0 1px rgba(255,255,255,0.8), inset 0 1px 0 rgba(255,255,255,0.7)`,
          }}
        >
          <img src={iconSrc} alt="" className="size-7 object-contain" aria-hidden />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 px-6 pb-6 pt-9 sm:px-7 sm:pb-7">
        <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
          {service.description}
        </p>
      </div>

      {/* Top hairline accent on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${tint.iconFg}, transparent)`,
        }}
      />
    </div>
  );
}

function ServicesSection() {
  const headingRef = useRef<HTMLDivElement | null>(null);
  const [headingVisible, setHeadingVisible] = useState(false);
  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setHeadingVisible(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="relative overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      {/* Soft ambient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, color-mix(in oklab, var(--aura-mint) 22%, transparent) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 90% 100%, color-mix(in oklab, var(--aura-lavender) 22%, transparent) 0%, transparent 60%)",
        }}
      />

      <div className="mx-auto max-w-7xl">
        {/* Container — large rounded section, light glass, premium */}
        <div
          className="relative overflow-hidden rounded-[28px] border border-border bg-white/70 px-5 py-12 backdrop-blur-xl sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-16 lg:py-20"
          style={{
            boxShadow:
              "0 1px 0 rgba(255,255,255,0.6) inset, 0 30px 80px -40px rgba(20,30,60,0.25), 0 8px 30px -18px rgba(20,30,60,0.18)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.78) 100%)",
          }}
        >
          {/* Subtle decorative auras inside container */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--aura-mint) 60%, transparent) 0%, transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--aura-lavender) 60%, transparent) 0%, transparent 70%)",
            }}
          />

          {/* Heading */}
          <div
            ref={headingRef}
            className="relative mx-auto max-w-5xl text-center"
            style={
              headingVisible
                ? {
                    animation:
                      "heading-slide-in 1s cubic-bezier(0.22, 1, 0.36, 1) both",
                  }
                : { opacity: 0 }
            }
          >
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2rem] lg:leading-[1.08]">
              How FinEdge Helps You{" "}
              <span className="text-secondary">Invest With Purpose</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              These six elements help investors plan, invest, review, and stay committed to their financial goals.
            </p>
          </div>

          {/* Cards grid */}
          <div className="relative mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.title} service={s} index={i} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes service-card-in {
          0%   { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes heading-slide-in {
          0%   { opacity: 0; transform: translateX(-40px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="service-card-in"] { animation: none !important; opacity: 1 !important; transform: none !important; }
          [style*="heading-slide-in"] { animation: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>
    </section>
  );
}

type Audience = {
  title: string;
  description: string;
  iconSrc: string;
  tint: "mint" | "lavender" | "sky" | "peach";
};

const AUDIENCES: Audience[] = [
  {
    title: "Investors Seeking Expert Guidance",
    description:
      "For those who value expert insight and a disciplined investing process rather than navigating markets alone.",
    iconSrc: audienceIcon38.url,
    tint: "mint",
  },
  {
    title: "Investors Planning Important Life Goals",
    description:
      "Individuals investing towards retirement, children's education, financial independence, and other meaningful milestones.",
    iconSrc: audienceIcon39.url,
    tint: "lavender",
  },
  {
    title: "Investors Who Value Long-Term Discipline",
    description:
      "People who understand that wealth creation takes time and believe in staying committed through market cycles.",
    iconSrc: audienceIcon40.url,
    tint: "sky",
  },
  {
    title: "Global Indians Investing Back Home",
    description:
      "NRIs who wish to participate in India's growth story while working towards financial goals for themselves or their families in India.",
    iconSrc: audienceIcon41.url,
    tint: "peach",
  },
];


function AudienceCard({
  audience,
  index,
}: {
  audience: Audience;
  index: number;
}) {
  const tint = TINT[audience.tint];
  const iconSrc = audience.iconSrc;
  return (
    <div
      className="group relative isolate flex h-full min-h-[200px] items-start gap-6 overflow-hidden rounded-2xl border border-border bg-white p-7 shadow-[0_1px_0_rgba(20,30,60,0.04),0_12px_30px_-18px_rgba(20,30,60,0.18)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_2px_0_rgba(20,30,60,0.04),0_28px_55px_-22px_rgba(20,30,60,0.25)] sm:p-9"
      style={{
        animation: `service-card-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${
          index * 90
        }ms both`,
      }}
    >
      {/* Tinted hover wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: tint.wash }}
      />
      {/* Corner glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: tint.glow }}
      />
      {/* Top hairline accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-7 top-0 h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${tint.iconFg}, transparent)`,
        }}
      />


      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          {audience.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
          {audience.description}
        </p>
      </div>

      <div
        className="grid h-14 w-14 shrink-0 place-items-center rounded-xl transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3 sm:h-16 sm:w-16"
        style={{
          background: tint.iconBg,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.6), 0 0 0 1px ${tint.iconRing}`,
        }}
      >
        <img
          src={iconSrc}
          alt=""
          className="size-8 object-contain sm:size-10"
          aria-hidden
        />

      </div>
    </div>
  );
}

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function WhoShouldInvestSection() {
  const { ref: headingRef, visible: headingVisible } = useInView<HTMLDivElement>(0.2);
  return (
    <section className="relative overflow-hidden px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8">
      {/* Soft ambient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 10% 0%, color-mix(in oklab, var(--aura-sky) 22%, transparent) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 100% 100%, color-mix(in oklab, var(--aura-peach) 22%, transparent) 0%, transparent 60%)",
        }}
      />

      <div className="mx-auto max-w-7xl">
        <div
          className="relative overflow-hidden rounded-[28px] border border-border bg-white px-5 py-12 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-16 lg:py-20"
          style={{
            boxShadow:
              "0 1px 0 rgba(255,255,255,0.6) inset, 0 30px 80px -40px rgba(20,30,60,0.25), 0 8px 30px -18px rgba(20,30,60,0.18)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.78) 100%)",
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-32 -bottom-32 h-80 w-80 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--aura-sky) 60%, transparent) 0%, transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--aura-peach) 60%, transparent) 0%, transparent 70%)",
            }}
          />

          {/* Heading */}
          <div
            ref={headingRef}
            className="relative mx-auto max-w-3xl text-center"
            style={
              headingVisible
                ? { animation: "heading-slide-in 1s cubic-bezier(0.22, 1, 0.36, 1) both" }
                : { opacity: 0 }
            }
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-secondary">
              {"\n"}
            </p>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2rem] lg:leading-[1.08]">
              Who Should{" "}
              <span className="text-secondary">Invest with Us</span>
            </h2>
          </div>

          {/* 2x2 grid of large horizontal cards */}
          <div className="relative mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:gap-6 lg:grid-cols-2">
            {AUDIENCES.map((a, i) => (
              <AudienceCard key={a.title} audience={a} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type Goal = {
  title: string;
  iconSrc: string;
  href: string;
};

// Order matches the arc, left → right
const GOALS: Goal[] = [
  { title: "Retirement Planning", iconSrc: goalRetirement.url, href: "#retirement" },
  { title: "Child's Education Planning", iconSrc: goalEducation.url, href: "#education" },
  { title: "Emergency Fund Planning", iconSrc: goalEmergency.url, href: "#emergency" },
  { title: "Wealth Creation", iconSrc: goalWealth.url, href: "#wealth" },
  { title: "Home Buying Goal", iconSrc: goalHome.url, href: "#home" },
  { title: "Debt Reduction & Loan Repayment", iconSrc: goalLoan.url, href: "#debt" },
];

function GoalsSection() {
  const { ref: headingRef, visible: headingVisible } = useInView<HTMLDivElement>(0.2);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % GOALS.length);
    }, 1600);
    return () => clearInterval(id);
  }, []);

  // 6 wedges spanning 180° from left (180°) to right (0°)
  // Centers at 165, 135, 105, 75, 45, 15 degrees
  const wedgeAngles = [165, 135, 105, 75, 45, 15];

  return (
    <section className="relative overflow-hidden px-4 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 80% 10%, rgba(127,209,185,0.10), transparent 60%), radial-gradient(55% 45% at 10% 90%, rgba(200,211,240,0.14), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-7xl">
        <div
          ref={headingRef}
          className="mx-auto max-w-5xl text-center"
          style={
            headingVisible
              ? { animation: "heading-slide-in 1s cubic-bezier(0.22, 1, 0.36, 1) both" }
              : { opacity: 0 }
          }
        >
          <h2 className="mt-5 whitespace-nowrap text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2rem]">
            Financial Goals We Help You <em className="not-italic text-foreground/90">Plan And Invest For</em>
          </h2>
        </div>

        {/* Desktop / tablet — connected semicircle wedge framework */}
        <div className="relative mx-auto mt-4 hidden h-[440px] w-full max-w-[1180px] md:block lg:h-[480px]">
          {/* Dotted world map backdrop */}
          <img
            src={financialGoalsDotmap}
            alt=""
            aria-hidden
            width={1600}
            height={640}
            loading="lazy"
            className="pointer-events-none absolute left-1/2 top-[-6%] -z-10 w-[115%] -translate-x-1/2 select-none opacity-90"
            style={{
              maskImage:
                "radial-gradient(ellipse 70% 70% at 50% 30%, black 35%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 70% at 50% 30%, black 35%, transparent 75%)",
            }}
          />

          {(() => {
            const VW = 1200;
            const VH = 600;
            const CX = 600;
            const CY = 560;
            const R_INNER = 220;
            const R_OUTER = 540;
            const GAP_DEG = 1.2;
            const SPAN = 180 / GOALS.length; // 30°
            const toRad = (d: number) => (d * Math.PI) / 180;
            const polar = (r: number, deg: number) => ({
              x: CX + r * Math.cos(toRad(deg)),
              y: CY - r * Math.sin(toRad(deg)),
            });
            // Build annular sector path for wedge i (0 = leftmost)
            const wedgePath = (i: number) => {
              const a1 = 180 - i * SPAN - GAP_DEG;       // start angle (left edge)
              const a2 = 180 - (i + 1) * SPAN + GAP_DEG; // end angle (right edge)
              const p1 = polar(R_OUTER, a1);
              const p2 = polar(R_OUTER, a2);
              const p3 = polar(R_INNER, a2);
              const p4 = polar(R_INNER, a1);
              return `M ${p1.x} ${p1.y} A ${R_OUTER} ${R_OUTER} 0 0 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${R_INNER} ${R_INNER} 0 0 0 ${p4.x} ${p4.y} Z`;
            };
            const centerDeg = (i: number) => 180 - (i + 0.5) * SPAN;

            return (
              <>
                <svg
                  aria-hidden
                  className="absolute inset-0 h-full w-full"
                  viewBox={`0 0 ${VW} ${VH}`}
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <linearGradient id="wedgeFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
                      <stop offset="100%" stopColor="rgba(245,251,249,0.95)" />
                    </linearGradient>
                    <linearGradient id="wedgeFillActive" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
                      <stop offset="100%" stopColor="rgba(225,243,236,0.95)" />
                    </linearGradient>
                    <filter id="wedgeShadow" x="-10%" y="-10%" width="120%" height="120%">
                      <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#0f3a2e" floodOpacity="0.08" />
                    </filter>
                  </defs>

                  {/* Connected wedges */}
                  {GOALS.map((_, i) => {
                    const active = activeIdx === i || hovered === i;
                    return (
                      <path
                        key={i}
                        d={wedgePath(i)}
                        fill={active ? "url(#wedgeFillActive)" : "url(#wedgeFill)"}
                        stroke={active ? "rgba(127,209,185,0.75)" : "rgba(127,209,185,0.32)"}
                        strokeWidth={active ? 1.5 : 1}
                        filter="url(#wedgeShadow)"
                        style={{ transition: "all 500ms cubic-bezier(0.22,1,0.36,1)" }}
                      />
                    );
                  })}

                  {/* Dotted arc above dome */}
                  <path
                    d={`M ${CX - R_INNER + 8} ${CY} A ${R_INNER - 8} ${R_INNER - 8} 0 0 1 ${CX + R_INNER - 8} ${CY}`}
                    fill="none"
                    stroke="rgba(127,209,185,0.55)"
                    strokeWidth="1.25"
                    strokeDasharray="2 6"
                  />
                  {/* Connector dots on inner arc */}
                  {GOALS.map((_, i) => {
                    const a = 180 - (i + 1) * SPAN;
                    if (i === GOALS.length - 1) return null;
                    const p = polar(R_INNER - 8, a);
                    const active = activeIdx === i || activeIdx === i + 1;
                    return (
                      <circle
                        key={`dot-${i}`}
                        cx={p.x}
                        cy={p.y}
                        r={active ? 5 : 3.5}
                        fill={active ? "rgb(127,209,185)" : "rgba(127,209,185,0.7)"}
                        style={{ transition: "all 500ms cubic-bezier(0.22,1,0.36,1)" }}
                      />
                    );
                  })}

                  {/* Center dome (semi-circle base) */}
                  <path
                    d={`M ${CX - R_INNER + 6} ${CY} A ${R_INNER - 6} ${R_INNER - 6} 0 0 1 ${CX + R_INNER - 6} ${CY} L ${CX + R_INNER - 6} ${CY + 4} L ${CX - R_INNER + 6} ${CY + 4} Z`}
                    fill="rgba(255,255,255,0.92)"
                    stroke="rgba(127,209,185,0.45)"
                    strokeWidth="1"
                    filter="url(#wedgeShadow)"
                  />
                </svg>

                {/* Clickable wedge overlays + content (HTML) */}
                {GOALS.map((g, i) => {
                  const deg = centerDeg(i);
                  const iconR = 430; // distance from CX,CY
                  const labelR = 340;
                  const icon = polar(iconR, deg);
                  const label = polar(labelR, deg);
                  const active = activeIdx === i || hovered === i;
                  return (
                    <a
                      key={g.title}
                      href={g.href}
                      onMouseEnter={() => setHovered(i)}
                      onMouseLeave={() => setHovered(null)}
                      aria-label={g.title}
                      className="absolute focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-md"
                      style={{
                        left: `${((icon.x - 60) / VW) * 100}%`,
                        top: `${((icon.y - 40) / VH) * 100}%`,
                        width: `${(220 / VW) * 100}%`,
                        height: `${(220 / VH) * 100}%`,
                        transform: "translate(-50%, 0)",
                        marginLeft: `${(60 / VW) * 100}%`,
                      }}
                    >
                      <div
                        className="absolute left-1/2 -translate-x-1/2 grid place-items-center rounded-full transition-all duration-500"
                        style={{
                          top: 0,
                          width: 56,
                          height: 56,
                          background: active ? "rgba(127,209,185,0.22)" : "rgba(127,209,185,0.12)",
                          boxShadow: "inset 0 0 0 1px rgba(127,209,185,0.4)",
                          transform: `translate(-50%, 0) scale(${active ? 1.08 : 1})`,
                        }}
                      >
                        <img src={g.iconSrc} alt="" aria-hidden className="h-7 w-7 object-contain" />
                      </div>
                      <div
                        className="absolute left-1/2 -translate-x-1/2 text-center text-[13px] font-semibold leading-tight tracking-tight text-foreground"
                        style={{
                          top: `${label.y - icon.y + 40}px`,
                          width: 160,
                          color: active ? "rgb(15,58,46)" : undefined,
                        }}
                      >
                        {g.title}
                      </div>
                    </a>
                  );
                })}

                {/* Center dome text */}
                <div
                  className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-center"
                  style={{
                    top: `${((CY - 110) / VH) * 100}%`,
                    width: `${((R_INNER * 2 - 30) / VW) * 100}%`,
                  }}
                >
                  <div className="text-xl font-semibold tracking-wide text-foreground lg:text-2xl">
                    FINANCIAL <span className="text-secondary">GOALS</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Plan today. Achieve tomorrow.</p>
                  <div className="mx-auto mt-3 h-[2px] w-12 bg-secondary/80" />
                </div>
              </>
            );
          })()}
        </div>



        {/* Mobile — responsive grid fallback keeping the same interaction */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:hidden">
          {GOALS.map((g, i) => {
            const active = activeIdx === i;
            return (
              <a
                key={g.title}
                href={g.href}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-white/80 p-4 text-center transition-all duration-500"
                style={{
                  transform: active ? "translateY(-3px) scale(1.02)" : undefined,
                  borderColor: active ? "rgba(127,209,185,0.65)" : undefined,
                  boxShadow: active
                    ? "0 14px 30px -16px rgba(127,209,185,0.55)"
                    : "0 4px 14px -10px rgba(20,30,60,0.15)",
                  background: active
                    ? "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(232,247,242,0.9))"
                    : undefined,
                }}
              >
                <div
                  className="grid h-11 w-11 place-items-center rounded-full"
                  style={{
                    background: active ? "rgba(127,209,185,0.18)" : "rgba(127,209,185,0.10)",
                    boxShadow: `inset 0 0 0 1px rgba(127,209,185,0.35)`,
                  }}
                >
                  <img src={g.iconSrc} alt="" className="h-6 w-6 object-contain" aria-hidden />
                </div>
                <span className="text-[13px] font-semibold leading-tight text-foreground">
                  {g.title}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type JourneyStep = {
  number: string;
  title: string;
  description: string;
  image: string;
};

const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: "01",
    title: "Personalization",
    description:
      "Your investments are shaped around you, not around products.",
    image: serviceImg1,
  },
  {
    number: "02",
    title: "Understanding Your Finances",
    description:
      "A clear view of your income, expenses and financial ratios builds the right foundation for investing.",
    image: serviceImg2,
  },
  {
    number: "03",
    title: "Building the Right Mindset",
    description:
      "The right expectations and risk understanding help you stay disciplined through market cycles.",
    image: serviceImg5,
  },
  {
    number: "04",
    title: "Defining Your Goals",
    description:
      "A defined purpose helps you stay steady when markets fluctuate.",
    image: serviceImg3,
  },
  {
    number: "05",
    title: "Aligning the Right Products",
    description:
      "Every investment serves a clear purpose in your plan.",
    image: serviceImg4,
  },
  {
    number: "06",
    title: "Time Bound Reviews",
    description:
      "As life evolves, your plan evolves with it.",
    image: serviceImg6,
  },
];


function JourneyRow({ steps, startIndex }: { steps: JourneyStep[]; startIndex: number }) {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div
      className="flex w-full flex-col gap-4 md:h-[320px] md:flex-row"
      onMouseLeave={() => setActiveIndex(0)}
    >
      {steps.map((step, i) => {
        const isActive = activeIndex === i;
        const globalIdx = startIndex + i;
        return (
          <div
            key={step.number}
            onMouseEnter={() => setActiveIndex(i)}
            onFocus={() => setActiveIndex(i)}
            tabIndex={0}
            className={`group relative overflow-hidden rounded-2xl border border-border bg-white outline-none transition-[flex,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-secondary/40 ${
              isActive
                ? "md:flex-[1.75] shadow-[0_24px_60px_-28px_rgba(20,30,60,0.28)] border-border-strong"
                : "md:flex-[1] shadow-[0_1px_0_rgba(20,30,60,0.04),0_12px_30px_-22px_rgba(20,30,60,0.18)]"
            }`}
            style={{
              animation: `service-card-in 0.6s cubic-bezier(0.22,1,0.36,1) ${globalIdx * 70}ms both`,
            }}
          >
            <div className="relative flex h-full min-h-[260px] gap-5 p-5 sm:p-6 md:min-h-0">
              {/* Left column: number top, title+desc bottom */}
              <div className="relative z-10 flex h-full min-w-0 flex-1 flex-col">
                <span
                  className={`text-2xl font-bold tracking-tight transition-colors duration-500 sm:text-3xl ${
                    isActive ? "text-secondary" : "text-secondary/70"
                  }`}
                >
                  {step.number}
                </span>

                <div className="mt-auto flex flex-col gap-2">
                  <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Right column: portrait image — only when active */}
              <div
                aria-hidden={!isActive}
                className={`pointer-events-none hidden h-full shrink-0 overflow-hidden rounded-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:block ${
                  isActive
                    ? "w-[55%] opacity-100 translate-x-0"
                    : "w-0 opacity-0 translate-x-4"
                }`}
              >
                <img
                  src={step.image}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/10" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function JourneyExpandingRow() {
  return (
    <div className="flex flex-col gap-4 md:gap-5">
      <JourneyRow steps={JOURNEY_STEPS.slice(0, 3)} startIndex={0} />
      <JourneyRow steps={JOURNEY_STEPS.slice(3, 6)} startIndex={3} />
    </div>
  );
}



function JourneySection() {
  const { ref: headingRef, visible: headingVisible } = useInView<HTMLDivElement>(0.2);
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, color-mix(in oklab, var(--aura-sky) 18%, transparent) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 10% 100%, color-mix(in oklab, var(--aura-mint) 16%, transparent) 0%, transparent 60%)",
        }}
      />

      <div className="mx-auto max-w-7xl">
        <div
          className="relative overflow-hidden rounded-[28px] border border-border bg-white/70 px-5 py-12 backdrop-blur-xl sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-16 lg:py-20"
          style={{
            boxShadow:
              "0 1px 0 rgba(255,255,255,0.6) inset, 0 30px 80px -40px rgba(20,30,60,0.25), 0 8px 30px -18px rgba(20,30,60,0.18)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.78) 100%)",
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--aura-sky) 60%, transparent) 0%, transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--aura-mint) 60%, transparent) 0%, transparent 70%)",
            }}
          />

          <div
            ref={headingRef}
            className="relative mx-auto max-w-3xl text-center"
            style={
              headingVisible
                ? { animation: "heading-slide-in 1s cubic-bezier(0.22, 1, 0.36, 1) both" }
                : { opacity: 0 }
            }
          >
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2rem] lg:leading-[1.08]">
              How The <span className="text-secondary">Journey Works</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              A structured process designed to keep investing aligned with your goals.
            </p>
          </div>

          <div className="relative mt-12 sm:mt-16">
            <JourneyExpandingRow />
          </div>

          <p className="relative mt-10 text-center text-sm font-medium text-muted-foreground sm:mt-12 sm:text-base">
            Supported by technology. Guided by experienced Investment Managers.
          </p>
        </div>
      </div>
    </section>
  );
}

function ServicesCTA() {
  const { ref, visible } = useInView<HTMLDivElement>(0.25);
  return (
    <section className="relative overflow-hidden px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, color-mix(in oklab, var(--aura-mint) 12%, transparent) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 50% 100%, color-mix(in oklab, var(--aura-sky) 12%, transparent) 0%, transparent 60%)",
        }}
      />
      <div ref={ref} className="mx-auto max-w-4xl text-center">
        <h2
          className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2rem] lg:leading-[1.08]"
          style={visible ? { animation: "service-card-in 900ms cubic-bezier(0.22,1,0.36,1) both" } : { opacity: 0 }}
        >
          Start Investing With{" "}
          <span className="text-secondary">Purpose</span>
        </h2>
        <p
          className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          style={visible ? { animation: "service-card-in 900ms 200ms cubic-bezier(0.22,1,0.36,1) both" } : { opacity: 0 }}
        >
          Whether you are planning for retirement, your child&apos;s future, wealth creation, or other important financial goals, FinEdge can help you build a structured and goal-oriented investing journey.
        </p>
        <div
          className="mt-8 flex justify-center"
          style={visible ? { animation: "service-card-in 900ms 400ms cubic-bezier(0.22,1,0.36,1) both" } : { opacity: 0 }}
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 rounded-full border border-border bg-[color-mix(in_oklab,var(--aura-peach)_28%,white)] px-6 py-3.5 text-sm font-semibold text-foreground shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_12px_30px_-14px_rgba(20,30,60,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_22px_44px_-18px_rgba(20,30,60,0.32)] sm:text-base"
          >
            Start Your Goal-Based Investing Journey
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}


type StatItem = {
  target: number;
  prefix?: string;
  suffix?: string;
  format?: "comma";
  label: string;
};

const HERO_STATS: StatItem[] = [
  { target: 45000, prefix: "₹", suffix: "+", format: "comma", label: "Goals Under Management" },
  { target: 8200, suffix: "+", format: "comma", label: "Retirement Plans" },
  { target: 10200, suffix: "+", format: "comma", label: "Child Education Plans" },
];

function HighlightedStatStrip({ stats }: { stats: StatItem[] }) {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = stripRef.current;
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
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={stripRef}
      className="mx-auto grid max-w-4xl grid-cols-1 gap-y-10 sm:grid-cols-3 sm:gap-y-0 opacity-0"
      style={{ animation: active ? "service-card-in 1000ms cubic-bezier(0.22,1,0.36,1) both" : undefined }}
    >
      {stats.map((s, i) => (
        <div
          key={s.label}
          className="relative flex flex-col items-center px-6 text-center"
        >
          {i > 0 && (
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 sm:block"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, var(--border-strong) 30%, var(--border-strong) 70%, transparent)",
              }}
            />
          )}
          <div className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.5rem]">
            <CountMetric stat={s} active={active} />
          </div>
          <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function CountMetric({ stat, active }: { stat: StatItem; active: boolean }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    const duration = 1800;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(stat.target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, stat.target]);
  const display =
    stat.format === "comma" ? value.toLocaleString("en-IN") : String(value);
  return (
    <div className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-[1.65rem]">
      {stat.prefix ?? ""}
      {display}
      {stat.suffix ?? ""}
    </div>
  );
}

function ServicesHero() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8 lg:pt-20 lg:pb-14" style={{ isolation: "isolate" }}>
      {/* Ambient atmospheric wash — soft green / blue / lavender */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 15% 10%, color-mix(in oklab, var(--aura-mint) 26%, transparent) 0%, transparent 65%), radial-gradient(ellipse 60% 55% at 90% 20%, color-mix(in oklab, var(--aura-lavender) 22%, transparent) 0%, transparent 65%), radial-gradient(ellipse 80% 50% at 50% 100%, color-mix(in oklab, var(--aura-sky) 18%, transparent) 0%, transparent 70%)",
        }}
      />

      {/* Revolving radar — anchored to the right edge, sweep emanates inward */}
      <div
        aria-hidden
        className="pointer-events-none absolute -z-10 motion-reduce:hidden"
        style={{
          right: "-22%",
          top: "50%",
          transform: "translateY(-50%)",
          width: "min(1100px, 90vw)",
          aspectRatio: "1 / 1",
        }}
      >
        <style>{`
          @keyframes radar-spin { to { transform: rotate(360deg); } }
          @keyframes radar-pulse-ring { 0% { transform: scale(0.5); opacity: 0.55; } 100% { transform: scale(1.02); opacity: 0; } }
          @keyframes radar-pulse-ring-2 { 0% { transform: scale(0.5); opacity: 0.45; } 100% { transform: scale(1.02); opacity: 0; } }
        `}</style>
        <div
          className="absolute inset-0 rounded-full border"
          style={{ borderColor: "color-mix(in oklab, var(--aura-mint) 35%, transparent)" }}
        />
        <div
          className="absolute inset-[10%] rounded-full border"
          style={{ borderColor: "color-mix(in oklab, var(--aura-mint) 30%, transparent)" }}
        />
        <div
          className="absolute inset-[22%] rounded-full border"
          style={{ borderColor: "color-mix(in oklab, var(--aura-mint) 28%, transparent)" }}
        />
        <div
          className="absolute inset-[36%] rounded-full border"
          style={{ borderColor: "color-mix(in oklab, var(--aura-mint) 26%, transparent)" }}
        />
        <div
          className="absolute inset-[52%] rounded-full border"
          style={{ borderColor: "color-mix(in oklab, var(--aura-mint) 26%, transparent)" }}
        />
        <div
          className="absolute inset-[68%] rounded-full border"
          style={{ borderColor: "color-mix(in oklab, var(--aura-mint) 35%, transparent)" }}
        />
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
          style={{ background: "color-mix(in oklab, var(--aura-mint) 35%, transparent)" }}
        />
        <div
          className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2"
          style={{ background: "color-mix(in oklab, var(--aura-mint) 35%, transparent)" }}
        />
        <div
          className="absolute inset-0 rounded-full border-2"
          style={{ borderColor: "color-mix(in oklab, var(--aura-mint) 75%, transparent)", animation: "radar-pulse-ring 4s ease-out infinite" }}
        />
        <div
          className="absolute inset-0 rounded-full border"
          style={{ borderColor: "color-mix(in oklab, var(--aura-mint) 60%, transparent)", animation: "radar-pulse-ring-2 4s ease-out infinite 2s" }}
        />
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, color-mix(in oklab, var(--aura-mint) 85%, transparent) 28deg, color-mix(in oklab, var(--aura-mint) 55%, transparent) 58deg, transparent 92deg, transparent 360deg)",
            WebkitMaskImage:
              "radial-gradient(circle at center, black 0%, black 64%, transparent 76%)",
            maskImage:
              "radial-gradient(circle at center, black 0%, black 64%, transparent 76%)",
            animation: "radar-spin 8s linear infinite",
            opacity: 0.8,
          }}
        />
        <div className="absolute left-[32%] top-[36%] h-1.5 w-1.5 rounded-full bg-[color-mix(in_oklab,var(--aura-mint)_90%,black)]" style={{ opacity: 0.6 }} />
        <div className="absolute left-[24%] top-[66%] h-1.5 w-1.5 rounded-full bg-[color-mix(in_oklab,var(--aura-mint)_85%,black)]" style={{ opacity: 0.5 }} />
        <div className="absolute left-[44%] top-[74%] h-1 w-1 rounded-full bg-[color-mix(in_oklab,var(--aura-mint)_50%,transparent)]" />
        <div className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color-mix(in_oklab,var(--aura-mint)_70%,transparent)]" style={{ boxShadow: "0 0 0 2px color-mix(in oklab, var(--aura-mint) 20%, transparent)" }} />
      </div>




      <div className="relative mx-auto max-w-4xl text-center">
        <p
          className="text-[11px] font-medium uppercase tracking-[0.28em] text-secondary opacity-0"
          style={{ animation: "service-card-in 900ms 100ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          {"\n"}
        </p>
        <h2
          className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05] opacity-0"
          style={{ animation: "service-card-in 1000ms 250ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          <span className="text-black">Investing Built Around Your</span>{" "}
          <span className="text-secondary">Financial Goals</span>
        </h2>
        <p
          className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg opacity-0"
          style={{ animation: "service-card-in 1000ms 450ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          Whether you are planning for retirement, your child’s education, financial independence, buying a home, or long-term wealth creation, FinEdge helps you invest with purpose, structure, and discipline.
        </p>

        <div
          className="mt-9 flex justify-center opacity-0"
          style={{ animation: "service-card-in 900ms 650ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 rounded-full border border-border bg-[color-mix(in_oklab,var(--aura-peach)_28%,white)] px-6 py-3.5 text-sm font-semibold text-foreground shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_12px_30px_-14px_rgba(20,30,60,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_22px_44px_-18px_rgba(20,30,60,0.32)] sm:text-base"
          >
            Start Your Goal-Based Investing Journey
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Stats strip — inside hero for single-fold layout */}
        <div className="mt-8 sm:mt-10">
          <HighlightedStatStrip stats={HERO_STATS} />
        </div>
      </div>
    </section>
  );
}

function MidJourneyCTA() {
  const { ref, visible } = useInView<HTMLDivElement>(0.25);
  return (
    <section className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, color-mix(in oklab, var(--aura-mint) 14%, transparent) 0%, transparent 65%)",
        }}
      />
      <div ref={ref} className="mx-auto max-w-4xl text-center">
        <h2
          className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2rem] lg:leading-[1.08]"
          style={visible ? { animation: "service-card-in 900ms cubic-bezier(0.22,1,0.36,1) both" } : { opacity: 0 }}
        >
          Start Your <span className="text-secondary">Goal-Based Investing Journey</span>
        </h2>
        <p
          className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          style={visible ? { animation: "service-card-in 900ms 200ms cubic-bezier(0.22,1,0.36,1) both" } : { opacity: 0 }}
        >
          Take the first step towards a structured, goal-aligned investing plan built around your life.
        </p>
        <div
          className="mt-7 flex justify-center"
          style={visible ? { animation: "service-card-in 900ms 400ms cubic-bezier(0.22,1,0.36,1) both" } : { opacity: 0 }}
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 rounded-full border border-border bg-[color-mix(in_oklab,var(--aura-mint)_28%,white)] px-6 py-3.5 text-sm font-semibold text-foreground shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_12px_30px_-14px_rgba(20,30,60,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_22px_44px_-18px_rgba(20,30,60,0.32)] sm:text-base"
          >
            Talk To An Investment Manager
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <ServicesHero />
        <GoalsSection />
        <JourneySection />
        <MidJourneyCTA />
        <ServicesSection />
        <WhoShouldInvestSection />
        <ServicesCTA />
      </main>
      <SiteFooter />
    </div>
  );
}



