import { createFileRoute } from "@tanstack/react-router";
import { WireframePage } from "@/components/wireframe-page";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — FinEdge" },
      { name: "description", content: "Careers — page in development." },
      { property: "og:title", content: "Careers — FinEdge" },
      { property: "og:description", content: "Careers — page in development." },
    ],
  }),
  component: CareersPage,
});

function CareersPage() {
  return (
    <WireframePage
      eyebrow="Careers"
      title="Careers"
      sections={[
        { label: "Hero / Why Work at FinEdge" },
        { label: "Culture & Values" },
        { label: "Teams & Functions" },
        { label: "Open Roles" },
        { label: "Application Process" },
        { label: "Closing CTA" },
      ]}
    />
  );
}
