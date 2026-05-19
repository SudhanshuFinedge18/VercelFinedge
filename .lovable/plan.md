# FinEdge Homepage Rebuild — v1 Plan

## 1. Strategic intent

The homepage must do four jobs, in order, in under 30 seconds of scroll:

1. **Reframe** FinEdge from "advisory firm / MFD" to "intelligent investing ecosystem."
2. **Prove** the Human + AI + Technology model is real and operational — not a slogan.
3. **Differentiate** explicitly from DIY apps, banks, distributors, robo-advisors, and traditional advisors.
4. **Convert** the right-fit visitor into a `Create account` action, with a soft secondary path for visitors who need more reassurance.

Everything on the page is judged against those four jobs. If a section doesn't advance one of them, it doesn't ship.

## 2. Scope (v1)

- **In:** A single new homepage at `/`, refreshed visual system (tokens, type, spacing, motion), header + footer that match the existing site's information architecture so the seam to the blog/legacy pages is invisible.
- **Out (deferred):** How it Works, Who We Serve, DiA, NRI, About, Pricing, Compliance pages. Header links to those continue to point at existing URLs so authority flow and crawl pathways stay intact.
- **Untouched:** Blog ecosystem, external landing pages, existing URLs, ARN/grievance disclosures in the footer.

## 3. Narrative spine (section order)

The homepage is one continuous argument, not a stack of independent blocks. Each section sets up the next.

1. **Hero — The reframe.** One sentence that names the category ("a modern intelligent investing ecosystem") and one that names the model (Human + AI + Technology). Single primary CTA: `Create account`. Secondary text link: `Talk to an advisor`. No dual hero buttons of equal weight, no "trusted by" logos crammed in.
2. **The problem with how investing is sold today.** A short, calm comparison row: DIY apps / banks / distributors / robo-advisors / traditional advisors — what each optimizes for, and what the investor is left holding. Sets up why a *system* is needed.
3. **The FinEdge operating model.** A diagram-led section showing the three layers — Human Expertise, AI Intelligence, Technology Infrastructure — and how they interact around the investor. This is the page's centerpiece. DiA appears here as the AI/technology layer, not as a separate product pitch.
4. **What this means for you.** Three to four outcome-framed pillars (goal-based planning, behavioral discipline, personalized portfolios, long-term wealth creation). Outcome language, not feature language.
5. **Who FinEdge is for.** Compact segment grid: professionals 30+, NRIs, women investors, ex-DIY investors, families planning long-term goals. Each links to relevant existing pages/blogs (preserves internal linking).
6. **Proof and trust.** Credentials, regulatory posture (AMFI ARN, grievance officer reference), tenure, scale indicators, and 2–3 representative client voices. No fabricated numbers; placeholder slots are clearly marked for the client to fill.
7. **From the FinEdge desk.** Three to six links into the existing blog ecosystem, chosen to reinforce topical authority and keep crawl depth into the content engine.
8. **Final conversion band.** Restates the reframe in one line and offers the same single primary CTA. Mirrors the hero — no new offer, no new vocabulary.
9. **Footer.** Full regulatory block, ARN, grievance officer, disclosures, and complete navigation parity with the existing site.

## 4. Conversion model

- **Primary CTA everywhere:** `Create account`. One label, one destination, repeated in hero, model section, and final band.
- **Secondary path:** quiet `Talk to an advisor` text link for visitors not ready to self-serve. Never styled as a competing button.
- **No popups, no exit-intent modals, no countdowns.** Trust > friction tricks in a YMYL category.

## 5. Visual direction

Refresh within the current brand: same logo and brand equity, modernized palette, typography, spacing scale, and motion register inspired by Stripe and smallcase — calm, structured, premium, diagrammatic.

- Type: a refined sans for UI/body paired with a slightly more editorial display face for section leads. Generous line-height, restrained weights.
- Color: neutral base with one disciplined accent for emphasis and CTAs. No gradients-as-decoration, no fintech neon, no dashboard chrome.
- Motion: section-scoped, reduced-motion safe, never blocking content reveal.
- Imagery: diagrams, system illustrations, and real photography slots — no generic AI/abstract gradient hero art.

We will pin the exact tokens (palette, type pair, layout cadence) through a visual preference round before generating directions, then generate three rendered directions and let you pick one. The three will share locked tokens and vary only in composition, density, and emphasis.

## 6. SEO, AI-search, and YMYL guardrails

- Homepage URL stays `/`. No redirects introduced.
- SSR via TanStack Start; all primary content present in initial HTML — no JS-gated copy.
- One `<h1>` (the reframe), clean `h2`/`h3` hierarchy per section.
- Manually authored `<head>`: route-specific `title`, `description`, `og:title`, `og:description`, canonical, `og:type=website`.
- Manually authored JSON-LD: `Organization` (with ARN, contact, sameAs), `WebSite` (with `SearchAction` if site search exists). No auto-generated schema.
- Internal links from sections 5 and 7 preserve authority flow into existing blog clusters and landing pages.
- No misleading return language, no implied guarantees, no hype framing. Disclosures remain prominent in footer.

## 7. Accessibility and performance

- WCAG-aware contrast on the refreshed palette, keyboard-navigable nav and CTAs, visible focus rings, semantic landmarks (`header`, `main`, `footer`, `nav`).
- Mobile-first layout; nothing important behind hover.
- Images are sized, lazy-loaded below the fold, and carry meaningful alt text.
- Motion respects `prefers-reduced-motion`. No animation gates content.
- Performance budget: ship only what the homepage needs; no heavy client libraries added for decoration.

## 8. Content handling

Copy is placeholder in v1, clearly labeled per section with the intent and tone, so the client team can fill it without re-architecting. Regulatory text (ARN, grievance officer, disclosures) is treated as real content from day one, not placeholder — these slots are wired to live values you provide.

## 9. Out of scope for v1 (explicit)

- Additional pages (How it Works, DiA, NRI, About, Pricing, Compliance) — header continues linking to existing URLs.
- Authentication flows, account creation backend — CTA links to the existing signup destination.
- Blog redesign or migration.
- Analytics, CMS, or third-party integrations beyond what currently exists.

## 10. Build sequence after this plan is approved

1. Visual preference round — palette, type pair, layout cadence (locked tokens).
2. Three rendered homepage directions sharing those tokens; you pick one.
3. Implementation of the chosen direction as `/` with SSR-safe markup, manual head/JSON-LD, refreshed token set in `src/styles.css`, and header/footer parity with the existing site.
4. Accessibility and SEO pass before handoff.

---

### Technical notes (for the implementation phase)

- Stack stays TanStack Start + Tailwind v4 tokens in `src/styles.css`; no new framework or routing library.
- Homepage lives at `src/routes/index.tsx`, replacing the current placeholder. `head()` returns route-specific `meta`, `links` (canonical), and `scripts` (JSON-LD) inline.
- Refreshed design tokens are added to `:root` in `src/styles.css` (oklch). No hard-coded colors in components.
- Header and footer are extracted into `src/components/site-header.tsx` and `src/components/site-footer.tsx` so future routes inherit them unchanged.
- External nav links (to existing site sections and blog) use plain `<a href>` with absolute paths so they continue to resolve against the live domain without TanStack route registration.
- No new dependencies required for v1.
