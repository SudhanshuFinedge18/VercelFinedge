Clean up dead/legacy code on the Why FinEdge page and verify the Testimonials section renders. No visual changes to any approved section.

## 1. Confirmed: no legacy "growing investor community…" copy

Repo-wide search finds zero matches for "growing investor community" / "community across cities". Nothing to remove for that line.

## 2. Dead code to remove in `src/routes/why-finedge.tsx`

- `TradeOffIcon` (lines 57–110) — never referenced; the hero now uses imported image assets (`icon1`–`icon5`).
- `TINT` constant (lines 112–148) — only referenced by the `accent` field on `Testimonial`, which is never read by `TestimonialCard`.
- `accent` field on the `Testimonial` type and on each `TESTIMONIALS` entry — drop it together with `TINT`.
- Unused props on `TypewriterText` (`delay`, `speed`) — the function ignores them; remove from the type and from the call site in `WhyFinEdgeHero`.

## 3. Orphan asset pointers to delete

These `.asset.json` pointers are not imported anywhere:

- `src/assets/testimonials/ritu-client.png.asset.json`
- `src/assets/testimonials/yasser-client.png.asset.json`
- `src/assets/testimonials/ritu-sirohi-client-story.png.asset.json`

Remove via `assets--delete_asset` so CDN copies are released too.

## 4. Testimonials section visibility

`TestimonialsSection` is imported, defined, and rendered between `<GlobalReachSection />` and the CTA in `WhyFinEdgePage`. After the cleanup above, run Playwright against `localhost:8080/why-finedge`, scroll to `#testimonials`, screenshot, and verify the H2 "Hear It From The People Who Matter Most" and both testimonial cards (Yasser Khan, Ritu Sirohi) display. If the cards do not appear, the most likely causes are (a) the `service-card-in` keyframe leaving `opacity: 0` because of `animation-fill-mode: both` combined with a missing keyframe in the rendered DOM, or (b) one of the absolutely-positioned background layers covering the cards. Fix accordingly without changing the approved visual treatment (background wash, card layout, hover/scale).

## 5. Out of scope

- No edits to other sections' visible markup, copy, spacing, colors, or animations.
- No changes to FAQ content, hero copy, or the breadcrumb nav.