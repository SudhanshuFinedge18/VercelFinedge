import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import yasserAsset from "@/assets/yasser-khan-hd.png.asset.json";
import rituAsset from "@/assets/ritu-sirohi-hd.png.asset.json";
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


import goalEducation from "@/assets/goal-education.png.asset.json";
import goalWealth from "@/assets/goal-wealth.png.asset.json";
import goalEmergency from "@/assets/goal-emergency.png.asset.json";
import goalHome from "@/assets/goal-home.png.asset.json";
import goalLoan from "@/assets/goal-loan.png.asset.json";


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
  tint: "mint" | "lavender" | "sky" | "peach";
};

const SERVICES: Service[] = [
  {
    title: "Goal Based Investing",
    description:
      "Every rupee anchored to a real-life goal — retirement, education, a home, financial independence.",
    iconSrc: serviceIcon32.url,
    tint: "mint",
  },
  {
    title: "Customized Investment Plan",
    description:
      "A plan built around your income, risk capacity, time horizon and aspirations — not a model portfolio.",
    iconSrc: serviceIcon33.url,
    tint: "lavender",
  },
  {
    title: "Dreams into Action (DiA) Platform",
    description:
      "The technology layer that turns conversations into goal-linked portfolios you can track end-to-end.",
    iconSrc: serviceIcon34.url,
    tint: "sky",
  },
  {
    title: "Periodic Portfolio Reviews",
    description:
      "Structured reviews that keep your portfolio aligned with your goals, life stage and the market context.",
    iconSrc: serviceIcon35.url,
    tint: "peach",
  },
  {
    title: "Staying Invested Through Cycles",
    description:
      "Behavioural coaching and process discipline that help you stay invested when it matters most.",
    iconSrc: serviceIcon36.url,
    tint: "mint",
  },
  {
    title: "NRI Investing",
    description:
      "Compliant, goal-led investing for NRIs across geographies — handled with the same depth of guidance.",
    iconSrc: serviceIcon37.url,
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
      className="group relative isolate flex flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-[0_1px_0_rgba(20,30,60,0.04),0_12px_30px_-18px_rgba(20,30,60,0.18)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_2px_0_rgba(20,30,60,0.04),0_24px_50px_-22px_rgba(20,30,60,0.25)] sm:p-7"
      style={{
        animation: `service-card-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${
          index * 70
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
        className="pointer-events-none absolute -right-12 -top-12 -z-10 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: tint.glow }}
      />
      {/* Top hairline accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${tint.iconFg}, transparent)`,
        }}
      />

      <div
        className="grid h-12 w-12 shrink-0 place-items-center rounded-xl ring-1 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-[-3deg]"
        style={{
          background: tint.iconBg,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.6)`,
          // ring-1 with custom color via boxShadow
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ["--tw-ring-color" as any]: tint.iconRing,
        }}
      >
        <img src={iconSrc} alt="" className="size-7 object-contain" aria-hidden />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
          {service.description}
        </p>
      </div>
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
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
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
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
              How FinEdge Enables{" "}
              <span className="text-secondary">Goal-Based Investing</span>
            </h2>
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
      "For those who value expert insight and a disciplined investing process rather than navigating markets alone or chasing the latest investment trends.",
    iconSrc: audienceIcon38.url,
    tint: "mint",
  },
  {
    title: "Investors Planning Important Life Goals",
    description:
      "Individuals investing with purpose — whether for retirement, children's education, financial independence, or other meaningful life milestones.",
    iconSrc: audienceIcon39.url,
    tint: "lavender",
  },
  {
    title: "Investors Who Value Long-Term Discipline",
    description:
      "People who understand that wealth creation takes time and believe in staying committed to their investments through market cycles.",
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

function WhoShouldInvestSection() {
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
          <div className="relative mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-secondary">
              {"\n"}
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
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
  description: string;
  iconSrc: string;
  tint: keyof typeof TINT;
};

const GOALS: Goal[] = [
  {
    title: "Retirement Planning",
    description:
      "Build a corpus that funds the life you want — long after the paycheques stop.",
    iconSrc: goalRetirement.url,
    tint: "mint",
  },
  {
    title: "Child's Education Planning",
    description:
      "Plan ahead for school, college and beyond — without compromising other goals.",
    iconSrc: goalEducation.url,
    tint: "lavender",
  },
  {
    title: "Wealth Creation",
    description:
      "Compound steadily over decades through a disciplined, process-led approach.",
    iconSrc: goalWealth.url,
    tint: "sky",
  },
  {
    title: "Building an Emergency Fund",
    description:
      "Create a safety net that protects your long-term plan from short-term shocks.",
    iconSrc: goalEmergency.url,
    tint: "peach",
  },
  {
    title: "Home Purchase",
    description:
      "Plan the down payment and timing so a home doesn't derail other priorities.",
    iconSrc: goalHome.url,
    tint: "mint",
  },
  {
    title: "Loan Repayment",
    description:
      "Pay down debt with a structured plan that balances liquidity and growth.",
    iconSrc: goalLoan.url,
    tint: "lavender",
  },
];

function GoalCard({ goal, index }: { goal: Goal; index: number }) {
  const tint = TINT[goal.tint];
  const iconSrc = goal.iconSrc;

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-[0_1px_0_rgba(255,255,255,0.6),0_12px_30px_-18px_rgba(20,30,60,0.18)] transition-all duration-500 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_1px_0_rgba(255,255,255,0.8),0_24px_50px_-20px_rgba(20,30,60,0.28)] sm:p-7"
      style={{
        animation: `service-card-in 700ms ${index * 70}ms cubic-bezier(0.22,1,0.36,1) both`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: tint.wash }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-70"
        style={{ background: tint.glow }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent" aria-hidden />

      <div className="relative flex flex-col items-start gap-5">
        <div
          className="grid h-12 w-12 shrink-0 place-items-center rounded-xl ring-1 transition-transform duration-500 group-hover:scale-110"
          style={{
            background: tint.iconBg,
            boxShadow: `inset 0 0 0 1px ${tint.iconRing}`,
            color: tint.iconFg,
          }}
        >
          <img src={iconSrc} alt="" className="h-7 w-7 object-contain" aria-hidden />
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            {goal.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {goal.description}
          </p>
        </div>
      </div>
    </article>
  );
}

function GoalsSection() {
  return (
    <section className="relative overflow-hidden px-4 pt-8 pb-8 sm:px-6 sm:pt-10 sm:pb-10 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 80% 10%, rgba(127,209,185,0.10), transparent 60%), radial-gradient(55% 45% at 10% 90%, rgba(200,211,240,0.14), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mt-5 whitespace-nowrap text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl xl:text-5xl">
            The Goals We Help You <em className="not-italic text-foreground/90">Plan and Invest For</em>
          </h2>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {GOALS.map((g, i) => (
            <GoalCard key={g.title} goal={g} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}



type Testimonial = {
  name: string;
  title: string;
  description: string;
  badge: string;
  image: string;
  accent: keyof typeof TINT;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Yasser Khan",
    title: "Investing in India as an NRI",
    description:
      "Based in Dubai, Yasser shares how FinEdge helped him invest confidently from abroad through a personalised, goal-based process and disciplined portfolio management.",
    badge: "NRI Investing",
    image: yasserAsset.url,
    accent: "mint",
  },
  {
    name: "Ritu Sirohi",
    title: "Investing for Defence Families",
    description:
      "Ritu shares how FinEdge's customised guidance helped her manage investments effectively as a defence spouse, balancing long-term goals with a dynamic lifestyle.",
    badge: "Defence Families",
    image: rituAsset.url,
    accent: "lavender",
  },
];

function TestimonialCard({ t, index }: { t: Testimonial; index: number }) {
  const tint = TINT[t.accent];
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-[0_1px_0_rgba(255,255,255,0.6),0_18px_40px_-22px_rgba(20,30,60,0.22)] transition-all duration-500 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_1px_0_rgba(255,255,255,0.8),0_30px_60px_-22px_rgba(20,30,60,0.30)]"
      style={{
        animation: `service-card-in 700ms ${index * 90}ms cubic-bezier(0.22,1,0.36,1) both`,
      }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-square w-full overflow-hidden bg-foreground/5">
        <img
          src={t.image}
          alt={`${t.name} – ${t.title}`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* badge */}
        <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-border bg-white px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-foreground/80">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: tint.iconFg }}
            aria-hidden
          />
          {t.badge}
        </div>
        {/* Play button */}
        <button
          type="button"
          aria-label={`Play ${t.name}'s story`}
          className="absolute bottom-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-border bg-white text-foreground shadow-[0_10px_30px_-10px_rgba(20,30,60,0.25)] transition-all duration-300 group-hover:scale-110 group-hover:bg-white"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </div>


      {/* Body */}
      <div className="relative flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-base font-semibold tracking-tight text-foreground">
          {t.name} <span className="text-foreground/40">–</span>{" "}
          <span className="text-foreground/85">{t.title}</span>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {t.description}
        </p>
      </div>
    </article>
  );
}

function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-28 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 45% at 15% 10%, rgba(127,209,185,0.10), transparent 60%), radial-gradient(55% 45% at 85% 90%, rgba(212,200,236,0.14), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            What Clients Say <em className="not-italic text-foreground/90">About FinEdge</em>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hear from FinEdge clients as they share how goal-based investing helped them stay focused, adapt to life changes, and build wealth with confidence.
          </p>
        </div>

        <div className="relative mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 sm:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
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
  { target: 45000, suffix: " Cr+", format: "comma", label: "Goals Under Management" },
  { target: 20000, suffix: "+", format: "comma", label: "Investors" },
  { target: 1800, suffix: "+", format: "comma", label: "Cities & 90+ Countries" },
  { target: 1900, suffix: "+", format: "comma", label: "Google Reviews" },
];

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
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [statsActive, setStatsActive] = useState(false);
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setStatsActive(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden px-4 pt-24 pb-16 sm:px-6 sm:pt-32 sm:pb-20 lg:px-8 lg:pt-36 lg:pb-24" style={{ isolation: "isolate" }}>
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
        <h1
          className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05] opacity-0"
          style={{ animation: "service-card-in 1000ms 250ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          <span className="text-black">Our Investment</span>{" "}
          <span className="text-secondary">Services</span>
        </h1>
        <p
          className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg opacity-0"
          style={{ animation: "service-card-in 1000ms 450ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          At FinEdge, investing is centered around your life goals retirement, education, or major milestones like buying a home. With personalized planning, regular portfolio reviews, and expert guidance, we help you stay disciplined through market cycles, supported by our DiA platform.
        </p>

        <div
          className="mt-9 flex justify-center opacity-0"
          style={{ animation: "service-card-in 900ms 650ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 rounded-full border border-border bg-[color-mix(in_oklab,var(--aura-peach)_28%,white)] px-6 py-3.5 text-sm font-semibold text-foreground shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_12px_30px_-14px_rgba(20,30,60,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_22px_44px_-18px_rgba(20,30,60,0.32)] sm:text-base"
          >
            Get Your Investment Plan
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Stat strip — counts up when scrolled into view */}
        <div
          ref={stripRef}
          className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-y-8 sm:mt-16 sm:grid-cols-4 sm:gap-y-0 opacity-0"
          style={{ animation: "service-card-in 1000ms 850ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          {HERO_STATS.map((s, i) => (
            <div
              key={s.label}
              className={`relative px-3 text-center sm:px-5 ${
                i > 0 ? "sm:border-l sm:border-border/70" : ""
              }`}
            >
              <CountMetric stat={s} active={statsActive} />
              <div className="mt-2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:text-[10.5px]">
                {s.label}
              </div>

            </div>
          ))}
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
        <ServicesSection />
        <WhoShouldInvestSection />
        <GoalsSection />
        <TestimonialsSection />
      </main>
      <SiteFooter />
    </div>
  );
}


