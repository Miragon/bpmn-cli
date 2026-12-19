# Releasing

Releases are automated with [release-please](https://github.com/googleapis/release-please) and published
to npm as `@miragon/bpmn-cli` with
[trusted publishing](https://docs.npmjs.com/trusted-publishers) (OIDC). No npm token is stored in the
repository or in GitHub secrets.

## How a release happens

1. Commit to `main` with [Conventional Commits](https://www.conventionalcommits.org/):
   - `fix: …` → patch release
   - `feat: …` → minor release
   - `feat!: …` or a `BREAKING CHANGE:` footer → major release; while the version is `0.x` it bumps the
     minor version instead (`bump-minor-pre-major` in `release-please-config.json`)
   - `docs:`, `chore:`, `ci:`, `test:`, `refactor:` → no release on their own
2. The `release-please` workflow (`.github/workflows/release-please.yml`) keeps a release PR open. The PR
   bumps `package.json`, `.release-please-manifest.json` and `CHANGELOG.md`, and the version of the
   Claude Code plugin (see [The Claude Code plugin](#the-claude-code-plugin)).
3. Merging the release PR creates the tag `vX.Y.Z` and the GitHub release. The `publish` job of the same
   workflow then checks out the tag, runs `npm ci`, `npm run build` and `npm test`, and runs
   `npm publish` with an OIDC token.
4. The `plugin-release-branch` job then fast-forwards the branch `release` to the tag, so the Claude
   Code plugin reaches users (see [The Claude Code plugin](#the-claude-code-plugin)).
5. The `homebrew` job then calls `.github/workflows/publish-homebrew.yml`: it downloads the published npm
   tarball, writes `Formula/bpmn-cli.rb` with its sha256, installs and tests the formula, and pushes it
   to [Miragon/homebrew-tap](https://github.com/Miragon/homebrew-tap) (see [Homebrew](#homebrew)).

The `ci` workflow (`.github/workflows/ci.yml`) runs `npm run gate` on every pull request, including the
release PRs, and on every push to `main`.

To force a specific version, add a `Release-As: X.Y.Z` footer to a commit on `main`.

## Release candidates

The release candidates `X.Y.Z-rc.N` of the next release go to the npm dist-tag `next`; `latest` stays on
the last release until the next one ships. release-please does not take part: a release candidate is cut by
hand from a branch.

1. Set `version` in `package.json` to `X.Y.Z-rc.N`, for example `0.10.0-rc.1`, and commit it. `npm test`
   must pass.
2. Tag that commit and push the tag:
   ```
   git tag vX.Y.Z-rc.N
   git push origin vX.Y.Z-rc.N
   ```
3. The push of a tag `v*-rc.*` starts `release-please.yml`, whose job `publish-rc` checks that the tag
   names the version in `package.json`, runs `npm ci`, `npm run build` and `npm test`, and runs
   `npm publish --tag next` with an OIDC token. The file keeps its name, so npm's trusted publishing
   accepts it.
4. The same tag starts `nightly.yml`, since GitHub starts a schedule only from the default branch: the fuzz
   and the bench run on the candidate.

A release candidate moves neither the `release` branch nor the Homebrew tap, and bumps no plugin file, so
users of `latest`, the tap and the marketplace see nothing. Try one with:

```
npm view @miragon/bpmn-cli dist-tags
npm install -g @miragon/bpmn-cli@next
```

From the first candidate on the contract is frozen: the API report changes only to fix a bug, named in the next candidate's
notes. The live engine run goes once over `fixtures/engine/` on the candidate
([testing](testing.md#live-engines)).

The release itself comes from `main`, through the release PR that release-please opens: with
`bump-minor-pre-major` a breaking change on 0.x proposes the next minor, so 0.9 is followed by 0.10.0. It
goes to `latest` as every release does.

## One-time npm setup

Trusted publishing can only be configured for a package that already exists on npm. The first version
(`0.1.0`) is therefore published once by hand. You need publish rights in the npm organisation `miragon`
and two-factor authentication on your npm account.

```
npm login
npm run build && npm publish --access public
npm trust github @miragon/bpmn-cli --file release-please.yml --repo Miragon/bpmn-cli --allow-publish
```

`npm trust` needs npm 11.15 or later. Instead of the command you can also set it up on npmjs.com: in the
package settings, add a trusted publisher for GitHub Actions with organization `Miragon`, repository
`bpmn-cli`, workflow `release-please.yml` and no environment.

Afterwards every release goes through the workflow. Optionally, in the package settings on npmjs.com, set
"Publishing access" to require two-factor authentication and disallow tokens, so that only the trusted
workflow can publish.

## The Claude Code plugin

`skills/` is the Claude Code plugin (listed in the marketplace `.claude-plugin/marketplace.json`):
its `plugin.json` loads every skill folder next to it (`"skills": ["./"]`), here `skills/bpmn/`. The
npm package ships the folder without `evals/` and the plugin's `README.md`, so the skill in a package
always describes the CLI of that package. The plugin carries the package's version. `release-please-config.json` names two `extra-files`, so every release PR also
bumps:

- `skills/.claude-plugin/plugin.json` (`json` updater, `$.version`);
- the pinned `npx -y @miragon/bpmn-cli@X.Y.Z` of `skills/bpmn/SKILL.md` (`generic`
  updater: it replaces the version on every line that carries the marker `x-release-please-version`,
  so a new line with a pinned version needs the marker too).

The version is set only in `plugin.json`, not in the marketplace entry. Installed plugins update when
this version changes, so a change to the skill reaches users with the next release, together with the
CLI version it describes (until then the pinned `npx` version is the previous release). The `ci`
workflow's `plugin` job runs `claude plugin validate --strict` on the plugin and the marketplace (no
credentials needed), and `test/e2e/plugin.test.ts` fails when `plugin.json`, the pinned `npx` version and
`package.json` disagree.

The marketplace entry does not install the plugin from the marketplace checkout (the tip of `main`), but
from the branch `release` (`git-subdir` source, `ref: release`). The `plugin-release-branch` job moves
that branch to the release tag only after `npm publish` succeeded. Users therefore never get a skill
ahead of its CLI, or one that pins a version npm does not have yet. Nothing else pushes to `release`.
A change to the marketplace entry's `path` reaches users at once, but the folder it names reaches
`release` only with the next release: merge the release PR right after such a change, or installs
and updates fail in between.

If the job fails, `release` stays at the previous release and users keep it:

- `npm publish` failed: fix it and rerun the failed jobs; the branch then moves.
- The move itself failed (`release` is not an ancestor of the tag, for example after a manual push):
  look at what `release` points to, then move it by hand to the tag of the last published version:
  ```
  gh api --method PATCH repos/Miragon/bpmn-cli/git/refs/heads/release -f sha="$(git rev-parse vX.Y.Z^{commit})" -F force=true
  ```

## Homebrew

`publish-homebrew.yml` pushes to the tap with a short-lived token of the GitHub App
`miragon-release-please`, limited to `Miragon/homebrew-tap`. The App is installed for the whole
organisation and its credentials are organisation-wide (variable `RELEASE_PLEASE_APP_ID`, secret
`RELEASE_PLEASE_APP_PRIVATE_KEY`), so the repository needs no token of its own.

To rerun the tap update for a published version, start `publish-homebrew` by hand (workflow_dispatch)
with the version and, to only build and test the formula, `dry-run`.

## Notes

- Requirements for the `publish` job: GitHub-hosted runner, `id-token: write`, npm 11.5.1 or later (the
  npm that ships with Node 24 on the runner). `repository.url` in `package.json` must match `Miragon/bpmn-cli` exactly.
- npm adds a provenance attestation to every trusted publish from this public repository on its own,
  so `npm publish` needs no `--provenance`. Every version since 0.1.1 has one; only 0.1.0, the manual
  first publish, has none.
- release-please uses the default `GITHUB_TOKEN`. Tags and releases created with it do not trigger other
  workflows, which is why `publish` runs as a job of the same workflow, gated on `release_created`.
- The repository setting "Allow GitHub Actions to create and approve pull requests" must stay enabled.
