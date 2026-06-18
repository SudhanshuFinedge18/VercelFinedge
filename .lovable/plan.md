Remove the dead Google Fonts CSS import from `src/routes/why-finedge.tsx`.

- Delete the `@import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@1,500;1,600&display=swap');` line inside the `<style>` block in the `TestimonialsSection` component (line 250).
- There is no other reference to `Lora` in the codebase, so removing the import has no visual side effects.
- The page will continue using the site's existing Geist Variable font stack loaded via `@fontsource-variable/geist` in `__root.tsx`.