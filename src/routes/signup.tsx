import { createFileRoute, Link } from "@tanstack/react-router";
import logoUrl from "@/assets/finedge-logo.png";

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
      <span className="block text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-input bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-ring"
      />
    </label>
  );
}

function SignupPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="hidden border-r border-border bg-surface-2/50 lg:flex lg:flex-col lg:justify-between lg:p-12">
          <Link to="/" aria-label="FinEdge home">
            <img src={logoUrl} alt="FinEdge" className="h-8 w-auto" />
          </Link>
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Start with FinEdge
            </p>
            <h2 className="mt-4 max-w-md text-balance text-3xl font-semibold tracking-tight">
              A modern investing partner built around you.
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

          <div className="m-auto w-full max-w-md">
            <h1 className="text-3xl font-semibold tracking-tight">Create your account</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              A few details and you&apos;re in.
            </p>

            <form className="mt-8 space-y-5">
              <Field label="Full name" placeholder="Your name" />
              <Field label="Email" type="email" placeholder="you@email.com" />
              <Field label="Mobile number" type="tel" placeholder="+91" />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Password" type="password" placeholder="••••••••" />
                <Field label="Confirm password" type="password" placeholder="••••••••" />
              </div>

              <button
                type="button"
                className="inline-flex w-full items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
              >
                Sign up
              </button>

              <p className="text-center text-xs text-muted-foreground">
                By signing up, you agree to FinEdge&apos;s terms and privacy policy.
              </p>
            </form>

            <p className="mt-8 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-foreground hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
