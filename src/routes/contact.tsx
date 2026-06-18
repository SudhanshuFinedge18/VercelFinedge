import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — FinEdge" },
      { name: "description", content: "Get in touch with FinEdge. Reach our team for advisory enquiries, support, or partnerships." },
      { property: "og:title", content: "Contact Us — FinEdge" },
      { property: "og:description", content: "Get in touch with FinEdge." },
    ],
  }),
  component: ContactPage,
});

function Field({
  label,
  type = "text",
  textarea = false,
  placeholder,
}: {
  label: string;
  type?: string;
  textarea?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </span>
      {textarea ? (
        <textarea
          rows={4}
          placeholder={placeholder}
          className="mt-2 w-full rounded-xl border border-input bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-ring"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="mt-2 w-full rounded-xl border border-input bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-ring"
        />
      )}
    </label>
  );
}

function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Contact</p>
            <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s talk.
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground">
              Tell us a little about you. Our team will get back to you shortly.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
            <form className="rounded-3xl border border-border bg-surface p-6 sm:p-10 shadow-[0_1px_0_rgba(0,0,0,0.02),0_24px_60px_-30px_rgba(15,30,60,0.18)]">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" placeholder="Your name" />
                <Field label="Email" type="email" placeholder="you@email.com" />
                <Field label="Mobile" type="tel" placeholder="+91" />
                <Field label="Subject" placeholder="How can we help?" />
              </div>
              <div className="mt-5">
                <Field label="Message" textarea placeholder="Share a few details…" />
              </div>
              <button
                type="button"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
              >
                Send message
              </button>
            </form>

            <div className="space-y-6">
              <div className="rounded-3xl border border-dashed border-border-strong bg-surface-2/40 p-8">
                <span className="text-xs font-medium tracking-[0.22em] text-muted-foreground">CONTACT INFO</span>
                <p className="mt-3 text-sm text-muted-foreground">Email, phone, and direct lines to be added.</p>
              </div>
              <div className="rounded-3xl border border-dashed border-border-strong bg-surface-2/40 p-8">
                <span className="text-xs font-medium tracking-[0.22em] text-muted-foreground">OFFICES</span>
                <p className="mt-3 text-sm text-muted-foreground">Office addresses and regional presence.</p>
              </div>
              <div className="rounded-3xl border border-dashed border-border-strong bg-surface-2/40 p-8 aspect-[4/3] flex items-center justify-center">
                <span className="text-xs font-medium tracking-[0.22em] text-muted-foreground">MAP</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
