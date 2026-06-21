import { useEffect, useRef, type RefObject } from "react";

type Review = {
  quote: string;
  name: string;
  title: string;
  initial: string;
};

const COLUMN_A: Review[] = [
  {
    quote:
      "FinEdge brought structure to my finances. The team helped me align my investments to clear life goals and stay disciplined during volatile markets.",
    name: "Aditya Sharma",
    title: "Senior Product Manager",
    initial: "A",
  },
  {
    quote:
      "What stands out is the process. Every conversation is rooted in my goals, not in selling products. That clarity has been invaluable.",
    name: "Meera Iyer",
    title: "Architect",
    initial: "M",
  },
  {
    quote:
      "I have been investing with FinEdge for over six years. The reviews are thorough and the team is patient with every question.",
    name: "Rohan Bhatia",
    title: "Engineering Lead",
    initial: "R",
  },
  {
    quote:
      "The combination of human advisors with their technology gives me confidence that nothing in my plan is overlooked.",
    name: "Sneha Kulkarni",
    title: "Consultant",
    initial: "S",
  },
];

const COLUMN_B: Review[] = [
  {
    quote:
      "Honest, transparent and process-driven. FinEdge does not chase trends. They build long-term plans that actually work.",
    name: "Vikram Menon",
    title: "Operations Director",
    initial: "V",
  },
  {
    quote:
      "I came in confused about insurance, loans and investments. They helped me see the full picture and prioritise what mattered most.",
    name: "Priya Raghavan",
    title: "Doctor",
    initial: "P",
  },
  {
    quote:
      "Goal-based investing finally made sense to me after my first review meeting. It changed how I think about money.",
    name: "Karthik Subramanian",
    title: "Founder",
    initial: "K",
  },
  {
    quote:
      "The team is always reachable and responses are detailed. It feels like having a CFO for my personal finances.",
    name: "Neha Gupta",
    title: "Marketing Head",
    initial: "N",
  },
];

const COLUMN_C: Review[] = [
  {
    quote:
      "Their goal-tracking and review process keeps me accountable. I am closer to my retirement target than I ever expected to be.",
    name: "Sandeep Rao",
    title: "Senior Engineer",
    initial: "S",
  },
  {
    quote:
      "Behavioural coaching during the 2020 correction kept me invested. That single decision compounded into significant gains.",
    name: "Anjali Verma",
    title: "Finance Manager",
    initial: "A",
  },
  {
    quote:
      "I value how FinEdge balances technology with a real human relationship. The advice always feels personalised.",
    name: "Harish Nair",
    title: "Principal Scientist",
    initial: "H",
  },
  {
    quote:
      "From education planning for my children to retirement, every goal has a clear roadmap. The clarity is what I appreciate most.",
    name: "Divya Pillai",
    title: "Academic",
    initial: "D",
  },
];

function ReviewCard({ r }: { r: Review }) {
  return (
    <div className="rounded-xl border border-border/60 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-1 mb-3" aria-label="5 star rating">
        {[0, 1, 2, 3, 4].map((i) => (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="#FBBC04"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z" />
          </svg>
        ))}
      </div>
      <p className="text-foreground/80 leading-relaxed text-[15px]">{r.quote}</p>
      <div className="mt-5 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-sm font-semibold text-slate-700">
          {r.initial}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground text-sm truncate">{r.name}</p>
          <p className="text-xs text-muted-foreground truncate">{r.title}</p>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <path
            fill="#4285F4"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
          />
          <path
            fill="#34A853"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
          />
          <path
            fill="#EA4335"
            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
          />
        </svg>
      </div>
    </div>
  );
}

function ScrollColumn({
  items,
  speed,
  direction = "up",
  className = "",
  pausedRef,
}: {
  items: Review[];
  speed: number;
  direction?: "up" | "down";
  className?: string;
  pausedRef: RefObject<boolean>;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let raf = 0;
    let last = performance.now();
    let offset = direction === "up" ? 0 : -50;
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!pausedRef.current) {
        offset += (direction === "up" ? -1 : 1) * speed * dt;
        if (direction === "up" && offset <= -50) offset += 50;
        if (direction === "down" && offset >= 0) offset -= 50;
        el.style.transform = `translateY(${offset}%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed, direction, pausedRef]);

  const loop = [...items, ...items];

  return (
    <div className={`flex-1 min-w-0 ${className}`}>
      <div ref={ref} className="flex flex-col gap-6 pb-6 will-change-transform">
        {loop.map((r, i) => (
          <ReviewCard key={i} r={r} />
        ))}
      </div>
    </div>
  );
}

export default function GoogleReviews() {
  const pausedRef = useRef(false);
  const setPaused = (v: boolean) => {
    pausedRef.current = v;
  };

  return (
    <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-balance text-center font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[2rem]">
            What Clients Also Share
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            We have over 2,000+ Google reviews from clients who have shared their experiences.
            Their reviews reflect the trust, conversations, and long-term relationships built
            over the years.
          </p>
        </div>

        <div
          className="flex justify-center gap-6 max-h-[640px] [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <ScrollColumn items={COLUMN_A} speed={1.5} direction="up" pausedRef={pausedRef} />
          <ScrollColumn items={COLUMN_B} speed={1} direction="up" className="hidden md:block" pausedRef={pausedRef} />
          <ScrollColumn items={COLUMN_C} speed={1.2} direction="up" className="hidden lg:block" pausedRef={pausedRef} />
        </div>
      </div>
    </section>
  );
}
