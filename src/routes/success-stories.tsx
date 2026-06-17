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

// Two interlocking rows of portraits — back row higher, front row offset between them.
// Positions and sizes mimic the attached reference exactly.
type Card = {
  src: string;
  left: string;
  top: string;
  width: string;
  rotate: string;
  z?: string;
};

const PORTRAITS: Card[] = [
  // BACK ROW (7 cards) — higher up, evenly spaced across
  { src: "https://i.pravatar.cc/300?img=12", left: "3%",  top: "6%",  width: "w-[78px] sm:w-[96px]",  rotate: "-7deg" },
  { src: "https://i.pravatar.cc/300?img=33", left: "16%", top: "2%",  width: "w-[88px] sm:w-[110px]", rotate: "4deg" },
  { src: "https://i.pravatar.cc/300?img=14", left: "29%", top: "8%",  width: "w-[86px] sm:w-[106px]", rotate: "2deg" },
  { src: "https://i.pravatar.cc/300?img=47", left: "49%", top: "4%",  width: "w-[88px] sm:w-[110px]", rotate: "3deg" },
  { src: "https://i.pravatar.cc/300?img=20", left: "65%", top: "6%",  width: "w-[84px] sm:w-[104px]", rotate: "4deg" },
  { src: "https://i.pravatar.cc/300?img=45", left: "78%", top: "2%",  width: "w-[86px] sm:w-[108px]", rotate: "-3deg" },
  { src: "https://i.pravatar.cc/300?img=51", left: "90%", top: "8%",  width: "w-[80px] sm:w-[100px]", rotate: "6deg" },

  // FRONT ROW (6 cards) — offset between back-row cards, sits lower & overlaps
  { src: "https://i.pravatar.cc/300?img=5",  left: "8%",  top: "44%", width: "w-[84px] sm:w-[104px]", rotate: "-5deg", z: "z-10" },
  { src: "https://i.pravatar.cc/300?img=11", left: "22%", top: "40%", width: "w-[86px] sm:w-[108px]", rotate: "3deg",  z: "z-10" },
  { src: "https://i.pravatar.cc/300?img=8",  left: "37%", top: "36%", width: "w-[96px] sm:w-[120px]", rotate: "-2deg", z: "z-20" },
  { src: "https://i.pravatar.cc/300?img=49", left: "54%", top: "40%", width: "w-[96px] sm:w-[120px]", rotate: "-3deg", z: "z-20" },
  { src: "https://i.pravatar.cc/300?img=68", left: "70%", top: "38%", width: "w-[88px] sm:w-[110px]", rotate: "-2deg", z: "z-10" },
  { src: "https://i.pravatar.cc/300?img=32", left: "84%", top: "42%", width: "w-[84px] sm:w-[104px]", rotate: "-5deg", z: "z-10" },

  // Two outlier cards lower-left & lower-right (like the reference)
  { src: "https://i.pravatar.cc/300?img=16", left: "2%",  top: "70%", width: "w-[78px] sm:w-[96px]",  rotate: "-4deg", z: "z-10" },
  { src: "https://i.pravatar.cc/300?img=60", left: "90%", top: "70%", width: "w-[80px] sm:w-[100px]", rotate: "3deg",  z: "z-10" },
];

function SuccessStoriesPage() {
  return (
    <main className="bg-background">
      <section className="relative overflow-hidden h-screen min-h-[640px] flex flex-col">
        {/* faint vertical guide lines like the reference */}
        <div className="pointer-events-none absolute inset-y-0 left-[18%] w-px bg-gradient-to-b from-transparent via-foreground/10 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-[18%] w-px bg-gradient-to-b from-transparent via-foreground/10 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 pt-20 sm:pt-24 flex-1 flex flex-col">
          {/* Portrait canvas — takes available space above headline */}
          <div className="relative w-full flex-1 min-h-0">
            {PORTRAITS.map((c, i) => (
              <div
                key={i}
                className={`absolute ${c.width} ${c.z ?? ""}`}
                style={{ left: c.left, top: c.top, transform: `translateX(-50%) rotate(${c.rotate})` }}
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
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
          </div>

          {/* Headline block */}
          <div className="relative z-30 pb-10 sm:pb-14 text-center">
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground">
              Client Stories
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-base sm:text-lg text-foreground/60">
              Real client experiences shaped by purpose, discipline, and guidance.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
