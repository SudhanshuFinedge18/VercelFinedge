## Goal

Reshape the AI Intelligence Layer hub so the four cards sit on a real semicircle around the central AI Intelligence circle:

- Card 1 (Analytics & Predictive Intelligence) — directly **left** of the circle
- Card 2 (Conversation & Behaviour Intelligence) — directly **right** of the circle
- Card 3 (Operating Brain & Review Intelligence) — **bottom-left**, below the arc
- Card 4 (Communication & Content Intelligence) — **bottom-right**, below the arc

Cards should sit closer to the AI core than they do today, while keeping clear gaps (no overlap) between any two cards and between cards and the core.

## Layout changes (desktop, `sm:` and up)

File: `src/routes/index.tsx`, the `AI INTELLIGENCE LAYER HUB` block (around lines 1510–1590).

1. **Reduce stage height** from `600px` to ~`480px` since cards are pulled in tighter.
2. **Reposition the AI core** to vertical center-ish (top ~`170px`) instead of pinned to the top so left/right cards can flank it.
3. **Rebuild the card grid** as 3 absolutely-positioned rows on a 12-col grid:
   - Middle row (`top ~150px`): left card `col-span-3` (cols 1–3), spacer `col-span-6`, right card `col-span-3` (cols 10–12). These flank the AI core horizontally.
   - Bottom row (`top ~330px`): bottom-left card `col-start-3 col-span-3`, bottom-right card `col-start-8 col-span-3`. These sit symmetrically under the arc.
4. **Update the SVG arc + spokes** (viewBox 1000×480):
   - Semicircle arc passing through the four card centers, bowing under the AI core. New path approx: `M 110 215 A 390 390 0 0 0 890 215` (or a cubic equivalent) so the arc visually threads through left card → bottom-left → bottom-right → right card.
   - 4 radial spokes from the AI core center (~`500,215`) to each card center.
5. **Verify no overlap**: with `max-w-5xl` (~1024px) container, col-span-3 cards are ~220px wide. Left card ends ~col 3 (~256px), AI core is 116px wide centered (~442–558px) → ~190px gap on each side. Bottom cards (col 3–5 and col 8–10) leave a ~256px gap in the middle and don't touch left/right cards vertically because they're ~180px lower.

## Mobile (`sm:hidden`)

Keep current stacked layout unchanged — semicircle only applies on `sm:` and above.

## Animations and styling

- Preserve existing `bionic-eco-fade` delays and the dashed gradient stroke styling.
- Keep `BionicIntelCard` component and `compact` prop as-is; only positions change.

## Out of scope

- No text, color, icon, or copy changes.
- No changes to the human-relationship platform fold above.
