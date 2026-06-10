## Change

Replace the existing compliance block at the bottom of `src/components/site-footer.tsx` (lines 260–269) with the exact disclaimer from the attached image, centered, as the very last content in the footer.

## New text

Paragraph 1 (centered, small muted):
> Mutual Fund investments are subject to market risks, read all scheme-related documents carefully. Past performance is not an indicator of future returns. FinEdge is an AMFI-registered Mutual Fund & SIF distributor with ARN - 83676 (valid upto 21-10-29 & SIF validity upto 25-08-28) and has held AMFI registration since October 2011. FinEdge & Dreams into Action (DiA) are registered trademarks under Financial Edge Fintech Private Ltd.

Paragraph 2 (centered, small muted):
> All rights are reserved with FinEdge. Copyright © 2023

## Styling

- Keep the existing top border + spacing (`mt-14 border-t pt-8`).
- Use `text-center text-xs leading-relaxed text-muted-foreground` with `space-y-3`.
- No bold highlight — match the plain muted look in the screenshot.
- No other footer sections are touched.
