# Architecture

## System overview

```mermaid
flowchart TD
    A[Manual or plain-English intake] --> B[Validated workload schema]
    B --> C[Deterministic cost engine]
    C --> D[Optimization recommendations]
    D --> E[Public report]
    E --> F[Optional lead capture]
    F --> G[Private lead storage and email]
```

The plain-English path will call an LLM only to produce structured workload fields. The user will review every inferred value before calculation. Manual intake remains available when the LLM is unavailable or its output fails schema validation.

## Data flow

1. The visitor adds one or more workload lines manually or describes them in plain English.
2. All inputs are validated against one shared TypeScript schema.
3. The cost engine reads versioned pricing and task-specific model tiers.
4. The routing policy combines task type and quality requirements, stays within the selected provider, and retains the current model if a candidate is unavailable or more expensive.
5. The cost engine calculates the current monthly cost and applies routing, caching, batch, and commitment levers sequentially so savings are never double-counted.
6. A privacy-safe report is stored with a public slug.
7. Email and company information are collected only after the report is shown and are stored separately from the public report.

## Stack choices

- **Next.js App Router and TypeScript:** shared frontend, server routes, generated metadata, and strong types.
- **Tailwind CSS:** a small, responsive interface without a prebuilt dashboard template.
- **Supabase PostgreSQL:** planned storage for public reports, private leads, and daily LLM-cost counters.
- **Resend:** planned transactional delivery of report links.
- **Node test runner:** zero-dependency unit testing for pricing math and lever ordering. Intake validation tests will use the same runner.
- **Vercel:** planned deployment target with environment-managed secrets.

## Bounded LLM cost and latency

The LLM will be used only for plain-English extraction. The server endpoint will enforce a maximum input length, per-IP rate limits, a request timeout, and a hard daily estimated-spend cap below the assignment's $5 limit. Invalid, timed-out, or blocked requests will fall back to the manual form instead of blocking the product.

## Scaling to 10,000 reports per day

At that volume, pricing and model-tier data would be cached and versioned separately from reports. Rate limiting would move to a shared Redis-compatible store, background jobs would handle email delivery, and report creation would use idempotency keys. Database indexes would cover public slugs, report creation time, and private lead-to-report relationships. Observability would track calculation failures, LLM extraction cost, fallback rate, and email-delivery failures.
