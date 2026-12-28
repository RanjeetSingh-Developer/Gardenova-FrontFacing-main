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
| index.html | c0e2e5f73f6152f43cc740a3c72e60a314dbed46 |
| src/App.jsx | d3f4d13811b676b3f013dd9c625b7028588c7dac |
| src/main.jsx | 1017e4a2c3071d613aaa46e67e8ba82897c00b77 |
| src/components/PageSeo.jsx | d9786082e67a5ec4ae68867cb139424818a17201 |
| public/robots.txt | da56d8d31f382b21d6771c05094fdf42264ff11c |
| public/llms.txt | eedf0a75f6a9c7ef9903921acd32506823dea61d |
