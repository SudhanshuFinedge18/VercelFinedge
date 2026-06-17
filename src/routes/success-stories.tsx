import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: "Success Stories — FinEdge" },
      { name: "description", content: "Trusted by investors and professionals — hear why they chose FinEdge for their long-term wealth journey." },
      { property: "og:title", content: "Success Stories — FinEdge" },
      { property: "og:description", content: "Trusted by investors and professionals — hear why they chose FinEdge." },
    ],
  }),
  component: SuccessStoriesPage,
});

/**
 * Arch formation:
 * Cards are placed on an ellipse (semi-circle) above the headline.
 * Angles are clustered toward the sides (more cards left/right, fewer on top).
 * Extreme-end cards fade out via opacity for the soft edge effect.
 */
type Card = {
  src: string;
  /** angle in degrees on the ellipse, 180 = far left, 270 = top, 360 = far right */
  angle: number;
  /** radial offset multiplier — small jitter so the arch doesn't look mechanical */
  rOffset?: number;
  /** vertical offset jitter in % */
  yJitter?: number;
  width: number; // px (base)
  rotate: number; // deg
  opacity: number; // 0..1
};

const PORTRAITS: Card[] = [
  // far left — faded
  { src: "https://i.pravatar.cc/300?img=16", angle: 184, width: 80,  rotate: -6, opacity: 0.45, yJitter: 6 },
  { src: "https://i.pravatar.cc/300?img=5",  angle: 196, width: 92,  rotate: -4, opacity: 0.7,  yJitter: -2 },
  { src: "https://i.pravatar.cc/300?img=12", angle: 208, width: 96,  rotate: -5, opacity: 0.9 },
  { src: "https://i.pravatar.cc/300?img=11", angle: 220, width: 88,  rotate:  3, opacity: 1,    yJitter: 4 },
  { src: "https://i.pravatar.cc/300?img=33", angle: 234, width: 102, rotate: -2, opacity: 1 },

  // top — fewer & smaller
  { src: "https://i.pravatar.cc/300?img=14", angle: 252, width: 86,  rotate:  2, opacity: 1 },
  { src: "https://i.pravatar.cc/300?img=47", angle: 270, width: 90,  rotate:  3, opacity: 1 },
  { src: "https://i.pravatar.cc/300?img=20", angle: 288, width: 86,  rotate: -3, opacity: 1 },

  // right side — denser again
  { src: "https://i.pravatar.cc/300?img=45", angle: 306, width: 100, rotate:  4, opacity: 1 },
  { src: "https://i.pravatar.cc/300?img=49", angle: 320, width: 92,  rotate: -3, opacity: 1,    yJitter: 4 },
  { src: "https://i.pravatar.cc/300?img=51", angle: 332, width: 96,  rotate:  5, opacity: 0.9 },
  { src: "https://i.pravatar.cc/300?img=68", angle: 344, width: 88,  rotate: -4, opacity: 0.7,  yJitter: -2 },
  // far right — faded
  { src: "https://i.pravatar.cc/300?img=32", angle: 356, width: 80,  rotate:  6, opacity: 0.45, yJitter: 6 },

  // Two front-row cards sitting lower on the arch (inner ring) for depth
  { src: "https://i.pravatar.cc/300?img=8",  angle: 214, rOffset: -0.18, width: 110, rotate: -3, opacity: 1 },
  { src: "https://i.pravatar.cc/300?img=60", angle: 326, rOffset: -0.18, width: 110, rotate:  3, opacity: 1 },
];

// Ellipse parameters (percent of container)
const CX = 50;        // center x (%)
const CY = 88;        // center y (%) — pushed down so semi-circle arcs above
const RX = 48;        // x-radius (%)
const RY = 68;        // y-radius (%)

function SuccessStoriesPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-background">
        <section className="relative overflow-hidden min-h-[760px] h-[calc(100vh-64px)] flex flex-col">
          {/* faint vertical guide lines like the reference */}
          <div className="pointer-events-none absolute inset-y-0 left-[18%] w-px bg-gradient-to-b from-transparent via-foreground/10 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-[18%] w-px bg-gradient-to-b from-transparent via-foreground/10 to-transparent" />

          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 pt-6 flex-1 flex flex-col">
            {/* Arch canvas */}
            <div className="relative w-full flex-1 min-h-0">
              {PORTRAITS.map((c, i) => {
                const rad = (c.angle * Math.PI) / 180;
                const rxEff = RX * (1 + (c.rOffset ?? 0));
                const ryEff = RY * (1 + (c.rOffset ?? 0));
                const x = CX + rxEff * Math.cos(rad);
                const y = CY + ryEff * Math.sin(rad) + (c.yJitter ?? 0);
                return (
                  <div
                    key={i}
                    className="absolute"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      width: `${c.width}px`,
                      transform: `translate(-50%, -50%) rotate(${c.rotate}deg)`,
                      opacity: c.opacity,
                    }}
                  >
                    <div className="overflow-hidden rounded-[18px] bg-muted shadow-[0_18px_40px_-18px_rgba(15,15,35,0.25)] ring-1 ring-foreground/5">
                      <img
                        src={c.src}
                        alt=""
                        loading="lazy"
                        className="aspect-[3/4] h-auto w-full object-cover"
                      />
                    </div>
                  </div>
                );
              })}

              {/* soft fade at bottom so cards dissolve into the headline area */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
            </div>

            {/* Headline block */}
            <div className="relative z-30 pb-10 sm:pb-14 text-center">
              <span className="inline-flex items-center rounded-full border border-foreground/10 bg-background/80 px-4 py-1.5 text-xs font-medium text-foreground/70 shadow-sm backdrop-blur">
                Testimonials
              </span>
              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground">
                Trusted by investors
                <br />
                <span className="text-foreground/40">from every walk of life</span>
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-foreground/60">
                Hear why professionals, founders, and families trust FinEdge to
                guide their long-term wealth journey.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
