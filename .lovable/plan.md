## Plan

### 1. Remove empty H3 from `business-model-matters.tsx`
- Delete the empty `<h3>{"\n"}</h3>` element (lines 194–198) inside the center panel, along with its surrounding `<div className="text-center">` wrapper so no blank heading tag remains in the rendered HTML.

### 2. Restructure heading hierarchy in `bionic-stack-cards.tsx`

For each of the three Bionic Stack cards:

- **Promote pillar label to H3:** Add a visible `<h3>` containing the pillar name ("Human Expertise", "Technology Stack", "AI Intelligence") between the index badge and the card title. Style it as a proper section sub-heading.
- **Demote card title from H3:** Change the existing `<h3>` that renders `card.title` to a `<p>` element, preserving all current Tailwind classes so it stays visually prominent but is no longer a semantic heading.
- **Fix card 03 pillar label:** Update the data value from `"ENTERPRISE LEVEL AI\u00A0"` to `"AI Intelligence"` so it matches the intended pillar name.

### Files to edit
- `src/components/business-model-matters.tsx`
- `src/components/bionic-stack-cards.tsx`