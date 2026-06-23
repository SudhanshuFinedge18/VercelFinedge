## Goal

Make the Google Reviews section on `/success-stories` (and any shared reuse) fully crawlable and visible without JavaScript. The marquee animation stays, but only as a progressive enhancement layered on top of a static, semantic baseline.

## Where this lives

- `src/components/GoogleReviews.tsx` — the three-column vertical marquee used on `/success-stories`. This is the section the request describes.
- `src/routes/index.tsx` `ReviewsCarousel` (lines ~2013–2107) — the homepage carousel. It is a different component, not a marquee, and it currently sets `opacity: 0.72` on off-center cards. Out of scope for this change; flagging only.

## What's wrong today (`GoogleReviews.tsx`)

1. The SSR HTML duplicates every review (`loop = [...items, ...items]`) so crawlers see each quote twice — duplicate-content noise.
2. Cards are wrapped in a transform-driven column. Without JS the transform never resets, which is fine visually, but the duplicated DOM still ships.
3. The container is `max-h-[640px]` with the parent `<section>` set to `overflow-hidden`, so most cards sit below the clip line. They are in the HTML, but the visual default state hides them.
4. There is no static, no-JS baseline. The whole layout assumes the marquee runs.

## Approach

Render a clean, fully visible grid as the SSR baseline. Activate the marquee only after mount, and only then inject the duplicate set needed for a seamless loop.

```text
SSR (no JS)              After hydration
┌──────┬──────┬──────┐   ┌──────┬──────┬──────┐  ← masked fade top
│ A1   │ B1   │ C1   │   │ A1   │ B1   │ C1   │
│ A2   │ B2   │ C2   │   │ A2   │ B2   │ C2   │     scrolling
│ A3   │ B3   │ C3   │   │ A3   │ B3   │ C3   │
│ A4   │ B4   │ C4   │   │ A4   │ B4   │ C4   │
└──────┴──────┴──────┘   │ A1'  │ B1'  │ C1'  │  ← duplicates added
static grid, fully       │ ...  │ ...  │ ...  │     client-side
visible, crawlable       └──────┴──────┴──────┘  ← masked fade bottom
```

### Changes to `src/components/GoogleReviews.tsx`

1. **Remove the SSR duplicate.** Render the single (unduplicated) review list on first paint. The duplicate set used for seamless looping is appended via `useEffect` after mount, so crawlers and no-JS users only see each review once.
2. **Track a `mounted` flag.** Start `false`; flip to `true` inside `useEffect`. Before mount: no transform, no max-height clipping, normal block flow — the column renders as a tall stack of visible cards.
3. **Conditional container styles.**
   - Before mount: the outer flex wrapper drops `max-h-[640px]` and the section drops `overflow-hidden`, so the full stack is in the document flow and visible.
   - After mount: re-apply `max-h-[640px]`, `overflow-hidden`, and the mask gradient, then start the rAF loop. The mask is CSS-only fade, not opacity on cards.
4. **Animation guard.** `ScrollColumn`'s effect only runs when `mounted` is true and `prefers-reduced-motion` is not set. Reduced-motion users get the static grid permanently.
5. **No `opacity: 0`, no `visibility: hidden`, no `display: none` on cards in any state.** `will-change-transform` only applied after mount.
6. **Markup tightening for crawlers.** Wrap the three columns in a single `<ul>` with `<li>` per review, drop the visual classes that aren't needed (the existing `<a>` card stays). This makes the list semantically clear regardless of the marquee state.

### Out of scope (call out, do not change)

- `src/routes/index.tsx` `ReviewsCarousel` sets `opacity: 0.72` and `scale(0.96)` on non-center cards. Per the user's note ("avoid using opacity: 0, hidden states") this is borderline — cards are still readable in the DOM and partially visible. If the user wants the same SSR-first treatment applied there, that's a separate follow-up.

## Verification

- View source on `/success-stories` and confirm each review's quote text appears exactly once.
- Disable JavaScript in the browser, reload, and confirm every card is visible and clickable (links open Google Maps), the layout reflows as a static grid, and nothing depends on `transform` or `opacity` to display.
- Re-enable JS and confirm the marquee animates smoothly with no layout jump on hydration.
- Re-run the SEO scan from the SEO & AI search tab; nothing here is currently flagged, but the change should not introduce new findings.

## Files touched

- `src/components/GoogleReviews.tsx` — only file modified.
