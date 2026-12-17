# Build Log

## Day 1 — 2026-12-17
**Hours worked:** 2
**Shipped today:** Created the public GitHub repository, initialized a Next.js and TypeScript application, replaced the starter screen with the TokenTrim landing page, and built a multi-workload manual intake form. The form supports every required workload field, adding and removing lines, native validation, and browser-local draft persistence.
**Learned:** Interactive browser features such as LocalStorage should be isolated in a client component. I also learned that React's external-store API avoids hydration and effect-related problems when synchronizing data with browser storage.
**Stuck on:** The first dependency installation failed because an npm `allow-scripts` configuration was forwarded into the project installation. A second install spent too long resolving peer dependencies. I fixed this by running a direct project install with the inherited setting removed and legacy peer resolution enabled. The production build also initially depended on downloading a Google font, so I replaced it with a reliable system-font stack.
**Tomorrow:** Research and record current official model pricing, define the typed model catalogue, implement the deterministic base cost engine, and add its first automated tests.
