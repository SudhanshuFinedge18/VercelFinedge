## Goal
Compress vertical padding, margins, and gaps on `/signup` so the entire page fits within a single desktop/laptop viewport (no scroll) while keeping all existing elements, layout structure, typography, form fields, and visual styling unchanged.

## Where to cut
The current signup card and footer together exceed a typical 1080p viewport height. We will reduce only spacing values — no element removal, resizing, or repositioning.

### signup.tsx adjustments
- **Outer card padding**: `lg:p-14` → `lg:p-6`, `sm:p-10` → `sm:p-6`
- **Grid gap**: `lg:gap-12` → `lg:gap-6`
- **Left column internal gap**: `gap-8` → `gap-4`
- **Testimonial card padding**: `sm:p-8` → `sm:p-5`
- **Form card padding**: `sm:p-8` → `sm:p-5`
- **Testimonial slider height**: `h-[260px] sm:h-[220px]` → `h-[180px] sm:h-[160px]`
- **Decorative orb height**: `h-48 sm:h-56` → `h-32 sm:h-40`
- **"Already have an account?" block**: remove `pt-2`, tighten `space-y-2`
- **Quote icon margin**: `mt-3` → `mt-1`
- **Progress bar margin**: `mt-4` → `mt-2`

### site-footer.tsx adjustments (if still needed after above)
- **Footer vertical padding**: `py-16 lg:py-20` → `py-10 lg:py-12`
- **Brand/socials bottom margin**: `mb-12` → `mb-6`
- **Column vertical gap**: `gap-y-10` → `gap-y-6`
- **Explore section top margin**: `mt-12` → `mt-6`
- **Compliance top margin**: `mt-14` → `mt-8`
- **Compliance top border padding**: `pt-8` → `pt-5`

## Verification
- Run `bun run build` to confirm no syntax errors.
- Use a Playwright script to capture a 1920×1080 viewport screenshot of `/signup` and confirm no vertical scrollbar is present.

## Out of scope
- No changes to fonts, colors, border radius, shadows, form field labels, button copy, images, or layout structure.
- No removal of the footer or any section.
- No repositioning of the gradient backdrop or decorative orb.