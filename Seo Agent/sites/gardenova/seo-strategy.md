# SEO strategy

## Priority topic clusters

Taken from `public/llms.txt` and the page metadata in `src/pages/`:

1. AI garden design and AI landscape design (`/ai-landscape-design`, `/`)
2. AI plant identifier (`/`)
3. Plant care and plant problem diagnosis (`/`, `/blog`)
4. AI garden planner, backyard design, and front yard design (`/ai-landscape-design`, `/blog`)
5. Pricing and subscription plans (`/pricing`)

These are source-declared themes. No search volume or difficulty data is connected.

## Target audience

Homeowners, garden enthusiasts, DIY gardeners, gardening beginners, landscape designers,
and property managers, as listed in `public/llms.txt`.

## Content goals

Help visitors understand the app, download it from the app stores, compare plans, and
contact support. No numeric traffic target has been supplied.

## Funnel focus

Balanced: educational blog content at the top, feature pages in the middle, and pricing
and download calls to action at the bottom.

## Off-limits

- `/login`, `/blog-list`, and `/blog-editor` are private admin routes. Only indexing
  directives such as `noindex` may be added there.
- Do not change the wording of `src/pages/privacyPolicy.jsx` or
  `src/pages/TermandCondition.jsx`. Metadata for those pages is allowed.
- Do not change prices, plan contents, API calls, authentication, analytics tags, or
  `app-ads.txt`.
- Do not delete pages or replace the client-rendered React architecture.

## Strategy confirmation

<!-- SETUP_INCOMPLETE -->

The numbered topic list, audience, goals, and balanced funnel above are working defaults
inferred from source. Their ordering is not validated demand or an owner-approved
priority. Confirm primary conversion events, topic and audience priorities, geography,
and any numeric targets before treating them as an approved strategy. Keep the existing
off-limits restrictions for subsequent work; this setup run changes no application
source. No new pages are approved by the initial keyword map.
