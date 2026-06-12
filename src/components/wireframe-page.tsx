import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

type Section = {
  label: string;
  note?: string;
  height?: string;
};

type WireframePageProps = {
  eyebrow: string;
  title: string;
  sections: Section[];
};

export function WireframePage({ eyebrow, title, sections }: WireframePageProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="mb-10 border-b border-dashed border-border pb-8">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            Wireframe placeholder. Content to be rebuilt from first principles
            aligned with the new homepage narrative.
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((s, i) => (
            <div
              key={i}
              className="flex flex-col justify-center rounded-xl border border-dashed border-border bg-surface-2/30 p-6"
              style={{ minHeight: s.height ?? "180px" }}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full border border-border px-2 text-xs font-medium text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">
                  {s.label}
                </span>
              </div>
              {s.note && (
                <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                  {s.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
