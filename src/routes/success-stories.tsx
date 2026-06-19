import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ArrowRight } from "lucide-react";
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

      {/* Second fold — Explore Client Journeys by Goals */}
      <section className="relative bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <h2 className="text-3xl lg:text-4xl tracking-tight text-foreground text-center">
            Explore Client Journeys by Goals
          </h2>
          <Tabs defaultValue="children" className="mt-8">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
              <TabsTrigger
                value="children"
                className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=active]:border-foreground transition-colors"
              >
                CHILDREN'S FUTURE
              </TabsTrigger>
              <TabsTrigger
                value="retirement"
                className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=active]:border-foreground transition-colors"
              >
                RETIREMENT & LONG-TERM SECURITY
              </TabsTrigger>
              <TabsTrigger
                value="wealth"
                className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=active]:border-foreground transition-colors"
              >
                WEALTH CREATION & LIFE GOALS
              </TabsTrigger>
              <TabsTrigger
                value="clarity"
                className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=active]:border-foreground transition-colors"
              >
                FINANCIAL CLARITY & BETTER DECISIONS
              </TabsTrigger>
            </TabsList>

            {(["children", "retirement", "wealth", "clarity"] as const).map((key) => (
              <TabsContent key={key} value={key} className="mt-10 lg:mt-12 focus-visible:outline-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {STORIES[key].map((story, i) => (
                    <article
                      key={i}
                      className="group flex flex-col"
                    >
                      {/* Thumbnail with overlay */}
                      <div className="relative overflow-hidden rounded-3xl aspect-[4/5] bg-muted">
                        <img
                          src={story.image}
                          alt={`${story.name}, ${story.profession}`}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, transparent 35%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.85) 100%)",
                          }}
                        />
                        <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7 text-white">
                          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/80">
                            {story.name} <span className="text-white/50">·</span> {story.profession}
                          </p>
                          <h3 className="mt-2 text-xl lg:text-2xl leading-snug tracking-tight text-white">
                            {story.title}
                          </h3>
                        </div>
                      </div>

                      {/* Below image */}
                      <div className="mt-5 lg:mt-6 px-1">
                        <p className="text-[15px] leading-relaxed text-muted-foreground">
                          {story.description}
                        </p>
                        <a
                          href="#"
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground border-b border-foreground/30 hover:border-foreground pb-0.5 transition-colors"
                        >
                          Read Full Story
                          <ArrowRight className="h-4 w-4" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </main>
  );
}
