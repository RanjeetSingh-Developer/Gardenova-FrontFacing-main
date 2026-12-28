# SEO implementation map

## Metadata

- `index.html` holds the static fallback title, description, favicon,
  Google site verification, and the Google Analytics tag.
- `src/components/PageSeo.jsx` is the per-route metadata component. It emits title,
  description, canonical, Open Graph, Twitter tags, and optional JSON-LD through
  react-helmet-async. It also exports `buildUrl`, `createBreadcrumb`, and `createPageSchema`.
- `src/components/Canonical.jsx` and `src/components/SchemaOrg.jsx` are legacy components
  that are not used by any page.

## Canonical URLs

`PageSeo` builds canonicals from `SITE_URL = "https://gardenova.ai"`. Pages without
`PageSeo` (`/terms-and-conditions`, `/privacy-policy`, admin routes, 404) have no
route-specific canonical. The 404 page has its own title and noindex directive.

## Robots and indexing

`public/robots.txt` allows all paths except `/api/`, `/admin/`, `/dashboard/`,
`/account/`, and `/auth/`. The actual admin UI routes remain crawlable so crawlers
can read their noindex directives. These rules do not provide access control.
`src/App.jsx` uses Helmet to emit `noindex, follow` for `/login`, `/blog-list`,
`/blog-editor`, and their descendants, using React Router matching for case and
encoded paths, and `index, follow` for
other routes. `src/pages/NotFound.jsx` supplies a nested `noindex, follow` override,
including when reused for a missing blog article. The shell has no static robots
tag. All these route directives still depend on JavaScript execution.

## Sitemap

`public/robots.txt` references `https://gardenova.ai/sitemap.xml`.
`public/sitemap.xml` lists the eight static public routes, excluding admin pages,
the legacy redirect, unknown paths, and unverified API article slugs. It has no
invented modification dates or priorities. Update this file when public routes change.

## Structured data

Pages pass JSON-LD to `PageSeo`. The base graph contains Organization, WebSite, and
MobileApplication. `src/pages/Home.jsx` defines its own copy of that graph.

## AI crawler guidance

`public/llms.txt` describes the product. Its Plant Identifier entry links to the
existing home page, and blog links use the canonical `/blog` spelling.

## Headings

`FaqSection` and several pages (`AboutUs`, `AiGardenVision`, `Contact`, `Pricing`) use
`<h1>` for section headings. When changing heading levels, preserve the existing CSS so
the layout stays the same.

## Rendering

All route content and per-route metadata are rendered on the client.
The not-found UI does not establish an HTTP 404, and the legacy redirect does not
establish an HTTP 301. Hosting behavior has not been verified.
