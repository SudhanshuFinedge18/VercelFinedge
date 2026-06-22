import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import GoogleReviews from "@/components/GoogleReviews";
import TrustedByRibbon from "@/components/TrustedByRibbon";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, type RefObject } from "react";
import c1 from "@/assets/clients/image-314.png.asset.json";
import c2 from "@/assets/clients/image-315.png.asset.json";
import c3 from "@/assets/clients/image-316.png.asset.json";
import c4 from "@/assets/clients/image-317.png.asset.json";
import c5 from "@/assets/clients/client-athens.png.asset.json";
import c6 from "@/assets/clients/client-family-traditional.png.asset.json";
import c7 from "@/assets/clients/client-family-garden.png.asset.json";
import shamWagle from "@/assets/stories/sham-wagle.png.asset.json";
import shabaniHassanwalia from "@/assets/stories/shabani-hassanwalia.png.asset.json";
import madhumathySundararaj from "@/assets/stories/madhumathy-sundararaj.png.asset.json";
import girishKumar from "@/assets/stories/girish-kumar.png.asset.json";
import bsDhadwal from "@/assets/stories/bs-dhadwal.jpeg.asset.json";
import vikrantVerma from "@/assets/stories/vikrant-verma.png.asset.json";
import rGanesan from "@/assets/stories/r-ganesan.png.asset.json";
import gururajLaxman from "@/assets/stories/gururaj-laxman.png.asset.json";
import pratheeshGangadhar from "@/assets/stories/pratheesh-gangadhar.png.asset.json";
import radhikaBelapurkar from "@/assets/stories/radhika-belapurkar.png.asset.json";
import rupeshMane from "@/assets/stories/rupesh-mane.jpg.asset.json";
import kvSunil from "@/assets/stories/kv-sunil.png.asset.json";
import rajeshKumar from "@/assets/stories/rajesh-kumar.png.asset.json";
import ankurArya from "@/assets/stories/ankur-arya.png.asset.json";
import manishKumar from "@/assets/stories/manish-kumar.png.asset.json";
import sujithMangattu from "@/assets/stories/sujith-mangattu.jpg.asset.json";
import careersFold1Bg from "@/assets/careers-fold1-bg.png.asset.json";
import dataWaveBg from "@/assets/data-wave-bg.png.asset.json";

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
type Story = {
  name: string;
  profession: string;
  title: string;
  description: string;
  image: string;
};

function ScrollImageColumn({
  images,
  speed,
  direction = "up",
  className = "",
  pausedRef,
}: {
  images: { src: string; alt: string; aspect: string }[];
  speed: number;
  direction?: "up" | "down";
  className?: string;
  pausedRef: RefObject<boolean>;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let raf = 0;
    let last = performance.now();
    let offset = direction === "up" ? 0 : -50;
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!pausedRef.current) {
        offset += (direction === "up" ? -1 : 1) * speed * dt;
        if (direction === "up" && offset <= -50) offset += 50;
        if (direction === "down" && offset >= 0) offset -= 50;
        el.style.transform = `translateY(${offset}%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed, direction, pausedRef]);

  const loop = [...images, ...images];

  return (
    <div className={`flex-1 min-w-0 ${className}`}>
      <div ref={ref} className="flex flex-col gap-4 lg:gap-5 will-change-transform">
        {loop.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt={img.alt}
            className={`w-full ${img.aspect} object-cover rounded-2xl shadow-lg shadow-black/5`}
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}

const STORIES: Record<"children" | "retirement" | "wealth" | "clarity", Story[]> = {
  children: [
    {
      name: "Sham Ramesh Wagle",
      profession: "Retired Professional",
      title: "Planning milestones with peace of mind",
      description:
        "Sham planned for his daughter's education and marriage while also preparing for retirement.",
      image: shamWagle.url,
    },
    {
      name: "Shabani Hassanwalia",
      profession: "Chief Editor, The Third Eye at Nirantar",
      title: "Preparing for her daughter's future",
      description:
        "Shabani began planning for her daughter even before adoption was complete, with foresight and care.",
      image: shabaniHassanwalia.url,
    },
    {
      name: "Madhumathy Sundararaj",
      profession: "Director – Recruitments, Tekarch",
      title: "Planning for her son's future",
      description:
        "Madhumathy continued investing for her son's education while building retirement security alongside it.",
      image: madhumathySundararaj.url,
    },
    {
      name: "Girish Kumar",
      profession: "AGM HR, Admin & Security, Silox India",
      title: "Supporting his children's dreams",
      description:
        "Girish planned for his children's education while staying committed to his family's long-term goals.",
      image: girishKumar.url,
    },
    {
      name: "B S Dhadwal",
      profession: "Retired, Ministry of Defence",
      title: "Planning for his sons' milestones",
      description:
        "Mr. Dhadwal planned for his sons' education, career needs, marriage goals, and his own retirement.",
      image: bsDhadwal.url,
    },
  ],
  retirement: [
    {
      name: "Vikrant Verma",
      profession: "Project Manager, Zones Corporate",
      title: "Learning to stay invested",
      description:
        "Vikrant stayed focused during market uncertainty while planning for retirement and his daughter's education.",
      image: vikrantVerma.url,
    },
    {
      name: "R Ganesan",
      profession: "Partner, Consulting Firm",
      title: "Staying disciplined for retirement",
      description:
        "R Ganesan planned for his retirement villa while staying aligned through volatility and uncertainty.",
      image: rGanesan.url,
    },
    {
      name: "Gururaj Laxman",
      profession: "Self-Employed Professional",
      title: "Balancing retirement and family milestones",
      description:
        "Gururaj planned for his daughter's wedding while steadily building his retirement corpus.",
      image: gururajLaxman.url,
    },
  ],
  wealth: [
    {
      name: "Pratheesh Gangadhar",
      profession: "Software Development Manager, Texas Instruments India",
      title: "Buying a home with clarity",
      description:
        "Pratheesh aligned his investments to his home purchase goal and later planned for other family goals.",
      image: pratheeshGangadhar.url,
    },
    {
      name: "Radhika Belapurkar",
      profession: "Assistant Professor of Law",
      title: "Turning a dream home into reality",
      description:
        "Radhika planned for her own home through disciplined investing and then began working on loan repayment.",
      image: radhikaBelapurkar.url,
    },
    {
      name: "Rupesh Mane",
      profession: "Global Head of Technical Engineering, Proventeq India",
      title: "Balancing multiple life goals",
      description:
        "Rupesh planned across loan repayment, retirement, and his daughters' education and marriage goals.",
      image: rupeshMane.url,
    },
  ],
  clarity: [
    {
      name: "Kurupati Venkata Sunil",
      profession: "Senior Principal Software Engineer, Dell Computers",
      title: "Taking control of finances",
      description:
        "Sunil worked toward reducing liabilities, improving discipline, and bringing clarity to future goals.",
      image: kvSunil.url,
    },
    {
      name: "Rajesh Kumar",
      profession: "Deputy General Manager, Prabha Energy Ltd.",
      title: "Finding support during uncertainty",
      description:
        "Rajesh navigated a difficult career phase with better liquidity planning and emergency preparation.",
      image: rajeshKumar.url,
    },
    {
      name: "Ankur Arya",
      profession: "Captain, Merchant Navy",
      title: "Trust built through the right process",
      description:
        "Ankur's story reflects aligned guidance, thoughtful decisions, and a process focused on his goals.",
      image: ankurArya.url,
    },
    {
      name: "Manish Kumar",
      profession: "Associate Vice President, WNS Global Services",
      title: "Understanding his finances better",
      description:
        "Manish gained better visibility into his financial situation and started making more informed decisions.",
      image: manishKumar.url,
    },
    {
      name: "Sujith Mangattu",
      profession: "Zonal Head, Pfizer",
      title: "Managing debt with discipline",
      description:
        "Sujith worked on reducing debt while continuing to plan for retirement and his son's marriage.",
      image: sujithMangattu.url,
    },
  ],
};

const COL_LEFT = [
  { src: c1.url, alt: "FinEdge client", aspect: "aspect-[4/5]" },
  { src: c6.url, alt: "FinEdge client", aspect: "aspect-[3/4]" },
  { src: c3.url, alt: "FinEdge client", aspect: "aspect-[5/4]" },
  { src: c5.url, alt: "FinEdge client", aspect: "aspect-[3/2]" },
];
const COL_RIGHT = [
  { src: c2.url, alt: "FinEdge client", aspect: "aspect-[5/4]" },
  { src: c7.url, alt: "FinEdge client", aspect: "aspect-[3/4]" },
  { src: c4.url, alt: "FinEdge client", aspect: "aspect-[4/5]" },
];

function HeroImageCollage() {
  const pausedRef = useRef(false);
  const setPaused = (v: boolean) => {
    pausedRef.current = v;
  };

  return (
    <div
      className="relative w-full max-w-[560px] mx-auto lg:mx-0 lg:ml-auto overflow-hidden h-[55vh] sm:h-[60vh] lg:h-[calc(100dvh-10rem)] lg:max-h-[620px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="grid grid-cols-2 gap-4 lg:gap-5 h-full [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]">
        <ScrollImageColumn
          images={COL_LEFT}
          speed={1.2}
          direction="up"
          pausedRef={pausedRef}
        />
        <ScrollImageColumn
          images={COL_RIGHT}
          speed={1.5}
          direction="down"
          pausedRef={pausedRef}
        />
      </div>
    </div>
  );
}

function SuccessStoriesPage() {
  return (
    <main className="bg-white">
      <SiteHeader />

      <section
        className="relative flex min-h-[calc(100dvh-4rem)] lg:h-[calc(100dvh-5rem)] lg:min-h-0 items-start lg:items-center overflow-hidden bg-white"
        style={{
          backgroundImage: `url(${dataWaveBg.url})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >

        <div className="relative mx-auto max-w-7xl px-6 pt-6 pb-8 lg:py-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-start lg:items-center">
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

            {/* Right: scrolling masonry collage */}
            <HeroImageCollage />

          </div>
        </div>
      </section>

      {/* Second fold — Explore Client Journeys by Goals */}
      <section className="relative bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <h2 className="text-balance text-center font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[2rem]">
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
                              "linear-gradient(180deg, transparent 25%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.88) 100%)",
                          }}
                        />
                        <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7 text-white">
                          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/80">
                            {story.name} <span className="text-white/50">·</span> {story.profession}
                          </p>
                          <h3 className="mt-2 text-xl lg:text-2xl leading-snug tracking-tight text-white font-semibold">
                            {story.title}
                          </h3>
                          <p className="mt-2 text-[14px] leading-relaxed text-white/85">
                            {story.description}
                          </p>
                        </div>

                        {/* Circled arrow */}
                        <a
                          href="#"
                          className="absolute top-6 right-6 lg:top-7 lg:right-7 flex items-center justify-center w-11 h-11 rounded-full border border-white/80 bg-transparent text-white hover:scale-105 transition-transform"
                          aria-label="Read full story"
                        >
                          <ArrowRight className="h-5 w-5" />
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
      <GoogleReviews />
      <TrustedByRibbon />

      {/* Closing fold — gratitude message with careers fold 1 background */}
      <section
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${careersFold1Bg.url})` }}
      >
        <div className="absolute inset-0 bg-background/60" aria-hidden="true" />

        <div className="relative mx-auto max-w-3xl px-6 py-20 lg:py-28 text-center">
          <div className="space-y-5 text-balance">
            <p className="text-lg sm:text-xl lg:text-[1.35rem] leading-relaxed text-foreground/85">
              The goals may be different, but the foundation is often the same:
            </p>
            <p className="text-lg sm:text-xl lg:text-[1.35rem] leading-relaxed text-foreground font-semibold">
              trust, clarity, and a commitment to long-term thinking.
            </p>
            <p className="text-lg sm:text-xl lg:text-[1.35rem] leading-relaxed text-foreground/85">
              We're grateful to the clients who have placed their confidence in our process and allowed us to be partners in their investing journey.
            </p>
          </div>
        </div>
      </section>

      {/* CTA fold */}
      <section className="relative px-6 py-12 lg:py-16" style={{ background: 'linear-gradient(180deg, #f0fdf4 0%, #ecfdf5 40%, #f8fafc 100%)' }}>
        <div className="mx-auto max-w-5xl">
          <div className="relative rounded-[2rem] border border-border/40 bg-white/90 backdrop-blur-sm shadow-[0_2px_24px_-6px_rgba(0,0,0,0.06)] px-8 py-14 sm:px-14 sm:py-16 lg:px-20 lg:py-20">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] tracking-tight text-foreground">
                Every good investment journey starts with a conversation.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground max-w-xl">
                Whether you're planning for a child's future, preparing for retirement, managing multiple goals, or simply seeking greater clarity about your finances, every meaningful investing journey begins with understanding what matters most.
              </p>
              <div className="mt-9">
                <a
                  href="/signup"
                  className="inline-flex items-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-lg shadow-foreground/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-foreground/25"
                >
                  Get Your Investment Plan <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
