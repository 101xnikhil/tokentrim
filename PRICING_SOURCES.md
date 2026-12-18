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
