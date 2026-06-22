import { useEffect, useRef, useState } from "react";
import googleLogo from "@/assets/logos/Google.png.asset.json";
import amazonLogo from "@/assets/logos/Amazon.png.asset.json";
import microsoftLogo from "@/assets/logos/Microsoft.png.asset.json";
import deloitteLogo from "@/assets/logos/Deloitte.png.asset.json";
import infosysLogo from "@/assets/logos/Infosys.png.asset.json";
import tataLogo from "@/assets/logos/Tata.png.asset.json";
import hdfcLogo from "@/assets/logos/HDFC_Bank.png.asset.json";
import sbiLogo from "@/assets/logos/SBI.png.asset.json";
import accentureLogo from "@/assets/logos/Accenture.png.asset.json";
import wiproLogo from "@/assets/logos/Wipro.png.asset.json";
import tcsLogo from "@/assets/logos/TCS.png.asset.json";

const LOGO_MAP: Record<string, { url: string; height: number }> = {
  Google: { url: googleLogo.url, height: 28 },
  Amazon: { url: amazonLogo.url, height: 28 },
  Microsoft: { url: microsoftLogo.url, height: 28 },
  Deloitte: { url: deloitteLogo.url, height: 24 },
  Infosys: { url: infosysLogo.url, height: 28 },
  Tata: { url: tataLogo.url, height: 32 },
  "HDFC Bank": { url: hdfcLogo.url, height: 28 },
  SBI: { url: sbiLogo.url, height: 32 },
  Accenture: { url: accentureLogo.url, height: 28 },
  Wipro: { url: wiproLogo.url, height: 32 },
  TCS: { url: tcsLogo.url, height: 32 },
};

const COMPANIES = [
  "Google",
  "Amazon",
  "Microsoft",
  "Deloitte",
  "Infosys",
  "Tata",
  "HDFC Bank",
  "SBI",
  "Accenture",
  "Wipro",
  "TCS",
  "Reliance",
];

// Split into ribbon "slides" of 6 logos (2 rows x 3 cols on mobile, 1 row x 6 on desktop)
const SLIDES: string[][] = [
  COMPANIES.slice(0, 6),
  COMPANIES.slice(6, 12),
  COMPANIES.slice(0, 6),
];

export default function TrustedByRibbon() {
  const [active, setActive] = useState(0);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  // Auto-advance slowly
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const id = window.setInterval(() => {
      const next = (active + 1) % SLIDES.length;
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
      setActive(next);
    }, 4500);
    return () => window.clearInterval(id);
  }, [active]);

  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== active) setActive(idx);
  };

  return (
    <section
      aria-labelledby="trusted-by-heading"
      className="relative bg-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-14 lg:py-20">
        <h2
          id="trusted-by-heading"
          className="text-center font-semibold tracking-tight text-foreground text-xl sm:text-2xl"
        >
          Trusted by professionals from leading organizations
        </h2>

        <div className="mt-8 rounded-3xl border border-border bg-white shadow-[0_10px_40px_-20px_rgba(15,23,42,0.18)]">
          <div
            ref={scrollerRef}
            onScroll={onScroll}
            className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth no-scrollbar"
            style={{ scrollbarWidth: "none" }}
          >
            {SLIDES.map((slide, i) => (
              <div
                key={i}
                className="min-w-full snap-center px-4 sm:px-8 py-8 lg:py-10"
              >
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-y-8 items-center">
                  {slide.map((name, idx) => (
                    <div
                      key={name + i + idx}
                      className={[
                        "flex items-center justify-center px-3 sm:px-6 text-center",
                        idx !== slide.length - 1
                          ? "sm:border-r sm:border-border/70"
                          : "",
                      ].join(" ")}
                    >
                      {LOGO_MAP[name] ? (
                        <img
                          src={LOGO_MAP[name].url}
                          alt={`${name} logo`}
                          className="max-h-7 sm:max-h-8 w-auto object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <span className="text-base sm:text-lg font-semibold tracking-tight text-foreground/80 whitespace-nowrap">
                          {name}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel indicators */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show logo set ${i + 1}`}
              onClick={() => {
                const el = scrollerRef.current;
                if (!el) return;
                el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
                setActive(i);
              }}
              className={[
                "h-2 rounded-full transition-all",
                i === active
                  ? "w-6 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50",
              ].join(" ")}
            />
          ))}
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
}
