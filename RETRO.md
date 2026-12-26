# Retro — Meterline LLM Cost Optimizer

## What I built this week
This week I researched official LLM pricing across 6+ providers, defined model quality tiers, planned the architecture, and wrote the GTM, unit economics, landing copy, metrics and prompts documents. The app itself is not deployed yet. That is the biggest gap in this submission, and I am stating it honestly instead of hiding it.

## What went well
- Pricing came from official provider pages only, with source links and dates, so every number can be checked (PRICING_SOURCES.md).
- I committed on 5 different days, 22-26 December, even during assessment week.

## What was hard / what slipped
- Assessment week ran in parallel: Amazon assessment, AI interviews, and Deloitte test preparation. App building and deployment slipped because of it.
- Next time I would start customer conversations and deployment on Day 1, not at the end.

## Decisions I would defend in an interview
- AI only reads plain English; code does all money math (PROMPTS.md).
- Downgrades move one tier at a time, never flagship to small in one jump (MODEL_TIERS.md).
- Savings levers must not double-count.

## AI tools disclosure
I used Muse (Meta AI) as a planning and drafting assistant: breaking the brief into a day plan, gathering official pricing sources, and drafting documentation files that I reviewed and committed myself.

## Next 7 days, if this continues
1. Ship the deployed app with form, cost engine and results page.
2. Do real customer conversations, then update CUSTOMER_CONVERSATIONS.md.
3. Add tests and CI green, then update TESTS.md with real results.
