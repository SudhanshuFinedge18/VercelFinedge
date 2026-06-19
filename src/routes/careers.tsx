
import type React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowRight, User, Target, Users, ClipboardCheck, Handshake, Repeat, BarChart3, Wallet } from "lucide-react";
import iconNoSales from "@/assets/careers/no-sales.png.asset.json";
import iconTech from "@/assets/careers/tech.png.asset.json";
import iconHours from "@/assets/careers/hours.png.asset.json";
import iconCulture from "@/assets/careers/culture.png.asset.json";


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

function CareersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-32">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Careers</p>
            <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Build with FinEdge
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground">
              This page is a clean canvas. Roles, culture, and hiring detail will be added here.
            </p>
          </div>
        </section>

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
          <div className="mt-10 hidden justify-center gap-5 lg:flex">
            {DIFFERENTIATORS.map((card, i) => {
              const palettes = [
                { aura: "var(--aura-mint)", accent: "var(--secondary)" },
                { aura: "var(--aura-sky)", accent: "var(--pop-sky)" },
                { aura: "oklch(0.88 0.03 240)", accent: "oklch(0.40 0.07 240)" },
                { aura: "var(--aura-lavender)", accent: "var(--pop-lavender)" },
              ];
              const p = palettes[i];
              return (
                <div key={card.title} className="w-full max-w-[220px] text-center">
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

                  {/* Text */}
                  <h3
                    className="mt-3 min-h-[2.75rem] text-balance text-sm font-semibold tracking-tight"
                    style={{ color: p.accent }}
                  >
                    {card.title}
                  </h3>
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

                  <h3
                    className="mt-3 text-sm font-semibold tracking-tight"
                    style={{ color: p.accent }}
                  >
                    {card.title}
                  </h3>

                  <div className="mt-2 h-px w-8" style={{ backgroundColor: p.accent }} />

                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Current Job Openings */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem]">
            Current Job Openings
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6">
            {/* Card 1 — Associate Investment Manager */}
            <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-border-strong bg-surface-2/60 p-7 shadow-[0_1px_12px_-4px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_-8px_rgba(0,0,0,0.08)] sm:p-8 lg:p-10">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Associate Investment Manager (AIM)
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                An early-career, client-facing role designed to build strong foundations in goal-based investing and behavioural discipline. It involves structured client engagement with mentoring and is suited for individuals with at least one year of experience after graduation who are seeking a serious, ethical, long-term career in financial services.
              </p>

              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90">
                  Apply
                </button>
                <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-input bg-background px-7 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                  Job Description
                </button>
              </div>
            </div>

            {/* Card 2 — Investment Manager */}
            <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-border-strong bg-surface-2/60 p-7 shadow-[0_1px_12px_-4px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_-8px_rgba(0,0,0,0.08)] sm:p-8 lg:p-10">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Investment Manager (IM)
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                A senior role focused on full ownership of client relationships and long-term outcomes. It involves end-to-end client ownership and is a high-trust role with structured oversight and accountability. An MBA is mandatory.
              </p>

              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90">
                  Apply
                </button>
                <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-input bg-background px-7 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                  Job Description
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Who Thrives at FinEdge */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem]">
            Who Thrives at FinEdge
          </h2>

          <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-20">
            <ThriveRow
              variant="thrive"
              leadLabel={<>People who thrive<br />at FinEdge typically:</>}
              items={[
                { icon: Target, text: "Believe that managing money and the dreams attached to it is a serious responsibility" },
                { icon: Users, text: "Value long-term client relationships over transactions" },
                { icon: ClipboardCheck, text: "Are organised, thoughtful, and calm in their decision-making" },
                { icon: Handshake, text: "Prefer working in a collaborative, structured environment" },
              ]}
            />
            <ThriveRow
              variant="misfit"
              leadLabel={<>This may not be<br />the right place if you are:</>}
              items={[
                { icon: Target, text: "Driven by sales targets" },
                { icon: Repeat, text: "Looking for fast-paced transactional roles" },
                { icon: BarChart3, text: "Prefer working with data rather than people" },
                { icon: Wallet, text: "Motivated primarily by headline compensation" },
              ]}
            />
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
                <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90">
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

type ThriveItem = { icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; text: string };

function ThriveRow({
  variant,
  leadLabel,
  items,
}: {
  variant: "thrive" | "misfit";
  leadLabel: React.ReactNode;
  items: ThriveItem[];
}) {
  const accent =
    variant === "thrive" ? "oklch(0.52 0.14 150)" : "oklch(0.45 0.18 285)";
  const soft =
    variant === "thrive" ? "oklch(0.95 0.04 150)" : "oklch(0.95 0.04 285)";
  const line =
    variant === "thrive" ? "oklch(0.82 0.08 150)" : "oklch(0.82 0.08 285)";

  return (
    <div>
      {/* Desktop / tablet: timeline */}
      <div className="hidden md:block">
        <div className="grid grid-cols-5 items-start gap-4 lg:gap-6">
          {/* Lead cell */}
          <div className="relative flex flex-col items-center text-center">
            <div
              className="flex h-20 w-20 items-center justify-center rounded-full"
              style={{ backgroundColor: soft }}
            >
              <User className="h-9 w-9" style={{ color: accent }} strokeWidth={1.5} />
            </div>
            <p
              className="mt-5 text-sm font-semibold leading-snug lg:text-base"
              style={{ color: accent }}
            >
              {leadLabel}
            </p>
          </div>

          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="relative flex flex-col items-center text-center">
                {/* connector line */}
                <div
                  aria-hidden
                  className="absolute left-[-50%] right-1/2 top-10 h-px"
                  style={{ backgroundColor: line }}
                />
                {/* node dot on the line */}
                <div
                  aria-hidden
                  className="absolute left-0 top-[34px] h-3 w-3 -translate-x-1/2 rounded-full"
                  style={{ backgroundColor: accent }}
                />
                {/* icon circle */}
                <div
                  className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full"
                  style={{ backgroundColor: soft }}
                >
                  <Icon className="h-9 w-9" style={{ color: accent }} strokeWidth={1.5} />
                </div>
                {/* stem */}
                <div
                  aria-hidden
                  className="h-4 w-px"
                  style={{ backgroundColor: line }}
                />
                <p className="mt-2 max-w-[14rem] text-balance text-sm leading-relaxed text-foreground/80">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile: vertical timeline */}
      <div className="md:hidden">
        <div className="flex items-center gap-4">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: soft }}
          >
            <User className="h-6 w-6" style={{ color: accent }} strokeWidth={1.5} />
          </div>
          <p className="text-sm font-semibold leading-snug" style={{ color: accent }}>
            {leadLabel}
          </p>
        </div>
        <ol className="mt-5 space-y-4 border-l-2 pl-5" style={{ borderColor: line }}>
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <li key={i} className="relative flex items-start gap-3">
                <span
                  aria-hidden
                  className="absolute -left-[27px] top-2 h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: accent }}
                />
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: soft }}
                >
                  <Icon className="h-5 w-5" style={{ color: accent }} strokeWidth={1.5} />
                </div>
                <p className="pt-1 text-sm leading-relaxed text-foreground/80">{item.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}



