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

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <HeroAura />
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/80 px-3 py-1 text-xs font-medium text-foreground/70 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
              Human Expertise · AI Intelligence · Technology Infrastructure
            </span>
            <h1 className="mt-6 text-balance font-display text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[4.5rem]">
              Investing,{" "}
              <span className="italic text-secondary">reimagined</span>{" "}
              as an intelligent ecosystem.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              FinEdge combines seasoned human advisors, applied AI, and our
              proprietary DiA platform into one disciplined system — built for
              long-term wealth that compounds across decades.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
              <a
                href={SIGNUP_URL}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background shadow-[0_8px_28px_-12px_oklch(0.20_0.02_260/0.4)] transition-transform hover:-translate-y-0.5"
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

            <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-4">
              {[
                { v: "13+", l: "Years AMFI-registered" },
                { v: "Human", l: "+ AI + Technology" },
                { v: "DiA", l: "Proprietary platform" },
                { v: "Goal-led", l: "Investing system" },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="font-display text-2xl font-semibold text-foreground">
                    {s.v}
                  </dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {s.l}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroAura() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      <div
        className="absolute -top-32 left-1/2 h-[680px] w-[1100px] -translate-x-1/2 opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, var(--aura-lime) 0%, transparent 65%), radial-gradient(closest-side at 70% 40%, var(--aura-peach) 0%, transparent 60%), radial-gradient(closest-side at 25% 55%, var(--aura-lavender) 0%, transparent 60%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-[680px] opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(0.20 0.02 260 / 1) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.20 0.02 260 / 1) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, black 30%, transparent 80%)",
        }}
      />
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* Aura behind cards */}
      <div
        className="absolute inset-6 rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(closest-side at 30% 30%, var(--aura-pink) 0%, transparent 65%), radial-gradient(closest-side at 75% 60%, var(--aura-lavender) 0%, transparent 60%), radial-gradient(closest-side at 50% 80%, var(--aura-peach) 0%, transparent 60%)",
          filter: "blur(40px)",
        }}
        aria-hidden
      />

      {/* Card 1 — Goal */}
      <div className="absolute left-2 top-6 w-[64%] rotate-[-4deg] rounded-2xl border border-border bg-surface/95 p-4 shadow-[0_20px_50px_-20px_oklch(0.20_0.02_260/0.35)] backdrop-blur">
        <div className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <Target size={12} className="text-secondary" /> Life goal
        </div>
        <div className="mt-2 font-display text-base font-semibold text-foreground">
          Children's education · 2038
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full w-[42%] rounded-full bg-primary" />
        </div>
        <div className="mt-2 flex justify-between text-[0.7rem] text-muted-foreground">
          <span>On track</span>
          <span className="font-medium text-foreground">42%</span>
        </div>
      </div>

      {/* Card 2 — Allocation */}
      <div className="absolute right-0 top-[34%] w-[62%] rotate-[3deg] rounded-2xl border border-border bg-surface/95 p-4 shadow-[0_20px_50px_-20px_oklch(0.20_0.02_260/0.35)] backdrop-blur">
        <div className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <BrainCircuit size={12} className="text-secondary" /> AI allocation
        </div>
        <div className="mt-3 flex h-2 w-full overflow-hidden rounded-full">
          <div className="h-full bg-secondary" style={{ width: "55%" }} />
          <div className="h-full bg-primary" style={{ width: "30%" }} />
          <div className="h-full bg-foreground/30" style={{ width: "15%" }} />
        </div>
        <ul className="mt-3 space-y-1 text-[0.7rem] text-muted-foreground">
          <li className="flex justify-between"><span>Equity</span><span className="text-foreground">55%</span></li>
          <li className="flex justify-between"><span>Debt</span><span className="text-foreground">30%</span></li>
          <li className="flex justify-between"><span>Cash</span><span className="text-foreground">15%</span></li>
        </ul>
      </div>

      {/* Card 3 — Advisor */}
      <div className="absolute bottom-2 left-6 w-[58%] rotate-[-2deg] rounded-2xl border border-border bg-surface/95 p-4 shadow-[0_20px_50px_-20px_oklch(0.20_0.02_260/0.35)] backdrop-blur">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-secondary/15 text-secondary">
            <Users size={14} />
          </span>
          <div className="leading-tight">
            <div className="font-display text-sm font-semibold text-foreground">Your advisor</div>
            <div className="text-[0.7rem] text-muted-foreground">Available · DiA session</div>
          </div>
        </div>
        <div className="mt-3 rounded-lg bg-muted px-3 py-2 text-[0.7rem] text-foreground/80">
          "Let's rebalance towards your 2030 goal this quarter."
        </div>
      </div>
    </div>
  );
}


/* ---------------- 2. Problem ---------------- */

function ProblemSection() {
  const rows = [
    { who: "DIY apps", optimize: "Transaction volume", left: "No guidance, no behavioral discipline" },
    { who: "Banks", optimize: "Cross-sell quotas", left: "Conflicted advice, generic portfolios" },
    { who: "Distributors", optimize: "Product commissions", left: "Push-driven, not goal-driven" },
    { who: "Robo-advisors", optimize: "Algorithmic allocation", left: "No human in the loop when it matters" },
    { who: "Traditional advisors", optimize: "Relationship + paperwork", left: "Limited scale, limited technology" },
  ];

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionLead
          eyebrow="The gap"
          title="Most investors are sold products. Very few are given a system."
          intro="The Indian investing landscape optimizes for what's easy to sell — not for what compounds your wealth. A modern investor needs a system, not another product pitch."
        />

        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="hidden grid-cols-12 gap-4 border-b border-border bg-surface-2 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:grid">
            <div className="col-span-3">Model</div>
            <div className="col-span-4">Optimizes for</div>
            <div className="col-span-5">What the investor is left holding</div>
          </div>
          <ul>
            {rows.map((r) => (
              <li
                key={r.who}
                className="grid grid-cols-1 gap-2 border-b border-border px-6 py-5 last:border-b-0 sm:grid-cols-12 sm:gap-4 sm:py-6"
              >
                <div className="col-span-3 font-display text-base font-semibold text-foreground">{r.who}</div>
                <div className="col-span-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <XCircle size={14} className="shrink-0 text-muted-foreground/70" aria-hidden />
                  {r.optimize}
                </div>
                <div className="col-span-5 text-sm text-foreground/85">{r.left}</div>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-1 gap-2 bg-primary/[0.08] px-6 py-6 sm:grid-cols-12 sm:gap-4">
            <div className="col-span-3 font-display text-base font-semibold text-primary">FinEdge</div>
            <div className="col-span-4 flex items-center gap-2 text-sm text-foreground">
              <CheckCircle2 size={14} className="shrink-0 text-primary" aria-hidden />
              Investor outcomes, over decades
            </div>
            <div className="col-span-5 text-sm text-foreground">
              A disciplined Human + AI + Technology system, not a product pitch.
            </div>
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
