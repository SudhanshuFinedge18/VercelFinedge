import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — FinEdge" },
      { name: "description", content: "About FinEdge — a modern intelligent investing ecosystem combining human expertise, AI intelligence, and technology infrastructure." },
      { property: "og:title", content: "About Us — FinEdge" },
      { property: "og:description", content: "About FinEdge — a modern intelligent investing ecosystem." },
    ],
  }),
  component: AboutPage,
});

const SECTIONS = [
  { eyebrow: "01", label: "Hero / Identity Statement" },
  { eyebrow: "02", label: "Our Philosophy" },
  { eyebrow: "03", label: "The FinEdge Operating Model" },
  { eyebrow: "04", label: "Leadership & People" },
  { eyebrow: "05", label: "Milestones & Recognition" },
  { eyebrow: "06", label: "Closing CTA" },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-32">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">About</p>
            <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              About FinEdge
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground">
              This page is a clean canvas. Content will be authored fresh, aligned with the new FinEdge narrative.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid gap-5 sm:grid-cols-2">
            {SECTIONS.map((s) => (
              <div
                key={s.eyebrow}
                className="rounded-2xl border border-dashed border-border-strong bg-surface-2/40 p-8 transition-colors hover:bg-surface-2/70"
              >
                <span className="text-xs font-medium tracking-[0.22em] text-muted-foreground">
                  {s.eyebrow}
                </span>
                <h2 className="mt-3 text-xl font-semibold tracking-tight">{s.label}</h2>
                <p className="mt-2 text-sm text-muted-foreground">Section placeholder.</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
