import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — FinEdge" },
      { name: "description", content: "About FinEdge — a modern intelligent investing ecosystem built on Human Expertise, AI Intelligence and Technology Infrastructure." },
      { property: "og:title", content: "About Us — FinEdge" },
      { property: "og:description", content: "About FinEdge — a modern intelligent investing ecosystem." },
    ],
  }),
  component: AboutPage,
});

const SECTIONS = [
  "Hero / Who We Are",
  "Our Story",
  "Philosophy & Beliefs",
  "The FinEdge Operating Model",
  "Leadership",
  "Our Ecosystem",
  "Closing CTA",
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">About Us</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              A modern intelligent investing ecosystem.
            </h1>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Page template ready for new content. Sections below are structural placeholders.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="space-y-6">
            {SECTIONS.map((label, i) => (
              <div
                key={label}
                className="rounded-2xl border border-dashed border-border bg-surface-2/30 p-8"
                style={{ minHeight: "200px" }}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-border px-2 text-xs font-medium text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
