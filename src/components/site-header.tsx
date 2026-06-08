import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logoUrl from "@/assets/finedge-logo.png";

const NAV = [
  { label: "Why FinEdge", href: "https://www.finedge.in/why-finedge" },
  { label: "Services", href: "https://www.finedge.in/services" },
  { label: "Success Stories", href: "https://www.finedge.in/success-stories" },
  { label: "About Us", href: "https://www.finedge.in/about-us" },
  { label: "Blogs", href: "https://www.finedge.in/blogs" },
  { label: "Careers", href: "https://www.finedge.in/careers" },
  { label: "Contact Us", href: "https://www.finedge.in/contact-us" },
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
    <header className="sticky top-0 z-50 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/50">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-24">
        {/* Bare logo */}
        <Link to="/" aria-label="FinEdge home" className="flex shrink-0 items-center">
          <img
            src={logoUrl}
            alt="FinEdge"
            width={132}
            height={28}
            className="h-7 w-auto lg:h-8"
          />
        </Link>

        {/* Floating dark nav pill */}
        <nav
          aria-label="Primary"
          className="hidden items-center rounded-full bg-foreground px-2 py-1.5 shadow-[0_10px_30px_-12px_oklch(0.20_0.02_260/0.35)] lg:flex"
        >
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-background/80 transition-all duration-200 hover:bg-background/10 hover:text-background"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTAs */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <a
            href={LOGIN_URL}
            className="inline-flex items-center gap-1.5 rounded-full bg-background px-5 py-2.5 text-sm font-semibold text-foreground shadow-[0_6px_20px_-10px_oklch(0.20_0.02_260/0.35)] ring-1 ring-border transition-transform hover:-translate-y-0.5"
          >
            Log in <span aria-hidden>→</span>
          </a>
          <a
            href={SIGNUP_URL}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_-10px_color-mix(in_oklab,var(--primary)_60%,transparent)] transition-transform hover:-translate-y-0.5"
          >
            Sign Up <span aria-hidden>→</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background lg:hidden"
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
            <div className="mt-3 flex flex-col gap-2 px-1">
              <a
                href={SIGNUP_URL}
                className="rounded-full bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground"
              >
                Sign Up →
              </a>
              <a
                href={LOGIN_URL}
                className="rounded-full border border-border-strong px-4 py-2.5 text-center text-sm font-medium text-foreground"
              >
                Log in →
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
