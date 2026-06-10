## Goal

Shift the FinEdge homepage from the current dark navy theme to a **light-mode editorial aesthetic with disciplined pops of colour**, inspired by the three reference screenshots (Senses Inc., Stripe agentic commerce cards, "Payment Made Easy" freelance hero). Swap in the official FinEdge wordmark, simplify the top nav, and update the primary CTA copy.

## Visual direction

**Palette — light base, vivid accents**
- Background: warm off-white `oklch(0.985 0.005 95)` (paper, not pure white — matches Stripe/Senses tone)
- Surface: pure white cards with soft shadow
- Foreground: near-black ink `oklch(0.18 0.02 260)`
- Muted text: `oklch(0.5 0.015 260)`
- **Primary accent (lime green from logo)**: `oklch(0.82 0.19 130)` — reserved for CTAs and key emphasis only
- **Secondary accent (deep forest green from logo)**: `oklch(0.42 0.12 150)` — for headings emphasis, link hovers
- **Atmospheric gradient accent**: soft pink→lavender→peach orb (Stripe-style), used once in the hero as a background "aura" behind a product visual, and once more sparingly downstream. Never on text.
- Borders: hairline `oklch(0.92 0.005 95)`

**Typography — closer to the reference screenshots**
- Display (headings): switch from Space Grotesk to a heavier geometric sans with tighter tracking — **"Bricolage Grotesque"** or **"General Sans"** style. Concretely: keep Space Grotesk but bump display weight to 600/700 and tighten tracking to -0.03em for the hero, matching the "Payment Made Easy" / "Automate Smarter" rhythm.
- Body: DM Sans stays, but on light bg with `oklch(0.35 0.015 260)` for comfortable reading.
- Hero headline: large, two-line, left-aligned, with one word italicised for editorial accent (per "Work *Faster*" reference).

**Pops of colour — usage rules (from references)**
- Reference 1 (Senses): single soft blue-violet aurora gradient behind hero, otherwise near-monochrome. → Apply to hero background.
- Reference 2 (Stripe agentic): each module card gets ONE distinct coloured visual (pink particle bloom, iridescent card, purple/orange globe). Text stays black on white. → Apply to the 3-pillar "Human + AI + Tech" section: each pillar card gets its own coloured visual motif.
- Reference 3 (Payment Made Easy): floating glassy product cards over a pastel gradient orb. → Apply to hero's right-side visual: a small cluster of "investment plan" UI cards floating over a soft lime/peach gradient orb.

## Logo & navigation

- Copy `user-uploads://finedge_logo.png` → `src/assets/finedge-logo.png`, import as ES6 module, render in `SiteHeader` replacing the current text wordmark. Height ~28px desktop / 24px mobile. Keep the small ™ aware of trim.
- Trim primary nav to: **Why FinEdge · DiA · Services · Success Stories · About**. Remove "Investing Insights" and "Careers".
- Footer keeps all links (Investing Insights and Careers move there only if not already present).

## Hero CTA

- Primary button copy changes from "Create account" to **"Get an Investment Plan"** (links to existing `https://www.finedge.in/sign-up`).
- Secondary CTA "Talk to an advisor" stays.

## Section-by-section impact

1. **Hero** — light bg, soft lime/peach aurora orb behind a floating cluster of 2–3 glassy "investment plan" cards (goal card, allocation card, advisor card). Headline restated with one italicised word. CTA copy updated.
2. **Problem reframe** — flat white, ink type, lime underline accents.
3. **Operating model diagram (Human + AI + Tech)** — three-column layout, each column gets its own coloured visual motif (lime bloom for Human, soft blue particle field for AI, warm peach grid for Tech). Text stays mono-ink.
4. **Pillars / outcomes** — white cards with hairline borders, lime check-marks.
5. **Who it's for** (NRIs, professionals, ex-DIYers) — three quiet cards, no colour.
6. **Proof strip** — AMFI ARN, tenure, scale; mono.
7. **Blog desk** — three handpicked posts, white cards.
8. **Final CTA** — full-width band with a soft lime gradient wash, "Get an Investment Plan" button.
9. **Footer** — light variant, ink text, lime hover state for links.

## Technical details

- Update `src/styles.css` `:root` tokens: invert background/foreground, add `--accent-lime`, `--accent-forest`, `--accent-aura-pink`, `--accent-aura-lavender`, `--accent-aura-peach`. Remove `.dark` class application from `<html>` if present (verify in `__root.tsx`).
- Replace text wordmark in `src/components/site-header.tsx` with `<img>` from imported asset; keep accessible `aria-label="FinEdge home"`.
- Update `NAV` array in `site-header.tsx` to drop two items.
- Update hero CTA label in `src/routes/index.tsx`.
- Aurora orbs: implemented as a single absolutely-positioned `<div>` with a radial-gradient background, blurred via `filter: blur(80px)`, behind hero content. No images, no JS.
- Floating hero cards: pure CSS/HTML, SSR-safe, no client JS required.
- Per pillar visuals: lightweight SVG motifs authored inline (also SSR-safe).
- All primary content remains in initial SSR HTML (no change to crawlability contract).
- No changes to JSON-LD, canonical, routes, or URL structure.

## Out of scope

- No new routes, no blog page build, no design directions tool call (changes are token/layout-level, not a full visual rethink).
- Content copy unchanged except the hero CTA label.

```text
HERO LAYOUT (desktop)
┌────────────────────────────────────────────────────┐
│  [logo]   Why · DiA · Services · Stories · About  Login [Get an Investment Plan] │
├────────────────────────────────────────────────────┤
│                                                    │
│   An intelligent investing      ╭─── card ───╮    │
│   ecosystem.                    │ Goal: Home │    │
│   Human + AI + Tech, in         ╰────────────╯    │
│   one calm experience.            ╭── card ──╮    │
│                                   │ Allocation│   │
│   [Get an Investment Plan]        ╰──────────╯    │
│   Talk to an advisor              (lime/peach orb │
│                                    glow behind)   │
└────────────────────────────────────────────────────┘
```
