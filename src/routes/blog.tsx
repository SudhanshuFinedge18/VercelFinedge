import { useState, useCallback, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import useEmblaCarousel from "embla-carousel-react";
import goalBasedSipImg from "@/assets/blog/goal-based-sip.png";

import techEnabledInvestingImg from "@/assets/blog/tech-enabled-investing.jpg.asset.json";
import personalFinanceImg from "@/assets/blog/personal-finance.png";
import investingBiasesImg from "@/assets/blog/investing-biases.png";
import aiHumanExpertiseImg from "@/assets/blog/ai-human-expertise.png";
import coreVsSatelliteImg from "@/assets/blog/core-vs-satellite.png";
import indianArmy from "@/assets/contact-videos/indian-army.png.asset.json";
import noSalesTargets from "@/assets/contact-videos/no-sales-targets.png.asset.json";
import personalisation from "@/assets/contact-videos/personalisation.png.asset.json";
import misSelling from "@/assets/contact-videos/mis-selling.png.asset.json";
import merchantNavy from "@/assets/contact-videos/merchant-navy.png.asset.json";
import stopYourSip from "@/assets/contact-videos/stop-your-sip.png.asset.json";
import etAwardImg from "@/assets/blog/et-award.png.asset.json";
import diaAwardImg from "@/assets/blog/dia-award.jpg.asset.json";
import finedgeAppImg from "@/assets/blog/finedge-app.png.asset.json";

const JOURNEY_VIDEOS = [
  { title: "Investment Planning for the Indian Army", src: indianArmy.url, href: "https://www.instagram.com/finedge.in/" },
  { title: "Why FinEdge has No Sales Targets", src: noSalesTargets.url, href: "https://www.instagram.com/finedge.in/" },
  { title: "Importance of Personalisation", src: personalisation.url, href: "https://www.instagram.com/finedge.in/" },
  { title: "Mis-selling in the Financial Industry", src: misSelling.url, href: "https://www.instagram.com/finedge.in/" },
  { title: "Investment Planning for the Merchant Navy", src: merchantNavy.url, href: "https://www.instagram.com/finedge.in/" },
  { title: "Should you Stop your SIP?", src: stopYourSip.url, href: "https://www.instagram.com/finedge.in/" },
];
import {
  Search,
  Star,
  FileText,
  Calendar,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";


export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — FinEdge" },
      { name: "description", content: "Insights, frameworks, and perspectives on intelligent investing from the FinEdge team." },
      { property: "og:title", content: "Blog — FinEdge" },
      { property: "og:description", content: "Insights and perspectives from FinEdge." },
    ],
  }),
  component: BlogPage,
});

const CATEGORIES = [
  "All",
  "Correct Investing Practices",
  "ELSS",
  "Financial Advisor / Role of an Advisor",
  "Financial Goals",
  "Financial Planning",
  "Health Insurance",
  "Investing Behaviour",
  "Markets",
  "Mutual Funds",
  "NRI Investing",
  "Portfolio Review",
  "Retirement Planning",
  "Risk Management",
  "SIP Investing",
  "Technology & Investing",
  "Videos",
  "Women & Investing",
];

const FEATURED_ARTICLES = [
  {
    tag: "RECOGNITION",
    tagColor: "bg-primary text-primary-foreground",
    title: "FinEdge Recognised Among ET Edge Bharat's Best to a Billion",
    date: "27th March 2026",
    readTime: "4 min read",
    image: etAwardImg.url,
    href: "https://www.finedge.in/blog/mutual-funds/et-bharats-best-to-a-billion-finedge-recognition",
  },
  {
    tag: "AWARDS",
    tagColor: "bg-primary text-primary-foreground",
    title: "FinEdge's 'DiA' Wins Economic Times BFSI FinNext 2025 Award for Innovative Wealth Planning",
    date: "23rd June 2025",
    readTime: "3 min read",
    image: diaAwardImg.url,
    href: "https://www.finedge.in/blog/financial-planning/wealth-planning-platform-dia-et-bfsi-award",
  },
  {
    tag: "TECHNOLOGY",
    tagColor: "bg-primary text-primary-foreground",
    title: "FinEdge App: Invest With Clarity, Stay Disciplined, Achieve Your Goals",
    date: "8th December 2025",
    readTime: "4 min read",
    image: finedgeAppImg.url,
    href: "https://www.finedge.in/blog/technology-investing/finedge-app",
  },
];

const LATEST_ARTICLES = [
  {
    category: "MUTUAL FUNDS",
    title: "Why Long-Term SIP Investing Works Better When It Is Linked to Real Goals",
    excerpt: "Goal-based SIPs help investors stay disciplined through market volatility. Purpose drives the behaviour that compounds long-term wealth.",
    date: "Jun 11, 2026",
    readTime: "3 min read",
    image: goalBasedSipImg,
    href: "https://www.finedge.in/blog/mutual-funds/goal-based-sip-investing",
  },
  {
    category: "TECHNOLOGY & INVESTING",
    title: "Tech-Enabled Investing in India: How FinEdge's Dreams into Action Platform Stands Apart",
    excerpt: "Technology has made investing convenient, but long-term wealth creation still needs more. The Dreams into Action platform combines technology with expert-led, goal-focused investing support to bridge that gap.",
    date: "Jun 18, 2025",
    readTime: "2 min read",
    image: techEnabledInvestingImg.url,
    href: "https://www.finedge.in/blog/technology-investing/tech-enabled-investing-india",
  },
  {
    category: "MUTUAL FUNDS",
    title: "The Right Way to Think About Personal Finance Decisions",
    excerpt: "Personal finance is less about products and more about clarity. Learn the mindset that makes every money decision easier.",
    date: "Jun 03, 2026",
    readTime: "5 min read",
    image: personalFinanceImg,
    href: "https://www.finedge.in/blog/mutual-funds/personal-finance-decisions",
  },
  {
    category: "MUTUAL FUNDS",
    title: "Investing Biases: Emotional Investing Mistakes to Avoid",
    excerpt: "Behavioural biases quietly shape investing outcomes. Recognising them is the foundation of disciplined, long-term wealth creation.",
    date: "May 28, 2026",
    readTime: "6 min read",
    image: investingBiasesImg,
    href: "https://www.finedge.in/blog/mutual-funds/investing-biases-emotional-investing-mistakes",
  },
  {
    category: "MUTUAL FUNDS",
    title: "AI and Human Expertise in Investing: Why Balance Matters",
    excerpt: "Technology brings speed and scale, but human judgment and empathy anchor long-term financial planning. The right balance drives better outcomes.",
    date: "May 25, 2026",
    readTime: "5 min read",
    image: aiHumanExpertiseImg,
    href: "https://www.finedge.in/blog/mutual-funds/ai-and-human-expertise-in-investing",
  },
  {
    category: "MUTUAL FUNDS",
    title: "Core vs Satellite Investing: Understanding the Difference",
    excerpt: "A core-and-satellite approach blends stability with opportunity. Learn how to structure your portfolio, pick the right funds, and avoid common mistakes.",
    date: "May 22, 2026",
    readTime: "5 min read",
    image: coreVsSatelliteImg,
    href: "https://www.finedge.in/blog/mutual-funds/core-vs-satellite-investing",
  },
];

/* ---------- decorative wave background ---------- */
function WaveBg() {
  return (
    <svg
      className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 opacity-40"
      width="520"
      height="320"
      viewBox="0 0 520 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M60 280 C 120 200, 200 120, 320 100 S 480 160, 500 80"
        stroke="var(--primary)"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
      />
      <path
        d="M40 260 C 100 180, 180 100, 300 80 S 460 140, 480 60"
        stroke="var(--secondary)"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.25"
      />
      <path
        d="M80 300 C 140 220, 220 140, 340 120 S 500 180, 520 100"
        stroke="var(--primary)"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.2"
      />
      <circle cx="480" cy="80" r="3" fill="var(--primary)" opacity="0.3" />
      <circle cx="460" cy="140" r="2" fill="var(--secondary)" opacity="0.25" />
      <circle cx="500" cy="100" r="2.5" fill="var(--primary)" opacity="0.2" />
    </svg>
  );
}

/* ---------- featured carousel ---------- */
function FeaturedCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-5">
          {FEATURED_ARTICLES.map((article, i) => {
            const cardContent = (
              <>
                {/* image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                  {article.image && (
                    <img
                      src={article.image}
                      alt={article.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <span className={`absolute left-4 top-4 rounded-md px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${article.tagColor}`}>
                    {article.tag}
                  </span>
                </div>
                {/* text */}
                <div className="p-5">
                  <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </>
            );
            return (
              <div key={i} className="min-w-0 flex-[0_0_100%] sm:flex-[0_0_48%] lg:flex-[0_0_32%]">
                {article.href ? (
                  <a
                    href={article.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block overflow-hidden rounded-2xl border border-border bg-card"
                  >
                    {cardContent}
                  </a>
                ) : (
                  <article className="group relative overflow-hidden rounded-2xl border border-border bg-card">
                    {cardContent}
                  </article>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* arrows */}
      <button
        onClick={scrollPrev}
        className="absolute -left-3 top-1/3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-sm transition-colors hover:bg-surface-2"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-4 w-4 text-foreground" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute -right-3 top-1/3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-sm transition-colors hover:bg-surface-2"
        aria-label="Next slide"
      >
        <ChevronRight className="h-4 w-4 text-foreground" />
      </button>

      {/* dots */}
      <div className="mt-5 flex justify-center gap-2">
        {FEATURED_ARTICLES.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === selected ? "w-6 bg-primary" : "w-1.5 bg-border-strong"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------- page ---------- */
function BlogPage() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        {/* ===== Hero ===== */}
        <section className="relative overflow-hidden border-b border-border">
          <WaveBg />
          <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
              {/* left: heading */}
              <div className="max-w-lg">
                <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
                  Blogs
                </h1>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">
                  Practical insights, real strategies, and timeless principles to help you invest with clarity, discipline, and purpose.
                </p>
              </div>
              {/* right: search */}
              <div className="w-full max-w-sm lg:mt-2">
                <div className="flex items-center gap-2 rounded-full border border-border-strong bg-surface-2/60 px-4 py-2.5 backdrop-blur-sm">
                  <Search className="h-4 w-4 text-muted-foreground shrink-0" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
                  />
                  <button className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90">
                    <Search className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Category pills ===== */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {CATEGORIES.map((c, i) => (
                <button
                  key={c}
                  onClick={() => setActiveCategory(i)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                    i === activeCategory
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border-strong text-foreground/70 hover:text-foreground hover:border-border"
                  }`}
                >
                  {c}
                </button>
              ))}
              <button className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full border border-border-strong text-muted-foreground hover:text-foreground transition-colors">
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* ===== Featured Insights ===== */}
        <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-primary fill-primary" />
              <h2 className="text-sm font-semibold tracking-tight text-foreground">Featured Insights</h2>
            </div>
          </div>
          <FeaturedCarousel />
        </section>

        {/* divider */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="h-px bg-border" />
        </div>

        {/* ===== Latest Articles ===== */}
        <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold tracking-tight text-foreground">Latest Articles</h2>
            </div>
            <a
              href="#"
              className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              View all articles
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LATEST_ARTICLES.map((article, i) => (
              <article
                key={i}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-border-strong"
              >
                {/* image */}
                {article.image ? (
                  <a
                    href={article.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block aspect-[16/10] overflow-hidden bg-surface-2"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </a>
                ) : (
                  <div className="aspect-[16/10] bg-surface-2" />
                )}
                {/* content */}
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {article.category}
                  </span>
                  <h3 className="mt-2 text-base font-semibold leading-snug tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </span>
                    </div>
                    <button className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="https://www.finedge.in/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              View all articles
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* ===== Investing Journey — video carousel ===== */}
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Explore More Investing Insights
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
                From behavioural finance to goal-based investing, continue your learning journey through our latest content.
              </p>
            </div>
          </div>

          <div className="relative mt-8 sm:mt-10">
            <div
              id="blog-journey-carousel"
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:gap-5"
              style={{ scrollbarWidth: "none" }}
            >
              {JOURNEY_VIDEOS.map((v) => (
                <a
                  key={v.title}
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={v.title}
                  className="group relative aspect-square w-[75vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-surface-2 sm:w-[45vw] md:w-[30vw] lg:w-[22vw]"
                >
                  <img
                    src={v.src}
                    alt={v.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollBlogJourney("left")}
              className="absolute -left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background text-foreground shadow-md transition-colors hover:bg-surface-2 sm:-left-4 sm:h-11 sm:w-11"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBlogJourney("right")}
              className="absolute -right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background text-foreground shadow-md transition-colors hover:bg-surface-2 sm:-right-4 sm:h-11 sm:w-11"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function scrollBlogJourney(direction: "left" | "right") {
  const el = document.getElementById("blog-journey-carousel");
  if (!el) return;
  const scrollAmount = el.clientWidth * 0.85;
  el.scrollBy({
    left: direction === "left" ? -scrollAmount : scrollAmount,
    behavior: "smooth",
  });
}

