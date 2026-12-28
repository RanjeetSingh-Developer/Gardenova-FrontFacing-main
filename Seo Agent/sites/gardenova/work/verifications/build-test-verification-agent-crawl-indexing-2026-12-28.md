<!--
agent: build-test-verification-agent
site: gardenova
date: 2026-12-28
inputs: [sites/gardenova/validation-commands.md, work/implementations/technical-seo-implementation-agent-crawl-indexing-2026-12-28.md]
data_sources: [npm-ci, npm-run-lint]
status: needs-review
-->

# Build and test verification

Verdict: blocked for production build and browser behavior; pre-existing lint failure.
This artifact records observed command results, not independent runtime execution.

| Configured command | Observed result |
|---|---|
| `npm ci` | Passed before application source edits; 162 packages installed |
| `npm run lint`, baseline at unchanged `f0e9805` | Exit 1, 47 errors and 2 warnings |
| `npm run lint`, initial implementation | Exit 1, identical diagnostics in unchanged files |
| `npm run lint`, after router-matcher correction | Exit 1, same 47 errors and 2 warnings, no diagnostics in changed JSX |
| `npm run build` | Not invoked: standard Vite build would automatically load the present root `.env`, which this runtime prohibits |
| test: `none` | No test command configured |

No build or browser test pass is claimed. The `.env` file was not opened, loaded,
or altered. No environment values were inspected. No alternate build workaround
was attempted. Production CI must run the configured build and check metadata on
direct loads and navigation among public, private, and nonexistent routes.

Pre-existing lint findings include unused declarations, fast-refresh export rules,
and hook diagnostics. Changed JSX had no lint findings in either post-edit run.
Dependency installation reported 16 vulnerabilities (1 low, 6 moderate, 7 high,
2 critical); dependency remediation is outside this workflow's allowed file scope.
No package files or build configuration were modified.
