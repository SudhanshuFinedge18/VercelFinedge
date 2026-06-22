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
  return (
    <section
      aria-labelledby="trusted-by-heading"
      className="relative bg-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-14 lg:py-20">
        <h2
          id="trusted-by-heading"
          className="text-center font-semibold tracking-tight text-foreground"
        >
          Trusted by professionals from leading organizations
        </h2>

        <div className="mt-10 rounded-3xl border border-border bg-white shadow-[0_10px_40px_-20px_rgba(15,23,42,0.18)] px-6 sm:px-10 py-10 lg:py-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-10 items-center justify-items-center">
            {LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="flex h-14 w-full items-center justify-center px-2"
              >
                <img
                  src={logo.url}
                  alt={`${logo.name} logo`}
                  className="max-h-12 w-auto max-w-[140px] object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
