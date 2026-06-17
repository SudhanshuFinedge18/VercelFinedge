import { createFileRoute } from "@tanstack/react-router";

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

// Scattered portrait cards. Positions tuned to mimic reference: two arcs descending
// toward the centered headline, with varying card sizes and subtle rotations.
type Card = {
  src: string;
  // percentage-based positioning within the hero canvas
  left: string;
  top: string;
  width: string;   // tailwind width class
  rotate: string;  // degrees
  z?: string;
};

const PORTRAITS: Card[] = [
  // Left cluster (outer → inner)
  { src: "https://i.pravatar.cc/300?img=12", left: "1%",   top: "8%",  width: "w-[88px] sm:w-[110px]", rotate: "-6deg" },
  { src: "https://i.pravatar.cc/300?img=15", left: "9%",   top: "32%", width: "w-[96px] sm:w-[122px]", rotate: "3deg" },
  { src: "https://i.pravatar.cc/300?img=5",  left: "3%",   top: "58%", width: "w-[92px] sm:w-[116px]", rotate: "-4deg" },
  { src: "https://i.pravatar.cc/300?img=33", left: "15%",  top: "2%",  width: "w-[100px] sm:w-[130px]", rotate: "4deg" },
  { src: "https://i.pravatar.cc/300?img=11", left: "19%",  top: "38%", width: "w-[96px] sm:w-[122px]", rotate: "-3deg" },
  { src: "https://i.pravatar.cc/300?img=14", left: "27%",  top: "10%", width: "w-[100px] sm:w-[128px]", rotate: "2deg" },
  // Center-left (closer to headline)
  { src: "https://i.pravatar.cc/300?img=8",  left: "37%",  top: "24%", width: "w-[108px] sm:w-[140px]", rotate: "-2deg", z: "z-10" },
  // Center-right
  { src: "https://i.pravatar.cc/300?img=47", left: "50%",  top: "6%",  width: "w-[100px] sm:w-[130px]", rotate: "3deg" },
  { src: "https://i.pravatar.cc/300?img=49", left: "58%",  top: "30%", width: "w-[108px] sm:w-[140px]", rotate: "-3deg", z: "z-10" },
  // Right cluster
  { src: "https://i.pravatar.cc/300?img=20", left: "68%",  top: "8%",  width: "w-[96px] sm:w-[122px]", rotate: "4deg" },
  { src: "https://i.pravatar.cc/300?img=68", left: "76%",  top: "34%", width: "w-[100px] sm:w-[128px]", rotate: "-2deg" },
  { src: "https://i.pravatar.cc/300?img=51", left: "84%",  top: "4%",  width: "w-[92px] sm:w-[118px]", rotate: "6deg" },
  { src: "https://i.pravatar.cc/300?img=32", left: "88%",  top: "30%", width: "w-[96px] sm:w-[122px]", rotate: "-5deg" },
  { src: "https://i.pravatar.cc/300?img=60", left: "82%",  top: "58%", width: "w-[88px] sm:w-[112px]", rotate: "3deg" },
];

function SuccessStoriesPage() {
  return (
    <main className="bg-background">
      <section className="relative overflow-hidden pt-24 sm:pt-28 pb-20 sm:pb-28">
        {/* faint vertical guide lines like the reference */}
        <div className="pointer-events-none absolute inset-y-0 left-[18%] w-px bg-gradient-to-b from-transparent via-foreground/10 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-[18%] w-px bg-gradient-to-b from-transparent via-foreground/10 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          {/* Portrait canvas */}
          <div className="relative mx-auto h-[420px] sm:h-[520px] w-full">
            {PORTRAITS.map((c, i) => (
              <div
                key={i}
                className={`absolute ${c.width} ${c.z ?? ""}`}
                style={{ left: c.left, top: c.top, transform: `rotate(${c.rotate})` }}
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
            ))}

            {/* soft fade at bottom so cards dissolve into the headline area */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
          </div>

          {/* Headline block */}
          <div className="relative z-20 -mt-6 sm:-mt-10 text-center">
            <span className="inline-flex items-center rounded-full border border-foreground/10 bg-background/80 px-4 py-1.5 text-xs font-medium text-foreground/70 shadow-sm backdrop-blur">
              Testimonials
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
              Trusted by investors
              <br />
              <span className="text-foreground/40">from every walk of life</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg text-foreground/60">
              Hear why professionals, founders, and families trust FinEdge to
              guide their long-term wealth journey.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
