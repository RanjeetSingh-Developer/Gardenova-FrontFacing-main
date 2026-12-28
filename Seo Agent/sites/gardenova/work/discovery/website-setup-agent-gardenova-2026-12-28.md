<!--
agent: website-setup-agent
site: gardenova
date: 2026-12-28
inputs: [sites/gardenova/repository-profile.md, sites/gardenova/page-inventory.md, sites/gardenova/seo-implementation-map.md, sites/gardenova/validation-commands.md]
data_sources: [repository-source, git, github-pr-list]
status: needs-review
-->

# Gardenova setup review

## Discovery result

All nine git-blob fingerprints in `repository-profile.md` match the current source at
base commit `48473a7` on `main`. Reused the saved discovery inventory and confirmed the
React 19 / Vite 8 client-rendered architecture, React Router routes, shared `PageSeo`
metadata, and external blog API from source. Added the explicit legacy redirect row and
the boundary between local teaser cards and API-published posts to `page-inventory.md`.
The saved fingerprint covers the listed files only, not every component or API content.

The site configuration had no setup markers, but it did not record owner confirmation
for domain, audience priorities, geography, competitors, or claim permissions. Added
`SETUP_INCOMPLETE` markers to the site profile, strategy, and voice files; retained the
existing source-derived values and operational restrictions. Runtime connector toggles
remain off and tracking remains local files only. Updated the Gardenova row in
`sites/README.md` to `setup-incomplete` so the index matches the pending owner decisions.

## Evidence

| Area | Repository source | Observed behavior |
|---|---|---|
| Entry and routing | `index.html`, `src/main.jsx`, `src/App.jsx` | Empty HTML mount; browser renders route content; legacy path uses client `Navigate` |
| Metadata | `src/components/PageSeo.jsx`, `src/pages/Home.jsx` | Route title, description, canonical, social tags, optional JSON-LD; home defines a separate base graph |
| Crawl guidance | `public/robots.txt` | Declares a sitemap not supplied in `public/`; admin patterns do not match all actual admin routes |
| AI guidance | `public/llms.txt` | Includes `/plant-identifier`, which is absent from the route table |
| Blog templates | `src/pages/Blog.jsx`, `src/pages/BlogDetail.jsx` | Published list and article content requested from an external API after mount |
| Teasers | `src/components/BlogPreview.jsx` | Three local cards without article links; only the blog index has a destination |
| Commands | `package.json`, `vite.config.js`, `eslint.config.js` | npm install/build/lint commands retained; no test script |

## Validation

Baseline commands were attempted before editing files. `npm run lint` exited 127 with
`eslint: not found`; `npm run build` exited 127 with `vite: not found`. These are
pre-existing missing dependencies in the checkout, not established source-code failures.
No build or lint pass is claimed. `npm ci` was not needed for Markdown-only setup and
was not run. Test is `none`. No application source is changed by this run.

## Limits and owner follow-up

External search, live fetch, SEO connectors, analytics data, and published blog data are
unavailable in this workflow. No traffic, rankings, search demand, competitor results,
HTTP response status, deployed redirect behavior, or Core Web Vitals were measured.
An analytics script in source does not provide data access. No credentials or `.env`
files were read or loaded.

1. Confirm the production origin `https://gardenova.ai` and target geography.
2. Confirm priority audiences, conversion events, topic order, and approved brand voice.
3. Supply competitor domains or explicitly defer competitor work.
4. Confirm product capabilities and substantiation for promotional and availability claims.
5. Review the [initial implementation backlog](../project-plans/project-manager-gardenova-2026-12-28.md).

Keep setup markers until owner decisions are recorded. Delivery is a draft pull request
into the selected run base, with `main` recorded as the site's reporting base. No merge,
deployment, CMS write, or application implementation is part of setup.
