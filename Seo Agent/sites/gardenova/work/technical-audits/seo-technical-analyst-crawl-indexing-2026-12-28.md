<!--
agent: seo-technical-analyst
site: gardenova
date: 2026-12-28
inputs: [sites/gardenova/page-inventory.md, sites/gardenova/seo-implementation-map.md]
data_sources: [repository-source, git, github-pr-list]
status: complete
-->

# Technical source audit

Scope: tracked React routes and crawler files at base `main`, commit `f0e9805`.
The discovery fingerprint matches source. No open `[SEO Technical]` PR was returned.
External research and SEO connectors are unavailable; no live status, indexing,
performance, traffic, or ranking measurements are claimed. Production origin,
audience, strategy, and claim permissions remain pending owner confirmation.

| Severity | Evidence | Impact and action |
|---|---|---|
| High | `public/robots.txt` advertises `/sitemap.xml`, but the file is absent | Add a static XML sitemap of source-confirmed public canonical routes. Exclude private routes, redirects, unknown paths, and unverified API article URLs. |
| High | `index.html` emits `index, follow` globally; `src/App.jsx` has no private-route indexing metadata | Remove the shell directive and emit route-aware robots metadata. Permit crawling of `/login` so its noindex is readable. Do not change authentication. |
| Medium | `src/pages/NotFound.jsx` has no indexing metadata and is reused for missing articles | Emit noindex and an error-specific title. A real HTTP 404 requires hosting changes and remains deferred. |
| Medium | `public/llms.txt` links to undeclared `/plant-identifier` and uses `/blog/` | Point plant identification to the existing home page and use the canonical `/blog` spelling. |
| Medium | React content and metadata require JavaScript; legacy redirect uses `Navigate` | Defer server rendering and HTTP redirect/status work until hosting is known. No architecture change is approved. |
| Low | Section H1s in `FaqSection`, `Pricing`, `AboutUs`, `Contact`, and `AiGardenVision` | Defer a coordinated heading/CSS pass; the current run targets crawler discovery and indexing directives. |

No critical source-confirmed finding was identified. This is not a live-site audit.
