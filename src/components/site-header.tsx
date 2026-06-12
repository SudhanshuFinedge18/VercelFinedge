import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logoUrl from "@/assets/finedge-logo.png";

type NavItem = { label: string; href: string; internal?: boolean };

const NAV: NavItem[] = [
  { label: "Why FinEdge", href: "/why-finedge", internal: true },
  { label: "Services", href: "/services", internal: true },
  { label: "Success Stories", href: "/success-stories", internal: true },
  { label: "About Us", href: "https://www.finedge.in/about-us" },
  { label: "Blogs", href: "https://www.finedge.in/blogs" },
  { label: "Careers", href: "/careers", internal: true },
  { label: "Contact Us", href: "https://www.finedge.in/contact-us" },
];

const SIGNUP_URL = "https://www.finedge.in/sign-up";
const LOGIN_URL = "https://www.finedge.in/login";
const CTA_LABEL = "Sign up";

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
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20">
        <Link to="/" aria-label="FinEdge home" className="flex items-center">
          <img
            src={logoUrl}
            alt="FinEdge"
            width={132}
            height={28}
            className="h-7 w-auto lg:h-8"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) =>
            item.internal ? (
              <Link
                key={item.label}
                to={item.href}
                className="text-sm text-foreground/70 transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-foreground/70 transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={LOGIN_URL}
            className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            Log in
          </a>
          <a
            href={SIGNUP_URL}
            className="inline-flex items-center gap-1 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
          >
            {CTA_LABEL}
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
            {NAV.map((item) =>
              item.internal ? (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-base text-foreground transition-colors hover:bg-surface-2"
                >
                  {item.label}
                  <ArrowUpRight size={16} className="text-muted-foreground" />
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-base text-foreground transition-colors hover:bg-surface-2"
                >
                  {item.label}
                  <ArrowUpRight size={16} className="text-muted-foreground" />
                </a>
              ),
            )}
            <div className="mt-3 flex flex-col gap-2 px-1">
              <a
                href={SIGNUP_URL}
                className="rounded-full bg-foreground px-4 py-2.5 text-center text-sm font-semibold text-background"
              >
                {CTA_LABEL}
              </a>
              <a
                href={LOGIN_URL}
                className="rounded-full border border-border-strong px-4 py-2.5 text-center text-sm font-medium text-foreground"
              >
                Log in
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
