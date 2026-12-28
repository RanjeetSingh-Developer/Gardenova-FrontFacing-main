# Repository profile

site_id: gardenova
repository_root: .
framework_folder: "Seo Agent"
base_branch: main
working_branch: current
create_branch_per_run: true
auto_merge: false
auto_deploy: false
languages: JavaScript, JSX, CSS, HTML
frameworks: React 19, Vite 8, React Router 7, react-helmet-async 3, Bootstrap 5, Framer Motion
package_manager: npm (package-lock.json lockfileVersion 3)
rendering: client-side React single-page application; no SSR or prerendering
routing: React Router `BrowserRouter` in `src/main.jsx`; routes declared in `src/App.jsx`
content_sources:
  - index.html
  - src/pages/*.jsx
  - src/components/*.jsx
  - src/data/faqContent.js
  - public/llms.txt
  - external blog API configured by VITE_API_URL
live_url: https://gardenova.ai
source_fingerprint: git-blob list below
last_discovery_date: 2026-12-28

## Repository evidence

- `index.html` is the HTML shell and mounts `src/main.jsx` into `#root`.
- `src/main.jsx` wraps the app in `BrowserRouter` and `HelmetProvider`.
- `public/` is copied to the root of the build output `dist/`.
- `src/assets/` holds images imported by components. Several images are larger than 1 MB.
- `README.md` describes an older Tailwind-based version and is out of date. Trust source.
- No hosting or deployment configuration is tracked.

## Fingerprint

Compare with `git hash-object <path>` from the repository root. A mismatch only means the
discovery files should be refreshed. It never blocks a run.

| Path | Git blob |
|---|---|
| package.json | 6bd442648c0835e2f99bb92f70883f8c2289845c |
| package-lock.json | ae450a42ca8c17ba816df642f0bde168dc15f203 |
| vite.config.js | 12c2be670b8ea8d5c4232d7fcdf99d807364c655 |
| index.html | 8c15abbe9c243cb4c13c9ecd1f3febf388b0ad08 |
| src/App.jsx | a8633651ac104808e8bbf94baa5b0cbe9f2bbc95 |
| src/main.jsx | 1017e4a2c3071d613aaa46e67e8ba82897c00b77 |
| src/components/PageSeo.jsx | d9786082e67a5ec4ae68867cb139424818a17201 |
| public/robots.txt | 4d6e18bcbbae2a237683b5789fd805e0fb31da42 |
| public/llms.txt | 250530cab9f4612ca71d36e2a5b1e0f7b8fd1d39 |
| public/sitemap.xml | 04831f7ca27ba676258e74c195fde8f278163be2 |
| src/pages/NotFound.jsx | 867a07139c88d84a523d824d2e3c4c6933df4d3b |
