## Plan: SEO-Safe Tab Navigation for Success Stories

### Overview
Restructure the "Explore Client Journeys by Goals" section so that the tab interface is purely visual and does not hide content from search engine crawlers. All story cards and their text will be present in the rendered HTML at all times.

### Changes

#### 1. Replace Radix Tabs with Anchor-Based Navigation
- Remove the `<Tabs>`, `<TabsList>`, `<TabsTrigger>`, and `<TabsContent>` primitives.
- Render all four story sections (`children`, `retirement`, `wealth`, `clarity`) as visible `<section>` elements stacked vertically on the page.
- Retain the pill-shaped tab buttons at the top. When clicked, they smooth-scroll to the corresponding section using `element.scrollIntoView()` or anchor hash navigation.
- Add `id` attributes to each section (e.g., `id="children-future"`) so the buttons have valid href targets.

#### 2. Keep All Content in the DOM
- Every story card, name, profession, title, and description will be rendered in the initial HTML without conditional display logic.
- No lazy loading of tab panels. No `display: none` or `hidden` attributes that could signal to crawlers that content is suppressed.

#### 3. Visual Polish
- Keep the current pill-button styling for the navigation bar.
- Optionally add a subtle sticky behavior to the tab bar so it remains accessible while scrolling through long sections.
- Preserve the existing card layout, overlay text, and circled arrow buttons exactly as they are.

### Outcome
Googlebot (and other crawlers) will see the complete page content without executing JavaScript to reveal hidden panels. Users will still experience a clean, tab-like navigation that jumps between goal categories.

### Files to Modify
- `src/routes/success-stories.tsx`
- `src/components/ui/tabs.tsx` (remove imports, no longer needed on this page)