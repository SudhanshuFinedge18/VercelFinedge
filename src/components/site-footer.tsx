import finedgeLogo from "@/assets/finedge-logo.png.asset.json";
import { useGlobalText } from "@/lib/global-variables";


type LinkItem = { label: string; href: string };

const LEGAL: LinkItem[] = [
  { label: "Privacy Policy", href: "https://www.finedge.in/privacy-policy" },
  { label: "Disclosure", href: "https://www.finedge.in/disclosure" },
  { label: "Terms and Conditions", href: "https://www.finedge.in/terms-and-conditions" },
];

const COMPANY: LinkItem[] = [
  { label: "About Us", href: "https://www.finedge.in/about-us" },
  { label: "Services", href: "https://www.finedge.in/services" },
  { label: "Revenue Model", href: "#" },
  { label: "FAQs", href: "https://www.finedge.in/faqs/" },
];

const RECOGNITION: LinkItem[] = [
  { label: "FinEdge in the News", href: "#" },
  { label: "Client Reviews", href: "https://www.finedge.in/reviews" },
  { label: "Milestones and Achievements", href: "https://finedge.in/milestones-and-achievements" },
];

// Explore items are split into 4 columns so they vertically align with the
// Legal / Company / Recognition / Contact columns above.
const EXPLORE_COL_1: LinkItem[] = [
  { label: "NRI Investing", href: "https://www.finedge.in/how-should-an-nri-invest-in-india" },
  { label: "SIPs", href: "https://www.finedge.in/sip-advantages" },
  { label: "Best Investment Strategy 2026", href: "https://www.finedge.in/blog/mutual-funds/best-investment-strategy" },
  { label: "Retirement Planning", href: "https://www.finedge.in/retirement-planning" },
  { label: "Women and Investing", href: "https://www.finedge.in/women-and-investing" },
];

const EXPLORE_COL_2: LinkItem[] = [
  { label: "Investing for Armed Forces", href: "https://www.finedge.in/best-investment-plan-armed-forces" },
  { label: "Mutual Funds", href: "https://www.finedge.in/mutual-funds-kyu-sahi-hai" },
  { label: "SIP Calculator", href: "https://www.finedge.in/mutual-fund-sip-calculator" },
  { label: "Portfolio Review", href: "https://www.finedge.in/review-my-investment-portfolio" },
  { label: "Stocks vs Mutual Funds", href: "#" },
];

const EXPLORE_COL_3: LinkItem[] = [
  {
    label: "Investing for Merchant Navy",
    href: "https://www.finedge.in/blog/correct-investing-practices/investment-planning-for-indian-seafarers-in-the-merchant-navy",
  },
  { label: "SIFs", href: "https://www.finedge.in/blog/markets/should-you-invest-in-specialised-investment-funds-sifs" },
  { label: "Step Up SIP Calculator", href: "https://www.finedge.in/mutual-fund-step-up-sip-calculator" },
  {
    label: "Direct and Regular Plans",
    href: "https://www.finedge.in/blog/correct-investing-practices/direct-vs-regular-mutual-funds-guide",
  },
];

type Social = {
  label: string;
  varKey: string;
  fallback: string;
  bg: string;
  icon: React.ReactNode;
};

const SOCIALS: Social[] = [
  {
    label: "LinkedIn",
    varKey: "linkedin_url",
    fallback: "https://www.linkedin.com/company/finedge-official/?viewAsMember=true",
    bg: "#0A66C2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    varKey: "instagram_url",
    fallback: "https://www.instagram.com/finedge_official/?hl=en",
    bg: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 00-2.13 1.38A5.86 5.86 0 00.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.32.8.74 1.47 1.38 2.13a5.86 5.86 0 002.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 002.13-1.38 5.86 5.86 0 001.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 00-1.38-2.13A5.86 5.86 0 0019.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.41-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" />
      </svg>
    ),
  },
  {
    label: "X",
    varKey: "twitter_url",
    fallback: "https://x.com/FinEdgeOfficial",
    bg: "#000000",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    varKey: "facebook_url",
    fallback: "https://www.facebook.com/FinEdgeOfficial/",
    bg: "#1877F2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.27h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    varKey: "youtube_url",
    fallback: "https://www.youtube.com/channel/UCMckWMenhy2YDvaT3r8Le9A",
    bg: "#FF0000",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M23.5 6.2a3 3 0 00-2.12-2.12C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.53A3 3 0 00.5 6.2 31.5 31.5 0 000 12a31.5 31.5 0 00.5 5.8 3 3 0 002.12 2.12C4.5 20.45 12 20.45 12 20.45s7.5 0 9.38-.53a3 3 0 002.12-2.12A31.5 31.5 0 0024 12a31.5 31.5 0 00-.5-5.8zM9.6 15.57V8.43L15.82 12 9.6 15.57z" />
      </svg>
    ),
  },
];

function SocialLink({ s }: { s: Social }) {
  const href = useGlobalText(s.varKey, s.fallback);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`FinEdge on ${s.label}`}
      title={s.label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white shadow-sm ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 hover:shadow-md"
      style={{ background: s.bg }}
    >
      {s.icon}
      <span className="sr-only">{s.label}</span>
    </a>
  );
}

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/70">
      {children}
    </h3>
  );
}

function LinkList({ items }: { items: LinkItem[] }) {
  return (
    <ul className="mt-5 space-y-3 text-sm">
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/85 transition-colors hover:text-primary"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter({ compact }: { compact?: boolean }) {
  return (
    <footer className="relative overflow-hidden bg-background">
      {/* subtle FinEdge gradient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-72 w-72 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--primary) 18%, transparent), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-32 h-80 w-80 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, #6aa9ff 22%, transparent), transparent 70%)",
        }}
      />

      <div className={compact ? "relative mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:py-8" : "relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20"}>
        {/* Brand + Socials */}
        <div className={compact ? "mb-4 flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between" : "mb-12 flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between"}>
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

          <ul className="flex flex-wrap items-center gap-3">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`FinEdge on ${s.label}`}
                  title={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white shadow-sm ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 hover:shadow-md"
                  style={{ background: s.bg }}
                >
                  {s.icon}
                  <span className="sr-only">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <ColumnHeading>Legal</ColumnHeading>
            <LinkList items={LEGAL} />
          </div>

          <div>
            <ColumnHeading>Contact</ColumnHeading>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href="https://maps.app.goo.gl/9FSSJXhmfZfqRdAS9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/85 transition-colors hover:text-primary"
                >
                  Plot No. 14, 3rd Floor, Sector 44,
                  <br />
                  Gurugram, Haryana 122003
                </a>
              </li>
              <li>
                <a
                  href="tel:+911246619500"
                  className="text-foreground/85 transition-colors hover:text-primary"
                >
                  +91 124 6619500
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@finedge.in"
                  className="text-foreground/85 transition-colors hover:text-primary"
                >
                  info@finedge.in
                </a>
              </li>
            </ul>
          </div>

          <div>
            <ColumnHeading>Company</ColumnHeading>
            <LinkList items={COMPANY} />
          </div>

          <div>
            <ColumnHeading>Recognition</ColumnHeading>
            <LinkList items={RECOGNITION} />
          </div>
        </div>

        {/* Explore — aligned to columns above */}
        <div className={compact ? "mt-5" : "mt-12"}>
          <ColumnHeading>Explore</ColumnHeading>
          <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <LinkList items={EXPLORE_COL_1} />
            </div>
            <div>
              <LinkList items={EXPLORE_COL_2} />
            </div>
            <div>
              <LinkList items={EXPLORE_COL_3} />
            </div>
            <div>
              <ColumnHeading>FinEdge App</ColumnHeading>
              <div className="mt-5 flex flex-col items-start gap-3">
                <a
                  href="https://play.google.com/store/apps/details?id=in.finedge&hl=en_IN"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get FinEdge on Google Play"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-background transition-opacity hover:opacity-90"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    <path fill="#34A853" d="M3.6 2.3C3.2 2.6 3 3.1 3 3.8v16.4c0 .7.2 1.2.6 1.5l9.3-9.7-9.3-9.7z" />
                    <path fill="#FBBC04" d="M16.8 15.5l-3-3.1 3-3.1 3.7 2.1c1.1.6 1.1 1.7 0 2.3l-3.7 1.8z" />
                    <path fill="#EA4335" d="M16.8 15.5l-3.9-3.1L3.6 21.7c.5.4 1.2.4 2 0l11.2-6.2z" />
                    <path fill="#4285F4" d="M16.8 9.3L5.6 2.6c-.8-.5-1.5-.4-2 0l9.3 9.7 3.9-3z" />
                  </svg>
                  <span className="text-sm font-medium">PlayStore</span>
                </a>
                <a
                  href="https://apps.apple.com/in/app/finedge-plan-invest-achieve/id6754790154"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download FinEdge on the App Store"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-background transition-opacity hover:opacity-90"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                    <path d="M16.365 1.43c0 1.14-.46 2.23-1.21 3.02-.8.85-2.11 1.51-3.18 1.43-.13-1.12.42-2.29 1.16-3.06.83-.87 2.24-1.5 3.23-1.39zM20.5 17.13c-.55 1.27-.81 1.83-1.51 2.95-.99 1.57-2.39 3.52-4.12 3.54-1.54.01-1.94-1-4.03-.99-2.09.01-2.53 1.01-4.07.99-1.73-.02-3.05-1.79-4.04-3.36C.96 16.78.66 11.85 2.4 9.27c1.22-1.81 3.15-2.87 4.96-2.87 1.85 0 3.01.99 4.54.99 1.49 0 2.39-1 4.53-1 1.61 0 3.31.88 4.52 2.39-3.97 2.17-3.32 7.84.55 9.35z" />
                  </svg>
                  <span className="text-sm font-medium">AppStore</span>
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Compliance */}
        <div className={compact ? "mt-6 space-y-3 border-t border-border pt-4 text-center text-xs leading-relaxed text-muted-foreground" : "mt-14 space-y-3 border-t border-border pt-8 text-center text-xs leading-relaxed text-muted-foreground"}>
          <p>
            Mutual Fund investments are subject to market risks, read all scheme-related documents carefully. Past performance is not an indicator of future returns. FinEdge is an AMFI-registered Mutual Fund &amp; SIF distributor with ARN - 83676 (valid upto 21-10-29 &amp; SIF validity upto 25-08-28) and has held AMFI registration since October 2011. FinEdge &amp; Dreams into Action (DiA) are registered trademarks under Financial Edge Fintech Private Ltd.
          </p>
          <p>All rights are reserved with FinEdge. Copyright © 2026</p>
        </div>
      </div>
    </footer>
  );
}
