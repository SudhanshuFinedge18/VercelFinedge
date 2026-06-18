import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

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

const CATEGORIES = ["All", "Investing", "Behavior", "Markets", "Planning", "FinEdge Notes"];

function BlogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Blog</p>
            <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Ideas worth compounding.
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground">
              A fresh blog architecture. Articles, categories, and curation will live here.
            </p>
          </div>
        </section>

        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c, i) => (
                <button
                  key={c}
                  type="button"
                  className={
                    "rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-colors " +
                    (i === 0
                      ? "border-foreground bg-foreground text-background"
                      : "border-border-strong text-foreground/70 hover:text-foreground")
                  }
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <article
                key={i}
                className="overflow-hidden rounded-2xl border border-dashed border-border-strong bg-surface-2/40 transition-colors hover:bg-surface-2/70"
              >
                <div className="aspect-[16/10] border-b border-dashed border-border-strong bg-surface-2/60" />
                <div className="p-6">
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Category
                  </span>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight">Article title placeholder</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Short excerpt placeholder — replaced when content is published.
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
