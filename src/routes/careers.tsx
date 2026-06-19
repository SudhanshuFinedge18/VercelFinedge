import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ShieldCheck, Cpu, Clock, HeartHandshake } from "lucide-react";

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
    icon: ShieldCheck,
    title: "No Sales Targets, No Product Pushing",
    body: "Performance is not measured based on revenue or product sales. Success is defined by client engagement, trust, and quality of work.",
  },
  {
    icon: Cpu,
    title: "Technology that Supports Judgement",
    body: "Our platform, Dreams into Action (DiA), enables structured decision-making and behavioural discipline. Technology at FinEdge supports human judgement, it does not replace it.",
  },
  {
    icon: Clock,
    title: "Structured Work, Predictable Hours",
    body: "Work at FinEdge is planned and calendarised. We operate with fixed working hours, no escalation during market volatility, and fully digital, office-based roles, with no field work.",
  },
  {
    icon: HeartHandshake,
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
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem]">
            What Makes FinEdge Different
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6">
            {DIFFERENTIATORS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-border-strong bg-surface-2/60 p-7 shadow-[0_1px_12px_-4px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_-8px_rgba(0,0,0,0.08)] sm:p-8 lg:p-10"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                      {card.title}
                    </h3>
                  </div>

                  <div className="mt-4 h-px w-full bg-border-strong" />

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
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

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6">
            {/* Left card — People who thrive */}
            <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-border-strong bg-surface-2/60 p-7 shadow-[0_1px_12px_-4px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_-8px_rgba(0,0,0,0.08)] sm:p-8 lg:p-10">
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl lg:text-2xl">
                People who thrive at FinEdge typically:
              </h3>

              <div className="mt-4 h-px w-full bg-border-strong" />

              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Believe that managing money and the dreams attached to it is a serious responsibility
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Value long-term client relationships over transactions
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Are organised, thoughtful, and calm in their decision-making
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Prefer working in a collaborative, structured environment
                </li>
              </ul>
            </div>

            {/* Right card — Not the right place */}
            <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-border-strong bg-surface-2/60 p-7 shadow-[0_1px_12px_-4px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_-8px_rgba(0,0,0,0.08)] sm:p-8 lg:p-10">
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl lg:text-2xl">
                This may not be the right place if you are:
              </h3>

              <div className="mt-4 h-px w-full bg-border-strong" />

              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Driven by sales targets
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Looking for fast-paced transactional roles
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Prefer working with data rather than people
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Motivated primarily by headline compensation
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Life at FinEdge */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem]">
            Life at FinEdge
          </h2>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
