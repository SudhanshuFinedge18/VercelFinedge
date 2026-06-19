import { useEffect, useId, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CareersFold3Bg } from "@/components/careers-fold3-bg";
import fold1Bg from "@/assets/fold1-hero-bg-v2.png.asset.json";
import careersFold1Bg from "@/assets/careers-fold1-bg.png.asset.json";
import { ApplicationFormModal } from "@/components/application-form-modal";
import { ArrowRight } from "lucide-react";
import iconRetirement from "@/assets/retirement.png.asset.json";
import iconChildrenFuture from "@/assets/children-future.png.asset.json";
import iconLongTerm from "@/assets/long-term.png.asset.json";
import iconNoSales from "@/assets/careers/no-sales.png.asset.json";
import iconTech from "@/assets/careers/tech.png.asset.json";
import iconHours from "@/assets/careers/hours.png.asset.json";
import iconCulture from "@/assets/careers/culture.png.asset.json";
import iconThriveTarget from "@/assets/careers/thrive-target.png";
import iconThriveRelationships from "@/assets/careers/thrive-relationships.png";
import iconThriveOrganized from "@/assets/careers/thrive-organized.png";
import iconThriveCollaboration from "@/assets/careers/thrive-collaboration.png";
import iconThriveSales from "@/assets/careers/thrive-sales.png";
import iconThriveFast from "@/assets/careers/thrive-fast.png";
import iconThriveData from "@/assets/careers/thrive-data.png";
import iconThriveWallet from "@/assets/careers/thrive-wallet.png";
import iconThriveLead from "@/assets/careers/thrive-lead.png";
import iconNotfitLead from "@/assets/careers/notfit-lead.png";
import life392 from "@/assets/life/life-392.png.asset.json";
import life393 from "@/assets/life/life-393.png.asset.json";
import life394 from "@/assets/life/life-394.png.asset.json";
import life395 from "@/assets/life/life-395.png.asset.json";
import life396 from "@/assets/life/life-396.png.asset.json";
import life397 from "@/assets/life/life-397.png.asset.json";
import life398 from "@/assets/life/life-398.png.asset.json";
import life399 from "@/assets/life/life-399.png.asset.json";
import life400 from "@/assets/life/life-400.png.asset.json";
import life401 from "@/assets/life/life-401.png.asset.json";
import gptwBadge from "@/assets/awards/gptw.png.asset.json";

const LIFE_IMAGES: { src: string; alt: string; span?: string }[] = [
  { src: life394.url, alt: "FinEdge team gathered at the office", span: "sm:col-span-2 sm:row-span-2" },
  { src: life392.url, alt: "FinEdge leadership at the office" },
  { src: life395.url, alt: "Town hall at FinEdge" },
  { src: life393.url, alt: "Team offsite in Goa", span: "sm:col-span-2" },
  { src: life400.url, alt: "Team trip to Dharamshala stadium" },
  { src: life396.url, alt: "FinEdge team offsite at Dharamshala Skyway" },
  { src: life397.url, alt: "Team trip to the snow" },
  { src: life401.url, alt: "Team dinner" },
  { src: life399.url, alt: "Team picnic" },
  { src: life398.url, alt: "Sponsorship at The Brown Sahibs polo match" },
];

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — FinEdge" },
      { name: "description", content: "Careers at FinEdge — build the future of intelligent investing alongside a team of operators, engineers, and advisors." },
      { property: "og:title", content: "Careers — FinEdge" },
      { property: "og:description", content: "Careers at FinEdge — build the future of intelligent investing." },
    ],
  }),
  component: CareersPage,
});

const DIFFERENTIATORS = [
  {
    icon: iconNoSales.url,
    title: "No Sales Targets, No Product Pushing",
    body: "Performance is not measured based on revenue or product sales. Success is defined by client engagement, trust, and quality of work.",
  },
  {
    icon: iconTech.url,
    title: "Technology that Supports Judgement",
    body: "Our platform, Dreams into Action (DiA), enables structured decision-making and behavioural discipline. Technology at FinEdge supports human judgement, it does not replace it.",
  },
  {
    icon: iconHours.url,
    title: "Structured Work, Predictable Hours",
    body: "Work at FinEdge is planned and calendarised. We operate with fixed working hours, no escalation during market volatility, and fully digital, office-based roles, with no field work.",
  },
  {
    icon: iconCulture.url,
    title: "A Serious, Respectful Work Culture",
    body: "Managing people's money is not a low-impact role. We value responsibility and empathy. Learning, mentoring, and accountability are core to how we work and grow.",
  },
];

function TypewriterLine({ text, onDone }: { text: string; onDone?: () => void }) {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [started, setStarted] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), 600);
    return () => clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (!started) return;
    if (displayed.length >= text.length) {
      if (!doneRef.current) {
        doneRef.current = true;
        onDone?.();
      }
      return;
    }
    const timer = setTimeout(() => {
      setDisplayed((prev) => text.slice(0, prev.length + 1));
    }, 35);
    return () => clearTimeout(timer);
  }, [started, displayed, text, onDone]);

  useEffect(() => {
    const blink = setInterval(() => {
      setShowCursor((v) => !v);
    }, 530);
    return () => clearInterval(blink);
  }, []);

  return (
    <p className="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-foreground sm:text-lg">
      {displayed}
      <span
        className="inline-block w-[2px] align-middle"
        style={{
          height: "1.1em",
          backgroundColor: "var(--primary)",
          marginLeft: "1px",
          opacity: showCursor ? 1 : 0,
          transition: "opacity 0.08s",
        }}
      />
    </p>
  );
}

function CareersPage() {
  const [applyRole, setApplyRole] = useState<string | null>(null);
  const [typewriterDone, setTypewriterDone] = useState(false);
  const [icon1Visible, setIcon1Visible] = useState(false);
  const [icon2Visible, setIcon2Visible] = useState(false);
  const [icon3Visible, setIcon3Visible] = useState(false);
  const [finalVisible, setFinalVisible] = useState(false);

  useEffect(() => {
    if (!typewriterDone) return;
    const t1 = setTimeout(() => setIcon1Visible(true), 300);
    const t2 = setTimeout(() => setIcon2Visible(true), 800);
    const t3 = setTimeout(() => setIcon3Visible(true), 1300);
    const t4 = setTimeout(() => setFinalVisible(true), 1900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [typewriterDone]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ApplicationFormModal
        open={applyRole !== null}
        onOpenChange={(o) => !o && setApplyRole(null)}
        role={applyRole ?? ""}
      />

      <SiteHeader />
      <main>
        {/* Fold 1 — Careers Hero */}
        <section
          className="relative flex min-h-[calc(100dvh-4rem)] w-full flex-col items-center justify-center bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${careersFold1Bg.url})` }}
        >
          <div className="absolute inset-0 bg-background/60" aria-hidden="true" />
          <div className="relative z-10 mx-auto w-full max-w-3xl px-5 text-center sm:px-8">
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Careers at <span className="text-primary">FinEdge</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl">
              Be a part of a company where financial decisions are not about transactions, but about people and their long-term goals.
            </p>
            <TypewriterLine
              text="At FinEdge, we help individuals and families invest towards their most important financial goals"
              onDone={() => setTypewriterDone(true)}
            />

            <div className="mt-6 flex items-center justify-center gap-1 sm:mt-8 sm:gap-2">
              <div
                className={`flex w-24 flex-col items-center gap-1.5 transition-all duration-500 ease-out sm:w-28 ${
                  icon1Visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-2 shadow-sm sm:h-14 sm:w-14">
                  <img src={iconRetirement.url} alt="Retirement security" className="h-7 w-7 sm:h-8 sm:w-8" />
                </div>
                <span className="text-balance text-[11px] font-medium leading-tight text-muted-foreground sm:text-xs">
                  Retirement security
                </span>
              </div>
              <div
                className={`hidden h-0 w-6 border-t border-dashed border-border-strong transition-opacity duration-500 sm:block lg:w-10 ${
                  icon2Visible ? "opacity-100" : "opacity-0"
                }`}
              />
              <div
                className={`flex w-24 flex-col items-center gap-1.5 transition-all duration-500 ease-out sm:w-28 ${
                  icon2Visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-2 shadow-sm sm:h-14 sm:w-14">
                  <img src={iconChildrenFuture.url} alt="Children's futures" className="h-7 w-7 sm:h-8 sm:w-8" />
                </div>
                <span className="text-balance text-[11px] font-medium leading-tight text-muted-foreground sm:text-xs">
                  Children&apos;s futures
                </span>
              </div>
              <div
                className={`hidden h-0 w-6 border-t border-dashed border-border-strong transition-opacity duration-500 sm:block lg:w-10 ${
                  icon3Visible ? "opacity-100" : "opacity-0"
                }`}
              />
              <div
                className={`flex w-24 flex-col items-center gap-1.5 transition-all duration-500 ease-out sm:w-28 ${
                  icon3Visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-2 shadow-sm sm:h-14 sm:w-14">
                  <img src={iconLongTerm.url} alt="Long-term peace of mind" className="h-7 w-7 sm:h-8 sm:w-8" />
                </div>
                <span className="text-balance text-[11px] font-medium leading-tight text-muted-foreground sm:text-xs">
                  Long-term peace of mind
                </span>

              </div>
            </div>
            <p
              className={`mx-auto mt-6 max-w-2xl text-center text-base font-medium leading-relaxed text-muted-foreground transition-all duration-500 ease-out sm:mt-8 sm:text-lg ${
                finalVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              This responsibility shapes how we work, how we hire, and how we grow.
            </p>
          </div>
        </section>

        <div
          className="relative overflow-hidden bg-cover bg-no-repeat"
          style={{ backgroundImage: `url(${fold1Bg.url})`, backgroundPosition: "center 65%" }}
        >
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <h2 className="text-balance text-center text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem]">
            What Makes{" "}
            <span className="text-[oklch(0.42_0.13_150)]">FinEdge</span>{" "}
            Different
          </h2>

          <div className="mx-auto mt-4 h-px w-16 bg-[oklch(0.42_0.13_150)]" />

          <p className="mx-auto mt-5 max-w-2xl text-center text-base text-muted-foreground whitespace-pre-line">
            {"\n"}
          </p>

          {/* Desktop: compact 4-card row */}
          <div className="mt-10 hidden justify-center gap-8 lg:flex lg:gap-10">
            {DIFFERENTIATORS.map((card, i) => {
              const palettes = [
                { aura: "var(--aura-mint)", accent: "var(--secondary)" },
                { aura: "var(--aura-sky)", accent: "var(--pop-sky)" },
                { aura: "oklch(0.88 0.03 240)", accent: "oklch(0.40 0.07 240)" },
                { aura: "var(--aura-lavender)", accent: "var(--pop-lavender)" },
              ];
              const p = palettes[i];
              return (
                <div key={card.title} className="w-full max-w-[260px] text-center">
                  {/* Number circle + arrow connector */}
                  <div className="relative mx-auto mb-0.5 flex w-max flex-col items-center">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 bg-background text-xs font-bold"
                      style={{ borderColor: p.accent, color: p.accent }}
                    >
                      0{i + 1}
                    </div>
                    <div className="h-2.5 w-px" style={{ backgroundColor: p.accent }} />
                    <div
                      className="h-0 w-0 border-l-[5px] border-r-[5px] border-t-[7px] border-l-transparent border-r-transparent"
                      style={{ borderTopColor: p.accent }}
                    />
                  </div>
                  <div
                    className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-2xl border border-border-strong bg-surface-2 shadow-[0_1px_8px_-4px_rgba(0,0,0,0.04)]"
                    style={{
                      background: `color-mix(in oklab, ${p.aura} 10%, var(--surface-2))`,
                      borderColor: `color-mix(in oklab, ${p.aura} 30%, var(--border-strong))`,
                    }}
                  >
                    <img
                      src={card.icon}
                      alt=""
                      className="h-14 w-14 object-contain"
                      style={{ filter: "brightness(0) invert(0.15)" }}
                    />
                  </div>

                  {/* Title box */}
                  <div
                    className="relative mx-auto mt-3 flex min-h-[2.75rem] w-full items-center justify-center rounded-xl border border-border-strong px-3 py-2.5"
                    style={{
                      background: `color-mix(in oklab, ${p.aura} 12%, var(--surface-2))`,
                      borderColor: `color-mix(in oklab, ${p.aura} 35%, var(--border-strong))`,
                    }}
                  >
                    <h3
                      className="text-balance text-sm font-semibold tracking-tight"
                      style={{ color: p.accent }}
                    >
                      {card.title}
                    </h3>
                  </div>
                  <div className="mx-auto mt-2 h-px w-8" style={{ backgroundColor: p.accent }} />
                  <p className="mt-2.5 text-balance text-sm leading-relaxed text-muted-foreground">
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile / Tablet: compact stacked cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:hidden">
            {DIFFERENTIATORS.map((card, i) => {
              const palettes = [
                { aura: "var(--aura-mint)", accent: "var(--secondary)" },
                { aura: "var(--aura-sky)", accent: "var(--pop-sky)" },
                { aura: "oklch(0.88 0.03 240)", accent: "oklch(0.40 0.07 240)" },
                { aura: "var(--aura-lavender)", accent: "var(--pop-lavender)" },
              ];
              const p = palettes[i];
              return (
                <div
                  key={card.title}
                  className="relative flex flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface-2/60 p-5 shadow-[0_1px_8px_-4px_rgba(0,0,0,0.03)]"
                  style={{
                    background: `color-mix(in oklab, ${p.aura} 8%, var(--surface-2))`,
                    borderColor: `color-mix(in oklab, ${p.aura} 25%, var(--border-strong))`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                      style={{ backgroundColor: p.accent }}
                    >
                      0{i + 1}
                    </div>
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-surface"
                      style={{
                        background: `color-mix(in oklab, ${p.aura} 12%, white)`,
                        borderColor: `color-mix(in oklab, ${p.aura} 30%, white)`,
                      }}
                    >
                      <img
                        src={card.icon}
                        alt=""
                        className="h-7 w-7 object-contain"
                        style={{ filter: "brightness(0) invert(0.15)" }}
                      />
                    </div>
                  </div>

                  <div
                    className="mt-3 flex items-center rounded-xl border border-border-strong px-3 py-2"
                    style={{
                      background: `color-mix(in oklab, ${p.aura} 12%, var(--surface-2))`,
                      borderColor: `color-mix(in oklab, ${p.aura} 30%, var(--border-strong))`,
                    }}
                  >
                    <h3
                      className="text-sm font-semibold tracking-tight"
                      style={{ color: p.accent }}
                    >
                      {card.title}
                    </h3>
                  </div>

                  <div className="mt-2 h-px w-8" style={{ backgroundColor: p.accent }} />

                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
        </div>

        {/* Current Job Openings */}
        <CareersFold3Bg>
          <section id="current-openings" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">

          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem]">
            Current Job Openings
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6">
            {/* Card 1 — Associate Investment Manager */}
            <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-border-strong bg-surface-2/60 p-7 shadow-[0_1px_12px_-4px_rgba(0,0,0,0.04)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/30 hover:bg-surface hover:shadow-[0_20px_60px_-16px_rgba(0,0,0,0.14),0_0_0_1px_rgba(0,0,0,0.05)] sm:p-8 lg:p-10">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Associate Investment Manager (AIM)
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                An early-career, client-facing role designed to build strong foundations in goal-based investing and behavioural discipline. It involves structured client engagement with mentoring and is suited for individuals with at least one year of experience after graduation who are seeking a serious, ethical, long-term career in financial services.
              </p>

              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <button
                  onClick={() => setApplyRole("Associate Investment Manager (AIM)")}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
                >
                  Apply
                </button>
                <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-input bg-background px-7 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                  Job Description
                </button>
              </div>
            </div>

            {/* Card 2 — Investment Manager */}
            <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-border-strong bg-surface-2/60 p-7 shadow-[0_1px_12px_-4px_rgba(0,0,0,0.04)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/30 hover:bg-surface hover:shadow-[0_20px_60px_-16px_rgba(0,0,0,0.14),0_0_0_1px_rgba(0,0,0,0.05)] sm:p-8 lg:p-10">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Investment Manager (IM)
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                A senior role focused on full ownership of client relationships and long-term outcomes. It involves end-to-end client ownership and is a high-trust role with structured oversight and accountability. An MBA is mandatory.
              </p>

              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <button
                  onClick={() => setApplyRole("Investment Manager (IM)")}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
                >
                  Apply
                </button>
                <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-input bg-background px-7 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                  Job Description
                </button>
              </div>
            </div>
          </div>
          </section>
        </CareersFold3Bg>


        {/* Who Thrives at FinEdge — timeline-style */}
        <WhoThrivesSection />


        {/* Life at FinEdge — Apple-style hero + culture stories */}
        <LifeAtFinEdge />

        {/* Great Place to Work stripe */}
        <section className="mx-auto max-w-7xl px-5 pb-10 sm:px-8 lg:pb-14">
          <div className="flex items-center gap-5 rounded-2xl border border-border-strong bg-surface-2 px-5 py-4 shadow-[0_8px_30px_-16px_rgba(0,0,0,0.15)] sm:gap-6 sm:px-7 sm:py-5">
            <img
              src={gptwBadge.url}
              alt="Great Place to Work Certified 2023"
              loading="lazy"
              className="h-14 w-auto flex-shrink-0 sm:h-16"
            />
            <div className="h-12 w-px bg-primary/40 sm:h-14" aria-hidden />
            <div className="min-w-0">
              <h3 className="text-base font-semibold tracking-tight text-primary sm:text-lg">
                Great Place to Work® Certified
              </h3>
              <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                Recognised for a culture built on trust, responsibility, and long-term growth
              </p>
            </div>
          </div>
        </section>




        {/* CTA */}
        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
          <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-gradient-to-br from-primary/10 via-surface-2 to-surface-2 px-7 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-primary/10 blur-3xl"
            />

            <div className="relative grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
              <div>
                <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem]">
                  Build a serious, long-term career at FinEdge.
                </h2>
                <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
                  If our philosophy resonates with you, we'd like to hear from you. Apply for an open role or write to us about how you'd like to contribute.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:justify-end">
                <button
                  onClick={() => document.getElementById("current-openings")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
                >
                  View Open Roles
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-input bg-background px-7 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

// Image sets for the rotating hero (3 images per set)
const HERO_SETS: { src: string; alt: string }[][] = [
  [LIFE_IMAGES[0], LIFE_IMAGES[1], LIFE_IMAGES[2]],
  [LIFE_IMAGES[3], LIFE_IMAGES[4], LIFE_IMAGES[5]],
  [LIFE_IMAGES[6], LIFE_IMAGES[7], LIFE_IMAGES[8]],
];

type ThriveRow = {
  leadIconSrc: string;
  leadLabel: string;
  tone: "emerald" | "violet";
  items: { iconSrc: string; text: string }[];
};

const THRIVE_ROWS: ThriveRow[] = [
  {
    leadIconSrc: iconThriveLead,
    leadLabel: "People who thrive at FinEdge typically:",
    tone: "emerald",
    items: [
      { iconSrc: iconThriveTarget, text: "Believe that managing money and the dreams attached to it is a serious responsibility" },
      { iconSrc: iconThriveRelationships, text: "Value long-term client relationships over transactions" },
      { iconSrc: iconThriveOrganized, text: "Are organised, thoughtful, and calm in their decision-making" },
      { iconSrc: iconThriveCollaboration, text: "Prefer working in a collaborative, structured environment" },
    ],
  },
  {
    leadIconSrc: iconNotfitLead,
    leadLabel: "This may not be the right place if you are:",
    tone: "violet",
    items: [
      { iconSrc: iconThriveSales, text: "Driven by sales targets" },
      { iconSrc: iconThriveFast, text: "Looking for fast-paced transactional roles" },
      { iconSrc: iconThriveData, text: "Prefer working with data rather than people" },
      { iconSrc: iconThriveWallet, text: "Motivated primarily by headline compensation" },
    ],
  },
];

function ThriveTimelineRow({ row, rowIndex }: { row: ThriveRow; rowIndex: number }) {
  const headingId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const palette =
    row.tone === "emerald"
      ? {
          ring: "ring-emerald-300/80",
          bg: "bg-emerald-50",
          icon: "text-emerald-800",
          line: "from-emerald-300/0 via-emerald-400/70 to-emerald-300/0",
          dot: "bg-emerald-600",
          dotGlow: "shadow-[0_0_12px_3px_rgba(16,185,129,0.55)]",
          label: "text-emerald-800",
          travelDot: "bg-emerald-500",
          travelGlow: "shadow-[0_0_16px_5px_rgba(16,185,129,0.7)]",
        }
      : {
          ring: "ring-violet-300/80",
          bg: "bg-violet-50",
          icon: "text-violet-800",
          line: "from-violet-300/0 via-violet-400/70 to-violet-300/0",
          dot: "bg-violet-600",
          dotGlow: "shadow-[0_0_12px_3px_rgba(139,92,246,0.55)]",
          label: "text-violet-800",
          travelDot: "bg-violet-500",
          travelGlow: "shadow-[0_0_16px_5px_rgba(139,92,246,0.7)]",
        };
  const leadIconSrc = row.leadIconSrc;

  return (
    <div
      ref={containerRef}
      className="relative grid grid-cols-1 gap-8 lg:grid-cols-[16rem_1fr] lg:gap-10"
    >
      <div
        className="flex flex-col items-center text-center lg:items-start lg:text-left"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 700ms ease-out, transform 700ms ease-out",
          transitionDelay: `${rowIndex * 120}ms`,
        }}
      >
        <div
          aria-hidden="true"
          className={`flex h-20 w-20 items-center justify-center rounded-2xl ${palette.bg} ring-1 ${palette.ring}`}
        >
          <img src={leadIconSrc} alt="" className="h-12 w-12 object-contain" loading="lazy" decoding="async" />
        </div>
        <h3
          id={headingId}
          className={`mt-4 max-w-[14rem] text-base font-semibold leading-snug ${palette.label}`}
        >
          {row.leadLabel}
        </h3>
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px overflow-visible lg:block"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 800ms ease-out",
            transitionDelay: `${rowIndex * 120 + 200}ms`,
          }}
        >
          <div className={`h-full w-full bg-gradient-to-r ${palette.line}`} />
          {visible && (
            <span
              className={`absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full ${palette.travelDot} ${palette.travelGlow}`}
              style={{
                left: 0,
                animation: `thrive-travel 5s ease-in-out ${rowIndex * 0.5}s infinite`,
              }}
            />
          )}
        </div>
        <ul
          aria-labelledby={headingId}
          className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-x-4"
        >
          {row.items.map((item, i) => {
            const delay = rowIndex * 120 + 350 + i * 180;
            return (
              <li
                key={i}
                className="relative flex flex-col items-center text-center"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.92)",
                  transition:
                    "opacity 650ms ease-out, transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: `${delay}ms`,
                }}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -top-2 hidden h-2.5 w-2.5 rounded-full ${palette.dot} ${palette.dotGlow} lg:block`}
                  style={{
                    animation: visible
                      ? `thrive-pulse 2.8s ease-in-out ${delay + 400}ms infinite`
                      : undefined,
                  }}
                />
                <div
                  aria-hidden="true"
                  className={`flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl ${palette.bg} ring-1 ${palette.ring}`}
                >
                  <img
                    src={item.iconSrc}
                    alt=""
                    className="h-8 w-8 object-contain"
                    style={{ filter: "brightness(0) invert(0.15)" }}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 max-w-[12rem] text-pretty text-sm leading-relaxed text-foreground">
                  {item.text}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function WhoThrivesSection() {
  return (
    <section
      aria-labelledby="who-thrives-heading"
      className="mx-auto max-w-7xl px-5 pt-16 pb-6 sm:px-8 lg:pt-24 lg:pb-10"
    >
      <h2
        id="who-thrives-heading"
        className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem]"
      >
        Who Thrives at FinEdge
      </h2>
      <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-20">
        {THRIVE_ROWS.map((row, i) => (
          <ThriveTimelineRow key={i} row={row} rowIndex={i} />
        ))}
      </div>
    </section>
  );
}



function LifeAtFinEdge() {
  const [activeSet, setActiveSet] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveSet((s) => (s + 1) % HERO_SETS.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <h2 className="text-balance text-center text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem]">
        Life at FinEdge
      </h2>

      {/* Hero rotating frame */}
      <div className="relative mt-10 overflow-hidden rounded-3xl border border-border-strong bg-surface-2 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.25)] lg:mt-14">
        <div className="relative aspect-[16/9] w-full sm:aspect-[21/9] lg:aspect-[24/9]">
          {HERO_SETS.map((set, i) => (
            <div
              key={i}
              className={`absolute inset-0 grid grid-cols-3 gap-0.5 transition-all duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
                i === activeSet
                  ? "translate-x-0 opacity-100"
                  : i === (activeSet - 1 + HERO_SETS.length) % HERO_SETS.length
                    ? "-translate-x-8 opacity-0"
                    : "translate-x-8 opacity-0"
              }`}
              aria-hidden={i !== activeSet}
            >
              {set.map((img, j) => (
                <div key={j} className="relative h-full w-full overflow-hidden bg-black">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: "center center" }}
                  />
                </div>
              ))}
            </div>
          ))}


          {/* Progress dots */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {HERO_SETS.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === activeSet ? "w-6 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Below: culture story cards */}
      <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-2">
        <CultureCard
          src={LIFE_IMAGES[1].src}
          alt={LIFE_IMAGES[1].alt}
          objectPosition="top center"
        />
        <CultureCard
          src={LIFE_IMAGES[5].src}
          alt={LIFE_IMAGES[5].alt}
        />
      </div>

    </section>
  );
}

function CultureCard({
  src,
  alt,
  heading,
  caption,
  wide = false,
  objectPosition = "center center",
}: {
  src: string;
  alt: string;
  heading?: string;
  caption?: string;
  wide?: boolean;
  objectPosition?: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border border-border-strong bg-surface-2 shadow-[0_8px_30px_-16px_rgba(0,0,0,0.2)] ${
        wide ? "aspect-[21/9]" : "aspect-[4/3]"
      }`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        style={{ objectPosition }}
      />
      {heading && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <h3 className="text-balance text-xl font-semibold tracking-tight text-white sm:text-2xl lg:text-[1.65rem]">
              {heading}
            </h3>
            <p className="mt-1.5 text-sm text-white/85 sm:text-base">{caption}</p>
          </div>
        </>
      )}
    </div>
  );
}

