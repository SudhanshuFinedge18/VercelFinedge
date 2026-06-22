import googleLogo from "@/assets/logos/google.svg.asset.json";
import amazonLogo from "@/assets/logos/amazon.svg.asset.json";
import oracleLogo from "@/assets/logos/oracle.svg.asset.json";
import linkedinLogo from "@/assets/logos/linkedin.svg.asset.json";
import infosysLogo from "@/assets/logos/infosys.svg.asset.json";
import tataLogo from "@/assets/logos/tata.svg.asset.json";
import hdfcLogo from "@/assets/logos/hdfc.svg.asset.json";
import govtIndiaLogo from "@/assets/logos/govt-india.svg.asset.json";

const LOGOS: { name: string; url: string }[] = [
  { name: "Google", url: googleLogo.url },
  { name: "Amazon", url: amazonLogo.url },
  { name: "Oracle", url: oracleLogo.url },
  { name: "LinkedIn", url: linkedinLogo.url },
  { name: "Infosys", url: infosysLogo.url },
  { name: "Tata", url: tataLogo.url },
  { name: "HDFC Bank", url: hdfcLogo.url },
  { name: "Government of India", url: govtIndiaLogo.url },
];

export default function TrustedByRibbon() {
  const strip = [...LOGOS, ...LOGOS];

  return (
    <section aria-labelledby="trusted-by-heading" className="relative bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-10 lg:pt-20 lg:pb-14">
        <h2
          id="trusted-by-heading"
          className="text-center font-semibold tracking-tight text-foreground mb-10"
        >
          Trusted by professionals from leading organizations
        </h2>
      </div>

      <div className="relative w-full overflow-hidden trusted-mask bg-[#f8fafc] border-y border-border/50 py-8 lg:py-10">
        <div className="flex animate-marquee whitespace-nowrap">
          {strip.map((logo, i) => (
            <div
              key={`${logo.name}-${i}`}
              className="flex shrink-0 items-center justify-center px-8 sm:px-12 lg:px-16"
            >
              <img
                src={logo.url}
                alt={`${logo.name} logo`}
                className="h-10 sm:h-12 w-auto max-w-[160px] object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
