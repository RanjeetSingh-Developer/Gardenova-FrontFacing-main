# Site profile

company_name: Gardenova
domain: gardenova.ai (canonical origin `https://gardenova.ai`, declared in `src/components/PageSeo.jsx`)
cms: repository-managed React pages; blog posts are loaded from an external API configured by `VITE_API_URL`
business_model: freemium AI gardening and garden design mobile app with paid subscription plans
target_market: English-language homeowners, gardeners, and landscape professionals
competitors: none supplied; do not name competitors unless a live page was actually read

## Evidence

`index.html`, `src/components/PageSeo.jsx`, `public/llms.txt`, `public/robots.txt`, and the
pages in `src/pages/` describe Gardenova as an AI plant identifier, plant care, and garden
design app. Product statements in source are the site's own claims.

## Working defaults

1. Use `https://gardenova.ai` for canonicals, sitemaps, Open Graph URLs, and structured data.
2. Stay within product capabilities already described in source.
3. Do not invent download counts, ratings, user numbers, awards, or pricing.

## Setup status and owner confirmation

<!-- SETUP_INCOMPLETE -->

setup_status: needs-owner-confirmation
last_setup_review: 2026-12-28

The configuration above comes from repository source, not an owner interview. The
canonical origin is a source-declared working default; domain ownership and the
production deployment were not verified. English-language copy does not establish a
priority country or customer segment.

| Pending decision | Evidence currently available | Owner input needed |
|---|---|---|
| Production origin | `src/components/PageSeo.jsx` and `public/robots.txt` declare `https://gardenova.ai` | Confirm the production canonical origin |
| Audience and geography | `public/llms.txt` lists several audiences; `src/components/BlogPreview.jsx` includes an India-specific teaser | Confirm priority segments, countries, and language variants |
| Competitors | None supplied or researched | Supply competitor domains, or explicitly confirm no competitor research is needed |
| Claim permissions | Marketing copy and JSON-LD contain product, availability, and pricing statements | Confirm supported capabilities and substantiation for promotional claims before expanding or changing them |

Retain this marker until these decisions are recorded. Source-first work may continue
under the unattended workflow exception. See
[the discovery report](work/discovery/website-setup-agent-gardenova-2026-12-28.md).
