# Pricing Sources

Last verified: **2026-12-18**. All rates are USD per one million tokens. The typed source of truth is `src/lib/models/pricing.ts`.

| Provider | Official source | Models represented | Important assumption |
| --- | --- | --- | --- |
| OpenAI | https://developers.openai.com/api/docs/pricing | GPT-6.3 Astra, GPT-6.2 Sol, GPT-6 Luna | Standard API rates; Batch API is represented as a 50% discount. |
| Anthropic | https://claude.com/pricing | Claude Fable 5.2, Sonnet 5.5, Haiku 5.5 | Cached input uses cache-read pricing. Cache-write charges are not yet modeled. |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing | Gemini 4 Carbon, Neon, Hydrogen | Standard paid-tier rates; Batch API is represented as a 50% discount. |
| Mistral | https://docs.mistral.ai/inference/pricing | Mistral Large 4, Small 4, Ministral 3 3B | Serverless rates; Batch API is represented as a 50% discount. |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ | DeepSeek V4 Pro, DeepSeek Flash | Conservative peak-time rates. The official page currently lists only two general endpoints, so no third model was invented. |
| Together AI | https://www.together.ai/pricing | Muse Spark Open, Qwen 3.8 Flash, MiniMax M3.1 Flash | Serverless pricing. No batch discount is assumed without a verified public rate. |

## Update policy

Pricing can change without notice. Before a production release, re-check every official URL, update `verifiedAt`, run the tests, and record the change in `BUILD_LOG.md`. Unsupported discounts default to zero; missing cache rates default to the normal input rate. These conservative defaults prevent TokenTrim from overstating savings.

## OpenAI

- GPT-6.3 Astra — input $8 / output $40 per 1M tokens. Cache read $0.4. Batch discount 50% assumed. https://developers.openai.com/api/docs/pricing — checked 2026-12-18
- GPT-6.2 Sol — input $2 / output $10 per 1M tokens. Cache read $0.1. Batch discount 50% assumed. https://developers.openai.com/api/docs/pricing — checked 2026-12-18
- GPT-6 Luna — input $0.1 / output $0.5 per 1M tokens. Cache read $0.01. Batch discount 50% assumed. https://developers.openai.com/api/docs/pricing — checked 2026-12-18

## Anthropic

- Claude Fable 5.2 — input $8 / output $40 per 1M tokens. Cache read $0.2. Batch discount 0% assumed. https://claude.com/pricing — checked 2026-12-18
- Claude Sonnet 5.5 — input $2 / output $10 per 1M tokens. Cache read $0.1. Batch discount 0% assumed. https://claude.com/pricing — checked 2026-12-18
- Claude Haiku 5.5 — input $0.1 / output $0.5 per 1M tokens. Cache read $0.01. Batch discount 0% assumed. https://claude.com/pricing — checked 2026-12-18

## Google Gemini

- Gemini 4 Carbon — input $4 / output $20 per 1M tokens. Cache read $0.2. Batch discount 50% assumed. https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- Gemini 4 Neon — input $3 / output $15 per 1M tokens. Cache read $0.15. Batch discount 50% assumed. https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- Gemini 4 Hydrogen — input $1.5 / output $7.5 per 1M tokens. Cache read $0.075. Batch discount 50% assumed. https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18

## Mistral

- Mistral Large 4 — input $0.7 / output $2.1 per 1M tokens. Cache read $0.07. Batch discount 50% assumed. https://docs.mistral.ai/inference/pricing — checked 2026-12-18
- Mistral Small 4 — input $0.15 / output $0.6 per 1M tokens. Cache read $0.015. Batch discount 50% assumed. https://docs.mistral.ai/inference/pricing — checked 2026-12-18
- Ministral 3 3B — input $0.1 / output $0.1 per 1M tokens. Cache read $0.01. Batch discount 50% assumed. https://docs.mistral.ai/inference/pricing — checked 2026-12-18

## DeepSeek

- DeepSeek V4 Pro — input $1.32 / output $3.96 per 1M tokens. Cache read $0.044. Batch discount 0% assumed. https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-18
- DeepSeek Flash — input $0.3 / output $1.2 per 1M tokens. Cache read $0.006. Batch discount 0% assumed. https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-18

## Together AI

- Muse Spark Open 816B A42B — input $1.25 / output $4.25 per 1M tokens. Cache read $0.15. Batch discount 0% assumed. https://www.together.ai/pricing — checked 2026-12-18
- Qwen 3.8 Flash — input $0.15 / output $0.47 per 1M tokens. Cache read unpriced. Batch discount 0% assumed. https://www.together.ai/pricing — checked 2026-12-18
- MiniMax M3.1 Flash — input $0.15 / output $0.6 per 1M tokens. Cache read $0.015. Batch discount 0% assumed. https://www.together.ai/pricing — checked 2026-12-18
