# Unit Economics — Meterline LLM Cost Optimizer

## The simple idea
The tool is free for the visitor. Meterline earns when a visitor who saw a
real saving becomes a lead and later buys help applying those savings.
So the question is: what does one calculation cost us, and what is one
lead worth?

## Cost of one calculation
- The cost math itself is plain code. It costs almost nothing to run.
- The only paid step is the optional plain-English intake, where an LLM
  turns a sentence into structured data. That is one short call with a
  small model, capped by a daily AI spend limit of $5/day, so the worst
  case is known before the day starts.
- Hosting a small web app and storing leads/reports in a database are
  fixed, low monthly costs at this scale. They do not grow much per user.

So: cost per calculation is close to zero, and the daily cap stops abuse
from turning into a surprise bill.

## Value of one lead
Worked example from this repo's pricing (see PRICING_SOURCES.md):
a team spending $80.00/month can drop to about $16.71/month with a model
downgrade, caching, batch and routing. That is about $63/month, or about
$760/year, saved.

If Meterline keeps even a small share of the saving it found — for
example the 20% Meterline discount lever in the report — one converted
customer is worth far more than the near-zero cost of the free
calculation that found them.

## Break-even thinking
- 100 calculations cost almost nothing (plus at most the $5/day AI cap).
- If only 5 of those 100 visitors leave an email, and 1 of those 5
  becomes a paying customer saving $63/month, that one customer covers
  many days of tool costs.
- The risk is not cost per user. The risk is that nobody cares. That is
  why GTM.md measures activation, shares and emails per 100 calculations
  before spending money on ads.

## Honest limits
These are estimates, not measured results. The real numbers to replace
them with are: calculations per day, emails per 100 calculations, and
replies from outreach. Until those exist, this file is a model, not proof.
