import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SignupForm } from "@/routes/signup";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
  Mail,
  Phone,
  Navigation,
  Sparkles,
  LifeBuoy,
} from "lucide-react";
import indianArmy from "@/assets/contact-videos/indian-army.png.asset.json";
import noSalesTargets from "@/assets/contact-videos/no-sales-targets.png.asset.json";
import personalisation from "@/assets/contact-videos/personalisation.png.asset.json";
import misSelling from "@/assets/contact-videos/mis-selling.png.asset.json";
import merchantNavy from "@/assets/contact-videos/merchant-navy.png.asset.json";
import stopYourSip from "@/assets/contact-videos/stop-your-sip.png.asset.json";

const socialVideos = [
  { title: "Investment Planning for the Indian Army", src: indianArmy.url, href: "https://www.instagram.com/finedge.in/" },
  { title: "Why FinEdge has No Sales Targets", src: noSalesTargets.url, href: "https://www.instagram.com/finedge.in/" },
  { title: "Importance of Personalisation", src: personalisation.url, href: "https://www.instagram.com/finedge.in/" },
  { title: "Mis-selling in the Financial Industry", src: misSelling.url, href: "https://www.instagram.com/finedge.in/" },
  { title: "Investment Planning for the Merchant Navy", src: merchantNavy.url, href: "https://www.instagram.com/finedge.in/" },
  { title: "Should you Stop your SIP?", src: stopYourSip.url, href: "https://www.instagram.com/finedge.in/" },
];

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — FinEdge" },
      {
        name: "description",
        content:
          "Get in touch with FinEdge. Start investing or get support for your existing account. Visit our Gurugram head office or request a callback.",
      },
      { property: "og:title", content: "Contact Us — FinEdge" },
      {
        property: "og:description",
        content:
          "Reach FinEdge to start investing or get support with your existing account.",
      },
    ],
  }),
  component: ContactPage,
});

const OFFICE = {
  address: "Plot No. 14, 3rd Floor, Sector 44, Gurugram, Haryana 122003",
  phoneDisplay: "+91 124 6619500",
  phoneTel: "+911246619500",
  email: "info@finedge.in",
  mapsUrl: "https://maps.app.goo.gl/9FSSJXhmfZfqRdAS9",
  embedUrl:
    "https://www.google.com/maps?q=Plot+No.+14,+3rd+Floor,+Sector+44,+Gurugram,+Haryana+122003&output=embed",
};

type Mode = null | "invest" | "support";

function ContactPage() {
  const [mode, setMode] = useState<Mode>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-7xl px-5 py-10 pb-12 sm:px-8 lg:py-14 lg:pb-16">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Left — 40% */}
            <div className="lg:col-span-2">
              <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-[0_1px_0_rgba(0,0,0,0.02),0_24px_60px_-30px_rgba(15,30,60,0.18)]">
                {mode === null && <ModeChooser onSelect={setMode} />}
                {mode === "invest" && (
                  <ModePanel
                    title="Start investing with FinEdge"
                    subtitle="Create your account and a dedicated Investment Manager will reach out to set up a structured virtual meeting."
                    onBack={() => setMode(null)}
                  >
                    <SignupForm />
                  </ModePanel>
                )}
                {mode === "support" && (
                  <ModePanel
                    title="Support for your existing account"
                    subtitle="Share your details and our service team will call you back."
                    onBack={() => setMode(null)}
                  >
                    <SupportForm />
                  </ModePanel>
                )}
              </div>
            </div>

            {/* Right — 60% */}
            <div className="lg:col-span-3">
              <OfficeCard />
            </div>
          </div>
        </section>

        {/* Fold 2 — Stay connected */}
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
          {/* Header row */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Stay connected!
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
                Discover our social media content to explore more about our company and our way
              </p>
            </div>

            <div className="flex items-center gap-3">
              <SocialButton
                href="https://www.instagram.com/finedge.in/"
                label="Instagram"
                icon={<InstagramIcon />}
              />
              <SocialButton
                href="https://www.linkedin.com/company/finedge/"
                label="LinkedIn"
                icon={<LinkedInIcon />}
              />
              <SocialButton
                href="https://www.facebook.com/finedge.in/"
                label="Facebook"
                icon={<FacebookIcon />}
              />
            </div>
          </div>

          {/* Carousel */}
          <div className="relative mt-8 sm:mt-10">
            <div
              id="social-carousel"
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:gap-5"
              style={{ scrollbarWidth: "none" }}
            >
              {socialVideos.map((v) => (
                <a
                  key={v.title}
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={v.title}
                  className="group relative aspect-square w-[75vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-surface-2 sm:w-[45vw] md:w-[30vw] lg:w-[22vw]"
                >
                  <img
                    src={v.src}
                    alt={v.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              ))}
            </div>

            {/* Arrows */}
            <button
              type="button"
              onClick={() => scrollCarousel("left")}
              className="absolute -left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background text-foreground shadow-md transition-colors hover:bg-surface-2 sm:-left-4 sm:h-11 sm:w-11"
              aria-label="Scroll left"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("right")}
              className="absolute -right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background text-foreground shadow-md transition-colors hover:bg-surface-2 sm:-right-4 sm:h-11 sm:w-11"
              aria-label="Scroll right"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function scrollCarousel(direction: "left" | "right") {
  const el = document.getElementById("social-carousel");
  if (!el) return;
  const scrollAmount = el.clientWidth * 0.85;
  el.scrollBy({
    left: direction === "left" ? -scrollAmount : scrollAmount,
    behavior: "smooth",
  });
}

function SocialButton({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90 sm:h-12 sm:w-12"
    >
      {icon}
    </a>
  );
}

function InstagramIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function ModeChooser({ onSelect }: { onSelect: (m: Mode) => void }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
        How can we help?
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">
        Choose what brings you here
      </h2>
      <div className="mt-6 grid gap-3">
        <button
          type="button"
          onClick={() => onSelect("invest")}
          className="group flex items-start gap-4 rounded-2xl border border-border bg-surface-2/40 p-5 text-left transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-2 hover:shadow-md"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-semibold text-foreground">
              I want to start investing
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Sign up and connect with an Investment Manager.
            </span>
          </span>
          <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
        </button>

        <button
          type="button"
          onClick={() => onSelect("support")}
          className="group flex items-start gap-4 rounded-2xl border border-border bg-surface-2/40 p-5 text-left transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-2 hover:shadow-md"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <LifeBuoy className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-semibold text-foreground">
              I need support with my existing account
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Request a callback from our service team.
            </span>
          </span>
          <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
        </button>
      </div>
    </div>
  );
}

function ModePanel({
  title,
  subtitle,
  onBack,
  children,
}: {
  title: string;
  subtitle: string;
  onBack: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back
      </button>
      <h2 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
      <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function SupportForm() {
  // Simple math captcha
  const captcha = useMemo(() => {
    const a = Math.floor(Math.random() * 8) + 2;
    const b = Math.floor(Math.random() * 8) + 1;
    return { a, b, answer: a + b };
  }, []);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const phoneDigits = phone.replace(/\D/g, "");
  const canSubmit =
    name.trim().length > 1 && /^\d{10}$/.test(phoneDigits) && captchaInput.length > 0;

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-6 text-center">
        <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white shadow">
          <Check className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold tracking-tight">Callback requested</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Our service team will reach you shortly on{" "}
          <span className="font-medium text-foreground">+91 {phoneDigits}</span>.
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!canSubmit) return;
        if (parseInt(captchaInput, 10) !== captcha.answer) {
          setError("Captcha doesn't match. Please try again.");
          return;
        }
        setError(null);
        setSubmitted(true);
      }}
    >
      <label className="block">
        <span className="block text-sm font-semibold text-foreground">Full Name</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="mt-1.5 w-full rounded-xl border border-input bg-surface px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-ring"
        />
      </label>

      <label className="block">
        <span className="block text-sm font-semibold text-foreground">Contact Number</span>
        <div className="mt-1.5 flex overflow-hidden rounded-xl border border-input bg-surface focus-within:border-ring">
          <span className="flex shrink-0 items-center border-r border-border bg-surface-2/60 px-3 text-sm font-medium text-foreground">
            +91
          </span>
          <input
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            placeholder="10-digit mobile"
            className="flex-1 bg-transparent px-4 py-2.5 text-sm text-foreground outline-none"
          />
        </div>
      </label>

      <label className="block">
        <span className="block text-sm font-semibold text-foreground">Captcha</span>
        <div className="mt-1.5 flex items-center gap-3">
          <span className="select-none rounded-lg border border-border bg-surface-2/60 px-4 py-2.5 font-mono text-sm font-semibold tracking-wider text-foreground">
            {captcha.a} + {captcha.b} = ?
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={captchaInput}
            onChange={(e) => {
              setCaptchaInput(e.target.value.replace(/\D/g, "").slice(0, 3));
              setError(null);
            }}
            placeholder="Answer"
            className="w-28 rounded-xl border border-input bg-surface px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-ring"
          />
        </div>
        {error ? <p className="mt-1.5 text-xs text-red-600">{error}</p> : null}
      </label>

      <button
        type="submit"
        disabled={!canSubmit}
        className={[
          "inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all",
          canSubmit
            ? "bg-foreground text-background hover:bg-foreground/90"
            : "cursor-not-allowed bg-foreground/15 text-foreground/50",
        ].join(" ")}
      >
        Submit a callback
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

function OfficeCard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_1px_0_rgba(0,0,0,0.02),0_24px_60px_-30px_rgba(15,30,60,0.18)]">
      <div className="relative aspect-[16/6] w-full overflow-hidden bg-surface-2">
        <iframe
          title="FinEdge head office — Gurugram"
          src={OFFICE.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      </div>
      <div className="p-6 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Our head office
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
          FinEdge, Gurugram
        </h2>

        <ul className="mt-6 space-y-4">
          <li className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Address
              </p>
              <p className="mt-1 text-sm text-foreground">{OFFICE.address}</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <Mail className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Email
              </p>
              <a
                href={`mailto:${OFFICE.email}`}
                className="mt-1 block text-sm text-foreground hover:text-primary"
              >
                {OFFICE.email}
              </a>
            </div>
          </li>
        </ul>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={`tel:${OFFICE.phoneTel}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
          >
            <Phone className="h-4 w-4" />
            Call now · {OFFICE.phoneDisplay}
          </a>
          <a
            href={OFFICE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-2"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
        </div>
      </div>
    </div>
  );
}
