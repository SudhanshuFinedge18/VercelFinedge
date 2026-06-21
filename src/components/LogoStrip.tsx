type Logo = {
  name: string;
  src?: string;
  /** Fallback text label used when no image src is given (Govt of India, Armed Forces). */
  label?: string;
  /** Tailwind colour class for text-label fallback. */
  labelColor?: string;
};

// Clearbit logo CDN returns colour logos for most public companies.
// For non-corporate entities (Govt of India, Armed Forces) we render a
// styled text mark instead of an image.
const LOGOS: Logo[] = [
  { name: "Govt of India", label: "GOVT OF INDIA", labelColor: "text-[#FF9933]" },
  { name: "Tata Group", src: "https://logo.clearbit.com/tata.com" },
  { name: "Amazon", src: "https://logo.clearbit.com/amazon.com" },
  { name: "Google", src: "https://logo.clearbit.com/google.com" },
  { name: "HDFC Bank", src: "https://logo.clearbit.com/hdfcbank.com" },
  { name: "Infosys", src: "https://logo.clearbit.com/infosys.com" },
  { name: "LinkedIn", src: "https://logo.clearbit.com/linkedin.com" },
  { name: "Oracle", src: "https://logo.clearbit.com/oracle.com" },
  { name: "Accenture", src: "https://logo.clearbit.com/accenture.com" },
  { name: "Cognizant", src: "https://logo.clearbit.com/cognizant.com" },
  { name: "SBI", src: "https://logo.clearbit.com/sbi.co.in" },
  { name: "Armed Forces", label: "ARMED FORCES", labelColor: "text-[#1B4332]" },
  { name: "Reliance Group", src: "https://logo.clearbit.com/ril.com" },
  { name: "Genpact", src: "https://logo.clearbit.com/genpact.com" },
];

function LogoItem({ logo }: { logo: Logo }) {
  if (logo.src) {
    return (
      <img
        src={logo.src}
        alt={`${logo.name} logo`}
        loading="lazy"
        className="h-10 w-auto max-w-[160px] object-contain shrink-0"
      />
    );
  }
  return (
    <span
      aria-label={logo.name}
      className={`shrink-0 font-display font-bold tracking-[0.12em] text-[15px] leading-none ${logo.labelColor ?? "text-foreground"}`}
    >
      {logo.label}
    </span>
  );
}

export default function LogoStrip() {
  // Duplicate the list for a seamless marquee loop.
  const loop = [...LOGOS, ...LOGOS];

  return (
    <section className="relative bg-white py-16 lg:py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-balance text-center font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[2rem]">
          Trusted by professionals across leading organizations
        </h2>

        <div
          className="mt-12 relative [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          aria-hidden={false}
        >
          <div className="flex w-max gap-14 lg:gap-20 items-center logo-marquee-track">
            {loop.map((logo, i) => (
              <LogoItem key={`${logo.name}-${i}`} logo={logo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
