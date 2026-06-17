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
    <section className="relative px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8 lg:pb-14">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-balance text-2xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-3xl lg:text-[2rem]">
            That&apos;s why FinEdge is built around investor outcomes, not product targets.
          </h2>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-y-2 text-base font-medium text-foreground sm:text-lg lg:text-xl">
            {tags.map((tag, i) => (
              <span
                key={tag}
                className="group flex items-center animate-fade-in"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                {i > 0 && (
                  <span
                    aria-hidden
                    className="mx-2 h-5 w-px bg-foreground/30 transition-colors duration-300 group-hover:bg-foreground/50 sm:mx-3 lg:mx-4"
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
