import { Facebook, Instagram, Linkedin, Youtube, MapPin, Phone, Mail } from "lucide-react";

const FOOTER_NAV = [
  { label: "Why FinEdge", href: "https://www.finedge.in/why-finedge" },
  { label: "DiA", href: "https://www.finedge.in/dreams-into-action" },
  { label: "Services", href: "https://www.finedge.in/services" },
  { label: "Success Stories", href: "https://www.finedge.in/success-stories" },
  { label: "About", href: "https://www.finedge.in/about-us" },
  { label: "Investing Insights", href: "https://www.finedge.in/blog" },
  { label: "Careers", href: "https://www.finedge.in/careers" },
  { label: "Contact Us", href: "https://www.finedge.in/contact-us" },
];

const LEGAL = [
  { label: "Privacy Policy", href: "https://www.finedge.in/privacy-policy" },
  { label: "Terms & Conditions", href: "https://www.finedge.in/terms-and-conditions" },
  { label: "Disclosure", href: "https://www.finedge.in/disclosure" },
];

const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/finedge", Icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/finedge", Icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/finedge", Icon: Linkedin },
  { label: "YouTube", href: "https://www.youtube.com/@finedge", Icon: Youtube },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="font-display text-2xl font-bold tracking-tight">
              Fin<span className="text-primary">Edge</span>
              <span className="ml-1 align-top text-[0.55rem] text-muted-foreground" aria-hidden>™</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              A modern intelligent investing ecosystem built on Human Expertise,
              AI Intelligence, and Technology Infrastructure.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden />
                <span>
                  Plot no. 14, 3rd Floor, Sector – 44, Gurgaon – 122003
                  <a
                    href="https://maps.google.com/?q=Plot+14+Sector+44+Gurgaon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 underline-offset-4 hover:text-foreground hover:underline"
                  >
                    Google Maps
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-primary" aria-hidden />
                <a href="tel:+911246619500" className="hover:text-foreground">+91 124 6619500</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-primary" aria-hidden />
                <a href="mailto:info@finedge.in" className="hover:text-foreground">info@finedge.in</a>
              </li>
            </ul>

            <ul className="mt-8 flex gap-3">
              {SOCIAL.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Icon size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Explore
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-foreground/85 transition-colors hover:text-primary">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Legal
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {LEGAL.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-foreground/85 transition-colors hover:text-primary">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 space-y-4 border-t border-border pt-8 text-xs leading-relaxed text-muted-foreground">
          <p>
            <span className="font-semibold text-foreground/90">Mutual Fund investments are subject to market risks, read all scheme-related documents carefully.</span>{" "}
            Past performance is not an indicator of future returns.
          </p>
          <p>
            FinEdge is an AMFI-registered Mutual Fund &amp; SIF distributor with
            ARN&nbsp;-&nbsp;83676 (valid up to 21-10-26 &amp; SIF validity up to 25-08-28)
            and has held AMFI registration since October 2011. FinEdge &amp; Dreams
            into Action (DiA) are registered trademarks under Financial Edge
            Fintech Private Ltd.
          </p>
          <p>All rights are reserved with FinEdge. Copyright © 2023.</p>
        </div>
      </div>
    </footer>
  );
}
