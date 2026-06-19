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


function SuccessStoriesPage() {
  return (
    <main className="bg-background">
      <SiteHeader />

    </main>
  );
}

