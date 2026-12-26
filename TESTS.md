# Tests — Meterline LLM Cost Optimizer

## Honest status
Tests are planned, not yet written. No test is claimed as passing today.

## Cost engine tests (planned)
1. Current cost = input tokens x input price + output tokens x output price, for one line.
2. Multiple lines add up correctly.
3. Downgrade moves one tier only (flagship to mid, mid to small).
4. Caching applies only to the cached share of input tokens.
5. Batch, caching and routing do not double-count the same tokens.
6. Meterline 20% discount applies once, at the end.
7. Tiny-savings case returns the honest "savings are small" result.
8. Worked example: $80.00/month becomes about $16.71/month.

## AI intake validation tests (planned)
1. Valid JSON matching the schema is accepted.
2. Invalid JSON or an unknown model name is rejected and the manual form fallback is shown.

## How to run
To be added when the app code and test runner exist.
