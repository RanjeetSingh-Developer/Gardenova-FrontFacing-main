# Validation commands

install: npm ci
build: npm run build
test: none
lint: npm run lint

## Notes

- Node.js `^20.19.0 || ^22.13.0 || >=24` is required by the locked Vite and ESLint versions.
- `npm run build` writes to `dist/`, which is git-ignored. The chunk-size warning is expected.
- `npm run lint` already fails on the base branch with pre-existing ESLint errors.
  Compare against the base-branch result. Only new errors introduced by this run count
  as failures. Do not clean up unrelated lint errors.
- `vite.config.js` and `eslint.config.js` are outside the allowed pull request paths.
- Do not run `npm run dev` or `npm run preview`; they do not exit.
