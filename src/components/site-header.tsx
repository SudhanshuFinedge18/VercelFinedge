import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV = [
  { label: "Why FinEdge", href: "https://www.finedge.in/why-finedge" },
  { label: "DiA", href: "https://www.finedge.in/dreams-into-action" },
  { label: "Services", href: "https://www.finedge.in/services" },
  { label: "Success Stories", href: "https://www.finedge.in/success-stories" },
  { label: "About", href: "https://www.finedge.in/about-us" },
  { label: "Investing Insights", href: "https://www.finedge.in/blog" },
  { label: "Careers", href: "https://www.finedge.in/careers" },
];

const SIGNUP_URL = "https://www.finedge.in/sign-up";
const LOGIN_URL = "https://www.finedge.in/login";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20">
        <Link
          to="/"
          aria-label="FinEdge home"
          className="flex items-center gap-1 font-display text-xl font-bold tracking-tight text-foreground"
        >
          <span>Fin</span>
          <span className="text-primary">Edge</span>
          <span className="ml-0.5 text-[0.5rem] text-muted-foreground" aria-hidden>
            ™
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={LOGIN_URL}
            className="rounded-full border border-border-strong px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
          >
            Log in
          </a>
          <a
            href={SIGNUP_URL}
            className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Sign up
          </a>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-foreground lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background lg:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-base text-foreground transition-colors hover:bg-surface-2"
              >
                {item.label}
                <ArrowUpRight size={16} className="text-muted-foreground" />
              </a>
            ))}
            <div className="mt-3 flex gap-3 px-1">
              <a
                href={LOGIN_URL}
                className="flex-1 rounded-full border border-border-strong px-4 py-2.5 text-center text-sm font-medium text-foreground"
              >
                Log in
              </a>
              <a
                href={SIGNUP_URL}
                className="flex-1 rounded-full bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground"
              >
                Sign up
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
