<!--
agent: technical-seo-implementation-agent
site: gardenova
date: 2026-12-28
inputs: [work/project-plans/project-manager-crawl-indexing-2026-12-28.md]
data_sources: [repository-source, git]
status: needs-review
-->

# Implementation change log

| File | Implemented change |
|---|---|
| `public/sitemap.xml` | Added eight source-confirmed static public URLs, without guessed article slugs or dates |
| `src/App.jsx` | Added Helmet robots directives for private paths and descendants using React Router matching, including encoded paths |
| `index.html` | Removed the static robots directive so Helmet owns route metadata |
| `src/pages/NotFound.jsx` | Added an error-specific title and noindex override, without a canonical |
| `public/robots.txt` | Allowed login crawling so its noindex can be read; retained unrelated crawl exclusions |
| `public/llms.txt` | Replaced the nonexistent plant page destination with home and normalized blog URLs |
| Site discovery files | Refreshed source fingerprints, SEO map, and observed validation results |

The architecture, route definitions, authentication behavior, API calls, visible
page copy, legal content, pricing, and dependencies were preserved. Source edits
are ready for independent verification; implementation does not self-approve.

Validation observations: dependency installation succeeded; baseline and post-edit
lint both returned the same pre-existing 47 errors and 2 warnings. The build is
unavailable because the normal Vite command would load a prohibited `.env` file.
No runtime, build, live HTTP status, or indexing success is claimed.

Independent review identified a mismatch between raw pathname checks and React
Router's encoded-path matching. The implementation now uses `matchRoutes` to
align with the application's routing instead of a raw pathname regular expression.

Rollback: restore only these planned source files from `f0e9805` (remove the newly
added sitemap if reverting that fix), then refresh the discovery fingerprint/map.
