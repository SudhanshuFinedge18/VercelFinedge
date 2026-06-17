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
          <h2 className="text-balance text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            That&apos;s why FinEdge is built around investor outcomes, not
            product targets.
          </h2>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-y-3 text-base font-medium text-foreground sm:text-lg lg:text-xl">
            {tags.map((tag, i) => (
              <span
                key={tag}
                className="group flex items-center animate-fade-in"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                {i > 0 && (
                  <span
                    aria-hidden
                    className="mx-4 h-5 w-px bg-border transition-colors duration-300 group-hover:bg-foreground/40 sm:mx-6 lg:mx-8"
                  />
                )}
                <span className="cursor-default transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-105 group-hover:text-black">
                  {tag}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
