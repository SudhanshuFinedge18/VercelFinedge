import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useGlobalNumber } from "@/lib/global-variables";
import financialGoalsDotmap from "@/assets/financial-goals-dotmap.png";
import dottedGlobeBgAsset from "@/assets/dotted-globe-bg.png.asset.json";
const dottedGlobeBg = dottedGlobeBgAsset.url;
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


import serviceImg2Asset from "@/assets/personalised-investing.png.asset.json";
const serviceImg2 = serviceImg2Asset.url;
import serviceImg3Asset from "@/assets/service-card-3-digital.png.asset.json";
import serviceImg4Asset from "@/assets/service-card-4-review.png.asset.json";
import serviceImg5Asset from "@/assets/service-card-5-behaviour.png.asset.json";
import serviceImg6Asset from "@/assets/service-card-6-nri.png.asset.json";
const serviceImg3 = serviceImg3Asset.url;
const serviceImg4 = serviceImg4Asset.url;
const serviceImg5 = serviceImg5Asset.url;
const serviceImg6 = serviceImg6Asset.url;
import journeyFinancesAsset from "@/assets/journey-finances.jpg.asset.json";
import journeyMindsetAsset from "@/assets/journey-mindset.jpg.asset.json";
import journeyReviewsAsset from "@/assets/journey-reviews.jpg.asset.json";
import journeyGoalsAsset from "@/assets/journey-goals.jpg.asset.json";
const journeyFinances = journeyFinancesAsset.url;
const journeyMindset = journeyMindsetAsset.url;
const journeyReviews = journeyReviewsAsset.url;
const journeyGoals = journeyGoalsAsset.url;
import journeyPersonalizationAsset from "@/assets/journey-personalization.jpg.asset.json";
const journeyPersonalization = journeyPersonalizationAsset.url;



import {
  ChevronRight,
  Home,
  type LucideIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "How does FinEdge help me invest?",
    answer:
      "At FinEdge, investing begins with understanding you, your cash flows, financial commitments, and overall financial health. From there, we help define clear, long-term goals and set realistic expectations around them. Our approach is process-driven. Every investment is aligned with your specific goals and personal situation, rather than being driven by products or trends. Along the way, we stay closely engaged through regular conversations, portfolio reviews, and guidance, especially during uncertain market phases, helping you remain disciplined and focused on what truly matters.",
  },
  {
    question: "What are FinEdge’s services?",
    answer:
      "FinEdge’s services include understanding your financial situation, goals, and cash flows, and using that to create a customized investment roadmap aligned to what you want to achieve. Investments are then structured through a goal-based approach, ensuring every decision fits into a larger purpose. Along the way, we provide ongoing portfolio reviews and make course corrections when needed, supported by regular conversations and guidance through changing market conditions. A key part of our approach is that our investment managers do not have sales targets, ensuring every recommendation is made purely in the client’s best interest.",
  },
  {
    question: "How is FinEdge’s approach to investing different from doing it on my own?",
    answer:
      "Today, access to products and information has made investing easier than ever, yet staying consistent and building long-term wealth remains a challenge for many. FinEdge’s approach is designed to address this gap. Every investment is personalized to your financial situation and goals, and you are guided by experienced investing experts rather than navigating decisions alone. With no sales targets, recommendations remain fully aligned with your interests. Your portfolio is regularly reviewed and adapted as your life and markets evolve, but most importantly, we help you stay on track, cutting through noise, avoiding emotional decisions, and ensuring your investments remain focused on the goals you set out to achieve.",
  },
  {
    question: "Do I get ongoing support and portfolio reviews with FinEdge?",
    answer:
      "Yes, ongoing support is a core part of how we work with our clients. We maintain regular conversations to stay aligned with your goals and provide guidance as needed. Your portfolio is reviewed periodically to ensure it continues to reflect your evolving financial situation. These reviews are not just time-bound, they are also triggered by meaningful life changes, such as shifts in income, expenses, or responsibilities. Over time, this ongoing engagement helps build a long-term relationship, ensuring that your investment journey remains aligned, relevant, and steady.",
  },
  {
    question: "How does FinEdge make money?",
    answer:
      "FinEdge is compensated by Asset Management Companies (AMCs) through a portion of the expense ratio associated with the mutual funds held in client portfolios. This compensation helps fund the investing platform, technology, reporting, ongoing support, and the services provided by your dedicated Investment Manager.",
  },
  {
    question: "Does FinEdge offer regular or direct plans?",
    answer:
      "FinEdge's standard investing model is built around Regular Plans, with the cost of our technology platform, reporting, support, and ongoing guidance embedded within the compensation received from AMCs.\n\nDiscussions around Regular and Direct Plans are approached transparently and based on individual circumstances. We believe long-term investing outcomes are influenced by more than cost alone. Factors such as decision-making, discipline, portfolio construction, goal alignment, and ongoing review support also play an important role.",
  },
  {
    question: "Can NRIs invest in mutual funds through FinEdge?",
    answer:
      "Yes. FinEdge supports NRIs investing in India through a fully digital investing experience designed for investors living abroad.\n\nYour investments are aligned to your goals, timelines, and financial situation, while our platform allows you to invest, communicate with your Investment Manager, and track your portfolio from anywhere in the world. We also provide support with KYC, documentation, transactions, and ongoing servicing throughout your investing journey.",
  },
];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services: Goal-Based Investing, Portfolio Reviews and Expert-Led Planning" },
      {
        name: "description",
        content:
          "Explore FinEdge's expert-led services for goal-based investing, portfolio reviews, and financial planning to build, protect, and grow wealth over time.",
      },
      { property: "og:title", content: "Our Services: Goal-Based Investing, Portfolio Reviews and Expert-Led Planning" },
      {
        property: "og:description",
        content:
          "Explore FinEdge's expert-led services for goal-based investing, portfolio reviews, and financial planning to build, protect, and grow wealth over time.",
      },
      { property: "og:url", content: "https://www.finedge.in/services" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Our Services: Goal-Based Investing, Portfolio Reviews and Expert-Led Planning" },
      {
        name: "twitter:description",
        content:
          "Explore FinEdge's expert-led services for goal-based investing, portfolio reviews, and financial planning to build, protect, and grow wealth over time.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://www.finedge.in/services" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": "https://www.finedge.in/services#faqpage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": "https://www.finedge.in/services#webpage",
          url: "https://www.finedge.in/services",
          name: "Our Services: Goal-Based Investing, Portfolio Reviews and Expert-Led Planning",
          description:
            "Explore FinEdge's expert-led services for goal-based investing, portfolio reviews, and financial planning to build, protect, and grow wealth over time.",
          isPartOf: { "@id": "https://www.finedge.in/#website" },
          about: { "@id": "https://www.finedge.in/#organization" },
          publisher: { "@id": "https://www.finedge.in/#organization" },
          breadcrumb: { "@id": "https://www.finedge.in/services#breadcrumb" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": "https://www.finedge.in/services#breadcrumb",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.finedge.in/" },
            { "@type": "ListItem", position: 2, name: "Services", item: "https://www.finedge.in/services" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": "https://www.finedge.in/services#services-itemlist",
          name: "FinEdge Core Services",
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Goal-Based Investing Framework" },
            { "@type": "ListItem", position: 2, name: "Personalised Investment Planning" },
            { "@type": "ListItem", position: 3, name: "Digital Wealth Management" },
            { "@type": "ListItem", position: 4, name: "Periodic Reviews" },
            { "@type": "ListItem", position: 5, name: "Behavioural Guidance" },
            { "@type": "ListItem", position: 6, name: "Service Support" },
          ],
        }),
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
  imageAlt: string;
  tint: "mint" | "lavender" | "sky" | "peach";
  link: string;
};

const SERVICES: Service[] = [
  {
    title: "Goal-Based Investing Framework",
    description:
      "Every investment is mapped to goals like retirement, education, or a home.",
    iconSrc: serviceIcon32.url,
    image: goalBasedInvesting.url,
    imageAlt: "Goal-based investing framework illustration showing investments aligned with long-term financial goals",
    tint: "mint",
    link: "https://www.finedge.in/goal-based-investing",
  },
  {
    title: "Personalised Investment Planning",
    description:
      "Your plan is shaped around your aspirations, timelines, priorities, and risk comfort.",
    iconSrc: serviceIcon33.url,
    image: serviceImg2,
    imageAlt: "Personalised investment planning illustration reflecting customised portfolios and financial priorities",
    tint: "lavender",
    link: "https://www.finedge.in/customized-investment-solutions",
  },
  {
    title: "Digital Wealth Management",
    description:
      "Invest virtually with expert support, without being limited by geography.",
    iconSrc: serviceIcon34.url,
    image: serviceImg3,
    imageAlt: "Digital wealth management platform connecting financial goals, portfolios, reviews, and decisions",
    tint: "sky",
    link: "https://www.finedge.in/dreams-into-action",
  },
  {
    title: "Periodic Reviews",
    description:
      "Reviews happen when life changes, returns shift, or alignment needs a check.",
    iconSrc: serviceIcon35.url,
    image: serviceImg4,
    imageAlt: "Portfolio review dashboard showing investment monitoring, performance tracking, and periodic reviews",
    tint: "peach",
    link: "https://www.finedge.in/review-my-investment-portfolio",
  },
  {
    title: "Behavioural Guidance",
    description:
      "Conversations and nudges help you avoid impulse and stay committed to your plan.",
    iconSrc: serviceIcon36.url,
    image: serviceImg5,
    imageAlt: "Behavioural investing illustration representing discipline, emotional balance, and long-term focus",
    tint: "mint",
    link: "https://www.finedge.in/key-to-investing-with-purpose-resilience",
  },
  {
    title: "Service Support",
    description:
      "End-to-end support for KYC, documentation, nominee updates, and servicing needs.",
    iconSrc: serviceIcon37.url,
    image: serviceImg6,
    imageAlt: "Global investment network illustration representing NRI investing and cross-border financial planning",
    tint: "lavender",
    link: "#",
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
    <a
      href={service.link}
      target="_blank"
      rel="noopener noreferrer"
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
            alt={service.imageAlt}
            width={1024}
            height={640}
            loading="lazy"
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
    </a>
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
    <section className="relative overflow-hidden px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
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
            <h2 className="text-2xl text-nowrap font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2rem] lg:leading-[1.08]">
              How FinEdge Helps You{" "}
              <span className="text-secondary">Invest With Purpose</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              These six pillars bring structure to your investing journey, helping you plan with clarity, invest with discipline, and stay committed to your long-term goals.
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


function JourneyStepCard({
  audience,
  index,
  visible = true,
}: {
  audience: Audience;
  index: number;
  visible?: boolean;
}) {
  const tint = TINT[audience.tint];
  return (
    <div
      className="flex flex-col items-center text-center"
      style={
        visible
          ? {
              animation: `service-card-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${
                index * 180
              }ms both`,
            }
          : { opacity: 0, transform: "translateY(14px)" }
      }
    >
      {/* Icon circle */}
      <div
        className="relative grid h-[88px] w-[88px] place-items-center rounded-full"
        style={{
          background: tint.iconBg,
          boxShadow: `0 0 0 6px white, 0 0 0 7px ${tint.iconRing}, 0 12px 32px -12px rgba(20,30,60,0.18)`,
        }}
      >
        <img
          src={audience.iconSrc}
          alt=""
          className="h-10 w-10 object-contain"
          aria-hidden
        />
      </div>

      {/* Number badge */}
      <div
        className="mt-4 grid h-7 w-7 place-items-center rounded-full text-xs font-bold text-white"
        style={{ background: tint.iconFg }}
      >
        {index + 1}
      </div>

      {/* Title */}
      <h3 className="mt-4 max-w-[220px] text-base font-semibold tracking-tight text-foreground sm:text-lg">
        {audience.title}
      </h3>

      {/* Underline */}
      <div
        className="mt-2.5 h-0.5 w-10 rounded-full"
        style={{ background: tint.iconFg }}
      />

      {/* Description */}
      <p className="mt-3 max-w-[240px] text-sm leading-relaxed text-muted-foreground">
        {audience.description}
      </p>
    </div>
  );
}

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  // Default to visible so SSR / pre-hydration HTML renders content (SEO + a11y).
  // After mount, briefly hide and observe for scroll-triggered animation.
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return; // keep visible, skip animation
    setVisible(false);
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
  const { ref: cardsRef, visible: cardsVisible } = useInView<HTMLDivElement>(0.15);
  return (
    <section className="relative overflow-hidden px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8">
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
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2.5rem] lg:leading-[1.08]">
              Who Should Invest With Us
            </h2>
          </div>

          <div ref={cardsRef}>
            {/* Desktop: horizontal row with connectors */}
            <div className="relative mx-auto mt-14 hidden max-w-6xl items-start justify-between lg:flex">
              {AUDIENCES.map((a, i) => (
                <div key={a.title} className="flex items-start">
                  <JourneyStepCard audience={a} index={i} visible={cardsVisible} />
                  {i < AUDIENCES.length - 1 && (
                    <div
                      className="flex w-16 items-center justify-center self-start pt-11 xl:w-24"
                      style={
                        cardsVisible
                          ? {
                              animation: `service-card-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${i * 180 + 90}ms both`,
                            }
                          : { opacity: 0, transform: "translateY(10px)" }
                      }
                    >
                      <div className="relative w-full">
                        <div
                          className="border-t-2 border-dashed opacity-40"
                          style={{ borderColor: TINT[a.tint].iconFg }}
                        />
                        <div className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white shadow-sm">
                          <ChevronRight className="h-4 w-4" style={{ color: TINT[a.tint].iconFg }} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile / Tablet: grid */}
            <div className="relative mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:hidden">
              {AUDIENCES.map((a, i) => (
                <JourneyStepCard key={a.title} audience={a} index={i} visible={cardsVisible} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type Goal = {
  title: string;
  iconSrc: string;
  iconAlt: string;
  href: string;
};

// Order matches the arc, left → right
const GOALS: Goal[] = [
  { title: "Retirement Planning", iconSrc: goalRetirement.url, iconAlt: "Retirement planning goal icon representing long-term wealth creation and future financial security", href: "https://www.finedge.in/retirement-planning" },
  { title: "Child's Education Planning", iconSrc: goalEducation.url, iconAlt: "Child education planning icon representing future education funding and goal-based investing", href: "https://www.finedge.in/how-to-plan-for-your-childs-higher-education" },
  { title: "Emergency Fund Planning", iconSrc: goalEmergency.url, iconAlt: "Emergency fund planning icon representing financial preparedness and contingency savings goals", href: "https://www.finedge.in/emergency-fund-planning" },
  { title: "Wealth Creation", iconSrc: goalWealth.url, iconAlt: "Wealth creation icon representing long-term investing, financial growth, and portfolio building", href: "https://www.finedge.in/high-growth-portfolio" },
  { title: "Home Buying Goal", iconSrc: goalHome.url, iconAlt: "Home buying goal icon representing property purchase planning through disciplined investing", href: "https://www.finedge.in/home-purchase-planning" },
  { title: "Debt Reduction & Loan Repayment", iconSrc: goalLoan.url, iconAlt: "Debt reduction and loan repayment icon representing financial discipline and liability management", href: "https://www.finedge.in/loan-repayment" },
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
    <section className="relative overflow-hidden px-4 pt-6 pb-6 sm:px-6 sm:pt-8 sm:pb-10 lg:px-8">
      {/* Dotted globe background — full fold 2 */}
      <img
        src={dottedGlobeBg}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
      />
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
          <h2 className="mt-3 whitespace-nowrap text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[2.15rem]">
            Financial Goals We Help You <em className="not-italic text-foreground/90">Plan And Invest For</em>
          </h2>
        </div>

        {/* Desktop / tablet — semicircle arc */}
        <div className="relative isolate mx-auto mt-24 hidden h-[400px] w-full max-w-[880px] md:block lg:h-[420px]">
          {/* Dotted globe backdrop — sits above and slightly behind the diagram */}
          <img
            src={financialGoalsDotmap}
            alt="Global financial goals planning illustration showing investors connected across countries and regions"
            width={1670}
            height={940}
            loading="lazy"
            className="pointer-events-none absolute left-1/2 z-0 w-[70%] max-w-[600px] -translate-x-1/2 select-none"
            style={{
              top: "-28%",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 bottom-0 z-[1] -translate-x-1/2"
            style={{
              width: "110%",
              height: "100%",
              background:
                "radial-gradient(ellipse at 50% 100%, rgba(127,209,185,0.16) 0%, rgba(127,209,185,0.05) 35%, transparent 60%)",
              maskImage:
                "radial-gradient(circle at 50% 100%, black 0%, black 50%, transparent 70%)",
              WebkitMaskImage:
                "radial-gradient(circle at 50% 100%, black 0%, black 50%, transparent 70%)",
            }}
          />
          {/* Arc connector line */}
          <svg
            aria-hidden
            className="absolute inset-0 z-[2] h-full w-full"
            viewBox="0 0 700 420"
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d="M 140 374 A 210 210 0 0 1 560 374"
              fill="none"
              stroke="rgba(127,209,185,0.4)"
              strokeWidth="1.25"
              strokeDasharray="2 5"
            />
            {wedgeAngles.map((deg, i) => {
              const rad = (deg * Math.PI) / 180;
              const cx = 350 + 210 * Math.cos(rad);
              const cy = 374 - 210 * Math.sin(rad);
              const active = activeIdx === i;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={active ? 5.5 : 4}
                  fill={active ? "rgb(127,209,185)" : "rgba(127,209,185,0.6)"}
                  style={{ transition: "all 600ms cubic-bezier(0.22,1,0.36,1)" }}
                />
              );
            })}
          </svg>

          {/* Centre dome */}
          <div
            className="absolute left-1/2 bottom-0 z-[4] -translate-x-1/2 rounded-t-full border border-border bg-white/85 px-10 pt-9 pb-5 text-center shadow-[0_-10px_30px_-18px_rgba(20,30,60,0.18)] backdrop-blur"
            style={{ width: 325, height: 175 }}
          >
            <div className="mt-5 text-xl font-semibold tracking-tight text-foreground lg:text-[1.35rem]">
              FINANCIAL <span className="text-secondary">GOALS</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Plan. Invest. Achieve.</p>
            <div className="mx-auto mt-2.5 h-[2px] w-12 bg-secondary/70" />
          </div>

          {/* Goal wedges — anchored so the bottom of each card sits on the arc */}
          {GOALS.map((g, i) => {
            const deg = wedgeAngles[i];
            const rad = (deg * Math.PI) / 180;
            const radius = 235; // distance from arc centre to card bottom
            // arc centre in container px: x=50% (440px scale-independent via left:50%+offset), y=374/420 of height
            // We instead position relative to container using percentages of the same viewBox math.
            const cxPct = ((350 + radius * Math.cos(rad)) / 700) * 100;
            const cyPct = ((374 - radius * Math.sin(rad)) / 420) * 100;
            const active = activeIdx === i;
            const isHover = hovered === i;
            const lifted = active || isHover;
            return (
              <a
                key={g.title}
                href={g.href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group absolute z-[5] flex flex-col items-center justify-center gap-2.5 rounded-xl border border-border bg-white/85 px-3.5 py-3.5 text-center backdrop-blur transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                style={{
                  width: 138,
                  height: 138,
                  left: `${cxPct}%`,
                  top: `${cyPct}%`,
                  transform: `translate(-50%, -100%) translateY(${lifted ? -4 : 0}px) scale(${lifted ? 1.05 : 1})`,
                  borderColor: lifted ? "rgba(127,209,185,0.65)" : undefined,
                  boxShadow: lifted
                    ? "0 14px 30px -16px rgba(127,209,185,0.55), 0 0 0 1px rgba(127,209,185,0.35)"
                    : "0 4px 14px -10px rgba(20,30,60,0.15)",
                  background: lifted
                    ? "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(232,247,242,0.9))"
                    : undefined,
                }}
              >
                <div
                  className="grid h-10 w-10 place-items-center rounded-full ring-1 transition-all duration-500"
                  style={{
                    background: lifted ? "rgba(127,209,185,0.20)" : "rgba(127,209,185,0.10)",
                    boxShadow: `inset 0 0 0 1px rgba(127,209,185,0.35)`,
                  }}
                >
                  <img src={g.iconSrc} alt={g.iconAlt} className="h-6 w-6 object-contain" />
                </div>
                <h3 className="text-[12px] font-semibold leading-tight tracking-tight text-foreground lg:text-[13px]">
                  {g.title}
                </h3>
              </a>
            );
          })}
        </div>


        {/* Mobile — responsive grid fallback keeping the same interaction */}
        <div className="relative isolate mt-8 grid grid-cols-2 gap-4 overflow-hidden pt-24 md:hidden">
          <img
            src={financialGoalsDotmap}
            alt="Global financial goals planning illustration showing investors connected across countries and regions"
            width={1670}
            height={940}
            loading="lazy"
            className="pointer-events-none absolute left-1/2 top-[-18%] z-0 w-[180%] max-w-none -translate-x-1/2 select-none"
          />
          {GOALS.map((g, i) => {
            const active = activeIdx === i;
            return (
              <a
                key={g.title}
                href={g.href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="relative z-[2] flex flex-col items-center gap-3 rounded-2xl border border-border bg-white/80 p-4 text-center transition-all duration-500"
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
                  <img src={g.iconSrc} alt={g.iconAlt} className="h-6 w-6 object-contain" />
                </div>
                <h3 className="text-[13px] font-semibold leading-tight text-foreground">
                  {g.title}
                </h3>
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
  imageAlt: string;
};

const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: "01",
    title: "Personalisation",
    description:
      "Your Investment Manager understands your goals, priorities, and concerns before building a plan around them.",
    image: journeyPersonalization,
    imageAlt: "Personalised investment planning illustration showing investor profile and goal-based financial planning",
  },
  {
    number: "02",
    title: "Understanding Your Finances",
    description:
      "A clear view of your income, expenses, assets, and liabilities creates the foundation for better decisions.",
    image: journeyFinances,
    imageAlt: "Financial health dashboard showing income, savings, expenses, and investment planning metrics",
  },
  {
    number: "03",
    title: "Building The Right Mindset",
    description:
      "The right expectations and risk understanding help you stay disciplined through market ups and downs.",
    image: journeyMindset,
    imageAlt: "Behavioural investing framework illustrating discipline, risk awareness, and long-term investing habits",
  },
  {
    number: "04",
    title: "Defining Your Goals",
    description:
      "Clear goals give every investment a purpose, make progress measurable, and keep you focused through volatility.",
    image: journeyGoals,
    imageAlt: "Financial goals planning dashboard showing education, emergency fund, tax saving, and life goals",
  },
  {
    number: "05",
    title: "Aligning Investments",
    description:
      "Investments are selected and aligned based on your goals, risk profile, timelines, and requirements.",
    image: serviceImg4,
    imageAlt: "Investment portfolio allocation dashboard linking investments to specific financial goals and priorities",
  },
  {
    number: "06",
    title: "Time-Bound Reviews",
    description:
      "Your plan is reviewed when life changes, return expectations shift, or alignment needs to be reassessed.",
    image: journeyReviews,
    imageAlt: "Portfolio review framework illustrating periodic investment reviews and goal tracking over time",
  },
];


function JourneyRow({
  steps,
  startIndex,
  openIndices,
  onHoverChange,
}: {
  steps: JourneyStep[];
  startIndex: number;
  openIndices: Set<number>;
  onHoverChange: (hovering: boolean) => void;
}) {
  return (
    <div className="flex w-full flex-col gap-4 md:h-[320px] md:flex-row">
      {steps.map((step, i) => {
        const globalIdx = startIndex + i;
        const isActive = openIndices.has(globalIdx);
        return (
          <div
            key={step.number}
            onMouseEnter={() => onHoverChange(true)}
            onMouseLeave={() => onHoverChange(false)}
            tabIndex={0}
            className={`group relative overflow-hidden rounded-2xl border bg-white outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 md:flex-1 md:basis-0 md:min-w-0 ${
              isActive
                ? "shadow-[0_24px_60px_-28px_rgba(20,30,60,0.28)] border-border-strong"
                : "shadow-[0_1px_0_rgba(20,30,60,0.04),0_12px_30px_-22px_rgba(20,30,60,0.18)] border-border"
            }`}
            style={{
              flexGrow: isActive ? 2.2 : 1,
              transition:
                "flex-grow 1000ms cubic-bezier(0.22,1,0.36,1), box-shadow 600ms ease, border-color 600ms ease",
              willChange: "flex-grow",
              animation: `service-card-in 0.6s cubic-bezier(0.22,1,0.36,1) ${globalIdx * 70}ms both`,
            }}
          >
            <div className="relative flex h-full min-h-[260px] gap-5 p-5 sm:p-6 md:min-h-0">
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

              <div
                aria-hidden={!isActive}
                className="pointer-events-none hidden h-full shrink-0 overflow-hidden rounded-xl md:block"
                style={{
                  width: isActive ? "55%" : "0%",
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "translateX(0)" : "translateX(12px)",
                  transition:
                    "width 1000ms cubic-bezier(0.22,1,0.36,1), opacity 800ms ease 120ms, transform 1000ms cubic-bezier(0.22,1,0.36,1)",
                  willChange: "width, opacity, transform",
                }}
              >
                <img
                  src={step.image}
                  alt={step.imageAlt}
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
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set());
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const nextIndexRef = useRef(0);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const totalSteps = JOURNEY_STEPS.length;
  const prefersReducedRef = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    prefersReducedRef.current = prefersReduced;
    if (prefersReduced) {
      setOpenIndices(new Set(JOURNEY_STEPS.map((_, i) => i)));
      nextIndexRef.current = totalSteps;
    }
  }, [totalSteps]);

  // Restart cascade when section re-enters the viewport
  useEffect(() => {
    if (prefersReducedRef.current) return;
    const el = wrapperRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
          } else {
            // fully left → reset so it can replay on return
            if (entry.intersectionRatio === 0) {
              setInView(false);
              nextIndexRef.current = 0;
              setOpenIndices(new Set());
            }
          }
        }
      },
      { threshold: [0, 0.25] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (isPaused) return;

    if (nextIndexRef.current >= totalSteps) {
      const restartTimer = window.setTimeout(() => {
        nextIndexRef.current = 0;
        setOpenIndices(new Set());
      }, 3000);
      return () => window.clearTimeout(restartTimer);
    }

    const delay = nextIndexRef.current === 0 ? 600 : 3000;
    const timer = window.setTimeout(() => {
      const idx = nextIndexRef.current;
      setOpenIndices(() => new Set([idx]));
      nextIndexRef.current = idx + 1;
    }, delay);
    return () => window.clearTimeout(timer);
  }, [inView, isPaused, openIndices, totalSteps]);

  const handleHoverChange = (hovering: boolean) => {
    if (nextIndexRef.current >= totalSteps) return;
    setIsPaused(hovering);
  };

  return (
    <div ref={wrapperRef} className="flex flex-col gap-4 md:gap-5">
      <JourneyRow
        steps={JOURNEY_STEPS.slice(0, 3)}
        startIndex={0}
        openIndices={openIndices}
        onHoverChange={handleHoverChange}
      />
      <JourneyRow
        steps={JOURNEY_STEPS.slice(3, 6)}
        startIndex={3}
        openIndices={openIndices}
        onHoverChange={handleHoverChange}
      />
    </div>
  );
}



function JourneySection() {
  const { ref: headingRef, visible: headingVisible } = useInView<HTMLDivElement>(0.2);
  return (
    <section className="relative overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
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
            href="/signup"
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

const HERO_STATS_FALLBACK: StatItem[] = [
  { target: 45000, prefix: "₹", suffix: " Cr+", format: "comma", label: "Goals Under Management" },
  { target: 8200, suffix: "+", format: "comma", label: "Retirement Goals" },
  { target: 10200, suffix: "+", format: "comma", label: "Child Education Goals" },
];

function useHeroStats(): StatItem[] {
  const goals = useGlobalNumber("goals_under_management", 45000);
  const retirement = useGlobalNumber("retirement_goals_total", 8200);
  const education = useGlobalNumber("child_education_goals_total", 10200);
  return [
    { ...HERO_STATS_FALLBACK[0], target: goals },
    { ...HERO_STATS_FALLBACK[1], target: retirement },
    { ...HERO_STATS_FALLBACK[2], target: education },
  ];
}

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
      className="mx-auto grid max-w-4xl grid-cols-1 gap-y-10 sm:grid-cols-3 sm:gap-y-0"
      style={active ? { animation: "service-card-in 1000ms cubic-bezier(0.22,1,0.36,1) both" } : undefined}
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
        <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
          <span className="text-black">Investing Built Around Your</span>{" "}
          <span className="text-secondary">Financial Goals</span>
        </h1>
        <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Whether you are planning for retirement, your child’s education, financial independence, buying a home, or long-term wealth creation, FinEdge helps you invest with purpose, structure, and discipline.
        </p>

        <div className="mt-9 flex justify-center">

          <a
            href="/signup"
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
          <HighlightedStatStrip stats={useHeroStats()} />
        </div>
      </div>
    </section>
  );
}


function FaqSection() {
  return (
    <section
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
            className="w-full"
          >
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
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

function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <ServicesHero />
        <GoalsSection />
        <JourneySection />
        <ServicesSection />
        <WhoShouldInvestSection />
        <ServicesCTA />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}



