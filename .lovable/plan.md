## Goal

Align the homepage's semantic heading structure in `src/routes/index.tsx` with the spec: exactly one `<h1>`, the six listed `<h2>`s in order, and `<h3>`s reserved for the seven listed card titles only. No visual changes — only the HTML tag changes (classes/styling/animation preserved).

## Current state (from audit)

```text
h1  line 156   Hero ("Investing powered by <RotatingWords />")
h2  line 224   Featured In                                             ✓ keep
h2  line 699   How Our Bionic Model Helps You Create a Better Portfolio ✓ keep
h2  line 1525  Awards Won by Our Bionic Investment Platform             ✓ keep
h2  line 1598  Every good investment journey starts with a conversation ✗ NOT in spec → demote
h2  line 1819  Google Reviews from Our Clients                          ✓ keep
h2  line 2163  AMC CEOs Take on FinEdge                                 ✓ keep
h2  line 2384  Regulatory Information                                   ✓ keep

h3  line 860   "Shared Collaborative Environment" (Bionic diagram hub)  ✗ demote
h3  line 944   "Shared Collaborative Environment" (mobile variant)      ✗ demote
h3  line 1388  BionicIntelCard title (Analytics / Relationship / Conv.) ✓ keep
h3  line 1473  Industry leader quote card title (CEO names)             ✗ demote
```

The four trust-strip items (Your Interest First / Zero Sales Targets / Conflict Free / Collaborative Digital Environment) at lines 775–779 are currently plain `<span>`s inside a div — they need to be promoted to `<h3>`.

## Edits

### 1. Hero H1 (line 156)

Spec H1: **"Investing powered by human expertise, technology and artificial intelligence"**

Keep the `<RotatingWords />` visual animation (per earlier user instruction "this should be in animation"), but make the H1's accessible name match the canonical full phrase by wrapping the rotator visually and adding an `sr-only` span with the full text. Result:

```tsx
<h1 className="...">
  <span aria-hidden="true">Investing powered by <RotatingWords /></span>
  <span className="sr-only">
    Investing powered by human expertise, technology and artificial intelligence
  </span>
</h1>
```

This keeps the animation on screen, gives the H1 a stable, complete heading for SEO / screen readers / AI crawlers, and matches the spec exactly.

### 2. Demote FinalCTA heading (line 1598)

`"Every good investment journey starts with a conversation."` → change `<h2>` to `<p>` (or `<div role="text">`) with identical classes. No visual change.

### 3. Promote trust-strip labels to H3 (lines 775–810 area)

Inside the `.trust-strip-item` block, the visible label currently lives in two `<span>`s ("Your Interest" / "First", etc.). Wrap the label pair in an `<h3 className="...">` (move the existing label classes onto the h3, keep visual layout). Result per item:

```tsx
<h3 className="<existing label classes>">
  {item.label}<br />{item.label2}
</h3>
```

Effective H3 text values: "Your Interest First", "Zero Sales Targets", "Conflict Free", "Collaborative Digital Environment" — matches spec.

### 4. Demote stray H3s

- Lines 860 & 944 ("Shared Collaborative Environment" inside the Bionic diagram center): `<h3>` → `<p>` with identical classes.
- Line 1473 (IndustryLeaders quote card leader name): `<h3>` → `<p>` (or `<div>`) with identical classes. Leader names are people inside a quote card, not section headings.

### 5. No other changes

- All H2 wording, styling, animation, and ordering is left untouched.
- BionicIntelCard H3 at line 1388 stays exactly as is (renders the three intel-card titles).
- No CSS changes, no copy changes outside the H1 sr-only fallback, no layout changes.

## Final hierarchy after edit

```text
h1  Investing powered by human expertise, technology and artificial intelligence
  h2  How Our Bionic Model Helps You Create a Better Portfolio
        h3  Analytics & Predictive Intelligence
        h3  Relationship Intelligence
        h3  Conversation & Behaviour AI
        h3  Your Interest First
        h3  Zero Sales Targets
        h3  Conflict Free
        h3  Collaborative Digital Environment
  h2  Google Reviews from Our Clients
  h2  AMC CEOs Take on FinEdge
  h2  Awards Won by Our Bionic Investment Platform
  h2  Featured In
  h2  Regulatory Information
```

(Note: the actual render order on the page is Hero → Problem → Bionic AI Model → Proof intro → Recognitions → Google Reviews → Industry Leaders → Featured In → Trust Credentials → Final CTA. The spec's H2 list is a set, not an order — render order is unchanged.)

## Verification

1. `rg -n "<h1" src/routes/index.tsx` → exactly 1 match (Hero).
2. `rg -n "<h2" src/routes/index.tsx` → exactly 6 matches, text matching the spec list.
3. `rg -n "<h3" src/routes/index.tsx` → exactly 7 matches (3 BionicIntelCard via the single literal at 1388 + 4 trust-strip items); confirm each rendered title is one of the seven spec labels.
4. Visual diff against current preview: no pixel-level changes expected.

## Out of scope

- Copy edits, layout changes, animation changes, color/style changes.
- Any change to render order, component structure, or other route files.
