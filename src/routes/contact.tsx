import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — FinEdge" },
      { name: "description", content: "Get in touch with FinEdge — we are here to help you start your investing journey." },
      { property: "og:title", content: "Contact Us — FinEdge" },
      { property: "og:description", content: "Get in touch with FinEdge." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Contact</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s talk.
            </h1>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Page template ready for new content. Layout placeholders only.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-dashed border-border bg-surface-2/30 p-8 lg:col-span-1" style={{ minHeight: "320px" }}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">Contact Information</p>
              <p className="mt-3 text-sm text-muted-foreground">Phone, email, support hours.</p>
            </div>
            <div className="rounded-2xl border border-dashed border-border bg-surface-2/30 p-8 lg:col-span-2" style={{ minHeight: "320px" }}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">Enquiry Form</p>
              <p className="mt-3 text-sm text-muted-foreground">Name, email, mobile, message.</p>
            </div>
            <div className="rounded-2xl border border-dashed border-border bg-surface-2/30 p-8 lg:col-span-2" style={{ minHeight: "260px" }}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">Office Details</p>
              <p className="mt-3 text-sm text-muted-foreground">Registered office, regional offices.</p>
            </div>
            <div className="rounded-2xl border border-dashed border-border bg-surface-2/30 p-8 lg:col-span-1" style={{ minHeight: "260px" }}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">Map</p>
              <p className="mt-3 text-sm text-muted-foreground">Embedded map placeholder.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
