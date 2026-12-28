<!--
agent: blog-seo-agent
site: gardenova
date: 2026-12-28
inputs: [sites/gardenova/site-profile.md, sites/gardenova/seo-strategy.md, sites/gardenova/tone-of-voice.md, sites/gardenova/page-inventory.md, sites/gardenova/repository-profile.md]
data_sources: [repository-source]
status: complete
-->

# Initial blog assessment

## Architecture

A blog exists: `/blog` uses `src/pages/Blog.jsx`; `/blog/:slug` uses
`src/pages/BlogDetail.jsx`. Both fetch from `VITE_API_URL` with a localhost fallback.
The index requests published posts; article bodies, slugs, authors, and dates come from
the external API. No API was called and no published article inventory is asserted.

The index already emits `CollectionPage`, `Blog`, and breadcrumb nodes. Loaded articles
already emit article social tags, canonical, description, and `BlogPosting` JSON-LD.
These controls should be preserved.

## Findings

| ID | Severity | Source evidence | Recommendation and acceptance |
|---|---|---|---|
| BL-1 | High | `BlogDetail.jsx:210-244` returns loading, not-found, and error content before rendering `PageSeo`; `NotFound.jsx` has no metadata; `index.html` defaults to `index, follow` | Define deliberate route metadata for error and missing states without leaking the previous article's head. Missing content should not retain indexable article metadata. Keep transient API errors distinct from permanent not-found responses; verify the deployed HTTP status separately |
| BL-2 | Medium | JSON-LD author falls back to Person named Gardenova; visible byline falls back to Gardenova Team (`BlogDetail.jsx:200-203`, `379`) | Make visible bylines and schema agree; use Organization for an organizational fallback and Person only for a confirmed individual. Verify publication/modification dates against an approved API sample |
| BL-3 | Medium | `BlogPreview.jsx` has local teaser titles but no post slug or article link | Do not equate teasers with published articles. With a verified published-post inventory, link only matching confirmed destinations; otherwise retain the existing link to `/blog` |
| BL-4 | Review required | The list and article content render only after a client API request | Test an approved published URL later for rendered content, title/canonical, schema, API failures, and direct navigation. Source alone cannot establish whether production crawling succeeds |

## Content decisions

1. Audit actual published articles before recommending new posts or diagnosing gaps in
   plant care, plant identification, or garden planning coverage.
2. Use the [provisional keyword map](../keyword-research/keyword-research-agent-gardenova-2026-12-28.md)
   as a candidate taxonomy, not proof that content is missing or demand exists.
3. Do not draft a new article or generate sitemap slugs from the three local teasers.

No CMS content or application source was changed. External data limits are recorded in
[discovery](../discovery/website-setup-agent-gardenova-2026-12-28.md#limits-and-owner-follow-up).
