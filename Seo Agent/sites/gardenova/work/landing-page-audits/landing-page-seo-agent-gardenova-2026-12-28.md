<!--
agent: landing-page-seo-agent
site: gardenova
date: 2026-12-28
inputs: [sites/gardenova/site-profile.md, sites/gardenova/seo-strategy.md, sites/gardenova/page-inventory.md, sites/gardenova/seo-implementation-map.md, sites/gardenova/repository-profile.md]
data_sources: [repository-source]
status: complete
-->

# Initial landing page assessment

## Scope

Reviewed the home, landscape design, pricing, about, and contact metadata and visible
heading structure from source. Existing `PageSeo` calls provide distinct titles,
descriptions, paths, and schema. Retain those working controls.
[Discovery limits](../discovery/website-setup-agent-gardenova-2026-12-28.md#limits-and-owner-follow-up)
apply. This is not a live SERP or CTR evaluation; title variants were not produced
without the search evidence required by the CTR skill.

## Findings

| ID | Severity | Source evidence | Recommended action and acceptance |
|---|---|---|---|
| LP-1 | Medium | `src/components/FaqSection.jsx:57` emits an H1 on pages with an existing hero H1. `AboutUs.jsx:142`, `AiGardenVision.jsx:158`, `Pricing.jsx:132`, and `Contact.jsx:538` also use H1 for secondary sections | In a later implementation, give secondary sections H2/H3 headings and retain existing visual styling, including CSS selectors. Check the rendered outline on each affected page. Multiple H1s are a hierarchy concern, not proof of an indexing penalty |
| LP-2 | Medium | `Home.jsx` title and `Hero.jsx` cover identification and garden design; `AiGardenVision.jsx` title also targets garden design | Assign home the broader plant/gardening app intent and the existing feature route the landscape visualization intent. Keep navigation and copy consistent; validate the proposed distinction against owner priorities and later SERP evidence |
| LP-3 | Low | `AiGardenVision.jsx:146` has a hero action pointing to `#`; `Footer.jsx` renders items without destinations as `href="#"`, including Download the App | Replace placeholders only with confirmed existing destinations or appropriate non-link controls. Verify keyboard navigation and CTA behavior. Do not invent an app-store URL |
| LP-4 | Review required | `Home.jsx` and `PageSeo.jsx` describe the app as free and include `PreOrder` availability; `BlogDetail.jsx` has a coming-soon App Store label alongside a Google Play link | Ask the owner to resolve platform availability and offer claims before changing schema or copy. Preserve prices, plan content, analytics, and API behavior |

## Next actions

1. Correct heading hierarchy while preserving layout in a separate implementation run.
2. Confirm distinct primary intents for the existing home and feature page.
3. Confirm CTA destinations and product claims before updating them.

No landing page source was edited. No search-performance improvement is claimed.
