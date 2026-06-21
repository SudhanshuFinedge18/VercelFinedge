## Overview

Add a horizontally-scrolling logo strip ("Trusted by professionals across leading organizations") immediately after the `<GoogleReviews />` section on `/success-stories`.

## Brands (14 total)

1. Govt of India
2. Tata Group
3. Amazon
4. Google
5. HDFC Bank
6. Infosys
7. LinkedIn
8. Oracle
9. Accenture
10. Cognizant
11. SBI
12. Armed Forces
13. Reliance Group
14. Genpact

## Technical Details

### Component: `src/components/LogoStrip.tsx`
- Full-width section on white background, consistent with the rest of the page.
- Heading: **"Trusted by professionals across leading organizations"** — same font styling as "What Clients Also Share" (font-semibold, text-2xl / sm:text-3xl / lg:text-[2rem], tracking-tight, leading-tight, text-foreground).
- A single row of logo images, each rendered at a consistent max-height of 40px, preserving aspect ratio.
- **Infinite horizontal marquee animation** (CSS `@keyframes` translating from `0` to `-50%`, duplicated logo set for seamless looping). Animation speed ~30–40s per cycle. Pause on hover.
- **Respects `prefers-reduced-motion`** — animation disabled when user prefers reduced motion.
- Logos displayed in **colour** (not greyscale / black-and-white).
- Subtle top/bottom fade or no vertical mask — the Google Reviews section already uses a gradient mask; the logo strip should feel clean and open.

### Logo Sourcing Strategy
- Since these are placeholder brand logos for visual effect, use reliable public CDN/logo sources:
  - Where available and stable: `https://cdn.brandfetch.io/{domain}` or `https://logo.clearbit.com/{domain}` for colour logos.
  - For government/military (Govt of India, Armed Forces): generate clean SVG-style placeholder graphics using the image generation tool, or use text-based branded blocks.
- Each logo rendered as `<img>` with `loading="lazy"` and appropriate `alt` text.

### Integration: `src/routes/success-stories.tsx`
- Insert `<LogoStrip />` immediately after `<GoogleReviews />` and before the closing `</main>` tag.
- No other page changes.

### CSS
- Add the marquee keyframe animation to `src/styles.css` under the existing animation block (or inside the component if scoped). Name it `logo-marquee`.
- Ensure the animation is clean and does not conflict with existing scroll-column or other animations.

## Deliverables
1. `src/components/LogoStrip.tsx` — new component.
2. Updated `src/routes/success-stories.tsx` — insert `<LogoStrip />`.
3. Updated `src/styles.css` — add `logo-marquee` keyframe + reduced-motion rule.