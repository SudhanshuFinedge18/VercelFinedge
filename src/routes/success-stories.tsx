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

// Layout matches reference: scattered, irregular heights & sizes
const PORTRAITS: Card[] = [
  { src: c1.url,  left: "4%",  top: "28%", width: "w-[72px] sm:w-[92px]",   rotate: "-4deg" },
  { src: c2.url,  left: "14%", top: "6%",  width: "w-[96px] sm:w-[124px]",  rotate: "3deg",  z: "z-10" },
  { src: c3.url,  left: "14%", top: "52%", width: "w-[84px] sm:w-[108px]",  rotate: "-3deg", z: "z-10" },
  { src: c4.url,  left: "26%", top: "26%", width: "w-[76px] sm:w-[96px]",   rotate: "2deg" },
  { src: c5.url,  left: "37%", top: "10%", width: "w-[92px] sm:w-[116px]",  rotate: "-2deg", z: "z-10" },
  { src: c6.url,  left: "49%", top: "22%", width: "w-[86px] sm:w-[108px]",  rotate: "3deg" },
  { src: c7.url,  left: "60%", top: "8%",  width: "w-[92px] sm:w-[116px]",  rotate: "-3deg", z: "z-10" },
  { src: c8.url,  left: "70%", top: "26%", width: "w-[78px] sm:w-[98px]",   rotate: "2deg" },
  { src: c9.url,  left: "82%", top: "8%",  width: "w-[96px] sm:w-[124px]",  rotate: "-2deg", z: "z-10" },
  { src: c10.url, left: "78%", top: "44%", width: "w-[80px] sm:w-[102px]",  rotate: "5deg",  z: "z-20" },
  { src: c11.url, left: "93%", top: "14%", width: "w-[84px] sm:w-[108px]",  rotate: "4deg" },
  { src: c12.url, left: "96%", top: "40%", width: "w-[78px] sm:w-[100px]",  rotate: "-3deg" },
  { src: c13.url, left: "47%", top: "44%", width: "w-[80px] sm:w-[102px]",  rotate: "-2deg", z: "z-10" },
];


function SuccessStoriesPage() {
  return (
    <main className="bg-background">
      <SiteHeader />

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
          <div className="relative z-30 pb-8 sm:pb-12 text-center">
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground">
              Client Stories
            </h1>
            <p className="mx-auto mt-4 max-w-none whitespace-nowrap text-base sm:text-lg lg:text-xl font-semibold text-foreground/80">
              Real client experiences shaped by purpose, discipline, and guidance.
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-foreground/60 leading-relaxed">
              Every investment journey is personal. These stories reflect the real experiences of FinEdge clients: individuals and families navigating decisions, uncertainty, and market cycles over time.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
