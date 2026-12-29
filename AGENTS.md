# AGENTS.md

[CONTRIBUTING.md](CONTRIBUTING.md) is the rulebook: read "Where new code goes", "How code is cut" and "Ground rules" before you change code. This page adds only what is easy to miss.

## Commands

- `npm run gate` is the CI job `gate`. Run it before every push: `npm test` and `npm run typecheck` alone miss the structure, import and API rules. It takes minutes, and its last step needs `origin/main` fetched.
- One test file: `npx vitest run test/edit/ElementCreation.test.ts`, one case: add `-t '<part of its name>'`. Tests run on the sources, without a build.
- The gate does not cover `docs/`: after a change there, run `npm --prefix docs ci` once, then `npm run docs:build`.

## Boundaries

- `.dependency-cruiser.cjs` enforces the [layers](docs/architecture.md#layers). When `npm run architecture` fails, move the code to the layer it belongs to and leave the rule as it is.
- A test in `test/<module>/` imports values only from its own module. It reaches every other module through `test/support/`.
- Read the matching decision in `docs/adr/` before you change how lint, shape sizes, operation parsing or scoring work.

## Files with a source

- `api-report/` and `packages/*/api-report/`: written by `npm run api:update`. Run it only when the public API is meant to change, and commit the reports.
- `packages/render/test/golden/*.svg`: written by `npx vitest run packages/render/test/golden/Golden.test.ts -u`. Look at the changed SVGs before you commit them.
- `CHANGELOG.md` and the versions in `package.json` and `skills/.claude-plugin/plugin.json`: written by release-please.

## Changes that reach further

- A changed command, flag or output also changes `src/cli/help/guide/` (the text of `bpmn guide`), `skills/bpmn/` and the page in `docs/`. A new flag also needs a call in `fixtures/cli/calls.json`.
- `budgets.json` caps sizes. Cut the code first; raising a number needs a reason in the commit.
- Fixtures are synthetic or public. Rebuild a defect from a private model as a minimal model in `fixtures/`.

## Pull requests

The PR title is a Conventional Commit, checked by CI with the types in CONTRIBUTING.md, and becomes a line in the release notes for `feat` and `fix`.
