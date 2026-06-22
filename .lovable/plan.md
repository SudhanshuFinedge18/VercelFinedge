# Individual Client Case Study Template

## Goal
One reusable case-study page that renders any client's full story. The story cards under "Explore Client Journeys by Goals" on `/success-stories` link into it, so adding a new client = adding one data entry (no new page file).

## How it works on Lovable / TanStack Start

1. **One dynamic route file** — `src/routes/success-stories.$slug.tsx`
   - File-based routing: the `$slug` segment is the client identifier in the URL.
   - URLs look like: `/success-stories/rupesh-mane`, `/success-stories/ankur-arya`, etc.
   - One template component renders all clients; data is looked up by slug.

2. **One central data file** — `src/data/client-stories.ts`
   - Each client = one object: `slug`, `name`, `profession`, `goalCategory` (children/retirement/wealth/clarity), `thumbnailImage`, `heroImage`, plus the structured case-study content (see Template Sections below).
   - Adding/editing a client = edit this one file. No new components, no new routes.

3. **Wire up the thumbnails** on `/success-stories`
   - The existing `STORIES` object in `success-stories.tsx` already has all 4 goal tabs and per-card data. We'll move that into `src/data/client-stories.ts` (single source of truth) and replace the `<a href="#">` arrow + card with a `<Link to="/success-stories/$slug" params={{ slug: story.slug }}>` wrapping the whole card.
   - Each existing client gets a slug assigned (e.g. "Rupesh Mane" → `rupesh-mane`).

4. **SEO** — the template defines `head()` per client using loader data (unique title, description, og:image from the client's hero photo). Throws `notFound()` for unknown slugs.

## Case Study Template — Section Structure

A consistent fold sequence every client page follows. Optional sections are skipped automatically if the data field is empty.

1. **Hero** — client photo, name, profession, one-line headline (their goal/story title), goal-category chip, breadcrumb back to Client Stories.
2. **At a glance** — small stat strip: age band, life stage, primary goals (chips), years with FinEdge.
3. **The starting point** — short paragraph: situation when they joined, what was unclear or unresolved.
4. **What mattered to them** — 2–4 goal cards (icon + goal name + short note). E.g. daughter's education, retirement, loan closure.
5. **How we worked together** — 3–4 step process strip (Discovery → Plan → Execution → Ongoing reviews), short text per step.
6. **The turning points** — 2–3 milestone callouts (e.g. "Restructured EMIs", "Started goal-based SIPs", "Navigated 2020 volatility without exiting").
7. **In their words** — pull-quote from the client (optional).
8. **Where they are today** — paragraph on current clarity / progress (no return numbers — YMYL compliance, qualitative outcomes only).
9. **Related stories** — 3 other clients from the same `goalCategory`, linking to their case-study pages.
10. **CTA** — same "Every good investment journey starts with a conversation" card already used on `/success-stories`.

## Adding a new client (the workflow you'll use)

1. Open `src/data/client-stories.ts`.
2. Copy an existing entry, change the `slug`, fill in the fields, drop the images into `src/assets/clients/`.
3. Save. The new card appears under the right goal tab on `/success-stories` and the page `/success-stories/<slug>` works immediately.

## Technical Details

- Route: `src/routes/success-stories.$slug.tsx` with `createFileRoute("/success-stories/$slug")`.
- Loader: looks up client by `params.slug` in the data file; calls `notFound()` if missing.
- Component reads via `Route.useLoaderData()`; renders sections conditionally based on which optional fields are present.
- `notFoundComponent` + `errorComponent` defined on the route (required by project rules).
- Data file is plain TS (no DB needed). If later you want a CMS or Lovable Cloud table, the same template component swaps its data source — page structure doesn't change.
- Images: continue using the existing `.asset.json` pattern in `src/assets/clients/`.
- No URL changes to existing pages; `/success-stories` keeps its URL, new pages live underneath it (good for SEO topical clustering).

## Files to create / edit

- **Create** `src/data/client-stories.ts` — types + array of all clients (migrated from inline `STORIES` object).
- **Create** `src/routes/success-stories.$slug.tsx` — the template route + component.
- **Edit** `src/routes/success-stories.tsx` — import from the new data file; wrap each story card in a `<Link>` to its slug.

## Open questions before I build

1. Do you want me to assign slugs automatically from names (e.g. "Rupesh Mane" → `rupesh-mane`) or will you provide specific slugs?
2. For the existing 19 clients listed in `STORIES`, do you want me to populate the full case-study content now (I'd need the content from you), or scaffold the template with a single sample client filled in and the rest using their existing short blurb as placeholder until you supply the long-form content?
3. Any sections above you want removed or added (e.g. video embed, downloadable plan summary, family member list)?
