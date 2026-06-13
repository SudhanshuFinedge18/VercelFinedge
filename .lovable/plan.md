## Goal
Add the provided descriptive alt text to all images across the homepage, header, and footer — replacing current generic or empty `alt=""` values.

## Files to edit

### 1. `src/components/site-header.tsx`
- Logo `alt="FinEdge"` → `alt="FinEdge logo"` (kept minimal since brand wordmark).

### 2. `src/components/site-footer.tsx`
- FinEdge logo → `alt="FinEdge logo"`
- Social icons (LinkedIn, Instagram, X, Facebook, YouTube) → set descriptive alts (`"LinkedIn logo"`, etc.). Confirm icons currently render — may be inline SVG rather than `<img>`; if SVG, add `aria-label` on the link instead.

### 3. `src/routes/index.tsx`

**Bionic Section — Pillar cards (Your Interest First, Zero Sales Targets, Conflict Free, Collaborative Digital Environment)**
- Currently icons are likely inline SVG/lucide; locate the pillar array and add the provided alts via `aria-label` on the icon wrapper, or as `alt` if `<img>`.

**Bionic Section — AI cards (Analytics, Relationship Intelligence, Conversation & Behaviour AI, Core AI Operating Brain)**
- Line 1274: `coreAiBrainIcon` `alt=""` → `"AI operating brain powering FinEdge's bionic investing model and decision support"`
- Other three: locate `<img>` tags for analytics/relationship/conversation icons and set alts per the table.

**Awards Section (line ~1389 has `alt=""`)**
- Map each award image (ETBFSI, Franklin, CNBC, IIM-C, GPTW, ET Edge) to the provided alt strings via the awards array.

**AMC CEO Section (line ~2247 `alt={l.name}`)**
- Replace with full descriptive alt per leader using a lookup keyed on leader id/name (Radhika Gupta, Kalpen Parekh, Avinash Satwalekar, Nilesh Shah, Saurabh Nanavati).

**LinkedIn icon in Industry/AMC section (line ~2315 `alt=""`)**
- → `"LinkedIn logo"`.

**Featured In Section (line 1556 `alt={item.name}`)**
- Replace with `"{name} logo"` pattern for all 11 outlets (News18, Khaleej Times, Business Standard, CNBC-TV18, Moneycontrol, BW Businessworld, Mint, Economic Times, Hindustan Times, Financial Express, Business Today).

**Google Reviews (line 1936 `alt={review.name}`)**
- Keep as-is (reviewer name is appropriate); not in user's list.

## Approach
1. Read the relevant ranges in `index.tsx` (pillars, AI cards, awards array, leaders array, featured-in array) and `site-footer.tsx` to confirm structure.
2. Update arrays/objects to include `alt` fields where missing; pass through to `<img alt={...}>`.
3. For inline SVG icons, add `aria-label` + `role="img"` on the wrapper.

## Out of scope
- No layout, copy, or asset changes.
- Reviewer card alts (already use reviewer name).
- Hero/background decorative images stay `alt=""`.

## Verification
- `rg 'alt=""' src/routes/index.tsx src/components/site-footer.tsx` returns only intentionally decorative images.
- Spot-check rendered DOM in preview for the 6 sections above.