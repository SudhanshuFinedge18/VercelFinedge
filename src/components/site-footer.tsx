import finedgeLogo from "@/assets/finedge-logo.png.asset.json";

const COLUMNS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Disclosure",
    links: [
      { label: "Privacy Policy", href: "https://www.finedge.in/privacy-policy" },
      { label: "Terms & Conditions", href: "https://www.finedge.in/terms-and-conditions" },
    ],
  },
  {
    heading: "Social Handles",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/finedge" },
      { label: "Instagram", href: "https://www.instagram.com/finedge" },
      { label: "YouTube", href: "https://www.youtube.com/@finedge" },
      { label: "X (Twitter)", href: "https://twitter.com/finedge" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "https://www.finedge.in/about-us" },
      { label: "Services", href: "https://www.finedge.in/services" },
      { label: "Reviews & Ratings", href: "https://www.finedge.in/success-stories" },
      { label: "Blog", href: "https://www.finedge.in/blog" },
      { label: "FAQs", href: "https://www.finedge.in/faqs" },
    ],
  },
  {
    heading: "Recognition",
    links: [
      { label: "Awards", href: "https://www.finedge.in/awards" },
      { label: "Media Mentions", href: "https://www.finedge.in/media" },
      { label: "Industry Recognition", href: "https://www.finedge.in/recognition" },
      { label: "Partnerships", href: "https://www.finedge.in/partnerships" },
    ],
  },
  {
    heading: "Quick Links",
    links: [
      { label: "NRI Investing", href: "https://www.finedge.in/nri-investing" },
      { label: "Dreams into Action (DiA)", href: "https://www.finedge.in/dreams-into-action" },
      { label: "SIP Investing", href: "https://www.finedge.in/sip-investing" },
      { label: "Mutual Funds", href: "https://www.finedge.in/mutual-funds" },
      { label: "Goal-Based Investing", href: "https://www.finedge.in/goal-based-investing" },
      { label: "Retirement Planning", href: "https://www.finedge.in/retirement-planning" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <a
              href="https://www.finedge.in"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="FinEdge home"
              className="inline-block transition-opacity hover:opacity-80"
            >
              <img
                src={finedgeLogo.url}
                alt="FinEdge"
                className="h-10 w-auto sm:h-11"
                loading="lazy"
                decoding="async"
              />
            </a>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              A modern intelligent investing ecosystem built on Human Expertise,
              AI Intelligence, and Technology Infrastructure.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/70">
                {col.heading}
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-foreground/85 transition-colors hover:text-primary"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 space-y-4 border-t border-border pt-8 text-xs leading-relaxed text-muted-foreground">
          <p>
            <span className="font-semibold text-foreground/90">
              Mutual Fund investments are subject to market risks, read all scheme-related documents carefully.
            </span>{" "}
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
