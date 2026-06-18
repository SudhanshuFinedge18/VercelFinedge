import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — FinEdge" },
      { name: "description", content: "Create your FinEdge account." },
      { property: "og:title", content: "Sign up — FinEdge" },
      { property: "og:description", content: "Create your FinEdge account." },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background text-foreground">
      <SiteHeader />

      {/* Gradient backdrop: blue, mint, lavender */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_85%_15%,#c8b6ff_0%,transparent_55%),radial-gradient(110%_75%_at_15%_85%,#b8e6d2_0%,transparent_55%),radial-gradient(120%_90%_at_50%_50%,#bcd4ff_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/30" />
      </div>

      <div className="mx-auto flex flex-1 max-w-7xl items-center px-4 sm:px-6 lg:px-10">
        <div className="relative w-full overflow-hidden rounded-3xl border border-white/40 bg-white/15 p-6 shadow-[0_30px_80px_-30px_rgba(70,80,160,0.35)] backdrop-blur-2xl sm:p-10 lg:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left */}
            <div className="flex h-full flex-col justify-between gap-10">
              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  Start your journey
                </h1>
                <p className="mt-4 max-w-md text-base text-muted-foreground">
                  Let&apos;s start building something great together.
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-base font-medium text-foreground/80">+91 80 4718 2222</p>
                <p className="text-xl font-semibold text-foreground">hello@finedgeinvest.com</p>
                <p className="pt-4 text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link to="/login" className="font-semibold text-foreground hover:underline">
                    Log in
                  </Link>
                </p>
              </div>
            </div>

            {/* Right form card */}
            <div className="rounded-2xl border border-white/50 bg-white/55 p-6 shadow-sm backdrop-blur-xl sm:p-8">
              <form className="space-y-4">
                <Field label="Name" placeholder="Your name" />
                <Field label="Email" type="email" placeholder="your@email.com" />
                <Field label="Mobile" type="tel" placeholder="+91" />
                <TextArea label="Message" placeholder="How can we help you?" />

                <button
                  type="button"
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:translate-x-0.5"
                >
                  Submit
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-background/15">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground/80">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-white/60 bg-white/70 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-foreground/40"
      />
    </label>
  );
}

function TextArea({ label, placeholder }: { label: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground/80">{label}</span>
      <textarea
        rows={3}
        placeholder={placeholder}
        className="mt-1.5 w-full resize-none rounded-xl border border-white/60 bg-white/70 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-foreground/40"
      />
    </label>
  );
}
