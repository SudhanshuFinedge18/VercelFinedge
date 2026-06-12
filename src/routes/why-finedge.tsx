import { createFileRoute } from "@tanstack/react-router";
import { WireframePage } from "@/components/wireframe-page";
import { FivePsFramework } from "@/components/five-ps-framework";

export const Route = createFileRoute("/why-finedge")({
  head: () => ({
    meta: [
      { title: "Why FinEdge — FinEdge" },
      { name: "description", content: "Why FinEdge — page in development." },
      { property: "og:title", content: "Why FinEdge — FinEdge" },
      { property: "og:description", content: "Why FinEdge — page in development." },
    ],
  }),
  component: WhyFinEdgePage,
});

function WhyFinEdgePage() {
  return (
    <>
      <WireframePage
        eyebrow="Why FinEdge"
        title="Why FinEdge"
        sections={[
          { label: "Hero / Positioning" },
          { label: "The Bionic Investing Model" },
          { label: "Human + AI + Technology" },
        ]}
      />
      <FivePsFramework />
      <WireframePage
        sections={[
          { label: "Differentiation Framework" },
          { label: "Proof & Trust Signals" },
          { label: "Closing CTA" },
        ]}
      />
    </>
  );
}
