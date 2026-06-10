## Task
Move the `RecognitionsMarquee` (media mentions strip) to appear after `IndustryLeadersSection` ("industry takes part") on the homepage.

## Current Order
1. `RecognitionsMarquee`
2. `GoogleReviewsSection`
3. `IndustryLeadersSection`
4. `TrustCredentialsSection`

## New Order
1. `GoogleReviewsSection`
2. `IndustryLeadersSection`
3. `RecognitionsMarquee`
4. `TrustCredentialsSection`

## Change
In `src/routes/index.tsx`, move the `<RecognitionsMarquee />` JSX element from line 133 to between `IndustryLeadersSection` and `TrustCredentialsSection`.