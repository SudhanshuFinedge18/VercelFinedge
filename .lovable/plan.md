## Fix the Trusted By logo strip on the success-stories page

### Problem
- Logos look too small (currently capped at 40px height)
- Some logos appear cut off or clipped in the marquee

### Likely causes
1. `h-10` (40px) and `max-w-[160px]` are too restrictive for brand wordmarks
2. The CSS mask gradient (`transparent 8% → black 92% → transparent`) creates a hard fade zone that clips wide logos as they scroll near the edges
3. Some uploaded SVGs may have viewBox/padding issues that cause the rendered mark to sit off-center or be cropped at small sizes

### Plan

1. **Increase logo display size**
   - Change `h-10` → `h-14` (56px) 
   - Change `max-w-[160px]` → `max-w-[220px]`
   - Increase gap from `gap-14 lg:gap-20` → `gap-16 lg:gap-24`

2. **Soften the edge mask**
   - Reduce the transparent fade zone from `8%/92%` to `4%/96%`
   - Add `-webkit-mask-image` fallback (currently missing)
   - Add horizontal padding inside the track so logos begin/end away from the mask zone

3. **Audit SVG assets**
   - Download each uploaded SVG and inspect `viewBox` / `width` / `height`
   - For any SVG with excessive transparent padding or incorrect aspect ratio, either:
     - request a corrected version from the user, or
     - apply a per-logo wrapper with `overflow: visible` and custom sizing

4. **Verify responsive behaviour**
   - Confirm the marquee track is wide enough on mobile (≥664px) so the duplicated loop always overflows the viewport
   - Test with `prefers-reduced-motion` off and on

### Files to edit
- `src/components/LogoStrip.tsx`
- `src/styles.css`

### Open question before implementing
Can you send a screenshot of what the current strip looks like in your preview? That will confirm whether the clipping is the mask gradient or an issue with specific SVG files, so we don't need to audit all 10 assets blindly.