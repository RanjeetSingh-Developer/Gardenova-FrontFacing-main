<!--
agent: project-manager
site: gardenova
date: 2026-12-28
inputs: [sites/gardenova/work/discovery/website-setup-agent-gardenova-2026-12-28.md, sites/gardenova/work/technical-audits/seo-technical-analyst-gardenova-2026-12-28.md, sites/gardenova/work/landing-page-audits/landing-page-seo-agent-gardenova-2026-12-28.md, sites/gardenova/work/blog-audits/blog-seo-agent-gardenova-2026-12-28.md, sites/gardenova/work/keyword-research/keyword-research-agent-gardenova-2026-12-28.md]
data_sources: [repository-source, local-artifacts]
status: needs-review
-->

# Initial implementation backlog

Setup delivers configuration and analysis only. The work below belongs to a later
implementation task and has not been applied or approved by this setup run. Owner
confirmation gaps remain in `site-profile.md`, `seo-strategy.md`, and `tone-of-voice.md`.

## Priorities

Scores are editorial planning judgments, not measured SEO outcomes. Each input is 1-5;
effort uses 1 for least work and 5 for most. Priority = impact + confidence + urgency +
strategic fit - effort. Confidence refers to the source finding and proposed check,
not to an expected ranking improvement.

| Rank | Project / type | Target pages and query | Impact | Confidence | Urgency | Fit | Effort | Priority | Upstream finding |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Route indexing and metadata / technical SEO fix | Admin, missing, and legal routes; no acquisition query for admin/404 | 5 | 5 | 5 | 5 | 3 | 17 | [Technical TS-2](../technical-audits/seo-technical-analyst-gardenova-2026-12-28.md#high), [Blog BL-1](../blog-audits/blog-seo-agent-gardenova-2026-12-28.md#findings) |
| 2 | Sitemap and guidance alignment / technical SEO fix | Public canonical routes; AI gardening and landscape design | 4 | 5 | 4 | 5 | 2 | 16 | [Technical TS-1 and TS-3](../technical-audits/seo-technical-analyst-gardenova-2026-12-28.md) |
| 3 | Heading hierarchy / content refresh | `/`, `/about-us`, `/ai-landscape-design`, `/pricing`, `/contact`; existing page intents | 3 | 5 | 3 | 4 | 2 | 13 | [Landing LP-1](../landing-page-audits/landing-page-seo-agent-gardenova-2026-12-28.md#findings) |
| 4 | Article entity consistency / technical SEO fix | Confirmed `/blog/:slug`; article query deferred pending actual post data | 3 | 4 | 3 | 4 | 2 | 12 | [Blog BL-2 and BL-4](../blog-audits/blog-seo-agent-gardenova-2026-12-28.md#findings) |
| 5 | Existing-page intent and link alignment / internal linking | `/`, `/ai-landscape-design`, `/blog`; proposed app vs landscape intent | 2 | 3 | 2 | 5 | 2 | 10 | [Keyword map](../keyword-research/keyword-research-agent-gardenova-2026-12-28.md), [Landing LP-2 and LP-3](../landing-page-audits/landing-page-seo-agent-gardenova-2026-12-28.md#findings), [Blog BL-3](../blog-audits/blog-seo-agent-gardenova-2026-12-28.md#findings) |

## Execution records

1. **Route indexing and metadata.** Hypothesis: explicit route metadata will reduce
   unwanted indexing signals and inherited page descriptions. Add robots handling to
   the existing metadata component; cover admin and permanent not-found states with
   noindex, and legal pages with their own titles/canonicals. Keep transient API errors
   separate from permanent absence. Review robots exclusions so crawlers can see
   noindex. Success: every inventoried route class has the intended rendered title,
   canonical policy, and robots value, including navigation away from a loaded article.
   Next: prepare a scoped implementation plan and later verify host HTTP statuses.
   Preserve authentication, API calls, and legal wording.
2. **Sitemap and guidance.** Hypothesis: consistent discovery files will direct crawlers
   and readers to existing canonical public routes. Confirm the production origin and
   whether hosting already serves a sitemap, then add the missing repository asset if
   appropriate and correct `llms.txt` destinations. Success: sitemap XML parses; all
   entries match confirmed public canonical routes; no admin, wildcard, redirect, or
   guessed article URLs occur; guidance has no nonexistent route destinations. Next:
   review source route inventory with the owner and obtain a published-post inventory
   only if dynamic URLs are to be included.
3. **Heading hierarchy.** Hypothesis: a consistent semantic outline will improve section
   interpretation without changing the design. Change secondary H1s to appropriate
   section levels and preserve CSS behavior. Success: one deliberate page H1 and a
   coherent section outline on each affected route, with visual checks on mobile and
   desktop. Next: trace CSS selectors before changing `FaqSection` and page headings.
4. **Article entities.** Hypothesis: matching visible bylines and schema will avoid
   contradictory authorship signals. Use Organization for an organizational fallback,
   Person for confirmed named authors, and valid source dates. Success: approved article
   examples have matching bylines/schema authors and valid publication/modification
   dates; no synthetic person or timestamp is invented. Next: request an approved
   nonsecret sample of published post fields; do not retrieve credentials or API state
   in setup. If the sample is unavailable, keep the data-dependent portion deferred.
5. **Intent and links.** Hypothesis: distinct app and landscape intents plus real
   destinations will make existing pages easier to navigate and distinguish. Confirm
   the proposed keyword map, audit placeholder CTAs, and link teasers only to verified
   published articles. Success: one documented primary intent per acquisition page and
   no placeholder destination in the reviewed CTA set. Next: owner review followed by
   a narrow source change. Do not create new pages or assume local teasers are published.

## Deferred decisions

Confirm production domain, audience/geography, topic order, brand voice, competitors,
conversion goals, and claim permissions before removing setup markers. Resolve the
availability and shared-graph concern in Technical TS-5 only with confirmed facts.
No unverified product claims, plan changes, architecture replacement, new article
publication, tracker writes, merge, or deployment is included in this backlog delivery.

## Validation and handoff

The baseline build and lint attempts both exited 127 because Vite and ESLint are absent.
These limitations predate site-file edits; they do not establish application diagnostics.
See [validation commands](../../validation-commands.md). No tests are configured.
A later implementation must run the site's available approved checks against its own
unchanged base and report actual results. Verify direct routing, canonical/robots
updates, and error states in an appropriate deployed or browser environment when
available. No live performance, traffic, keyword, or competitor metrics were collected;
[discovery](../discovery/website-setup-agent-gardenova-2026-12-28.md#limits-and-owner-follow-up)
records the repository-only evidence boundary.
