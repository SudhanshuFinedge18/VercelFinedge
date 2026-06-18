import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — FinEdge" },
      { name: "description", content: "Insights on investing, behavior, markets and the FinEdge approach." },
      { property: "og:title", content: "Blog — FinEdge" },
      { property: "og:description", content: "Insights on investing, behavior, markets and the FinEdge approach." },
    ],
  }),
  component: BlogPage,
});

const CATEGORIES = ["All", "Investing", "Behavior", "Markets", "Goals", "Tax", "NRI"];

function BlogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Blog</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Ideas worth compounding.
            </h1>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Blog architecture ready. Categories and articles to be populated.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c, i) => (
              <button
                key={c}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  i === 0
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-foreground/80 hover:bg-surface-2"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <article
                key={i}
                className="overflow-hidden rounded-2xl border border-dashed border-border bg-surface-2/30"
              >
                <div className="aspect-[16/10] w-full border-b border-dashed border-border bg-surface-2/40" />
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Category</p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">Article title placeholder</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Short description placeholder for an article preview.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
