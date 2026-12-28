<!--
agent: keyword-research-agent
site: gardenova
date: 2026-12-28
inputs: [sites/gardenova/site-profile.md, sites/gardenova/seo-strategy.md, sites/gardenova/page-inventory.md, sites/gardenova/data-sources.md]
data_sources: [repository-source]
status: needs-review
-->

# Provisional keyword map

Intent and cannibalization assessments below are model classifications from source,
requiring owner spot-checks and later SERP validation. Search volume, difficulty, current
rankings, and actual cannibalization are unknown. Row order is not search-demand ranking.

| Proposed primary keyword | Secondary cluster | Inferred intent | Target page | Source evidence | Cannibalization risk |
|---|---|---|---|---|---|
| AI plant identifier app | AI gardening app; plant identification; plant care app | Product evaluation | `/` | `Home.jsx` title and `Hero.jsx` hero | Shares garden-design terms with the feature page; no confirmed ranking conflict |
| AI landscape design | AI garden design; garden visualizer; backyard and front yard planning | Feature evaluation | `/ai-landscape-design` | `AiGardenVision.jsx` title, hero, workflow sections | Provisional primary owner for design intent; distinguish from broad home copy |
| Gardenova pricing | Gardenova subscription plans | Transactional comparison | `/pricing` | `Pricing.jsx` title and plan sections | Low source-based overlap; do not change prices or plan contents |
| About Gardenova | Gardenova app company | Branded information | `/about-us` | `AboutUs.jsx` title and mission sections | Distinct existing route |
| Gardenova support | Gardenova contact | Support/navigation | `/contact` | `Contact.jsx` title and support sections | Distinct existing route |
| Gardenova gardening guides | plant care guides; garden planning tips | Educational browsing | `/blog` | `Blog.jsx` heading and `public/llms.txt` topics | Keep category/index intent distinct from specific article questions |

## Article and route boundaries

Published article titles and slugs are unavailable, so individual `/blog/:slug` keyword
assignments are deferred. Plant care, seasonal gardening, and garden planning are
source-declared candidate topics, not confirmed content gaps. Do not create competing
articles before checking the API-published inventory.

`/plant-identifier` appears only in guidance, not the route table. Correct the guidance
in a later technical implementation; a dedicated new page would require evidence and a
separate content decision. `/ai-garden-vision` is a client redirect and gets no separate
primary keyword. Legal and admin routes are excluded from acquisition targeting.

## Next steps

1. Confirm audience and conversion priorities before approving this map.
2. Differentiate the existing home and landscape page intents before adding pages.
3. Obtain an approved published-post inventory and later search evidence before
   assigning article queries or interpreting overlap as ranking cannibalization.

[Discovery](../discovery/website-setup-agent-gardenova-2026-12-28.md#limits-and-owner-follow-up)
records the external research limitation. No competitor or SERP findings are fabricated.
