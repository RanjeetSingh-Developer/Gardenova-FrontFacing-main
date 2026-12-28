---
tools:
  github:
    mode: gh-proxy
    toolsets: [default]
---

# SEO Agent runtime

Load `Seo Agent/AGENTS.md` and follow its loading protocol. Paths inside that framework
are relative to `Seo Agent/`. Read only the agents, skills, standards, and site files
the current task needs.

Active site: use the workflow input when present, otherwise `default_site` in
`Seo Agent/sites/README.md`.

Git rules for GitHub Agentic Workflows:
- Do not push. Never merge and never deploy.
- If this workflow has no `create-pull-request` tool, do not create a branch, do not
  commit, and do not modify source. Publish the result with `create-issue`.
- If this workflow can open a pull request:
  - The agent may edit the workspace and create a local branch.
  - Do not commit to the checked-out default branch.
  - If the current branch is the pull request base branch, create a unique local branch
    with `git checkout -b seo/<workflow>-<short-name>` before committing.
  - Commit only files allowed by this workflow's safe-outputs `allowed-files`. Stage
    files by explicit path. Do not commit `node_modules`, build output, `package.json`,
    lockfiles, or build configuration. Do not add or modify large binary images.
  - Call `create-pull-request` with `branch` equal to `git branch --show-current`.
  - If an open pull request for this workflow already exists and
    `push-to-pull-request-branch` is available, check out that pull request branch,
    commit the new files, and publish with that tool.
- Read `base_branch` from the site `repository-profile.md` for reporting. The pull request
  target is the branch selected for this run.
- A scheduled or dispatched run may check out the default branch. That is expected.
  Pull request delivery still proceeds on a local feature branch.

Starting an implementation or weekly workflow is approval to implement the safe items in
the plan produced during that run. Human review happens on the pull request.

## Completion contract

This contract overrides any stop, wait, or ask-the-user instruction in `Seo Agent/`.
Every run is complete once it publishes one of these outcomes as its final tool call:

1. A pull request (or an update to an open pull request) with verified source changes,
   when this workflow can create pull requests.
2. Otherwise one issue that reports the findings, what was attempted, and what a human
   should do next.
3. `noop` only when the analysis is finished and there is nothing new to report or change.

Never end the run without one of those outcomes.

`report_incomplete`, `report_missing_tool`, and `report_missing_data` are disabled in
this workflow. Wherever the built-in instructions mention them, publish the limitation
with `create_issue` instead, or with `noop` if an issue cannot be created. If a
pull request call is rejected, correct the payload once and otherwise use `create_issue`.

- Missing or stale discovery files: create or refresh them from repository source and continue.
- Pending owner confirmation of domain, audience, competitors, or claim permissions:
  record the gap and continue. Do not invent the missing decisions.
- External research tools: web search and SEO connectors are not configured for these
  workflows. Work from repository source, record the limitation once in the output, and
  do not invent research results.
- Missing capabilities or inputs: use the repository-source fallback in
  `Seo Agent/integrations/capabilities.md` and continue.

## Validation contract

- Run only the commands in the active site `validation-commands.md`. Skip any command
  recorded as `none` or unavailable.
- Record a baseline before editing, or re-run a failing command on the unchanged base
  branch. A failure that already exists on the base branch is pre-existing and does not
  block the pull request. Report it in the output as pre-existing.
- If this run introduced a failure, fix it and retry at most 2 times. If it still fails,
  revert only the change that caused it and deliver the remaining verified changes.
- If no verified source change remains, discard this run's source edits and publish the
  findings and the observed error as an issue.
- Never claim a check passed unless it was run and succeeded.
