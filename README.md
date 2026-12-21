# TokenTrim

TokenTrim is an LLM cost optimizer for founders and engineers who need to understand where their production AI budget is going. It turns workload details into a transparent comparison of model choice, prompt caching, batch processing, routing, and committed-capacity savings.

## Try the calculator

Choose **Replace with example**, then **Calculate savings**. Toggle the frontier constraint and compare the model-switch bar. Open the shared report in a second browser. Public links expose volumes and models. They omit names and leads and recompute estimates using the installed catalogue.

## Deployment

[Import this repository on Vercel](https://vercel.com/new/import?s=https%3A%2F%2Fgithub.com%2F101xnikhil%2Ftokentrim) using Node 24. The manual audit, link and social preview work without credentials. Set SITE_URL to the public HTTPS origin for metadata and email. Test in a private browser before submitting.

For integrations run [supabase.sql](./supabase.sql) in a dedicated Supabase project. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY on the server. Add OPENAI_API_KEY for intake, RESEND_API_KEY and EMAIL_FROM (verified sender) for mail. Use .env.local locally and project settings in production. Redeploy after changes. Never prefix these keys with NEXT_PUBLIC_. Without shared counters, remote operations fail closed.

## Quick start

Requirements: Node.js 24 and npm.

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

See Deployment for optional services.

## Decisions

1. **Next.js App Router instead of a client-only SPA:** it supports server-side API routes, dynamic report metadata, and Open Graph images in one deployable project.
2. **A small custom interface instead of a dashboard template:** the audit should feel like a focused financial product and remain easy to understand and maintain.
3. **A separate client component for workload intake:** only the interactive form ships browser JavaScript; the surrounding landing page remains a server component.
4. **LocalStorage before accounts or backend drafts:** visitors receive value without creating an account, while unfinished inputs survive a page refresh.
5. **Deterministic calculations instead of LLM-generated math:** pricing and savings need to be reproducible, testable, and traceable to official sources. AI will only structure plain-English intake.

## Verification

Live URL, screenshots and video still need to be supplied by the applicant.

## Documentation

- [Architecture](./ARCHITECTURE.md)
- [Build log](./BUILD_LOG.md)
- [Pricing sources](./PRICING_SOURCES.md)
- [Model-tier policy](./MODEL_TIERS.md)
- [Test coverage](./TESTS.md)

## License

Built for the Meterline LLM Cost Optimizer take-home assignment. Meterline is a fictional company created for the assignment.
