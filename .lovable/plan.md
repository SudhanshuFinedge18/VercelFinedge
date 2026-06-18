## Goal
Keep all important text visible in the initial HTML/CSS state on the Why FinEdge page. No core content, headings, statistics, or section text should depend on JavaScript to become visible.

## Issues Found

### 1. TypewriterText — hero tagline is invisible without JS
`src/routes/why-finedge.tsx` lines 262-295: the `TypewriterText` component starts with an empty `displayed` string and only fills in via `useEffect` timers. If JavaScript fails or is disabled, the tagline "FinEdge was built so investors don't have to choose" never appears.

**Fix:** Render the full text statically. Optionally wrap it in a `<noscript>` block or replace the component entirely with plain text. If an animation is desired, use a CSS-only approach (e.g. a keyframe clip or fade) that degrades to fully visible text.

### 2. BusinessModelMattersSection — entire section hidden without JS
`src/components/business-model-matters.tsx` lines 30-68: `animStyle(visible, ...)` applies inline `opacity: 0; transform: translateX/Y(...)` when `visible` is `false` (the initial state). `IntersectionObserver` is the only path to `setVisible(true)`. If JS fails, the section heading, all four question cards, and both side panels remain invisible.

**Fix:** Change the visibility strategy so content is visible by default and only enhanced with animation after intersection:
- Make `visible` start as `true`, or
- Remove inline opacity/transform from the initial state and instead toggle a CSS animation class after the observer fires, or
- Use a `<noscript>` style block that forces opacity/visibility for the section.

### 3. CSS animations — already safe
Other sections use CSS `@keyframes` with `animation-fill-mode: both` (e.g. hero headline `wf-fade-up`, trade-off cards `wf-card-in`, testimonial cards `service-card-in`, metric cards `gr-card-in`). These run without JavaScript and already have `prefers-reduced-motion` fallbacks. No changes needed.

## Files to edit
- `src/routes/why-finedge.tsx` — replace or modify `TypewriterText` usage
- `src/components/business-model-matters.tsx` — remove JS-dependent inline opacity/transform hiding

## Verification
After changes, disable JavaScript in a browser or view the page source: all headings, the hero tagline, the Business Model section heading, question cards, and side panel text must be visible in the raw HTML/CSS.