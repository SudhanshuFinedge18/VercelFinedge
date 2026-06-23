import { useEffect, useRef, useState, type RefObject } from "react";
import { useGlobalText } from "@/lib/global-variables";

type Review = {
  quote: string;
  name: string;
  imageUrl: string;
  reviewUrl: string;
};

const COLUMN_A: Review[] = [
  {
    quote:
      "They consistently provide timely suggestions and feedback based on market conditions, helping me make informed decisions.",
    name: "Amol Hingane",
    imageUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocLCyxYfCSvl7TMvugpYFLsICHdYEkfRO98Sto6rJd5q4bLP7g=w45-h45-p-rp-mo-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/106696420243293633622/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@23.4774223,75.4984099,1635924m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s106696420243293633622!3m1!1e1?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    quote: "The team's advisory and support services are truly wonderful.",
    name: "Rohit Gulati",
    imageUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocLNfzRrQrrRJOnn-h778Kf26QftyKmhhgte-nZDvRh7Xd59ug=w45-h45-p-rp-mo-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/112659634369493855018/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@21.9133448,76.7584436,3309419m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s112659634369493855018!3m1!1e1?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    quote:
      "Their human outreach, intimate care for personal sensibilities and sagacious advice, is a source of great comfort and security.",
    name: "Sanjiv Langer",
    imageUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocKEuCXKrckHDDweA1aZEToJFAZ33KklJzYh4ELkPZmkw19CoA=w45-h45-p-rp-mo-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/107427704498255853368/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@28.5250998,77.1004634,24485m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s107427704498255853368!3m1!1e1?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    quote:
      "The team is highly qualified and always reachable for any discussion or clarification.",
    name: "Dabade Koustubh",
    imageUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjUag1y8A7ou0g7_imvS7gENVe_ULWeil-ShudzNrODuUemAZs9O2Q=w45-h45-p-rp-mo-ba12-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/114237806881744947185/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@31.9171647,42.2689171,6055685m/data=!3m1!1e3!4m4!1m3!8m2!1e1!2s114237806881744947185?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
];

const COLUMN_B: Review[] = [
  {
    quote:
      "FinEdge is an exceptional financial advisory company who has truly transformed my financial future.",
    name: "deepak priyolkar",
    imageUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjVIYH1FJZ7J1OfnO99TK9cVyMK9bnxbfhR9XyCczPPpjsAumNrIrg=w45-h45-p-rp-mo-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/107956449223055934760/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@28.4533104,71.7948233,1568128m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s107956449223055934760!3m1!1e1?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    quote:
      "I highly recommend Finedge to anyone looking for a reliable and customer focused partner.",
    name: "Jennifer Curran",
    imageUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjXlYlwFiiltHU9nllXNIXnhMYUHRBUDKLSJ81nPncun7QussHiv=w45-h45-p-rp-mo-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/105489032804549598860/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@22.9439826,77.7274281,1642469m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s105489032804549598860!3m1!1e1?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    quote:
      "The investment managers have been extremely helpful, offering expert advice tailored specifically to my financial goals.",
    name: "harish kumar",
    imageUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocLXxT8JeaZeKxpAhX0h9fpIvUqE2uo5IYYR4DcqKrTmcxFJ-w=w45-h45-p-rp-mo-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/101621309645800692021/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@28.4533104,71.7948233,1568128m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s101621309645800692021!3m1!1e1?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    quote: "I'm happy that I stayed the course and will continue doing so.",
    name: "vivek landry",
    imageUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjWKailSmD-J6GVQGkVEKl-aSWQtS3BpZOwgn6UZ6Idvnpn17JHFCg=w45-h45-p-rp-mo-ba12-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/103746287068459209274/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@20.0726094,77.3431232,3350473m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s103746287068459209274!3m1!1e1?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
];

const COLUMN_C: Review[] = [
  {
    quote:
      "The team is highly professional, and their advice has consistently helped me make informed financial decisions.",
    name: "Shivasishh Daas",
    imageUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocJaPsbqnNoscGBmvufFkLRmtRx8IXEO1RRh3IsSY1iBpDOk=w45-h45-p-rp-mo-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/111158361683838046492/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@28.4533104,55.9745108,6272513m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s111158361683838046492!3m1!1e1?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    quote:
      "The team at FinEdge is professional and provides guidance at every step to achieve your financial goals.",
    name: "Ramesh Bindroo",
    imageUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjU0_XZw0e59jhDD7Spgwa0ljfKJvF--B8_6UIcgbOUFQyUUJaW1sQ=w45-h45-p-rp-mo-ba12-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/116645162101667883752/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@23.4823894,75.4148542,1635863m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s116645162101667883752!3m1!1e1?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    quote:
      "I have been associated with Finedge for over 10 years now, and my experience has consistently been excellent.",
    name: "ratul dhar",
    imageUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjWe6taT-5FmFLt_Rs_IPZ299yu0Cr2DgqrhmpTxVt-enFQ9JFQD=w45-h45-p-rp-mo-ba12-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/112081801729787018862/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@28.4533104,71.7948233,1568128m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s112081801729787018862!3m1!1e1?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    quote:
      "I never feel that I am talking to an investment advisor rather I feel talking to a friend I trust.",
    name: "Kabya Bhattacharyya",
    imageUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocKbaCKWJ_wkny_xBgt7PCMxUNDYPa_cd1YJLXmoZepKAmU2lA=w45-h45-p-rp-mo-br100",
    reviewUrl:
      "https://www.google.com/maps/contrib/112194586981832837859/place/ChIJi1f7jB4DDTkR_nmNh_1v99k/@28.4533104,77.0682608,766m/data=!3m1!1e3!4m6!1m5!8m4!1e1!2s112194586981832837859!3m1!1e1?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
];

function ReviewCard({ r }: { r: Review }) {
  return (
    <a
      href={r.reviewUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl border border-border/60 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
    >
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
        <img
          src={r.imageUrl}
          alt={`${r.name}'s Google profile photo`}
          className="h-10 w-10 rounded-full object-cover"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground text-sm truncate">{r.name}</p>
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
    </a>
  );
}

function ScrollColumn({
  items,
  speed,
  direction = "up",
  className = "",
  pausedRef,
  mounted,
  hiddenOnMobile,
}: {
  items: Review[];
  speed: number;
  direction?: "up" | "down";
  className?: string;
  pausedRef: RefObject<boolean>;
  mounted: boolean;
  hiddenOnMobile?: "md" | "lg";
}) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!mounted) return;
    const el = ref.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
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
  }, [speed, direction, pausedRef, mounted]);

  // SSR / pre-hydration: render each review once, no duplicates for crawlers.
  // After mount: render the loop set so the marquee can wrap seamlessly.
  const list = mounted ? [...items, ...items] : items;

  const hiddenCls =
    hiddenOnMobile === "md"
      ? "hidden md:block"
      : hiddenOnMobile === "lg"
        ? "hidden lg:block"
        : "";

  return (
    <div className={`flex-1 min-w-0 ${hiddenCls} ${className}`}>
      <ul
        ref={ref}
        className={`flex flex-col gap-6 pb-6 list-none p-0 m-0 ${mounted ? "will-change-transform" : ""}`}
      >
        {list.map((r, i) => (
          <li key={i}>
            <ReviewCard r={r} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function GoogleReviews() {
  const pausedRef = useRef(false);
  const [mounted, setMounted] = useState(false);
  const reviewsRaw = useGlobalText("google_reviews_total", "2000");
  const reviewsNum = Number(reviewsRaw.replace(/[^0-9]/g, ""));
  const reviewsDisplay = Number.isFinite(reviewsNum)
    ? `${reviewsNum.toLocaleString("en-IN")}+`
    : "2,000+";


  useEffect(() => {
    setMounted(true);
  }, []);

  const setPaused = (v: boolean) => {
    pausedRef.current = v;
  };

  // Pre-hydration: full static grid, no clipping, no mask, fully crawlable.
  // After hydration: re-apply the masked, clipped marquee container.
  const trackCls = mounted
    ? "flex justify-center gap-6 max-h-[640px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]"
    : "flex justify-center gap-6";

  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-balance text-center font-semibold leading-tight tracking-tight text-foreground text-2xl sm:text-3xl lg:text-[2rem]">
            Trusted and Recommended by Our Clients
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            We have over {reviewsDisplay} Google reviews from clients who have shared their experiences.
            Their reviews reflect the trust, conversations, and long-term relationships built
            over the years.
          </p>
        </div>

        <div
          className={trackCls}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <ScrollColumn
            items={COLUMN_A}
            speed={1.5}
            direction="up"
            pausedRef={pausedRef}
            mounted={mounted}
          />
          <ScrollColumn
            items={COLUMN_B}
            speed={1}
            direction="up"
            pausedRef={pausedRef}
            mounted={mounted}
            hiddenOnMobile="md"
          />
          <ScrollColumn
            items={COLUMN_C}
            speed={1.2}
            direction="up"
            pausedRef={pausedRef}
            mounted={mounted}
            hiddenOnMobile="lg"
          />
        </div>
      </div>
    </section>
  );
}
