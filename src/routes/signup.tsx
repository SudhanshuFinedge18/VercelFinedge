import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowRight, Check, Quote } from "lucide-react";
import radhikaGupta from "@/assets/radhika-gupta.png.asset.json";
import nileshShah from "@/assets/nilesh-shah.png.asset.json";
import avinashSatwalekar from "@/assets/avinash-satwalekar.png.asset.json";
import kalpenParekh from "@/assets/kalpen-parekh.png.asset.json";
import saurabhNanavati from "@/assets/saurabh-nanavati.png.asset.json";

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

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
};

// Placeholder industry testimonials — replace with final copy & images later.
const TESTIMONIALS: Testimonial[] = [
  {
    quote: "FinEdge's consistent growth speaks about their dedication and the trust they've earned from their clients.",
    name: "Radhika Gupta",
    role: "MD & CEO, Edelweiss AMC",
    avatar: radhikaGupta.url,
  },
  {
    quote: "FinEdge's unique 'Bionic' business model brilliantly blends human expertise with cutting-edge technology, enabling a more efficient, personalized approach to investing.",
    name: "Nilesh Shah",
    role: "President & MD, Kotak Mutual Fund",
    avatar: nileshShah.url,
  },
  {
    quote: "Their belief that 'Direction is more important than Speed' is highlighted by the fact that their team of Qualified Goal Planners provide unbiased recommendations to investors without sales or product targets.",
    name: "Avinash Satwalekar",
    role: "President, Franklin Templeton India",
    avatar: avinashSatwalekar.url,
  },
  {
    quote: "FinEdge has used technology to make investing accessible & simple for their investors at the same time personalising portfolios in scale via human touch and well defined processes.",
    name: "Kalpen Parekh",
    role: "MD & CEO, DSP Mutual Fund",
    avatar: kalpenParekh.url,
  },
  {
    quote: "FinEdge's 'Dreams into Action' investing platform and outstanding client centric approach is helping them to deliver superior investment experience to clients and helping them achieve their financial goals.",
    name: "Saurabh Nanavati",
    role: "CEO, Invesco Asset Management",
    avatar: saurabhNanavati.url,
  },
];

function SignupPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background text-foreground">
      <SiteHeader />

      {/* Gradient backdrop: blue, mint, lavender */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_85%_15%,#c8b6ff_0%,transparent_55%),radial-gradient(110%_75%_at_15%_85%,#b8e6d2_0%,transparent_55%),radial-gradient(120%_90%_at_50%_50%,#bcd4ff_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/30" />
      </div>

      <div className="flex flex-1 items-center px-4 sm:px-5 lg:px-6">
        <div className="relative w-full overflow-hidden rounded-3xl border border-white/40 bg-white/15 p-6 shadow-[0_30px_80px_-30px_rgba(70,80,160,0.35)] backdrop-blur-2xl sm:p-10 lg:p-14">
          <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left */}
            <div className="flex h-full flex-col justify-between gap-8">
              <div className="relative">
                <h1 className="relative z-10 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                  Invest with the
                  <br />
                  Bionic Advantage
                </h1>
                {/* Decorative gradient orb to the right of heading */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-6 right-0 h-48 w-[55%] opacity-90 blur-2xl sm:h-56"
                  style={{
                    background:
                      "radial-gradient(60% 70% at 70% 40%, #c8b6ff 0%, transparent 70%), radial-gradient(55% 65% at 30% 60%, #9fd6c1 0%, transparent 70%), radial-gradient(70% 80% at 80% 80%, #9ec1ff 0%, transparent 75%)",
                  }}
                />
              </div>

              <TestimonialCarousel items={TESTIMONIALS} />

              <div className="space-y-2">
                <p className="pt-2 text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link to="/login" className="font-semibold text-foreground hover:underline">
                    Log in
                  </Link>
                </p>
              </div>
            </div>

            {/* Right form card */}
            <div className="rounded-2xl border border-white/50 bg-white/25 p-6 shadow-sm backdrop-blur-xl sm:p-8">
              <form className="space-y-4">
                <Field label="Name" placeholder="Your name" />
                <Field label="Email" type="email" placeholder="your@email.com" />
                <Field label="Mobile" type="tel" placeholder="+91" />
                <TextArea label="Message" placeholder="How can we help you?" />

                <button
                  type="button"
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:translate-x-0.5"
                >
                  Submit
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-background/15">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    <SiteFooter />
    </div>
  );
}

function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => {
        setPrev(i);
        return (i + 1) % items.length;
      });
    }, 5000);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-2xl border border-white/50 bg-white/40 p-6 backdrop-blur-xl sm:p-8">
        {/* Quote mark pulled to the card's left edge so it aligns with the heading's leading character */}
        <Quote className="-ml-1 h-7 w-7 text-foreground/30" aria-hidden />
        <div className="relative mt-3 h-[180px] overflow-hidden sm:h-[170px]">
          {items.map((t, i) => {
            const isActive = i === active;
            const wasPrev = i === prev && !isActive;
            let translate = "100%"; // incoming from right by default
            let opacity = 0;
            if (isActive) {
              translate = "0%";
              opacity = 1;
            } else if (wasPrev) {
              translate = "-100%"; // outgoing to the left
              opacity = 0;
            }
            return (
              <div
                key={i}
                aria-hidden={!isActive}
                className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateX(${translate})`,
                  opacity,
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                <p className="text-base font-medium leading-relaxed text-foreground sm:text-lg">
                  {t.quote}
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-foreground/10 ring-1 ring-white/60">
                    {t.avatar ? (
                      <img src={t.avatar} alt={t.name} className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug text-foreground">{t.name}</p>
                    <p className="text-xs leading-snug text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>


      {/* progress bars */}
      <div className="mt-4 flex items-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show testimonial ${i + 1}`}
            onClick={() => setActive(i)}
            className="h-1 flex-1 overflow-hidden rounded-full bg-foreground/10"
          >
            <span
              className="block h-full rounded-full bg-foreground/70 transition-all duration-500"
              style={{ width: i === active ? "100%" : i < active ? "100%" : "0%", opacity: i === active ? 1 : 0.4 }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}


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
      <span className="block text-sm font-medium text-foreground/80">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-white/60 bg-white/70 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-foreground/40"
      />
    </label>
  );
}

function TextArea({ label, placeholder }: { label: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground/80">{label}</span>
      <textarea
        rows={3}
        placeholder={placeholder}
        className="mt-1.5 w-full resize-none rounded-xl border border-white/60 bg-white/70 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-foreground/40"
      />
    </label>
  );
}
