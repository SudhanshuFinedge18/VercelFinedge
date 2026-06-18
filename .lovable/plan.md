## Goal
Add a `FAQPage` JSON-LD schema to the Why FinEdge page, reusing the existing FAQ data so the structured data stays in sync with the visible FAQ section.

## Current State
- `src/routes/why-finedge.tsx` already contains `WebPage` and `BreadcrumbList` schemas in `head().scripts`.
- The page has a `FAQS` array (4 Q&A items) rendered by an Accordion component — the same content as the requested FAQPage schema.
- No `FAQPage` schema exists yet.

## Plan
1. **Move `FAQS` array** from its current position (below route definition) to above `export const Route` so `head()` can reference it.
2. **Add FAQPage schema** as a third entry in `head().scripts`, building `mainEntity` by mapping over `FAQS` to generate `Question` / `Answer` objects.
3. **Preserve existing schemas** — WebPage and BreadcrumbList remain unchanged.
4. **Verify build** compiles cleanly.

## Technical Details
- The FAQPage `@id` will be `https://www.finedge.in/why-finedge#faqpage`.
- It will reference the same page URL and use the existing `FAQS` content, so there is zero duplication between the structured data and the DOM content.
- No other files are touched.