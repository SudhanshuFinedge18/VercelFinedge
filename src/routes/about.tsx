import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowRight, Users, Target, Heart, Brain, MessageSquare } from "lucide-react";
import circuitBg from "@/assets/finedge-circuit-bg.png.asset.json";

const SIGNUP_URL = "https://www.finedge.in/sign-up";
const CONTACT_URL = "https://www.finedge.in/contact-us";

const BRAND = "#2F6B56";
const BRAND_SOFT = "rgba(47,107,86,0.08)";
const BRAND_BORDER = "rgba(47,107,86,0.22)";

export const Route = createFileRoute("/about")({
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
        <BeliefsSection />
        <MeansForClientsSection />
        <EcosystemSection />
        <QuietProofSection />
        <ConvictionSection />
        <NoteSection />
      </main>
      <SiteFooter />

      <style>{`
        @keyframes ab-fade-up { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes ab-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes ab-line-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .ab-in { animation: ab-fade-up 800ms cubic-bezier(0.22,1,0.36,1) both; }
        .ab-fade { animation: ab-fade 900ms ease-out both; }
        .ab-underline::after {
          content: "";
          display: block;
          height: 2px;
          width: 56px;
          margin-top: 14px;
          background: ${BRAND};
          transform-origin: left center;
          animation: ab-line-grow 900ms 200ms cubic-bezier(0.22,1,0.36,1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .ab-in, .ab-fade { animation: none !important; opacity: 1 !important; transform: none !important; }
          .ab-underline::after { animation: none !important; transform: none !important; }
        }
      `}</style>
    </div>
  );
}

/* ---------- Shared bits ---------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]"
      style={{ background: BRAND_SOFT, color: BRAND, border: `1px solid ${BRAND_BORDER}` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: BRAND }} />
      {children}
    </span>
  );
}

/* ---------------- 1. Hero ---------------- */

function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-no-repeat bg-cover bg-center opacity-[0.22]"
        style={{ backgroundImage: `url(${circuitBg.url})` }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 12% 0%, rgba(127,209,185,0.18), transparent 60%), radial-gradient(50% 40% at 90% 100%, rgba(212,200,236,0.18), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-32">
        <div className="ab-in">
          <Eyebrow>About FinEdge</Eyebrow>
        </div>
        <h1
          className="ab-underline mt-6 max-w-4xl text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl ab-in"
          style={{ animationDelay: "120ms" }}
        >
          Investing is not just numbers; life is not an{" "}
          <span style={{ color: BRAND }}>Excel sheet</span>.
        </h1>
        <p
          className="mt-8 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground ab-in"
          style={{ animationDelay: "240ms" }}
        >
          Great portfolios must account for dreams, emotions, and the realities of the investor.
        </p>
      </div>
    </section>
  );
}

/* ---------------- 2. Why We Built ---------------- */

function WhyBuiltSection() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="ab-in">
            <Eyebrow>Our Origin</Eyebrow>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Why we built FinEdge
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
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

          <div className="ab-in" style={{ animationDelay: "120ms" }}>
            <Eyebrow>What We Believe</Eyebrow>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Principles, not slogans
            </h2>
            <div className="mt-6 space-y-8">
              {BELIEFS.map((b, i) => (
                <div
                  key={b.title}
                  className="flex gap-4 ab-in"
                  style={{ animationDelay: `${200 + i * 90}ms` }}
                >
                  <div
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    style={{ background: BRAND_SOFT, color: BRAND, border: `1px solid ${BRAND_BORDER}` }}
                  >
                    <b.icon size={16} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold tracking-tight">{b.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
                  </div>
                </div>
              ))}
            </div>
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
    icon: Users,
  },
  {
    title: "Process matters as much as outcomes.",
    body: "Good investing is not built on noise or short-term reactions. It is built on clarity, discipline, and continuity over time.",
    icon: Target,
  },
  {
    title: "Behaviour matters as much as asset allocation.",
    body: "Long-term wealth is shaped not just by what you invest in, but by how steadily and thoughtfully you stay the course.",
    icon: Heart,
  },
  {
    title: "Technology should support judgement, not replace it.",
    body: "Used well, it should bring structure, continuity, and intelligence to the investing journey — while human judgement remains central.",
    icon: Brain,
  },
];

/* ---------------- 3. Beliefs grid ---------------- */

function BeliefsSection() {
  return (
    <section className="border-b border-border bg-surface-2/40">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="ab-in">
          <Eyebrow>Our Philosophy</Eyebrow>
        </div>
        <h2 className="mt-4 max-w-2xl font-display text-2xl font-semibold tracking-tight sm:text-3xl ab-in" style={{ animationDelay: "80ms" }}>
          Principles that shape every decision we make
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BELIEFS.map((b, i) => (
            <div
              key={i}
              className="group flex flex-col rounded-2xl border border-border bg-background p-6 shadow-[0_1px_0_rgba(255,255,255,0.7),0_10px_24px_-18px_rgba(20,60,40,0.25)] transition-all duration-300 hover:-translate-y-1 ab-in"
              style={{ animationDelay: `${120 + i * 90}ms`, borderColor: undefined }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = BRAND_BORDER)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "")}
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{ background: BRAND_SOFT, color: BRAND, border: `1px solid ${BRAND_BORDER}` }}
              >
                <b.icon size={20} strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-display text-base font-semibold tracking-tight leading-snug">{b.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 4. For Clients ---------------- */

const CLIENT_MEANS = [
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
    body: "Our client-facing teams do not work under sales, product, or revenue targets. That changes the nature of the relationship and helps keep the focus where it should be — on suitability, long-term alignment, and better decisions.",
  },
];

function MeansForClientsSection() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="ab-in">
          <Eyebrow>For Clients</Eyebrow>
        </div>
        <h2 className="mt-4 max-w-2xl font-display text-2xl font-semibold tracking-tight sm:text-3xl ab-in" style={{ animationDelay: "80ms" }}>
          What this means for you
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {CLIENT_MEANS.map((item, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface-2/40 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface-2/70 sm:p-8 ab-in"
              style={{ animationDelay: `${120 + i * 90}ms` }}
            >
              <span
                aria-hidden
                className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 transition-transform duration-500 group-hover:scale-y-100"
                style={{ background: BRAND }}
              />
              <h3 className="font-display text-base font-semibold tracking-tight leading-snug">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 5. Ecosystem ---------------- */

const ECOSYSTEM = [
  {
    title: "Your Investment Manager remains central.",
    body: "The relationship begins with a real person who understands your goals, context, concerns, and the decisions that matter most in your life.",
  },
  {
    title: "Dreams into Action (DiA) brings structure to the journey.",
    body: "Our proprietary platform helps translate goals, priorities, and possibilities into a more collaborative and visible investing experience.",
  },
  {
    title: "Continuity is built into the system.",
    body: "Our processes, platforms, and review frameworks help preserve context and keep the journey thoughtful, not fragmented or reactive.",
  },
  {
    title: "Intelligence helps us stay aligned over time.",
    body: "Our technology and AI-enabled systems help strengthen reviews, communication, and continuity, so the experience remains steady, relevant, and dependable as life and markets evolve.",
  },
];

function EcosystemSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface-2/40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18] bg-no-repeat bg-cover bg-center"
        style={{ backgroundImage: `url(${circuitBg.url})` }}
      />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="ab-in">
          <Eyebrow>The Ecosystem</Eyebrow>
        </div>
        <h2 className="mt-4 max-w-2xl font-display text-2xl font-semibold tracking-tight sm:text-3xl ab-in" style={{ animationDelay: "80ms" }}>
          The ecosystem around you
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM.map((item, i) => (
            <div
              key={i}
              className="group flex flex-col rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 ab-in"
              style={{ animationDelay: `${120 + i * 90}ms` }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = BRAND_BORDER)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "")}
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{ background: BRAND_SOFT, color: BRAND, border: `1px solid ${BRAND_BORDER}` }}
              >
                <span className="font-display text-sm font-semibold">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-base font-semibold tracking-tight leading-snug">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 6. Quiet Proof ---------------- */

function QuietProofSection() {
  const stats = [
    { n: "21,000+", l: "Clients" },
    { n: "1,800+", l: "Locations in India" },
    { n: "90+", l: "Countries" },
    { n: "2,000+", l: "Google Reviews" },
  ];
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="ab-in">
          <Eyebrow>Quiet Proof</Eyebrow>
        </div>
        <h2 className="mt-4 max-w-2xl font-display text-2xl font-semibold tracking-tight sm:text-3xl ab-in" style={{ animationDelay: "80ms" }}>
          Trust is never built through positioning alone
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground ab-in" style={{ animationDelay: "160ms" }}>
          <p>It is built slowly, through experience, consistency, and the quality of relationships over time.</p>
          <p>
            Over the years, thousands of people have chosen to invest through FinEdge, including clients across 1,800 locations in India and NRIs across 90 countries. We see that trust reflected not only in our scale, but in the way clients stay with us, review with us, and refer others to us.
          </p>
          <p>
            More than any recognition, what matters most to us is this: that clients feel we are serious about their goals, careful in our guidance, and consistent in how we show up for them.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-10 sm:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.l}
              className="text-left ab-in"
              style={{ animationDelay: `${120 + i * 100}ms` }}
            >
              <p
                className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
                style={{ color: BRAND }}
              >
                {s.n}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 7. Conviction ---------------- */

function ConvictionSection() {
  return (
    <section className="border-b border-border bg-surface-2/40">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="ab-in">
          <Eyebrow>Our Conviction</Eyebrow>
        </div>
        <h2 className="mt-4 max-w-2xl font-display text-2xl font-semibold tracking-tight sm:text-3xl ab-in" style={{ animationDelay: "80ms" }}>
          The conviction behind FinEdge
        </h2>
        <div className="mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground ab-in" style={{ animationDelay: "160ms" }}>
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

        <blockquote
          className="relative mt-12 overflow-hidden rounded-2xl border bg-background p-6 sm:p-10 lg:p-12 ab-in"
          style={{ animationDelay: "240ms", borderColor: BRAND_BORDER }}
        >
          <span
            aria-hidden
            className="absolute inset-y-0 left-0 w-1"
            style={{ background: BRAND }}
          />
          <MessageSquare className="h-6 w-6" style={{ color: BRAND }} strokeWidth={1.75} />
          <p className="mt-5 font-display text-xl font-medium leading-relaxed tracking-tight text-foreground sm:text-2xl">
            &ldquo;Too many investment journeys begin with products instead of purpose. We wanted to build a model that starts where it should, with the person, their goals, and the life they are trying to build.&rdquo;
          </p>
          <div className="mt-6 flex flex-col gap-1">
            <span className="text-sm font-semibold text-foreground">Harsh Gahlaut</span>
            <span className="text-sm" style={{ color: BRAND }}>Co-founder &amp; CEO</span>
          </div>
        </blockquote>

        <div className="mt-6 flex flex-col gap-1 sm:ml-auto sm:max-w-xs sm:text-right ab-in" style={{ animationDelay: "320ms" }}>
          <span className="text-sm font-semibold text-foreground">Mayank Bhatnagar</span>
          <span className="text-sm" style={{ color: BRAND }}>Co-founder &amp; COO</span>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 8. Note + CTA ---------------- */

function NoteSection() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 0%, rgba(127,209,185,0.18), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center ab-in">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            A note from us
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>We know that choosing who to trust with your long-term financial goals is never a small decision.</p>
            <p>
              It is shaped not only by performance or technology, but by whether you feel the people behind the model are thoughtful, aligned, and serious about what they are building. That matters to us deeply.
            </p>
            <p>
              If you choose to begin your journey with FinEdge, we hope what you feel over time is simple: that you are being guided with clarity, supported with care, and treated with the seriousness your goals deserve.
            </p>
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={SIGNUP_URL}
              className="group inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgba(47,107,86,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-12px_rgba(47,107,86,0.65)]"
              style={{ background: `linear-gradient(135deg, ${BRAND}, #3d8a70)` }}
            >
              Get your Investment Plan
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={CONTACT_URL}
              className="inline-flex items-center gap-2 rounded-full border px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-surface-2"
              style={{ borderColor: BRAND_BORDER, color: BRAND }}
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
