# Stacking Cards Section — Why FinEdge

Add a new scroll-driven "stacking cards" section (Paymark-template style) to the Why FinEdge page, placed between the 5Ps fold and the Global Reach / "Trusted Worldwide" fold.

## Placement

In `src/routes/why-finedge.tsx`, insert the new section directly after `<FivePsFramework />` (line 726) and before `<div id="global-reach" />`.

```text
5Ps Framework
  ↓
Bionic Model — Stacking Cards   ← NEW
  ↓
Trusted Worldwide (GlobalReach)
```

## Section content

**Intro (sticky heading area above the stack):**
- Eyebrow: "The FinEdge Bionic Model"
- Heading: "How Was This Framework Brought To Life?"
- Sub: "By hardcoding it into our AI-Enabled Bionic Investing Model."

**Three cards** (each with index 01/02/03, title, subtitle, body, and an "This enables" bullet list):

1. **Human Expertise — Human Judgement Layer**
   Markets are complex. Life is unpredictable. Important financial decisions require judgement, perspective, and context. Our dedicated investment managers are focused not on transactions, but on co-owning your goals over the long term.
   This enables: More informed decision-making · Greater confidence during market volatility · Ongoing behavioural guidance · Long-term relationship continuity.

2. **Technology Infrastructure — The Shared Decision Environment**
   We built a shared investing environment where goals, plans, portfolios, and conversations stay connected. Our proprietary technology platforms bring this to life. Dreams into Action (DiA) helps clients and Investment Managers collaborate around goals, plans, portfolios, and decisions. Advisor Central helps Investment Managers maintain continuity, context, and personalised engagement over time.
   This enables: Greater visibility · Better continuity · Collaborative decision-making · More personalised engagement.

3. **AI Intelligence — AI That Strengthens Human Expertise**
   We do not use AI to replace human relationships. We use it to strengthen them. Our AI helps identify patterns, improve communication, prioritise engagement, and deliver more consistent support.
   This enables: Better context and insights · More proactive engagement · Stronger review quality · Greater consistency across your experience.

## Interaction (the Paymark behaviour)

- Each card occupies one full viewport's worth of scroll.
- As the user scrolls, the next card slides up and lands on top of the previous one, which stays pinned slightly offset behind it — so by the end all 3 are visibly stacked, the topmost fully visible, the lower two peeking from the top edge.
- Implemented with pure CSS `position: sticky` per card (each card sticky at `top: ~6rem` with progressively increased `top` offsets per index, e.g. card 1 → top 5rem, card 2 → top 6.5rem, card 3 → top 8rem) plus a tall outer wrapper that drives the scroll distance. Subtle scale-down on the underlying card (`scale(0.97)` etc.) for depth. No JS / scroll listener needed — works with SSR, accessible, reduced-motion friendly (graceful: cards simply scroll normally).
- Each card: rounded-3xl, semantic surface tokens, soft border and shadow, eyebrow index pill, large heading, body, bullet list with check marks. Matches existing FinEdge calm-premium aesthetic (no flashy gradients, no fintech-app vibes). Cards differentiated by subtle aura tokens already in the design system (mint, lavender, sky) — same palette family used by the 5Ps.

## Technical

New file: `src/components/bionic-stack-cards.tsx` — exports `BionicStackCards`. Self-contained, no new deps, all Tailwind + design tokens. Sticky-card pattern, no scroll JS, fully SSR-rendered.

Edit: `src/routes/why-finedge.tsx` — import `BionicStackCards`, render it between `<FivePsFramework />` and `<div id="global-reach" />`, wrapped with `<div id="bionic-model" />` anchor.

No changes to existing components, copy, styling, or structure elsewhere.
