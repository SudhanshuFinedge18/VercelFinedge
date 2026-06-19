import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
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

      <section className="relative flex min-h-[calc(100dvh-4rem)] lg:min-h-[calc(100dvh-5rem)] items-center overflow-hidden">
        {/* Localized gradient glow behind left content */}
        <div
          className="pointer-events-none absolute -top-20 left-0 w-[120%] h-[140%] opacity-60"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 45% 35%, oklch(0.92 0.08 165) 0%, oklch(0.88 0.07 290) 40%, oklch(0.90 0.06 230) 70%, transparent 100%)',
            filter: 'blur(60px)',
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
