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

      <section className="mx-auto max-w-7xl px-6 pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <div className="text-foreground">
            <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight text-foreground">
              Client <span className="italic">Stories</span>
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-foreground/80 max-w-xl">
              Real client experiences shaped by purpose, discipline, and guidance.
            </p>
            <p className="mt-6 text-base text-muted-foreground max-w-xl leading-relaxed">
              Every investment journey is personal. These stories reflect the real experiences of FinEdge clients: individuals and families navigating decisions, uncertainty, and market cycles over time.
            </p>
          </div>

          {/* Right: two staggered image columns */}
          <div className="grid grid-cols-2 gap-4 lg:gap-6">
            <div className="flex flex-col gap-4 lg:gap-6 pt-10 lg:pt-16">
              <img
                src={c1.url}
                alt="FinEdge client"
                className="w-full aspect-[3/4] object-cover rounded-2xl"
                loading="lazy"
              />
              <img
                src={c2.url}
                alt="FinEdge client"
                className="w-full aspect-[4/5] object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col gap-4 lg:gap-6">
              <img
                src={c3.url}
                alt="FinEdge client"
                className="w-full aspect-[4/5] object-cover rounded-2xl"
                loading="lazy"
              />
              <img
                src={c4.url}
                alt="FinEdge client"
                className="w-full aspect-[3/4] object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
