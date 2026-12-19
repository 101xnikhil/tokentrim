# Model Tiers and Routing Policy

The catalogue labels models as **flagship**, **mid-tier**, or **small** using each provider's product positioning. OpenAI's official model guide describes GPT-6.3 Astra for the hardest work, GPT-6.2 Sol as the intelligence/cost balance, and GPT-6 Luna for cost-sensitive high-volume work. Anthropic's official Fable 5.2 release publishes agentic coding, business workflow, scientific research, knowledge-work, and reasoning evaluations. These sources support the overall principle that model choice must balance capability, task, and cost:

- https://developers.openai.com/api/docs/models
- https://openai.com/index/introducing-gpt-6-3-astra/
- https://www.anthropic.com/claude-fable-and-mythos-5-2

## Conservative policy used in the MVP

| Quality requirement | Task | Target tier |
| --- | --- | --- |
| Must stay frontier | Any | Keep the selected model |
| Good enough | Classification, extraction, summarisation | Small |
| Good enough | Chat, code, RAG | Mid-tier |
| Good enough | Agentic or multi-step | Flagship |
| Cheapest that works | Chat, classification, summarisation, RAG | Small |
| Cheapest that works | Code, agentic or multi-step | Mid-tier |

Routing stays within the selected provider, only recommends a candidate that lowers estimated cost, and keeps the current model when the required tier is unavailable. It is deliberately a policy recommendation—not a quality guarantee. Every recommendation tells the user to validate it on a representative evaluation set before moving production traffic.

DeepSeek currently exposes two general API endpoints in its official pricing page. TokenTrim records both and intentionally leaves the mid-tier slot empty rather than inventing a model.
