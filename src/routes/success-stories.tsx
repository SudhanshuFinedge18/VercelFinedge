import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import GoogleReviews from "@/components/GoogleReviews";
import { ArrowRight } from "lucide-react";
import c1 from "@/assets/clients/image-314.png.asset.json";
import c2 from "@/assets/clients/image-315.png.asset.json";
import c3 from "@/assets/clients/image-316.png.asset.json";
import c4 from "@/assets/clients/image-317.png.asset.json";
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
import orgGovtIndia from "@/assets/orgs/govt-india.png.asset.json";
import orgTata from "@/assets/orgs/tata.png.asset.json";
import orgAmazon from "@/assets/orgs/amazon.png.asset.json";
import orgGoogle from "@/assets/orgs/google.png.asset.json";
import orgHdfc from "@/assets/orgs/hdfc.png.asset.json";
import orgInfosys from "@/assets/orgs/infosys.png.asset.json";
import orgLinkedin from "@/assets/orgs/linkedin.png.asset.json";
import orgOracle from "@/assets/orgs/oracle.png.asset.json";
import orgAccenture from "@/assets/orgs/accenture.png.asset.json";
import orgCognizant from "@/assets/orgs/cognizant.png.asset.json";

const ORGANIZATIONS = [
  { name: "Government of India", src: orgGovtIndia.url },
  { name: "Tata", src: orgTata.url },
  { name: "Amazon", src: orgAmazon.url },
  { name: "Google", src: orgGoogle.url },
  { name: "HDFC Bank", src: orgHdfc.url },
  { name: "Infosys", src: orgInfosys.url },
  { name: "LinkedIn", src: orgLinkedin.url },
  { name: "Oracle", src: orgOracle.url },
  { name: "Accenture", src: orgAccenture.url },
  { name: "Cognizant", src: orgCognizant.url },
];

function TrustedOrganizationsStrip() {
  const items = [...ORGANIZATIONS, ...ORGANIZATIONS];
  return (
    <section aria-label="Trusted by professionals across leading organizations" className="relative z-10 bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-6 sm:pb-8 lg:pb-10">
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-balance text-center font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[2rem]">
            Trusted by professionals across leading organizations
          </h2>
          <div className="h-px w-40 bg-gradient-to-r from-transparent via-[rgba(20,30,60,0.20)] to-transparent" />
        </div>
        <div className="featured-in-mask relative overflow-hidden py-6 sm:py-8 lg:py-10 mt-2">
          <div className="featured-in-track flex w-max items-center gap-16 sm:gap-24 lg:gap-32">
            {items.map((logo, i) => (
              <div
                key={`${logo.name}-${i}`}
                className="flex shrink-0 items-center justify-center px-6 sm:px-8 lg:px-10"
              >
                <img
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  className="h-16 sm:h-20 lg:h-24 w-auto max-w-[220px] sm:max-w-[260px] lg:max-w-[300px] object-contain opacity-90 transition-opacity duration-300 hover:opacity-100"
                  loading="lazy"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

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
      <TrustedOrganizationsStrip />
      <GoogleReviews />
    </main>
  );
}
