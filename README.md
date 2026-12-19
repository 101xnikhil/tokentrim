# TokenTrim

TokenTrim is an LLM cost optimizer for founders and engineers who need to understand where their production AI budget is going. It turns workload details into a transparent comparison of model choice, prompt caching, batch processing, routing, and committed-capacity savings.

## Current progress

- Responsive product landing page
- Multi-workload manual intake
- Browser-local draft persistence
- Native field validation
- Providers, task types, quality requirements, repeated-prefix share, and batch-eligible share
- Verified pricing catalogue covering six providers
- Deterministic caching, batch, and commitment-savings calculations
- Instant multi-workload cost estimate
- Conservative same-provider model-routing recommendations
- Per-lever savings breakdown and routing explanation
- Eleven automated engine and validation tests

AI-assisted intake, shareable reports, lead capture, and email delivery are still in progress.

## Screenshots and demo

Screenshots and the short demo video will be added after the complete workflow is available.

## Quick start

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/101xnikhil/tokentrim.git
cd tokentrim
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Run the project checks:

```bash
npm run lint
npm test
npm run build
```

No environment variables are required for the current Day-2 build. Required API and database variables will be documented as their integrations are added.

## Decisions

1. **Next.js App Router instead of a client-only SPA:** it supports server-side API routes, dynamic report metadata, and Open Graph images in one deployable project.
2. **A small custom interface instead of a dashboard template:** the audit should feel like a focused financial product and remain easy to understand and maintain.
3. **A separate client component for workload intake:** only the interactive form ships browser JavaScript; the surrounding landing page remains a server component.
4. **LocalStorage before accounts or backend drafts:** visitors receive value without creating an account, while unfinished inputs survive a page refresh.
5. **Deterministic calculations instead of LLM-generated math:** pricing and savings need to be reproducible, testable, and traceable to official sources. AI will only structure plain-English intake.

## Deployment

The public deployment URL will be added after the MVP workflow is connected.

## Documentation

- [Architecture](./ARCHITECTURE.md)
- [Build log](./BUILD_LOG.md)
- [Pricing sources](./PRICING_SOURCES.md)
- [Model-tier policy](./MODEL_TIERS.md)
- [Test coverage](./TESTS.md)

## License

Built for the Meterline LLM Cost Optimizer take-home assignment. Meterline is a fictional company created for the assignment.
