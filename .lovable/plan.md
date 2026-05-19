
# FinEdge Homepage Rebuild — Locked Plan

## 1. Decisions locked from this round

- **Audience**: Professionals 30+, NRIs, experienced/ex-DIY investors, serious long-term wealth creators. Women investors removed as a named segment.
- **Visual dial**: 70% Stripe-modern (structured, diagrammatic, calm-premium, modular layouts, restrained motion) / 30% fiduciary-restraint (editorial typography, generous whitespace, no hype chrome).
- **DiA**: Named explicitly as FinEdge's proprietary co-browsing platform. Positioned as **one component** of the Technology Infrastructure layer — not the AI layer, not the whole tech story.
- **Education**: Yes — the homepage actively teaches the Human + AI + Technology model. The operating-model section is the page's centerpiece, not a slogan band.
- **Density**: Modular over dense. More distinct, well-spaced blocks; each block does one job.
- **SSR rule**: All primary content (copy, headings, links, schema) rendered server-side in initial HTML. Interactivity (mobile menu, accordion expansions, diagram hover states) may hydrate on the client, but never gates content visibility.
- **Testimonials**: Hard cap of 3, statically rendered side-by-side on desktop, stacked on mobile. No carousel anywhere on the page, ever.

## 2. URL and nav parity (preserve authority)

Header links point at the live finedge.in URLs so authority flow and crawl pathways stay intact:

- Why FinEdge → `/why-finedge`
- DiA → `/dreams-into-action` (legacy slug preserved; "DiA" is the visible label)
- Services → `/services`
- Success Stories → `/success-stories`
- About Us → `/about-us`
- Investing Insights → `/blog`
- Careers → `/careers`
- Contact Us → `/contact-us`

Footer mirrors the existing footer's nav + legal block (Privacy, Terms, Disclosure, AMFI ARN, grievance officer). Sign Up and Log In CTAs in the header match the existing site's destinations.

## 3. Narrative spine (section order, modular)

Each section is one self-contained block. The page reads as nine distinct modules, not a dense scroll.

1. **Hero — the reframe.** One sentence naming the category ("a modern intelligent investing ecosystem"), one sentence naming the model (Human Expertise + AI Intelligence + Technology Infrastructure). Single primary CTA `Sign Up`. Quiet secondary text link `Talk to an advisor`. No logo wall, no dual buttons of equal weight.
2. **The problem with how investing is sold today.** Calm comparison: DIY apps / banks / distributors / robo-advisors / traditional advisors — what each optimizes for, what the investor is left holding. Sets up why a *system* is needed.
3. **The FinEdge operating model.** The centerpiece. A diagrammatic section showing the three interlocking layers — Human Expertise, AI Intelligence, Technology Infrastructure — orbiting the investor. Each layer has a short caption; DiA is named under the Technology Infrastructure layer as the proprietary co-browsing platform that lets advisors and investors work together in real time.
4. **What this means for you.** Three to four outcome-framed pillars (goal-based planning, behavioral discipline, personalized portfolios, long-term wealth creation). Outcome language, not feature lists.
5. **Who FinEdge is for.** Compact segment grid — professionals 30+, NRIs, ex-DIY investors, families planning long-term goals. Each card links to the most relevant existing page or blog cluster (preserves internal linking).
6. **Proof and trust.** Credentials, regulatory posture (AMFI ARN, grievance officer), tenure, scale indicators, plus **exactly 3** representative client voices rendered as a static 3-up grid. Placeholder values clearly marked for the client to fill.
7. **From the FinEdge desk.** Three to six handpicked links into the existing blog ecosystem, chosen to reinforce the homepage's narrative spine and feed crawl depth into the authority engine.
8. **Final conversion band.** Restates the reframe in one line, same single `Sign Up` CTA. Mirrors the hero — no new offer, no new vocabulary.
9. **Footer.** Full regulatory block, ARN, grievance officer, disclosures, complete nav parity with the existing site.

## 4. Conversion model

- Primary CTA everywhere: `Sign Up`. One label, one destination, repeated in hero, model section, and final band.
- Secondary path: quiet `Talk to an advisor` text link. Never styled as a competing button.
- No popups, no exit-intent modals, no countdowns, no carousels.

## 5. Visual direction (70/30 dial)

Refresh within current brand (FinEdge wordmark + lime accent preserved).

- **Type**: editorial serif or refined display face for section leads + a precise modern sans for UI/body. Generous line-height, restrained weight palette.
- **Color**: dark neutral base consistent with the existing site, single disciplined accent (the existing lime) reserved for CTAs and key emphasis. No decorative gradients, no fintech neon, no dashboard chrome.
- **Layout**: modular blocks with generous breathing room; structured grids; clear section rhythm. Stripe-like diagrammatic clarity, fiduciary-grade restraint on density.
- **Motion**: section-scoped, reduced-motion safe, never gates content reveal. No hero animation that delays the headline.
- **Imagery**: diagrams and system illustrations for the operating-model section; real photography slots elsewhere. No generic AI/abstract hero art.

Exact tokens (palette, type pair, layout cadence) will be pinned in a short visual preference round, then three rendered homepage directions sharing locked tokens will be generated for you to pick one.

## 6. SEO, AI-search, and YMYL guardrails

- Homepage URL stays `/`. No redirects introduced.
- SSR via TanStack Start; all primary content in initial HTML. Interactivity hydrates without hiding content.
- One `<h1>` (the reframe), clean `h2`/`h3` hierarchy per section.
- Manually authored `<head>`: route-specific `title`, `description`, `og:title`, `og:description`, canonical, `og:type=website`.
- Manually authored JSON-LD: `Organization` (with ARN, contact, sameAs) and `WebSite`. No auto-generated schema.
- Internal links from sections 5 and 7 preserve authority flow into existing blog clusters and landing pages.
- No misleading return language, no implied guarantees. Disclosures remain prominent in footer.

## 7. Accessibility and performance

- WCAG-aware contrast on the refreshed palette, keyboard-navigable nav and CTAs, visible focus rings, semantic landmarks.
- Mobile-first; nothing important behind hover.
- Images sized, lazy-loaded below the fold, meaningful alt text.
- Motion respects `prefers-reduced-motion`.
- Performance budget: no heavy client libraries added for decoration.

## 8. Content handling

Placeholder copy in v1, clearly labeled per section with intent and tone so the client team can fill it without re-architecting. Regulatory text (ARN, grievance officer, disclosures) is treated as real content from day one — wire to live values you provide.

## 9. Out of scope for v1 (explicit)

- All other pages (Why FinEdge, DiA, Services, Success Stories, About, Blog, Careers, Contact) — header keeps linking to existing live URLs.
- Auth flows and signup backend — CTA links to the existing signup destination.
- Blog redesign or migration.
- Analytics, CMS, or third-party integrations beyond what currently exists.

## 10. Build sequence after this plan is approved

1. Visual preference round — palette, type pair, layout cadence (locked tokens).
2. Three rendered homepage directions sharing those tokens; you pick one.
3. Implementation of the chosen direction as `/` with SSR-safe markup, manual head + JSON-LD, refreshed token set in `src/styles.css`, and header/footer parity with the existing site.
4. Accessibility and SEO pass before handoff.

---

### Technical notes (implementation phase)

- Stack stays TanStack Start + Tailwind v4 tokens in `src/styles.css`; no new framework or routing library.
- Homepage lives at `src/routes/index.tsx`. `head()` returns route-specific `meta`, `links` (canonical), and `scripts` (JSON-LD) inline.
- Refreshed tokens added to `:root` in `src/styles.css` using `oklch`. No hard-coded colors in components.
- Header and footer extracted into `src/components/site-header.tsx` and `src/components/site-footer.tsx`.
- External nav links to existing site sections and blog use plain `<a href>` with absolute paths so they resolve against the live domain without TanStack route registration.
- Interactivity (mobile nav drawer, diagram hover/expand states) may hydrate; underlying content remains in SSR HTML so disabling JS still shows the full page.
- No new dependencies required for v1.
