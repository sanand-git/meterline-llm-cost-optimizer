# Architecture — Meterline LLM Cost Optimizer

## Stack

- **Next.js + TypeScript + Tailwind CSS** — one project for the pages and the
  API routes, so the LLM API key stays on the server and never reaches the
  browser.
- **Groq API** — only for the plain-English intake step (see below). I used
  Groq before in my RTIH chatbot project, so I know its API.
- **Supabase** — stores lead-capture emails and saved reports in a real
  database.
- **Vercel** — deployment, so the live URL and the GitHub repo stay in sync.
- **Vitest** — tests for the cost engine and for LLM-output validation.

## How it works

1. **Workload form** — the user adds one or more lines: provider, model,
   monthly requests, average input tokens and average output tokens. Models
   cover 6+ providers (OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek,
   and Llama via Groq), each with flagship, mid and smallest tiers. Form data
   is kept in local storage, so it survives a page reload.
2. **Plain-English intake** — the user can also describe the workload in
   words. An LLM turns that text into structured JSON. The JSON is validated
   in code against a schema before use; if validation fails, the app falls
   back to the manual form. The user always reviews and can edit the parsed
   lines before any cost is calculated. The LLM is used only here — never
   for the cost maths. Prompts are in `PROMPTS.md`.
3. **Cost engine** — plain deterministic code, no AI. It calculates the
   current monthly spend, then applies savings levers in a fixed order so
   nothing is double-counted:
   1. downgrade to a cheaper model in the same quality tier
      (tiers are backed in `MODEL_TIERS.md`),
   2. prompt caching on the remaining input tokens,
   3. batch processing on the share of requests that can wait,
   4. routing — sending the simple share of requests to a small model,
   5. Meterline's flat 20% discount on what is left.
   Every price is traced to the provider's official pricing page in
   `PRICING_SOURCES.md`.
4. **Results page** — headline current vs. optimised monthly and annual
   cost, a per-line breakdown, a top-3 comparison, and a chart of savings
   by lever. If savings are under $50/month the page says honestly that the
   workload is already efficient.
5. **Lead capture** — after seeing results, the user can enter an email to
   get the report. Emails are stored in Supabase and the report is sent by
   transactional email.
6. **Shareable report** — each report gets a public URL with the email and
   company stripped out, plus a generated Open Graph image for link previews.

## Safety

- Per-IP rate limiting on the intake endpoint.
- Maximum input length for the plain-English text.
- A hard daily cap on LLM spend, so visitors cannot run up more than $5/day
  on my API key.
- No secrets in the repo or the client; keys live in environment variables.
- Shareable URLs never contain the user's email or company name.
