import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import {
  getClientBySlug,
  getRelatedStories,
  GOAL_LABEL,
  CLIENT_STORIES,
} from "@/data/client-stories";

import type { ClientStory, GoalCategory } from "@/data/client-stories";

function loadStory(slug: string): ClientStory {
  const story = getClientBySlug(slug);
  if (!story) throw notFound();
  return story;
}

export const Route = createFileRoute("/success-stories/$slug")({
  loader: ({ params }) => loadStory(params.slug),
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Client Story — FinEdge" },
          { name: "description", content: "A FinEdge client story." },
        ],
      };
    }
    const title = `${loaderData.name} — ${loaderData.title} | FinEdge`;
    const desc = loaderData.description;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:image", content: loaderData.image },
        { property: "twitter:image", content: loaderData.image },
      ],
    };
  },
  component: ClientCaseStudyPage,
  errorComponent: StoryError,
  notFoundComponent: StoryNotFound,
});

function StoryError({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <main className="bg-white">
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold text-foreground">Something went wrong</h1>
        <p className="mt-3 text-muted-foreground">{error.message}</p>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
        >
          Retry
        </button>
      </div>
      <SiteFooter />
    </main>
  );
}

function StoryNotFound() {
  const { slug } = Route.useParams();
  return (
    <main className="bg-white">
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Client story not found
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold text-foreground">
          We couldn't find "{slug}"
        </h1>
        <p className="mt-4 text-muted-foreground">
          The story you're looking for may have moved. Browse all client stories below.
        </p>
        <Link
          to="/success-stories"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Client Stories
        </Link>
      </div>
      <SiteFooter />
    </main>
  );
}

function ClientCaseStudyPage() {
  const story = Route.useLoaderData() as ClientStory;
  const related = getRelatedStories(story.slug, story.goalCategory, 3);

  return (
    <main className="bg-white">
      <SiteHeader />

      {/* Hero */}
      <section className="relative bg-white">
        <div className="mx-auto max-w-7xl px-6 pt-10 lg:pt-14 pb-12 lg:pb-20">
          <Link
            to="/success-stories"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Client Stories
          </Link>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <span className="inline-flex items-center rounded-full border border-border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {GOAL_LABEL[story.goalCategory]}
              </span>
              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight font-semibold text-foreground">
                {story.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
                {story.description}
              </p>
              <div className="mt-7 flex items-center gap-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">{story.name}</p>
                  <p className="text-xs text-muted-foreground">{story.profession}</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl aspect-[4/5] bg-muted shadow-xl shadow-black/5">
                <img
                  src={story.heroImage ?? story.image}
                  alt={`${story.name}, ${story.profession}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* At a glance */}
      {story.glance && story.glance.length > 0 && (
        <section className="bg-muted/30 border-y border-border/60">
          <div className="mx-auto max-w-7xl px-6 py-10 lg:py-14">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {story.glance.map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-2 text-base font-semibold text-foreground leading-snug">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Starting point */}
      {story.startingPoint && (
        <Section eyebrow="The starting point" heading="Where the journey began">
          <p className="text-lg leading-relaxed text-foreground/85">{story.startingPoint}</p>
        </Section>
      )}

      {/* What mattered */}
      {story.whatMattered && story.whatMattered.length > 0 && (
        <Section eyebrow="What mattered to them" heading="The goals that shaped the plan">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
            {story.whatMattered.map((g) => (
              <div
                key={g.label}
                className="rounded-2xl border border-border bg-white p-6 lg:p-7"
              >
                <h3 className="text-base font-semibold text-foreground">{g.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.note}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Process */}
      {story.process && story.process.length > 0 && (
        <Section eyebrow="How we worked together" heading="A process built around their goals">
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {story.process.map((p, i) => (
              <li
                key={p.step}
                className="rounded-2xl border border-border bg-white p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Step {i + 1}
                </p>
                <h3 className="mt-2 text-base font-semibold text-foreground">{p.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.detail}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* Turning points */}
      {story.turningPoints && story.turningPoints.length > 0 && (
        <Section eyebrow="The turning points" heading="Moments that shaped the journey">
          <div className="space-y-4">
            {story.turningPoints.map((m) => (
              <div
                key={m.title}
                className="rounded-2xl border border-border bg-white p-6 lg:p-7"
              >
                <h3 className="text-base font-semibold text-foreground">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.detail}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Quote */}
      {story.quote && (
        <section className="bg-white">
          <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
            <div className="rounded-3xl bg-muted/40 border border-border/60 p-10 lg:p-14 relative">
              <Quote className="absolute top-6 left-6 h-8 w-8 text-foreground/15" />
              <p className="text-2xl lg:text-3xl leading-snug tracking-tight text-foreground font-medium">
                "{story.quote.text}"
              </p>
              {story.quote.attribution && (
                <p className="mt-6 text-sm text-muted-foreground">— {story.quote.attribution}</p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Today */}
      {story.today && (
        <Section eyebrow="Where they are today" heading="Continuing the journey">
          <p className="text-lg leading-relaxed text-foreground/85">{story.today}</p>
        </Section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-muted/30 border-t border-border/60">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              More stories in {GOAL_LABEL[story.goalCategory]}
            </h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to="/success-stories/$slug"
                  params={{ slug: r.slug }}
                  className="group flex flex-col rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
                >
                  <div className="relative overflow-hidden rounded-3xl aspect-[4/5] bg-muted">
                    <img
                      src={r.image}
                      alt={`${r.name}, ${r.profession}`}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, transparent 25%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.88) 100%)",
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/80">
                        {r.name}
                      </p>
                      <h3 className="mt-2 text-lg leading-snug tracking-tight font-semibold">
                        {r.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative px-6 py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-5xl">
          <div className="relative rounded-[2rem] border border-border/40 bg-white/90 backdrop-blur-sm shadow-[0_2px_24px_-6px_rgba(0,0,0,0.06)] px-8 py-14 sm:px-14 sm:py-16 lg:px-20 lg:py-20">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] tracking-tight text-foreground">
                Every good investment journey starts with a conversation.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground max-w-xl">
                Whether you're planning for a child's future, preparing for retirement, managing multiple goals, or simply seeking greater clarity about your finances, every meaningful investing journey begins with understanding what matters most.
              </p>
              <div className="mt-9">
                <a
                  href="/signup"
                  className="inline-flex items-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-lg shadow-foreground/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-foreground/25"
                >
                  Get Your Investment Plan <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function Section({
  eyebrow,
  heading,
  children,
}: {
  eyebrow: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-6 py-14 lg:py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {eyebrow}
        </p>
        <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2rem] font-semibold tracking-tight text-foreground">
          {heading}
        </h2>
        <div className="mt-7 lg:mt-9">{children}</div>
      </div>
    </section>
  );
}

// Keep all clients referenced so future static analysis includes them
void CLIENT_STORIES;
