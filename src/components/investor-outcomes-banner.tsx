export function InvestorOutcomesBanner() {
  const tags = [
    "Zero sales targets",
    "No Product push",
    "Expert-led",
    "AI-enabled",
    "Collaborative",
    "Customised",
  ];

  return (
    <section className="relative px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-balance text-2xl font-bold text-black tracking-tight sm:text-3xl lg:text-4xl">
            That&apos;s why FinEdge is built around investor outcomes, not
            product targets.
          </h2>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-border/80 bg-card/80 px-4 py-2 text-sm font-medium text-foreground shadow-sm backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
