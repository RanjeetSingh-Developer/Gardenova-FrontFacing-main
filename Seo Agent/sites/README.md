# Sites

One folder per website. Everything company-specific lives here; nothing in `agents/`,
`skills/`, `standards/`, `workflows/`, or `core/` names a specific company.

default_site: gardenova

When `default_site` is `none` and the request does not name a site, ask which site to use.
Unattended runs derive a site id from the repository and create it from `templates/site/`.

| Site id | Domain | Status | Notes |
|---|---|---|---|
| gardenova | gardenova.ai | setup-incomplete | React and Vite marketing site. Source discovery is current; owner confirmation of domain, audience, strategy, voice, and claims is pending. Competitors and analytics are not connected. |

Status values: `active` (real site, setup complete), `setup-incomplete`, `demo` (fictional data).

## Folder layout

```
sites/<site-id>/
  site-profile.md     company, domain, CMS, business model, market, competitors
  seo-strategy.md     topic clusters, audience, goals, funnel focus, off-limits
  tone-of-voice.md    voice, tone, words to avoid, formatting rules
  data-sources.md     tool toggles (on/off)
  tracking-setup.md   project tracking tool
  repository-profile.md  stack, git branches, content sources, fingerprint
  page-inventory.md    pages, routes, and source files
  seo-implementation-map.md  metadata, sitemap, robots, schema
  validation-commands.md  install, build, test, lint commands
  work/               every output produced for this site (see core/output-contracts.md)
```

## Adding a site

Run the site setup workflow (`workflows/site-setup.md`; Claude Code: `/setup <site-id>`).
If the website source is in the current repository, also run `workflows/website-setup.md`.
Setup copies `templates/site/` into `sites/<site-id>/`, fills it in, and adds a row to
the table above. To reuse this framework on another site, add a new `sites/<site-id>/`
folder and change `default_site`. No agent, skill, or workflow file needs to change.
