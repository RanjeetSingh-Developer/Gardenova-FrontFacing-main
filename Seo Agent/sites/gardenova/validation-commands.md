# Validation commands

install: npm ci
build: npm run build
test: none
lint: npm run lint

## Notes

- Node.js `^20.19.0 || ^22.13.0 || >=24` is required by the locked Vite and ESLint versions.
- `npm run build` writes to `dist/`, which is git-ignored. The chunk-size warning is expected.
- The technical run below installed dependencies and confirmed pre-existing ESLint
  errors. Compare later changes to their own unchanged baseline.
- `vite.config.js` and `eslint.config.js` are outside the allowed pull request paths.
- Do not run `npm run dev` or `npm run preview`; they do not exit.

## Setup validation baseline, 2026-12-28

Recorded against unchanged `main` commit `48473a7`, before editing site files:

| Command | Observed result | Classification |
|---|---|---|
| `npm run lint` | Exit 127: `eslint: not found` | Pre-existing missing dependency in this checkout; lint did not run |
| `npm run build` | Exit 127: `vite: not found` | Pre-existing missing dependency in this checkout; build did not run |
| test: `none` | Skipped | No test command is configured |
| `npm ci` | Not run | Dependency installation was unnecessary for this setup-only Markdown change |

The build attempt happened after creating the feature branch but before file edits;
application files still matched `main`. No application build or lint pass is claimed.
Re-run the configured install, build, and lint commands in an approved development or CI
environment before a later application implementation. Do not read or load `.env` files
or credentials as part of this setup run.

## Technical validation, 2026-12-28, workflow 52298674390

Baseline: unchanged application source at `main` commit `f0e9805`. The feature
branch was created before source edits; baseline lint completed against unchanged source.

| Command | Baseline | After implementation |
|---|---|---|
| `npm ci` | Passed, 162 packages installed | Not repeated; dependencies unchanged |
| `npm run lint` | Exit 1: 47 errors, 2 warnings | Exit 1: same 47 errors, 2 warnings, same files and diagnostics; no findings in changed JSX |
| `npm run build` | Skipped, unavailable under runtime policy | Skipped for the same reason |
| test: `none` | Not configured | Not configured |

Vite's normal build automatically loads a root `.env` file, which is present.
This runtime prohibits loading `.env` files, so the build was not invoked and no
build success is claimed. The file was not opened or altered. Run the build in
authorized CI and check rendered metadata/navigation before merge.

Lint failures are pre-existing unused declarations, fast-refresh export rules,
and React hook diagnostics in unchanged files, including `Navbar`, `BlogEditor`,
and `BlogList`. They do not block the verified static crawler-file changes.
`npm ci` also reported 16 dependency vulnerabilities (1 low, 6 moderate, 7 high,
2 critical). Dependency remediation is outside this workflow's allowed scope;
no audit-fix or lockfile edits were made.
