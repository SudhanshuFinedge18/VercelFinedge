import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import c1 from "@/assets/clients/image-314.png.asset.json";
import c2 from "@/assets/clients/image-315.png.asset.json";
import c3 from "@/assets/clients/image-316.png.asset.json";
import c4 from "@/assets/clients/image-317.png.asset.json";
import c5 from "@/assets/clients/image-318.png.asset.json";
import c6 from "@/assets/clients/image-319.png.asset.json";
import c7 from "@/assets/clients/image-320.png.asset.json";
import c8 from "@/assets/clients/image-321.png.asset.json";
import c9 from "@/assets/clients/WhatsApp_Image_2024-08-12_at_12.40.04_PM_2.jpeg.asset.json";
import c10 from "@/assets/clients/picture_2.jpg.asset.json";
import c11 from "@/assets/clients/client-family-1.png.asset.json";
import c12 from "@/assets/clients/client-family-2.png.asset.json";
import c13 from "@/assets/clients/client-family-3.png.asset.json";


export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: "Client Stories — FinEdge" },
      { name: "description", content: "Real journeys. Real goals. Real guidance — stories of FinEdge investors across life stages and market cycles." },
      { property: "og:title", content: "Client Stories — FinEdge" },
      { property: "og:description", content: "Real journeys. Real goals. Real guidance." },
    ],
  }),
  component: SuccessStoriesPage,
});

// Structured "hanging gallery" — vertical columns of portraits framing the headline,
// modelled exactly on the supplied reference composition.
type Tile = {
  src: string;
  /** column index 0..6 (left → right) */
  col: number;
  /** vertical offset from top of canvas, % of canvas height */
  top: string;
  /** card size — "sm" or "md" portrait */
  size: "sm" | "md";
};

// 7 vertical columns hanging from the top. Each tile defines the column,
// the vertical offset from the top of the collage, and the card size.
// Layout mirrors the reference: outer edges = small stacked pairs,
// middle columns = medium cards higher up, centre kept airy above the heading.
type Tile = {
  src: string;
  col: number;   // 0..6 left → right
  top: number;   // px offset from top of collage
  size: "sm" | "md";
};

const TILES: Tile[] = [
  // col 0 — far left edge: two small stacked
  { src: c1.url,  col: 0, top: 24,  size: "sm" },
  { src: c2.url,  col: 0, top: 210, size: "sm" },

  // col 1 — left-middle: one medium high + one small slightly lower
  { src: c3.url,  col: 1, top: 0,   size: "md" },
  { src: c4.url,  col: 1, top: 240, size: "sm" },

  // col 2 — centre-left: one medium near upper
  { src: c5.url,  col: 2, top: 20,  size: "md" },

  // col 3 — centre: a single small card at the very top, then open space
  { src: c6.url,  col: 3, top: 8,   size: "sm" },

  // col 4 — centre-right: one medium upper + one small lower
  { src: c7.url,  col: 4, top: 20,  size: "md" },
  { src: c8.url,  col: 4, top: 270, size: "sm" },

  // col 5 — right-middle: two medium cards stacked
  { src: c9.url,  col: 5, top: 0,   size: "md" },
  { src: c10.url, col: 5, top: 230, size: "md" },

  // col 6 — far right edge: two small stacked
  { src: c11.url, col: 6, top: 28,  size: "sm" },
  { src: c12.url, col: 6, top: 210, size: "sm" },

  // 13th portrait — second small card centre-left (col 2 lower) to balance composition
  { src: c13.url, col: 2, top: 260, size: "sm" },
];

const COLS = 7;

function SuccessStoriesPage() {
  return (
    <main className="bg-background">
      <SiteHeader />

      <section className="relative overflow-hidden bg-background border-b border-border/40">
        {/* faint vertical guide lines — hanging-gallery effect */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {Array.from({ length: COLS + 1 }).map((_, i) => (
            <div
              key={i}
              className="absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-foreground/[0.05] to-transparent"
              style={{ left: `${(i / COLS) * 100}%` }}
            />
          ))}
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 pt-16 sm:pt-20 pb-20 sm:pb-28">
          {/* Collage canvas — images hang from the top, text sits centred below */}
          <div className="relative w-full h-[360px] sm:h-[400px] lg:h-[440px]">
            {TILES.map((t, i) => {
              const widthPct = 100 / COLS;
              const leftPct = (t.col + 0.5) * widthPct;
              const sizeClass =
                t.size === "md"
                  ? "w-[78px] sm:w-[104px] lg:w-[124px]"
                  : "w-[60px] sm:w-[80px] lg:w-[96px]";
              return (
                <div
                  key={i}
                  className={`absolute ${sizeClass}`}
                  style={{
                    left: `${leftPct}%`,
                    top: `${t.top}px`,
                    transform: "translateX(-50%)",
                  }}
                >
                  <div className="overflow-hidden rounded-[14px] bg-muted ring-1 ring-foreground/5 shadow-[0_10px_28px_-16px_rgba(15,15,35,0.22)]">
                    <img
                      src={t.src}
                      alt=""
                      loading="lazy"
                      className="aspect-[3/4] h-auto w-full object-cover"
                    />
                  </div>
                </div>
              );
            })}

            {/* soft fade so the cards dissolve into the headline */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-background" />
          </div>

          {/* Hero text — centred below the collage */}
          <div className="relative z-10 mx-auto max-w-3xl text-center mt-2 sm:mt-4">
            <span className="inline-flex items-center rounded-full border border-border/70 bg-background/80 px-3 py-1 text-xs font-medium tracking-wide text-foreground/70 backdrop-blur">
              Client Stories
            </span>
            <h1 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground leading-[1.05]">
              Real journeys. Real goals.{" "}
              <span className="text-foreground/40">Real guidance.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-foreground/60 leading-relaxed">
              Stories of investors who stayed aligned through life stages, market cycles, and meaningful financial decisions.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

