## Goal
Replace the current world-map globe background behind the Financial Goals diagram with a soft, abstract dotted hemisphere that matches the reference.

## Steps
1. **Generate a new background image** using imagegen (premium, transparent PNG):
   - Prompt: a large soft dotted hemisphere/dome shape, halftone dot pattern, pale mint/teal dots (#A8D5BA / soft teal), low opacity, dots denser at top curve and fading toward the bottom, no continents, no world map, abstract sphere only, clean white background.
   - Dimensions ~1536x1024, transparent background.
2. **Upload via lovable-assets CLI** and write a new pointer file at `src/assets/financial-goals-dotted-hemisphere.png.asset.json`.
3. **Update `src/routes/services.tsx`**:
   - Swap the import from `financial-goals-globe.png.asset.json` to the new asset.
   - Keep current positioning (top, size, opacity) but adjust opacity slightly if needed for the airier look.
4. **Delete the old asset** (`financial-goals-globe.png.asset.json`) via delete_asset since it's no longer used.

## Notes
- Keep all card layout, heading, and section structure unchanged — visual-only swap.
- No changes to other routes or components.
