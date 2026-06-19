import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import c1 from "@/assets/clients/image-314.png.asset.json";
import c2 from "@/assets/clients/image-315.png.asset.json";
import c3 from "@/assets/clients/image-316.png.asset.json";
import c4 from "@/assets/clients/image-317.png.asset.json";

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: "Client Stories — FinEdge" },
      { name: "description", content: "Real client experiences shaped by purpose, discipline, and guidance." },
      { property: "og:title", content: "Client Stories — FinEdge" },
      { property: "og:description", content: "Real client experiences shaped by purpose, discipline, and guidance." },
    ],
  }),
  component: SuccessStoriesPage,
});

function SuccessStoriesPage() {
  return (
    <main className="bg-white">
      <SiteHeader />

      <section className="relative flex min-h-[calc(100dvh-4rem)] lg:min-h-[calc(100dvh-5rem)] items-center overflow-hidden bg-white">
        {/* Subtle gradient glow behind left text area only */}
        <div
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-[5%] w-[55%] max-w-xl h-[70%] opacity-30"
          style={{
            background: 'radial-gradient(ellipse 55% 45% at 40% 45%, oklch(0.95 0.05 165) 0%, oklch(0.93 0.04 290) 45%, oklch(0.94 0.03 230) 70%, transparent 100%)',
            filter: 'blur(50px)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 py-8 lg:py-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: copy */}
            <div className="text-foreground">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl leading-[1.05] tracking-tight text-foreground">
                Client Stories
              </h1>
              <p className="mt-4 lg:mt-5 text-lg lg:text-xl font-semibold text-foreground/80 max-w-xl">
                Real client experiences shaped by purpose, discipline, and guidance.
              </p>
              <p className="mt-4 text-base text-muted-foreground max-w-xl leading-relaxed">
                Every investment journey is personal. These stories reflect the real experiences of FinEdge clients: individuals and families navigating decisions, uncertainty, and market cycles over time.
              </p>
            </div>

            {/* Right: two staggered image columns */}
            <div className="grid grid-cols-2 gap-3 lg:gap-4">
              <div className="flex flex-col gap-3 lg:gap-4 pt-6 lg:pt-10">
                <img
                  src={c1.url}
                  alt="FinEdge client"
                  className="w-full max-h-[28vh] aspect-[3/4] object-cover rounded-2xl"
                  loading="lazy"
                />
                <img
                  src={c2.url}
                  alt="FinEdge client"
                  className="w-full max-h-[28vh] aspect-[4/5] object-cover rounded-2xl"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col gap-3 lg:gap-4">
                <img
                  src={c3.url}
                  alt="FinEdge client"
                  className="w-full max-h-[28vh] aspect-[4/5] object-cover rounded-2xl"
                  loading="lazy"
                />
                <img
                  src={c4.url}
                  alt="FinEdge client"
                  className="w-full max-h-[28vh] aspect-[3/4] object-cover rounded-2xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
