import { createFileRoute } from "@tanstack/react-router";
import { WireframePage } from "@/components/wireframe-page";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — FinEdge" },
      { name: "description", content: "Services — page in development." },
      { property: "og:title", content: "Services — FinEdge" },
      { property: "og:description", content: "Services — page in development." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <WireframePage
      eyebrow="Services"
      title="Services"
      sections={[
        { label: "Hero / Service Overview" },
        { label: "Goal-based Investing" },
        { label: "Advisory & Guidance" },
        { label: "Platform & Tools" },
        { label: "Investor Journey" },
        { label: "Closing CTA" },
      ]}
    />
  );
}
