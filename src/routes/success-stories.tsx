import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";


export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: "Client Stories — FinEdge" },
      { name: "description", content: "Real journeys. Real goals. Real guidance — stories of FinEdge investors across life stages and market cycles." },
      { property: "og:title", content: "Client Stories — FinEdge" },
      { property: "og:description", content: "Real journeys. Real goals. Real guidance." },
    ],
  }),
  component: SuccessStoriesPage,
});

// Structured "hanging gallery" — vertical columns of portraits framing the headline,
// modelled exactly on the supplied reference composition.

type Tile = {
  src: string;
  col: number;   // 0..6 left → right
  top: number;   // px offset from top of collage
  size: "sm" | "md";
};

const TILES: Tile[] = [
  // gentle inverted U — centre highest, outer edges lowest (~40 px max diff)

  // col 0 — far left edge
  { src: c1.url,  col: 0, top: 50,  size: "sm" },
  { src: c2.url,  col: 0, top: 130, size: "sm" },

  // col 1 — left-middle
  { src: c3.url,  col: 1, top: 35,  size: "md" },
  { src: c4.url,  col: 1, top: 120, size: "sm" },

  // col 2 — centre-left
  { src: c5.url,  col: 2, top: 20,  size: "md" },
  { src: c13.url, col: 2, top: 125, size: "sm" },

  // col 3 — centre peak
  { src: c6.url,  col: 3, top: 10,  size: "sm" },

  // col 4 — centre-right
  { src: c7.url,  col: 4, top: 20,  size: "md" },
  { src: c8.url,  col: 4, top: 125, size: "sm" },

  // col 5 — right-middle
  { src: c9.url,  col: 5, top: 35,  size: "md" },
  { src: c10.url, col: 5, top: 120, size: "md" },

  // col 6 — far right edge
  { src: c11.url, col: 6, top: 50,  size: "sm" },
  { src: c12.url, col: 6, top: 130, size: "sm" },
];

const COLS = 7;

function SuccessStoriesPage() {
  return (
    <main className="bg-background">
      <SiteHeader />

    </main>
  );
}

