import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import logoUrl from "@/assets/finedge-logo.png";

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
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Gradient backdrop: blue, mint, lavender */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_85%_15%,#c8b6ff_0%,transparent_55%),radial-gradient(110%_75%_at_15%_85%,#b8e6d2_0%,transparent_55%),radial-gradient(120%_90%_at_50%_50%,#bcd4ff_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/30" />
      </div>

      <SiteHeader />
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="hidden border-r border-border bg-surface-2/50 lg:flex lg:flex-col lg:justify-between lg:p-12">
          <Link to="/" aria-label="FinEdge home">
            <img src={logoUrl} alt="FinEdge" className="h-8 w-auto" />
          </Link>
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Modern intelligent investing
            </p>
            <h2 className="mt-4 max-w-md text-balance text-3xl font-semibold tracking-tight">
              Human expertise. AI intelligence. Technology infrastructure.
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">© FinEdge</p>
        </div>

        <div className="flex flex-col px-5 py-10 sm:px-10 lg:px-16 lg:py-16">
          <div className="lg:hidden">
            <Link to="/" aria-label="FinEdge home">
              <img src={logoUrl} alt="FinEdge" className="h-7 w-auto" />
            </Link>
          </div>

          <div className="m-auto w-full max-w-sm">
            <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Log in to continue to your account.
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Email / Phone
            </p>

            <form className="mt-8 space-y-5">
              <label className="block">
                <span className="block text-sm font-semibold text-foreground">
                  Email
                </span>
                <input
                  type="email"
                  placeholder="you@email.com"
                  className="mt-2 w-full rounded-xl border-2 border-white/80 bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-foreground/50 shadow-sm"
                />
              </label>

              <label className="block">
                <div className="flex items-center justify-between">
                  <span className="block text-sm font-semibold text-foreground">
                    Password
                  </span>
                  <a href="#" className="text-xs font-medium text-foreground/70 hover:text-foreground">
                    Forgot password?
                  </a>
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="mt-2 w-full rounded-xl border-2 border-white/80 bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-foreground/50 shadow-sm"
                />
              </label>

              <button
                type="button"
                className="inline-flex w-full items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
              >
                Log in
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-muted-foreground">
              New to FinEdge?{" "}
              <Link to="/signup" className="font-semibold text-foreground hover:underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
