type Logo = { name: string; label: string; variant?: "accent" | "blue" | "deep" };

const LOGOS: Logo[] = [
  { name: "Govt of India", label: "Government of India", variant: "deep" },
  { name: "Amazon", label: "amazon", variant: "deep" },
  { name: "Google", label: "Google", variant: "blue" },
  { name: "HDFC Bank", label: "HDFC Bank", variant: "deep" },
  { name: "Infosys", label: "Infosys", variant: "blue" },
  { name: "LinkedIn", label: "LinkedIn", variant: "blue" },
  { name: "Accenture", label: "accenture", variant: "deep" },
  { name: "Cognizant", label: "cognizant", variant: "deep" },
  { name: "Armed Forces", label: "Armed Forces", variant: "accent" },
  { name: "Genpact", label: "Genpact", variant: "deep" },
];

const variantClass: Record<NonNullable<Logo["variant"]>, string> = {
  accent: "text-secondary",
  blue: "text-[oklch(0.52_0.16_245)]",
  deep: "text-foreground",
};

export default function LogoStrip() {
  return (
    <section className="relative bg-background py-16 lg:py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-balance text-center font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[2rem]">
          Trusted by professionals across leading organizations
        </h2>

        <div className="mt-10 grid grid-cols-2 items-center gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-10">
          {LOGOS.map((logo) => (
            <div
              key={logo.name}
              aria-label={`${logo.name} logo`}
              className="flex h-12 min-w-0 items-center justify-center px-2 sm:h-14"
            >
              <span
                className={`block max-w-full truncate text-center font-semibold leading-none tracking-normal ${variantClass[logo.variant ?? "deep"]} text-[clamp(1rem,2.2vw,1.55rem)]`}
              >
                {logo.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
