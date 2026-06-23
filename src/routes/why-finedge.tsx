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

import { globalVariablesQueryOptions } from "@/lib/global-variables";
import type { PublicGlobalVariable } from "@/lib/global-variables";

const FAQS_BASE = [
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
];

function buildTrustedAnswer(g: {
  clients: string;
  cities: string;
  countries: string;
  reviews: string;
}) {
  return `FinEdge serves more than ${g.clients} clients across ${g.cities} cities and ${g.countries} countries. We have also received ${g.reviews} Google reviews from clients sharing their experiences with our approach, service, and long-term guidance. Combined with our client-first philosophy and goal-based investing framework, these relationships have helped us earn the trust of investors in India and around the world.`;
}

function buildFaqs(g: {
  clients: string;
  cities: string;
  countries: string;
  reviews: string;
}) {
  return [
    ...FAQS_BASE,
    {
      question: "Is FinEdge a trusted investment platform?",
      answer: buildTrustedAnswer(g),
    },
  ];
}

function fmtPlus(raw: string, fb: string): string {
  const n = Number(raw.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(n)) return fb;
  return `${n.toLocaleString("en-IN")}+`;
}

const STAT_FALLBACK = {
  clients: "21,000+",
  cities: "1,800+",
  countries: "90+",
  reviews: "2,000+",
};

export const Route = createFileRoute("/why-finedge")({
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
      stats: {
        clients: fmtPlus(get("clients_total", "21000"), STAT_FALLBACK.clients),
        cities: fmtPlus(get("cities_total", "1800"), STAT_FALLBACK.cities),
        countries: fmtPlus(get("countries_served", "90"), STAT_FALLBACK.countries),
        reviews: fmtPlus(get("google_reviews_total", "2000"), STAT_FALLBACK.reviews),
      },
    };
  },
  head: ({ loaderData }) => {
    const stats = loaderData?.stats ?? STAT_FALLBACK;
    const faqs = buildFaqs(stats);
    return {
    meta: [
      { title: "Why Choose FinEdge for Investment Planning in India" },
      {
        name: "description",
        content:
          "Explore how FinEdge supports investors with investment planning, portfolio review, SIP planning, and long-term wealth creation.",
      },
      { property: "og:title", content: "Why Choose FinEdge for Investment Planning in India" },
      {
        property: "og:description",
        content:
          "Explore how FinEdge supports investors with investment planning, portfolio review, SIP planning, and long-term wealth creation.",
      },
      { property: "og:url", content: "https://www.finedge.in/why-finedge" },
      { name: "twitter:title", content: "Why Choose FinEdge for Investment Planning in India" },
      {
        name: "twitter:description",
        content:
          "Explore how FinEdge supports investors with investment planning, portfolio review, SIP planning, and long-term wealth creation.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.finedge.in/why-finedge" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": "https://www.finedge.in/why-finedge#webpage",
          url: "https://www.finedge.in/why-finedge",
          name: "Why Choose FinEdge for Investment Planning in India",
          description:
            "Explore how FinEdge supports investors with investment planning, portfolio review, SIP planning, and long-term wealth creation.",
          isPartOf: { "@id": "https://www.finedge.in/#website" },
          about: { "@id": "https://www.finedge.in/#organization" },
          publisher: { "@id": "https://www.finedge.in/#organization" },
          inLanguage: "en-IN",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.finedge.in/" },
            { "@type": "ListItem", position: 2, name: "Why FinEdge", item: "https://www.finedge.in/why-finedge" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": "https://www.finedge.in/why-finedge#faqpage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }),
      },
    ],
    };
  },
  component: WhyFinEdgePage,
});


type Testimonial = {
  name: string;
  title: string;
  description: string;
  image: string;
};

const TESTIMONIALS: (Testimonial & { alt: string })[] = [
  {
    name: "Yasser Khan",
    title: "Investing in India as an NRI",
    description:
      "Based in Dubai, Yasser shares how FinEdge helped him invest confidently from abroad through a personalized, goal-based process and disciplined portfolio management.",
    image: yasserAsset.url,
    alt: "NRI investor Yasser Khan shares his experience with goal-based investing and portfolio guidance",
  },
  {
    name: "Ritu Sirohi",
    title: "Investing for Defence Families",
    description:
      "Ritu shares how FinEdge's customized guidance helped her manage investments effectively as a defence spouse, balancing long-term goals with a dynamic lifestyle.",
    image: rituAsset.url,
    alt: "Defence family investor Ritu Sirohi shares her experience with personalized investment planning",
  },
];


function TestimonialCard({ t, index }: { t: Testimonial & { alt: string }; index: number }) {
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
          alt={t.alt}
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
  className,
}: {
  text: string;
  className?: string;
}) {
  // Render the full text statically so it is visible in the initial HTML
  // without depending on JavaScript.
  return <span className={className}>{text}</span>;
}

function WhyFinEdgeHero() {
  const ref = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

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
              animation: "wf-line-grow 1200ms 0ms cubic-bezier(0.22,1,0.36,1) both",
            }}
          />

          <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-5 lg:gap-5">
            {[
              { q: "Hyper-customisation or scale?", img: icon1.url, alt: "Personalized investment planning tailored to individual financial goals and life stages" },
              { q: "Human expertise or technology & AI?", img: icon2.url, alt: "Human expertise supported by technology and AI for better investing decisions" },
              { q: "Collaboration or convenience?", img: icon3.url, alt: "Collaborative investing experience connecting investors, goals, portfolios and guidance" },
              { q: "Advice-free or conflict-free?", img: icon4.url, alt: "Conflict-free investment approach focused on investor outcomes rather than product targets" },
              { q: "Goal-led or product-led?", img: icon5.url, alt: "Goal-based investing framework aligned with long-term financial goals and wealth creation" },
            ].map((item, i) => (
              <li
                key={item.q}
                className="relative flex flex-col items-center text-center"
                style={{
                  animation: `wf-card-in 700ms ${i * 200}ms cubic-bezier(0.22,1,0.36,1) both`,
                }}
              >
                <div
                  className="relative flex h-14 w-14 items-center justify-center rounded-xl border bg-white shadow-[0_1px_0_rgba(255,255,255,0.7),0_10px_24px_-14px_rgba(20,60,40,0.35)] transition-transform duration-300 hover:-translate-y-0.5"
                  style={{ borderColor: "rgba(47,107,86,0.22)" }}
                >
                  <img src={item.img} alt={item.alt} className="h-8 w-8 object-contain" />
                </div>
                <p className="mt-5 max-w-[16rem] text-[0.95rem] font-medium leading-snug text-foreground/85">
                  {item.q}
                </p>
              </li>
            ))}

          </ol>

        </div>

        <p className="mt-10 inline-block text-xl font-bold tracking-tight text-foreground sm:text-2xl lg:text-[1.6rem]">
          <TypewriterText text="FinEdge was built so you don't have to compromise" />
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


function FaqSection() {
  const { stats } = Route.useLoaderData();
  const faqs = buildFaqs(stats);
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
            {faqs.map((faq, i) => (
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
                href="/signup"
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
