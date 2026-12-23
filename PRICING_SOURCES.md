# Pricing Sources

Prices are USD per 1M tokens, checked 21 Dec 2026 on each provider's official pricing page. Put these into `PRICING_SOURCES.md` and your pricing data file tomorrow. Re-open each link before you commit and confirm the number still matches — prices change, and Credex checks the source link, not just the number.

### OpenAI — source: https://developers.openai.com/api/docs/pricing
Standard short-context prices. Note: gpt-5 / gpt-5-mini / gpt-5-nano shut down 11 Dec 2026, so use the GPT-6 family below.

| Tier | Model | Input | Cached input | Output |
|---|---|---:|---:|---:|
| Flagship | GPT-6.3 Astra | $8.00 | $0.40 | $40.00 |
| Mid | GPT-6.1 Terra | $1.00 | $0.05 | $5.00 |
| Small | GPT-6 Luna | $0.10 | $0.01 | $0.50 |

Also useful: GPT-6.2 Sol $2.00 / $0.10 / $10.00. Batch API: 50% off standard prices (confirm on the pricing page tomorrow).

### Anthropic — source: Claude pricing page / API pricing docs (official list prices PDF: https://assets.claude.com/a04aca860a54b7323e33f449706e9b43680e1346.pdf)

| Tier | Model | Input | Cache read | Output | Batch in/out |
|---|---|---:|---:|---:|---:|
| Flagship | Claude Fable 5.2 | $8.00 | $0.20 | $40.00 | $4 / $20 |
| Mid | Claude Sonnet 5.5 | $2.00 | $0.10 | $10.00 | $1 / $5 |
| Small | Claude Haiku 5.5 (prompts up to 100K tokens) | $0.10 | $0.01 | $0.50 | $0.05 / $0.25 |

Also: Claude Opus 5.5 $4.00 / $0.20 / $20.00. Haiku 5.5 over 100K prompt tokens: $0.50 / $0.05 / $2.50. Cache writes cost extra (5-min write = 1.25× input) — mention this in your engine notes; the simple model can use cache-read price for hits.

### Google Gemini — source: Gemini API pricing page (ai.google.dev, Gemini API docs pricing)

| Tier | Model | Input | Cache read | Output | Batch in/out |
|---|---|---:|---:|---:|---:|
| Flagship | Gemini 4 Carbon | $4.00 | $0.20 | $20.00 | $2.00 / $10.00 |
| Mid | Gemini 4 Hydrogen | $1.50 | $0.075 | $7.50 | $0.75 / $3.75 |
| Small | Gemini 3.5 Flash-Lite | $0.30 | $0.03 | $2.50 | $0.15 / $1.25 |

Also: Gemini 4 Neon $3.00 / $0.15 / $15.00. Warning for your file: Gemini 3.8 Flash ($0.75 / $3.75) doubles on 1 Jan 2027 — date-stamp every price.

### Mistral AI — source: https://docs.mistral.ai/inference/pricing

| Tier | Model | Input | Cached input | Output |
|---|---|---:|---:|---:|
| Flagship | Mistral Large 4 | $0.70 | $0.07 | $2.10 |
| Mid | Mistral Small 4 | $0.15 | 10% of input (general rule) | $0.60 |
| Small | Ministral 3 (3B) | $0.10 | 10% of input (general rule) | $0.10 |

Batch: 50% discount (https://docs.mistral.ai/inference/batch-processing). Caching rule: cached tokens billed at 10% of standard input price unless the pricing page lists a different cached price (https://docs.mistral.ai/inference/conversations/advanced/prompt-caching).

### DeepSeek — source: https://api-docs.deepseek.com/quick_start/pricing/
DeepSeek lists only two models, with peak/off-peak prices. Keep both rows — one price would be wrong half the day. Peak: 01:00–04:00 and 06:00–10:00 UTC, Mon–Fri. Off-peak is half price. No batch discount is stated — do not invent one.

| Tier | Model | Input (cache miss) | Input (cache hit) | Output |
|---|---|---:|---:|---:|
| Flagship, peak | deepseek-v4-pro | $1.32 | $0.044 | $3.96 |
| Flagship, off-peak | deepseek-v4-pro | $0.66 | $0.022 | $1.98 |
| Small, peak | deepseek-flash | $0.30 | $0.006 | $1.20 |
| Small, off-peak | deepseek-flash | $0.15 | $0.003 | $0.60 |

### Groq (open-weight host) — sources: per-model pages on console.groq.com/docs

| Tier | Model | Input | Cached input | Output | Source |
|---|---|---:|---:|---:|---|
| Flagship priced | Qwen 3.8 27B | $0.80 | — | $4.00 | https://console.groq.com/docs/model/qwen/qwen3.8-27b |
| Mid | OpenAI GPT-OSS 120B | $0.33 | $0.17 | $0.71 | https://console.groq.com/docs/model/openai/gpt-oss-120b |
| Small | OpenAI GPT-OSS 20B | $0.17 | $0.09 | $0.36 | https://console.groq.com/docs/model/openai/gpt-oss-20b |

Batch: 50% off, and it does not stack with caching discounts (https://console.groq.com/docs/batch). Caching: 50% off cached input on the GPT-OSS models (https://console.groq.com/docs/prompt-caching). Warning: Groq's Llama 3.1 8B / 3.3 70B pages show no price in docs now (enterprise/contact-sales in current listings) — do not use the old $0.05/$0.08 and $0.59/$0.79 Llama prices as official without checking Groq's live models page tomorrow. The GPT-OSS rows above are the safe open-weight rows.
