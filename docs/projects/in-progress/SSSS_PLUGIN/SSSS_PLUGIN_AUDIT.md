# SSSS_PLUGIN — Audit

> **Project Prefix**: `SSSS_PLUGIN`
> **Kanban State**: In Progress
> **Author**: Codex
> **Date**: 2026-11-05
> **Audit Status**: Complete
> **Audited commit**: new, uncommitted owner repository; Total Recall `3e1b43cb8843118d482a651c4bbe56a0f9b17a25` plus existing working changes

## 1. Scope and method

Greg authorized a required SSSS integration plugin, a separate project/repository, and completion of the related Metaharness, context and Cloudroom work. This audit covers SSSS distribution, initialization/upgrades, canonical scaffolding, actual validator gates, and the plugin interface. The canonical SSSS protocol/engine remains in `@gregiteen/ssss-cli`; portable memory remains in Total Recall core. No publication, deployment, billing or push is authorized.

Read the complete Total Recall `required-plugins.mjs`, `portable-skills-maintenance.mjs`, package gate and plugin creator; relevant initialization/update paths; canonical SSSS `cmd-new.mjs`, validator and registry commands; plugin/project/SSSS skills. The plugin creator generated the initial repository before the audit baseline; no hand-authored implementation preceded this audit. Its unconditional ready capability is a scaffold defect to replace, not evidence of readiness.

## 2. Inventory

The new private repository is `gregiteen/tr-plugin-ssss`, with a local `origin` and no pushed source. Generated files are `plugin.json`, `cli.mjs`, `capability/`, `test/`, package metadata and README. No UI exists yet. No brain or credentials belong in the release artifact.

Existing canonical package version is `0.14.4`, exposing engine, registry, validator, schemas, conformance fixtures and packaged `skills/ssss`. Its `scripts/cmd-new.mjs` generates the entire starter project. Reuse that generator and package; never fork their semantics.

## 3. Runtime surface

The initial plugin declares only read `status`. Required real operations: status/inspect, installation repair, project scaffold, document/registry validation, and engine conformance. A generic installation runtime hook lets the host ensure required plugin payloads without embedding SSSS distribution logic. All operations need declared effects, typed arguments, JSON and nonzero failure exits. No HTTP server or scheduled daemon is added by this project.

## 4. Data and state

User memory and product state remain validated SSSS Markdown. Skill deployment preserves the host overlay and refreshes the canonical portable core. Each brain receives a complete managed canonical starter scaffold under its existing `skills/total-recall/scaffolds/` tree. The scaffold is a source artifact, never an import into a user's live vault. Existing application source and vaults must not be overwritten. Any durable plugin operational records use the host SSSS state adapter; no second JSON database.

## 5. Integrations and current documentation

Verified official upstream docs on 2026-11-05: [canonical specification](https://github.com/gregiteen/ssss/blob/main/docs/ssss-spec.md), [scaffold contract](https://github.com/gregiteen/ssss/blob/main/docs/help/scaffold.md), and current local package source. `ssss new` produces four starter primitives, a real conformance/round-trip test, package wiring, README, agent guide, ignore file and design document. Generation must be in an empty staging directory without `--force`. This integration needs no paid service, API key or network provider. npm dependency resolution is packaging, not a new engine implementation.

## 6. Security and privacy

Resolve canonical package paths from explicit roots/installed dependencies, never arbitrary shell strings. Spawn with argument vectors, bounded output/timeout and handled errors. Reject symlinked destinations, traversal and conflicting unmanaged files. Installation must preserve host-authored skill overlays. Template assembly must contain no live brain state, secrets, personal paths or node_modules. Missing/corrupt assets and failed validators fail explicitly.

## 7. Standing-rule conflicts

Required plugin/skill/full scaffold must ship in every install. Existing special-case core initialization can omit `ssss` entirely and warns/skips missing skill source. Existing default plugin list has nine entries, without SSSS. Core must retain only a generic loader/lifecycle hook; plugin owns distribution, diagnostics and scaffold generation. Real validation must inspect `valid`, not merely the process exit. No Metaharness runtime will be used until its own completion is verified.

## 8. Quality baseline

Sanctioned Mac mini, working source before scoped implementation:

- New scaffold `npm test`: exit 0, 3/3 tests; these prove generated imports/identity only.
- Core `vitest` required-plugins, plugin/create, init, portable-skills-maintenance: exit 0, 4 files/26 tests in 7.15s.
- Canonical `ssss conformance --engine`: exit 0; 24 engine fixtures, 12 runtime checks, 8 operation regressions, 9 asset checks, 7 extension checks, 128 kernel/adapter/UI checks, 42 bundle checks, 17 CLI smoke checks and 24/24 fixtures each through HTTP and subprocess bridge. Complete output is retained as evidence; counts are separate suites, not a fabricated aggregate.

No new UI, consumer mutation path, fresh install or release artifact is certified by those baselines. Full changed-source suites and negative validation tests remain required.

## 9. Debt and dead code

Bare `ssss` is a help launcher that exits successfully. It is not a validator gate. Existing Metaharness generated gate was removed after finding this; replace it with target-aware validation rather than restoring the no-op. Core has a legitimate registry lock checker that already rejects `valid:false`. Extract distribution/maintenance from core, preserving memory-engine use. Generated plugin capability returns unconditional readiness and must be replaced.

## 10. Deploy and operations

Install through the plugin manager, shared once per machine. Add SSSS to bundled defaults and package checks using the existing scaffold sync/pin path. Initialization, update and doctor must report required payload completeness. Preserve existing installs and overlays, with atomic staging for managed payload replacement. No deployment is required. GitHub creation succeeded remotely but the creator then failed adding an already-present origin; fix its source before future use.

## 11. Content and product fit

The SSSS card is an inspection and validation workbench: actual package/spec identity, skill/scaffold completeness, target path, precise validator failures, registry pin and conformance result. Its face is hand-authored, has no seeded status, and clears stale readings on failure. Readiness, repair and validation are different actions with visible effects.

## 12. Findings register

| ID | Severity | Evidence | Impact / disposition |
| --- | --- | --- | --- |
| S-001 | P1-high | Core `init.mjs` enumerates shipped skills; no shipped SSSS directory; special branch warns/skips | Every-install requirement not enforced; fix in this project |
| S-002 | P1-high | `default-plugins.mjs`, `required-plugins.mjs`, package gate | Required SSSS plugin and full scaffold absent from acceptance; fix in this project |
| S-003 | P1-high | Bare CLI default prints help, registry verify emits JSON without invalid exit | False validator successes; explicit verdict checks and negative cases required |
| S-004 | P1-high | Core portable maintenance owns SSSS enrollment checks | Integration ownership duplicated/special-cased; move behavior into owner plugin, generic lifecycle host only |
| S-005 | P2-medium | Generated capability reports ready without observations; UI absent | Implement actual diagnostics and bespoke functional card |
| S-006 | P2-medium | Creator adds origin, then `gh repo create --source --remote origin` | Remote exists despite reported failure; fix core creator and regression |
| S-007 | P1-high | Canonical generator uses `--force` only for nonempty destinations | Never run force into a real app; stage complete scaffold and refuse conflicts |

All findings are in scope; none are deferred.

## 13. Impact on the requested change

The plugin supplies the real SSSS gate needed for Metaharness, enforces all-install packaging, and provides Cloudroom with canonical scaffolding. Core context/OpenWiki work remains separately owned. Install-hook changes must not increase every-turn prompt payload: compact discovery points to the skill and full scaffold on demand.

## 14. Decisions

Use a required, core-tier SSSS integration plugin with the unchanged canonical package as its only protocol authority. Store the full reusable scaffold as a managed source payload rather than overwriting application source during init. Fresh application scaffolding remains explicit. Preserve the canonical engine dependency in core for portable memory. No owner decision is pending.

## SSSS required installation and CLI acceptance — 2026-11-05

Reviewed the uncommitted owner source and the shared install as separate artifacts. The Mac mini `npm test` from a disposable copy passed 6 tests, exit 0, including scaffold generator parity. This baseline does not cover the host's installed package lifecycle.

The owner `npm pack --dry-run --json --ignore-scripts` exited 0 and listed 15 files, including the scaffold asset, capability entry, runtime installer, manifest, CLI and card. This was a source package listing. The pin's portable skill comes from the canonical dependency, and a fresh host installation or upgrade remains to be verified.

**SS-B01 (P0, SSSS-P01)**. At 22:20:00 UTC on November 5, `total-recall ssss status --scope global --json` returned exit 1 for engine 0.14.4. The installed portable `ssss/core/SKILL.md` was stale and the managed `scaffolds/ssss/package.json` differed from the canonical receipt. The shared startup gate reported the required plugin as failed. The tracker retains a passing 19:42 UTC observation, so the current failure supersedes it. Identify which installer, updater or maintenance writer changed these assets before repeating repair.

**SS-B02 (P1)**. The owner has no Git HEAD and the install inspected by `total-recall plugin info ssss` is a separate global v0.1.0 local directory with no install record. Its manifest validity establishes registration only. Current owner source declares six real CLI operations and five capability exports. `runtime/installation.cjs:112–121,215–245` verifies managed skill hashes and the scaffold. Passing source conformance or package contents cannot certify an installed distribution.

Reviewed the [canonical SSSS specification](https://github.com/gregiteen/ssss/blob/main/docs/ssss-spec.md), [scaffold contract](https://github.com/gregiteen/ssss/blob/main/docs/help/scaffold.md) and [npm pack contract](https://docs.npmjs.com/cli/v11/commands/npm-pack/) on November 5.

| ID | Priority | Evidence | Disposition |
| --- | --- | --- | --- |
| A-001 | P0 | SS-B01 shared startup and scoped installation failure above | Reopen SSSS-P01 and fix the lifecycle writer before launch. |
| A-002 | P1 | SS-B02 working source and installed artifact identities above | Verify reproducible packaging and clean install/upgrade before card closure. |

### SS-B01 writer trace

The Mini's installed `ssss` package now has a bundled install receipt. At 22:57 UTC startup and status still failed. The canonical generator pins the scaffold to the engine's Git tag. The automatic update report lists `scaffolds/ssss` as a consumer, and its installed manifest was rewritten to the plain npm version with a generated lockfile and `node_modules` at 22:35 UTC. The portable maintenance report identifies the separate SSSS checkout as its source. That checkout changed the portable core under the same engine version, diverging from the published package inventory used by startup. Confirmed against the [tagged scaffold contract](https://github.com/gregiteen/ssss/blob/v0.14.4/docs/help/scaffold.md) and [npm package contract](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/).

### SS-B03 shared skills relocation

After the host relocated its global skills directory, project provisioning failed on the logical home link even though the required files passed inspection. Use the host's verified installation paths in the owner CLI, and keep the managed-directory and managed-file guards. The host verification uses the filesystem link and ownership contracts. [Node.js file system API](https://nodejs.org/api/fs.html)

## Symlinked skill refused by update and repair — 2026-11-06

`skillRootFor` in `runtime/installation.cjs` throws on any symlinked skill that does not lead to the shared install. `installSkill` calls the same function, so `ssss repair` fails with the error it exists to fix, and `update` exits 1. The MacBook's June layout hit this in the 3.43.0 rollout and was repaired by hand. Any install with that layout fails the same way.

Two further faults in the same function. In the global case the link is the shared location, so "does it lead to the shared skill" cannot be the test: the link has to be compared as an entry, with only its folders resolved. And the comparison resolves one side only, so a shared skill reached through a linked parent folder reads as outside.

Required: a link leading to a complete, current skill is left alone, like a linked plugin. A dangling or stale link is replaced by a real managed folder, with the link's target untouched and any `ssss` wrapper carried over. A project's link to the shared skill stays a link, and if the shared skill is stale it fails explicitly, because the shared install is repaired where it lives. The result reports any replaced link.

## Native Home and SSSS UI blocks — 2026-11-08

Scope is this owner worktree only. Before this change the manifest declared one `card` element, `ui.design_tokens` pointed at `ui/DESIGN.md` in the legacy fenced `tokens:` format, and there was no `ui.home`, root `DESIGN.md`, `ui/chunks/` or `auth` declaration. `package.json` `files` did not include a root `DESIGN.md`.

Host contract, read from the plugin-directory host source (`src/core/ui-chunks.mjs`, `src/core/plugin-contracts/ui.mjs`, `src/core/app-deploy/design-tokens.mjs` and the plugin skill's `generative-home.md`):

- `ui.home` must name a declared `panel`, `form`, `list`, `detail` or `widget` element, and requires `ui.design_tokens`.
- A chunk is `ui/chunks/<id>.md` with the `ui-chunk:chunk` type. `plugin` and `id` must match the manifest and filename. `operations` must be declared CLI names. `data` entries use `operation:/json/pointer`, at most 24. `panel` must be a declared non-card element whose module exists. The body must start with `<`.
- `DESIGN.md` frontmatter publishes `colors`, `typography`, `spacing`, `rounded` and `components` as `--color-*`, `--typography-<style>-*`, `--spacing-*`, `--radius-*` and `--component-<name>-*` CSS variables, plus `[data-design-component]` rules. Values may not contain `; { } < > \`, newlines, comments or `url(`.

Verified output fields, from the owner source that produces them (`cli.mjs` adds `checkedAt` to every result and replaces a thrown error with `{ ok: false, error }`):

| Operation | Source | Fields |
| --- | --- | --- |
| `status` | `runtime/installation.cjs` `inspectInstalled` | `ok`, `version`, `specVersion`, `skill.{ok,path,files,error}`, `scaffold.{ok,path,files,error}` |
| `repair` | `ensureInstallation` | the `status` fields plus optional `recoveredFrom` and `replacedLink.{path,target}` |
| `validate` | `capability/index.mjs` `validateDocument` | `ok`, `valid`, `type`, `errors`, `warnings` |
| `registry` | `verifyRegistry` and the canonical `verifyRegistryLock` | `ok`, `valid`, `expected_integrity`, `actual_integrity`, `specVersion` |
| `scaffold` | `scaffoldProject` | `ok`, `directory`, `files`, `version` |
| `conformance` | `runConformance` | `ok`, `exitCode`, `signal`, `output`, `error` |

| ID | Priority | Evidence | Disposition |
| --- | --- | --- | --- |
| H-001 | P1 | No `ui.home`, root `DESIGN.md` or chunks | Author a native Home panel, a root design and one block per operation. |
| H-002 | P2 | Design tokens use the legacy fenced format with no named components | Move to frontmatter tokens and named components. `ui/DESIGN.md` is superseded. |
| H-003 | P2 | No `auth` declaration | Declare the bundled Auth owner for dashboard session verification. No external credential: the plugin needs none. |

No network provider, credential or paid service is involved.

## SS-RETIRE · Legacy card retirement

The package manifest and all six operation blocks name the new Home, and the manifest points to the root design. The card declaration and legacy test are the only active references to the retired UI. The old design has no runtime reader.

## Installed workflows — 2026-11-08

The authenticated preview runner accepted a valid SSSS skill document, rejected an incomplete document with four findings, created a disposable 10-file scaffold and passed conformance. Preview installation status stopped at the missing managed Total Recall skill before inspecting SSSS assets. The installed Home binds its four operation forms to submit, which a sandbox without form permission suppresses. The host rejects a nonzero exit with the owner's structured report, but Home currently displays that report as a transport error. [HTML form submission algorithm](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#form-submission-algorithm) · [SSSS specification](https://github.com/gregiteen/ssss/blob/main/docs/ssss-spec.md)

## DOCS-QS-01 — Local quick-start evidence (2026-11-21)

The owner README is the explanation entry point. Its generated or previously modified pages are outside this documentation pass. The installed `total-recall ssss --help` command succeeded. Focused baseline using `total-recall ssss validate --file asset.md --json`. Synthetic asset validated as ssss:asset with zero errors and warnings (exit 0).

The installed validation command was aimed at a synthetic asset. Scaffold repair and live mutation were outside this check.

Disposition: preserve the observed boundary and publish it alongside the runnable quick start. See [Quick start and screenshot](../../../QUICKSTART.md#local-verification) and [captured output](../../../evidence/quickstart-cli.png).

## RELEASE-02 follow-up

The shared install reported plugin 0.2.3 and expected engine 0.14.6 while its installed dependency was 0.14.7. The owner checkout already held an uncommitted dependency repin. Bundled install provenance does not identify the owner checkout for the engine release helper.
