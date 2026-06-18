In `src/components/global-reach.tsx`, update the three inline stat blocks under the "Trusted By Investors Across India And Around The World" H2 so that each metric value + context is a semantic `<h3>` and its supporting label is a `<p>`.

**Changes:**
- Stat value wrappers (`21,000+`, `1,800+`, `90+`) change from `<div>` to `<h3>`; update text to `22,000+ Investors`, `1,800+ Cities`, and `90+ Countries`.
- Supporting label wrappers (`Clients`, `Cities`, `Countries`) change from `<div>` to `<p>`.
- All existing Tailwind classes, animations, hover effects, and layout remain exactly the same.
- The section H2 is untouched.
- No extra headings are introduced.