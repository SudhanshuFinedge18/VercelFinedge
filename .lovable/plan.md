## Fix logo backgrounds and clipping

Re-process all 10 logo images to remove the black background and ensure no edge clipping, then re-upload as transparent PNGs.

### Steps

1. **Extract & clean each logo** (`/tmp/clean_logos.py`):
   - Download each current PNG from its CDN URL (from the existing `.asset.json` pointers).
   - Use PIL to:
     - Convert to RGBA.
     - Detect near-black pixels (R,G,B all < ~40) and make them transparent.
     - Auto-crop to the non-transparent bounding box (removes any padding that was causing the "cut from the side" feel and guarantees the full wordmark is preserved).
     - Add a small uniform transparent padding (~8px) so logos breathe inside the strip.
   - Save cleaned PNGs to `/tmp/logos_clean/`.

2. **Re-upload via `lovable-assets create`** for all 10 logos, overwriting the existing `.asset.json` pointers in `src/assets/logos/`:
   - Accenture, Amazon, Armed_Forces, Cognizant, Gencpact, Google, Govt_of_India, HDFC_Bank, Infosys, LinkedIn.

3. **No code changes needed** in `src/components/LogoStrip.tsx` — imports stay the same since we overwrite the same `.png.asset.json` files. The existing `h-14 lg:h-16 w-auto object-contain shrink-0` classes already handle natural-width scaling, so the auto-cropped transparent PNGs will render correctly inside the white section with no black box and no clipping.

### Outcome
- Black backgrounds gone (transparent PNGs over the white section).
- Full wordmarks visible end-to-end (auto-crop guarantees nothing is cut).
- No component/CSS changes; only the underlying image assets are replaced.
