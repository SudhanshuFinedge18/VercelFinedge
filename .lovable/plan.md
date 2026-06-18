## Update Alt Text Across Why FinEdge Page

Add the provided alt text values to images and icons across the Why FinEdge page. No visual or layout changes.

### Files & changes

1. **`src/routes/why-finedge.tsx`**
   - **Trade-off icons** (5 icons in hero `ol`): add alt text to each `<img>` mapped by its question label:
     - Hyper-customisation or scale? → `Personalized investment planning tailored to individual financial goals and life stages`
     - Human expertise or technology & AI? → `Human expertise supported by technology and AI for better investing decisions`
     - Collaboration or convenience? → `Collaborative investing experience connecting investors, goals, portfolios and guidance`
     - Advice-free or conflict-free? → `Conflict-free investment approach focused on investor outcomes rather than product targets`
     - Goal-led or product-led? → `Goal-based investing framework aligned with long-term financial goals and wealth creation`
   - **Testimonial thumbnails** (Yasser Khan, Ritu Sirohi): update `alt` on the `<img>` inside `TestimonialCard` with the provided per-person descriptions.

2. **`src/components/operating-system-visual.tsx`**
   - **5 P pillar icons** (People, Personalisation, Purpose, Process, Platform): update `alt` on both:
     - desktop diagram `PillarNode` icon `<img>`
     - mobile `MobilePillar` icon `<img>`
   - Alt values:
     - People → `Dedicated investment managers providing human judgement, guidance and support throughout the investing journey`
     - Personalisation → `Personalized investment planning aligned with individual goals, timelines, cash flows and priorities`
     - Purpose → `Goal-based investing approach connecting investments to long-term financial goals and life priorities`
     - Process → `Disciplined investment process supporting consistent decision-making and long-term wealth creation`
     - Platform → `Technology platform enabling collaborative investment planning, portfolio visibility and continuity`

3. **`src/components/business-model-matters.tsx`**
   - **Question card icons** (4 icons): update `alt` on each `<img>` inside the question cards mapped by title:
     - How are your interests protected? → `Conflict-free investment planning focused on investor interests, transparency and long-term outcomes`
     - Are investment decisions driven by goals or products? → `Goal-based investing approach aligned with financial goals rather than product recommendations`
     - Are your investments truly personalised or one-size-fits-all? → `Personalized investment portfolios tailored to individual goals, timelines and financial priorities`
     - Is advice transactional or process-driven? → `Disciplined investment process supporting consistent decisions and long-term wealth creation`

4. **`src/components/global-reach.tsx`**
   - **World map image**: update existing `alt` to `Investor community across India and 90+ countries supported through digital investment planning`