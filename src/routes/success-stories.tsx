import { createFileRoute } from "@tanstack/react-router";
import { WireframePage } from "@/components/wireframe-page";

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: "Success Stories — FinEdge" },
      { name: "description", content: "Success Stories — page in development." },
      { property: "og:title", content: "Success Stories — FinEdge" },
      { property: "og:description", content: "Success Stories — page in development." },
    ],
  }),
  component: SuccessStoriesPage,
});

function SuccessStoriesPage() {
  return (
    <WireframePage
      eyebrow="Success Stories"
      title="Success Stories"
      sections={[
        { label: "Hero / Investor Outcomes" },
        { label: "Featured Stories" },
        { label: "Story Grid" },
        { label: "Video Testimonials" },
        { label: "Reviews & Ratings" },
        { label: "Closing CTA" },
      ]}
    />
  );
}
