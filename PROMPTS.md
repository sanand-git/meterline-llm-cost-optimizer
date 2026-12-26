# Prompts — Meterline LLM Cost Optimizer

AI is used in ONE place only: turning plain English into structured data.
All money math is normal code. No LLM ever calculates a price.

## Intake prompt (design)
System instruction, in short:
"You extract LLM usage from the user's text. Return ONLY JSON matching
this schema: a list of lines, each with provider, model, input tokens per
month, output tokens per month, and cached share if stated. If a value
is not stated, use null. Never invent a model name or a number."

## Safety rules around the prompt
1. The JSON is validated in code against a schema before any use.
2. Unknown model names are rejected, not guessed.
3. The user sees the extracted lines and can edit them before the
   calculation runs.
4. If the AI call fails or the JSON is invalid, the manual form is the
   fallback. The tool still works with no AI at all.
5. Rate limits and a $5/day AI spend cap protect the API key.

## Why this split
An LLM is good at reading messy human text and bad at exact arithmetic.
So the LLM reads, and code calculates. Every price in the result comes
from PRICING_SOURCES.md, with an official source link.
