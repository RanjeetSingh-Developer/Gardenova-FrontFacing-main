# SEO implementation map

## Metadata

- `index.html` holds the static fallback title, description, robots meta tag, favicon,
  Google site verification, and the Google Analytics tag.
- `src/components/PageSeo.jsx` is the per-route metadata component. It emits title,
  description, canonical, Open Graph, Twitter tags, and optional JSON-LD through
  react-helmet-async. It also exports `buildUrl`, `createBreadcrumb`, and `createPageSchema`.
- `src/components/Canonical.jsx` and `src/components/SchemaOrg.jsx` are legacy components
  that are not used by any page.

## Canonical URLs

`PageSeo` builds canonicals from `SITE_URL = "https://gardenova.ai"`. Pages without
`PageSeo` (`/terms-and-conditions`, `/privacy-policy`, admin routes, 404) have no
route-specific metadata.

## Robots and indexing

`public/robots.txt` allows all paths and disallows `/api/`, `/admin/`, `/dashboard/`,
`/login/`, `/account/`, and `/auth/`. The actual admin routes are `/login`, `/blog-list`,
and `/blog-editor`. `index.html` sets `robots` to `index, follow` for every route.

## Sitemap

`public/robots.txt` references `https://gardenova.ai/sitemap.xml`, but `public/sitemap.xml`
does not exist in this repository.

## Structured data

Pages pass JSON-LD to `PageSeo`. The base graph contains Organization, WebSite, and
MobileApplication. `src/pages/Home.jsx` defines its own copy of that graph.

## AI crawler guidance

`public/llms.txt` describes the product. It links to `/plant-identifier`, which is not a
route in `src/App.jsx`, and uses a trailing slash on `/blog/`.

## Headings

`FaqSection` and several pages (`AboutUs`, `AiGardenVision`, `Contact`, `Pricing`) use
`<h1>` for section headings. When changing heading levels, preserve the existing CSS so
the layout stays the same.

## Rendering

All route content and per-route metadata are rendered on the client.
