import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FivePsFramework } from "@/components/five-ps-framework";

export const Route = createFileRoute("/why-finedge")({
  head: () => ({
    meta: [
      { title: "Why FinEdge — FinEdge" },
      { name: "description", content: "Why FinEdge — page in development." },
      { property: "og:title", content: "Why FinEdge — FinEdge" },
      { property: "og:description", content: "Why FinEdge — page in development." },
    ],
  }),
  component: WhyFinEdgePage,
});

const PRE_SECTIONS = [
  "Hero / Positioning",
  "The Bionic Investing Model",
  "Human + AI + Technology",
];

const POST_SECTIONS = [
  "Differentiation Framework",
  "Proof & Trust Signals",
  "Closing CTA",
];

function Placeholder({ label, index }: { label: string; index: number }) {
  return (
    <div
      className="flex flex-col justify-center rounded-xl border border-dashed border-border bg-surface-2/30 p-6"
      style={{ minHeight: "180px" }}
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full border border-border px-2 text-xs font-medium text-muted-foreground">
          {String(index).padStart(2, "0")}
        </span>
        <span className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">
          {label}
        </span>
      </div>
    </div>
  );
}

function WhyFinEdgePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 lg:pt-24">
          <div className="mb-10 border-b border-dashed border-border pb-8">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Why FinEdge
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Why FinEdge
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              Wireframe placeholder. Content to be rebuilt from first principles
              aligned with the new homepage narrative.
            </p>
          </div>
          <div className="space-y-6">
            {PRE_SECTIONS.map((label, i) => (
              <Placeholder key={label} label={label} index={i + 1} />
            ))}
          </div>
        </div>

        <FivePsFramework />

        <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:pb-24">
          <div className="space-y-6">
            {POST_SECTIONS.map((label, i) => (
              <Placeholder
                key={label}
                label={label}
                index={PRE_SECTIONS.length + i + 1}
              />
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
