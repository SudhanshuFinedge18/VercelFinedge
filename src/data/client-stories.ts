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

export type GoalCategory = "children" | "retirement" | "wealth" | "clarity";

export const GOAL_LABEL: Record<GoalCategory, string> = {
  children: "Children's Future",
  retirement: "Retirement & Long-term Security",
  wealth: "Wealth Creation & Life Goals",
  clarity: "Financial Clarity & Better Decisions",
};

export type GoalCard = { label: string; note: string };
export type ProcessStep = { step: string; detail: string };
export type Milestone = { title: string; detail: string };
export type GlanceItem = { label: string; value: string };

export type ClientStory = {
  slug: string;
  name: string;
  profession: string;
  goalCategory: GoalCategory;
  title: string;
  description: string;
  image: string;
  // Optional long-form fields (template renders sections only when present)
  heroImage?: string;
  glance?: GlanceItem[];
  startingPoint?: string;
  whatMattered?: GoalCard[];
  process?: ProcessStep[];
  turningPoints?: Milestone[];
  quote?: { text: string; attribution?: string };
  today?: string;
};

export const CLIENT_STORIES: ClientStory[] = [
  // Children's Future
  {
    slug: "sham-ramesh-wagle",
    name: "Sham Ramesh Wagle",
    profession: "Retired Professional",
    goalCategory: "children",
    title: "Planning milestones with peace of mind",
    description:
      "Sham planned for his daughter's education and marriage while also preparing for retirement.",
    image: shamWagle.url,
  },
  {
    slug: "shabani-hassanwalia",
    name: "Shabani Hassanwalia",
    profession: "Chief Editor, The Third Eye at Nirantar",
    goalCategory: "children",
    title: "Preparing for her daughter's future",
    description:
      "Shabani began planning for her daughter even before adoption was complete, with foresight and care.",
    image: shabaniHassanwalia.url,
  },
  {
    slug: "madhumathy-sundararaj",
    name: "Madhumathy Sundararaj",
    profession: "Director – Recruitments, Tekarch",
    goalCategory: "children",
    title: "Planning for her son's future",
    description:
      "Madhumathy continued investing for her son's education while building retirement security alongside it.",
    image: madhumathySundararaj.url,
  },
  {
    slug: "girish-kumar",
    name: "Girish Kumar",
    profession: "AGM HR, Admin & Security, Silox India",
    goalCategory: "children",
    title: "Supporting his children's dreams",
    description:
      "Girish planned for his children's education while staying committed to his family's long-term goals.",
    image: girishKumar.url,
  },
  {
    slug: "bs-dhadwal",
    name: "B S Dhadwal",
    profession: "Retired, Ministry of Defence",
    goalCategory: "children",
    title: "Planning for his sons' milestones",
    description:
      "Mr. Dhadwal planned for his sons' education, career needs, marriage goals, and his own retirement.",
    image: bsDhadwal.url,
  },
  // Retirement
  {
    slug: "vikrant-verma",
    name: "Vikrant Verma",
    profession: "Project Manager, Zones Corporate",
    goalCategory: "retirement",
    title: "Learning to stay invested",
    description:
      "Vikrant stayed focused during market uncertainty while planning for retirement and his daughter's education.",
    image: vikrantVerma.url,
  },
  {
    slug: "r-ganesan",
    name: "R Ganesan",
    profession: "Partner, Consulting Firm",
    goalCategory: "retirement",
    title: "Staying disciplined for retirement",
    description:
      "R Ganesan planned for his retirement villa while staying aligned through volatility and uncertainty.",
    image: rGanesan.url,
  },
  {
    slug: "gururaj-laxman",
    name: "Gururaj Laxman",
    profession: "Self-Employed Professional",
    goalCategory: "retirement",
    title: "Balancing retirement and family milestones",
    description:
      "Gururaj planned for his daughter's wedding while steadily building his retirement corpus.",
    image: gururajLaxman.url,
  },
  // Wealth
  {
    slug: "pratheesh-gangadhar",
    name: "Pratheesh Gangadhar",
    profession: "Software Development Manager, Texas Instruments India",
    goalCategory: "wealth",
    title: "Buying a home with clarity",
    description:
      "Pratheesh aligned his investments to his home purchase goal and later planned for other family goals.",
    image: pratheeshGangadhar.url,
  },
  {
    slug: "radhika-belapurkar",
    name: "Radhika Belapurkar",
    profession: "Assistant Professor of Law",
    goalCategory: "wealth",
    title: "Turning a dream home into reality",
    description:
      "Radhika planned for her own home through disciplined investing and then began working on loan repayment.",
    image: radhikaBelapurkar.url,
  },
  {
    slug: "rupesh-mane",
    name: "Rupesh Mane",
    profession: "Global Head of Technical Engineering, Proventeq India",
    goalCategory: "wealth",
    title: "Balancing multiple life goals",
    description:
      "Rupesh planned across loan repayment, retirement, and his daughters' education and marriage goals.",
    image: rupeshMane.url,
    // Sample long-form content to demonstrate the template
    glance: [
      { label: "Life stage", value: "Mid-career professional" },
      { label: "Primary goals", value: "Loan closure · Retirement · Daughters' education & marriage" },
      { label: "Years with FinEdge", value: "8+ years" },
    ],
    startingPoint:
      "When Rupesh first connected with FinEdge, he was managing several priorities at once — an active home loan, growing responsibilities at work, and two daughters whose education and future milestones were on his mind. He had been investing on his own but wanted a clearer sense of whether his choices were aligned with where he wanted to be.",
    whatMattered: [
      { label: "Closing the home loan", note: "Reducing long-term interest outflow without disrupting other goals." },
      { label: "Retirement readiness", note: "Building a corpus that would let him step back on his own terms." },
      { label: "Daughters' education", note: "Earmarked investments for higher education timelines." },
      { label: "Daughters' marriage", note: "A separate, long-horizon plan kept distinct from other goals." },
    ],
    process: [
      { step: "Discovery", detail: "Mapped existing investments, liabilities, and cash flows against each life goal." },
      { step: "Plan", detail: "Built a goal-based plan that sequenced loan repayment alongside long-term investing." },
      { step: "Execution", detail: "Consolidated scattered holdings and aligned SIPs to specific goals." },
      { step: "Ongoing reviews", detail: "Annual goal reviews and rebalancing during major market events." },
    ],
    turningPoints: [
      { title: "Sequencing goals", detail: "Reframed loan repayment as one of several parallel goals rather than the only priority." },
      { title: "Staying invested through volatility", detail: "Continued SIPs through multiple corrections instead of pausing." },
      { title: "Goal-linked clarity", detail: "Began tracking progress against each milestone rather than overall portfolio return." },
    ],
    quote: {
      text: "I no longer think about my investments as a single pile of money. Each goal has a plan, and that's what gives me peace of mind.",
    },
    today:
      "Rupesh continues to invest with the same long-term orientation. He has clarity on each of his goals, knows where he stands, and trusts the process he and the FinEdge team have built together.",
  },
  // Clarity
  {
    slug: "kurupati-venkata-sunil",
    name: "Kurupati Venkata Sunil",
    profession: "Senior Principal Software Engineer, Dell Computers",
    goalCategory: "clarity",
    title: "Taking control of finances",
    description:
      "Sunil worked toward reducing liabilities, improving discipline, and bringing clarity to future goals.",
    image: kvSunil.url,
  },
  {
    slug: "rajesh-kumar",
    name: "Rajesh Kumar",
    profession: "Deputy General Manager, Prabha Energy Ltd.",
    goalCategory: "clarity",
    title: "Finding support during uncertainty",
    description:
      "Rajesh navigated a difficult career phase with better liquidity planning and emergency preparation.",
    image: rajeshKumar.url,
  },
  {
    slug: "ankur-arya",
    name: "Ankur Arya",
    profession: "Captain, Merchant Navy",
    goalCategory: "clarity",
    title: "Trust built through the right process",
    description:
      "Ankur's story reflects aligned guidance, thoughtful decisions, and a process focused on his goals.",
    image: ankurArya.url,
  },
  {
    slug: "manish-kumar",
    name: "Manish Kumar",
    profession: "Associate Vice President, WNS Global Services",
    goalCategory: "clarity",
    title: "Understanding his finances better",
    description:
      "Manish gained better visibility into his financial situation and started making more informed decisions.",
    image: manishKumar.url,
  },
  {
    slug: "sujith-mangattu",
    name: "Sujith Mangattu",
    profession: "Zonal Head, Pfizer",
    goalCategory: "clarity",
    title: "Managing debt with discipline",
    description:
      "Sujith worked on reducing debt while continuing to plan for retirement and his son's marriage.",
    image: sujithMangattu.url,
  },
];

export function getClientBySlug(slug: string): ClientStory | undefined {
  return CLIENT_STORIES.find((c) => c.slug === slug);
}

export function getStoriesByCategory(category: GoalCategory): ClientStory[] {
  return CLIENT_STORIES.filter((c) => c.goalCategory === category);
}

export function getRelatedStories(slug: string, category: GoalCategory, limit = 3): ClientStory[] {
  return CLIENT_STORIES.filter((c) => c.goalCategory === category && c.slug !== slug).slice(0, limit);
}
