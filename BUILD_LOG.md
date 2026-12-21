# Build Log

## Day 1 — 2026-12-17
**Hours worked:** 2
**Shipped today:** Created the public GitHub repository, initialized a Next.js and TypeScript application, replaced the starter screen with the TokenTrim landing page, and built a multi-workload manual intake form. The form supports every required workload field, adding and removing lines, native validation, and browser-local draft persistence.
**Learned:** Interactive browser features such as LocalStorage should be isolated in a client component. I also learned that React's external-store API avoids hydration and effect-related problems when synchronizing data with browser storage.
**Stuck on:** The first dependency installation failed because an npm `allow-scripts` configuration was forwarded into the project installation. A second install spent too long resolving peer dependencies. I fixed this by running a direct project install with the inherited setting removed and legacy peer resolution enabled. The production build also initially depended on downloading a Google font, so I replaced it with a reliable system-font stack.
**Tomorrow:** Research and record current official model pricing, define the typed model catalogue, implement the deterministic base cost engine, and add its first automated tests.

## Day 2 — 2026-12-18
**Hours worked:** Unverified (previous estimate removed)
**Shipped today:** Researched official pricing for OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Together AI; recorded the sources and assumptions; created a typed 17-model catalogue; and connected those models to the workload form. Built the deterministic monthly cost engine for prompt caching, batch eligibility, and Meterline's 20% commitment saving. Added an on-page multi-workload estimate and seven automated tests, including an explicit no-double-counting case.
**Learned:** Savings levers must run on the remaining bill in a defined order. Applying batch savings to the post-cache amount and commitment savings last makes the result transparent and prevents overlapping discounts from being counted twice. Unsupported cache or batch rates should default conservatively instead of inventing savings.
**Stuck on:** Node's built-in TypeScript test runner requires explicit `.ts` import extensions, while TypeScript rejects those imports unless `allowImportingTsExtensions` is enabled. I enabled that compiler option and marked the package as an ES module; tests, lint, and the production build then passed.
**Tomorrow:** Add benchmark-backed task/model routing, show a detailed recommendation breakdown, and create the validated schema that will also protect the later AI-assisted intake endpoint.

## Day 3 — 2026-12-19
**Hours worked:** Unverified (previous estimate removed)
**Shipped today:** Added a shared workload parser that validates manual input and future LLM-structured output before calculation. Implemented conservative same-provider routing based on task type and quality requirements, with safeguards that keep frontier workloads unchanged and reject candidates that do not save money. Expanded the result card with separate model-routing, prompt-caching, batch-processing, and commitment savings plus a plain-English recommendation for each workload. Increased automated coverage from seven to eleven tests.
**Learned:** Provider benchmark tables can inform a routing policy, but they cannot guarantee performance on a user's private workload. A trustworthy optimizer should clearly separate evidence, heuristics, and guarantees, and should require a representative evaluation set before switching production traffic.
**Stuck on:** A single tier cannot safely represent every task. I resolved this by combining task type with the user's quality requirement, staying inside the current provider, refusing cost-increasing routes, and retaining the current model when a verified tier is unavailable.
**Tomorrow:** Add the optional plain-English intake endpoint with strict structured-output validation, request limits, a timeout, a daily cost cap, and a manual fallback.

## Day 4 — 2026-12-20
**Hours worked:** 0
**Shipped today:** No changes. Missed the scheduled work session.
**Learned:** No development activity recorded.
**Stuck on:** No technical blocker recorded.
**Tomorrow:** Combine intake, sharing and release work.

## Day 5 — 2026-12-21
**Hours worked:** Not tracked
**Shipped today:** Combined the delayed Day 4 work with Day 5. Added AI draft review, protected lead and email endpoints, SQL migration, split routing, comparison charts, public report URLs, generated preview images and CI.
**Learned:** A full switch and split routing are competing scenarios. Comparing the final discounted totals avoids adding both savings.
**Stuck on:** No connected deployment account or service keys. Local tests covered disabled integrations and working public report rendering.
**Tomorrow:** Verify configured integrations if access becomes available. No earlier or future commits have been backdated.
