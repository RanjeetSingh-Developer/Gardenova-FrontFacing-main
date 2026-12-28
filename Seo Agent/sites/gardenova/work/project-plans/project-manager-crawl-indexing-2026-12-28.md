<!--
agent: project-manager
site: gardenova
date: 2026-12-28
inputs: [work/technical-audits/seo-technical-analyst-crawl-indexing-2026-12-28.md]
data_sources: [repository-source]
status: complete
-->

# Technical implementation plan

Implementation is authorized by this workflow. Target base: `main`.

1. Add `public/sitemap.xml` with `/`, `/pricing`, `/about-us`,
   `/ai-landscape-design`, `/contact`, `/blog`, `/terms-and-conditions`, and
   `/privacy-policy`, using the source-declared `https://gardenova.ai` origin.
   Omit lastmod, frequency, priority, and API article guesses.
2. In `src/App.jsx`, emit `noindex, follow` for `/login`, `/blog-list`,
   `/blog-editor`, and their descendants, case insensitively. Emit `index, follow`
   for other routes, with a nested override in `src/pages/NotFound.jsx`.
   Use existing Helmet and router dependencies, including React Router matching
   for consistent encoded path handling; preserve routing/authentication.
3. Remove the static robots meta in `index.html`. Remove `/login/` from
   `public/robots.txt` so crawlers can read noindex. Do not add crawl blocks for
   blog administration. Robots directives are not access controls.
4. In `src/pages/NotFound.jsx`, add a Helmet title and `noindex, follow` without
   assigning a canonical to arbitrary nonexistent URLs. Keep the visible page.
5. Correct only the broken plant URL and `/blog/` spellings in `public/llms.txt`.
6. Refresh `repository-profile.md`, `seo-implementation-map.md`, and
   `validation-commands.md` to describe the resulting source and this validation.
   Save implementation and verification artifacts under this site's `work/`.

Allowed source edit list: the five existing files named above plus `public/sitemap.xml`.
Framework configuration edits are limited to the three discovery files above.
No legal wording, API calls, authentication, claims, pricing, dependencies,
build configuration, binaries, deployment, or engine changes are planned.

## Verification and rollback

- `npm ci` succeeded before source edits. Run `npm run lint` before and after.
- Skip `npm run build`: Vite automatically loads a root `.env` file that is
  present, and this runtime prohibits loading it. No build pass will be claimed.
- Test command is `none`. Review route coverage, sitemap XML, canonical spelling,
  metadata precedence and navigation cleanup, and the final diff in a separate
  verification handoff. Do not access the API or load environment files.
- Compare lint diagnostics to the unchanged baseline. Fix introduced failures
  at most twice, otherwise revert the responsible change. Retain verified static
  fixes if application verification is blocked. Revert a source fix by restoring
  only its planned files from the base; do not discard unrelated work.
- Open one draft PR with outstanding build/live-site checks made explicit.
