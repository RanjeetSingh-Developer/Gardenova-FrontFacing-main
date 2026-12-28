<!--
agent: seo-technical-analyst
site: gardenova
date: 2026-12-28
inputs: [sites/gardenova/site-profile.md, sites/gardenova/data-sources.md, sites/gardenova/page-inventory.md, sites/gardenova/seo-implementation-map.md]
data_sources: [repository-source]
status: complete
-->

# Initial technical SEO assessment

## Critical

No critical production indexing failure can be established from repository source.
HTTP status codes, robots serving, rendered fetches, and search indexing were not tested.

## High

| ID | Issue and evidence | Impact | Recommended action and acceptance |
|---|---|---|---|
| TS-1 | `public/robots.txt:13` references `/sitemap.xml`; `public/` contains no sitemap | Repository build assets do not supply the advertised discovery file; deployment may provide one independently | Confirm production behavior later. If not provided by hosting, add a sitemap for confirmed public canonical routes. Exclude admin, redirect, wildcard, and guessed blog slugs. Check XML and served URLs |
| TS-2 | `index.html:7` defaults to `index, follow`; route inventory has no route-specific metadata for legal/admin/not-found pages; `PageSeo.jsx` has no robots option. `robots.txt` blocks `/login/`, while the route is `/login`, and omits `/blog-list` and `/blog-editor` | Unwanted indexability and inherited metadata can affect admin and missing pages | Add per-route robots handling in a separate implementation, keeping legal pages indexable unless instructed otherwise. Give legal pages distinct metadata, admin and permanent missing pages noindex. Review robots matching without preventing crawlers from seeing noindex. Robots exclusions are not authentication controls; no authentication behavior should change |

## Medium

| ID | Issue and evidence | Impact | Recommended action and acceptance |
|---|---|---|---|
| TS-3 | `public/llms.txt` links `/plant-identifier`, absent from `src/App.jsx`, and points landscape content at `/` despite an existing feature route | Guidance sends readers to a missing or less specific destination | Use existing confirmed feature/home routes; normalize blog guidance to `/blog`. Do not create a page merely to satisfy this file. Check each listed internal route against the inventory |
| TS-4 | `index.html` contains an empty root; `main.jsx` mounts the router in the browser; legacy path uses `Navigate` | Content and metadata require JavaScript; server fallback and status behavior remain unknown | Verify direct requests, rendered page content, canonical updates, and invalid-URL statuses in a later approved deployed-site check. Retain the existing architecture; do not assume a live failure or propose a replacement stack |
| TS-5 | `Home.jsx` duplicates the base entity graph from `PageSeo.jsx`; both include `MobileApplication.offers.availability = PreOrder` | Separate definitions can drift; availability claims require confirmation | Confirm platform/offer facts with owner; later consolidate equivalent entity definitions while preserving route nodes. Check one coherent graph per route and alignment with visible copy |

## Low and semantic checks

Heading hierarchy and placeholder-link issues are detailed in the
[landing page assessment](../landing-page-audits/landing-page-seo-agent-gardenova-2026-12-28.md).
Blog error-state metadata and author consistency are detailed in the
[blog assessment](../blog-audits/blog-seo-agent-gardenova-2026-12-28.md).

## Verification boundary

`public/logo.png` and `public/og-image.jpg` exist, so those shared asset references are
not reported missing. No rich-result validator, browser rendering, performance trace,
or field Core Web Vitals data was available. No LCP, INP, CLS, or ranking result is
claimed. Build and lint could not start because dependencies were absent; see
[validation commands](../../validation-commands.md). Recommendations above are not
implemented in this setup run.
