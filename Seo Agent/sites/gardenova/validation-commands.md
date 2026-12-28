# Validation commands

install: npm ci
build: npm run build
test: none
lint: npm run lint

## Notes

- Node.js `^20.19.0 || ^22.13.0 || >=24` is required by the locked Vite and ESLint versions.
- `npm run build` writes to `dist/`, which is git-ignored. The chunk-size warning is expected.
- The earlier configuration reported pre-existing ESLint errors. This run could not
  confirm those diagnostics because ESLint is not installed. Compare a future installed
  run with its unchanged base; do not treat historical diagnostics as a current result.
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
