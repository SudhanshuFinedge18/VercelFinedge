import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — FinEdge" },
      { name: "description", content: "Log in to your FinEdge account." },
      { property: "og:title", content: "Log in — FinEdge" },
      { property: "og:description", content: "Log in to your FinEdge account." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 py-16 sm:px-8 lg:py-24">
        <div className="rounded-3xl border border-border bg-surface-2/30 p-8 sm:p-10">
          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Welcome back</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Log in to FinEdge</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Continue your investing journey.
          </p>

          <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <Field label="Email" type="email" placeholder="you@example.com" autoComplete="email" />
            <div>
              <Field label="Password" type="password" placeholder="••••••••" autoComplete="current-password" />
              <div className="mt-2 text-right">
                <a href="#" className="text-xs font-medium text-foreground/70 hover:text-foreground">
                  Forgot password?
                </a>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
            >
              Log in
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            New to FinEdge?{" "}
            <Link to="/signup" className="font-medium text-foreground hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-foreground/70">
        {label}
      </span>
      <input
        {...props}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground"
      />
    </label>
  );
}
