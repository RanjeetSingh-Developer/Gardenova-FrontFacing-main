---
description: Source-first SEO audit of the repository without changing application source.
intent: Give the SEO team a prioritized audit of this website's source.
on:
  workflow_dispatch:
permissions:
  contents: read
  issues: read
strict: true
timeout-minutes: 30
imports:
  - shared/seo-engine.md
  - shared/seo-agent-runtime.md
  - shared/seo-research-runtime.md
safe-outputs:
  threat-detection: false
  report-incomplete: false
  report-missing-tool: false
  report-missing-data: false
  create-issue:
    title-prefix: "[SEO Audit] "
    max: 1
---

# SEO Audit

Run `Seo Agent/workflows/codebase-seo-audit.md` for the active site.
Do not modify application source.

Create one issue with the prioritized findings, the source file for each finding, and
the recommended fix. Do not invent metrics.
