import accenture from "@/assets/logos/Accenture.svg.asset.json";
import amazon from "@/assets/logos/Amazon.svg.asset.json";
import armedForces from "@/assets/logos/Armed_Forces.svg.asset.json";
import cognizant from "@/assets/logos/Cognizant.svg.asset.json";
import genpact from "@/assets/logos/Gencpact.svg.asset.json";
import google from "@/assets/logos/Google.svg.asset.json";
import govtOfIndia from "@/assets/logos/Govt_of_India.svg.asset.json";
import hdfc from "@/assets/logos/HDFC_Bank.svg.asset.json";
import infosys from "@/assets/logos/Infosys.svg.asset.json";
import linkedin from "@/assets/logos/LinkedIn.svg.asset.json";

type Logo = { name: string; src: string };

const LOGOS: Logo[] = [
  { name: "Govt of India", src: govtOfIndia.url },
  { name: "Amazon", src: amazon.url },
  { name: "Google", src: google.url },
  { name: "HDFC Bank", src: hdfc.url },
  { name: "Infosys", src: infosys.url },
  { name: "LinkedIn", src: linkedin.url },
  { name: "Accenture", src: accenture.url },
  { name: "Cognizant", src: cognizant.url },
  { name: "Armed Forces", src: armedForces.url },
  { name: "Genpact", src: genpact.url },
];

export default function LogoStrip() {
  const loop = [...LOGOS, ...LOGOS];

  return (
    <section className="relative bg-white py-16 lg:py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-balance text-center font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[2rem]">
          Trusted by professionals across leading organizations
        </h2>

        <div className="mt-12 relative [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max gap-14 lg:gap-20 items-center logo-marquee-track">
            {loop.map((logo, i) => (
              <img
                key={`${logo.name}-${i}`}
                src={logo.src}
                alt={`${logo.name} logo`}
                loading="lazy"
                className="h-10 w-auto max-w-[160px] object-contain shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
