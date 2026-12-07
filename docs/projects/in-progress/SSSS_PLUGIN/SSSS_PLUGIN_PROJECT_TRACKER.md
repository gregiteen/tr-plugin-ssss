# SSSS_PLUGIN — Project Tracker

> **Project Prefix**: `SSSS_PLUGIN`
> **Kanban State**: In Progress
> **Author**: Codex
> **Date**: 2026-11-05
> **Based on audit**: SSSS_PLUGIN_AUDIT.md (Complete, 2026-12-05 reassessment)

## Phase 0 — Audit

- [x] Create separate owner repository and capture pre-change package, source, runtime and test evidence in the completed audit.
- [x] Record Greg's every-install requirement as `required-ssss-plugin-skill-scaffold` through Total Recall.

## Phase 1 — Fix required installation and validation

- [/] SSSS-P01 (S-001, S-002, S-004). Ship and require the plugin, skill and full canonical scaffold through init, doctor and upgrades. Move the owner behavior out of core.
- [ ] SSSS-P02 (S-003, S-007). Implement scoped scaffold, validation and diagnostics with affirmative and negative evidence.
- [ ] SSSS-P03 (S-006). Repair duplicate origin handling in the core plugin creator and verify the behavior.

### SSSS-P01 implementation gates

- [/] Phase 2 of this assignment. Finish the five-file documentation update and verify its landing. The worker has a no-commit instruction. The harness owns committing and landing these files before Phase 3 source changes.
- [ ] Verify the first writer and fix any confirmed drift in supported upgrade paths. Replace the SSSS-specific startup probe, expose the required payload in dry-run init, and add per-component doctor identity.
- [ ] Verify a clean global, project and memory-only init and upgrade of a prior release. Prove an explicit failure for missing required files and preserve authored overlays and local skill wrappers through the host lifecycle.
- [ ] Verify real owner/core archives and the isolated clean install. Compare the owner archive with the core bundle and run all affected gates. Record review, released identity and propagation when authorized.

## Phase 2 — Plugin surfaces

- [/] SSSS-P04 (S-005). Verify the implemented capability, declared CLI and native Home against the current installed host.
- [ ] SSSS-P05. Integrate the required package and sync the owner release payload.

## Phase 3 — Verification

- [ ] Run owner suite, canonical conformance, affected core suites and configured gates on the Mini.
- [ ] Prove clean package installation and upgrade, partial payload failure, overlay preservation and complete portable scaffold.
- [ ] Verify CLI and native Home against actual host commands and record supported scope.

## Verification Log

- Initial owner scaffold tests 3/3, core targeted baseline 26/26, canonical engine conformance exit 0. See audit §8 for scope.
- 2026-12-05 Mac mini baseline at owner `0fc9f1da26e5f4020b63a76605b8bab70e1e6702`. `npm test` passed 36/36, and `npm run check:ssss-conformance` exited 0. The npm dry-run inventory had 24 files. The linked install passed global and project status with 11 skill and 10 scaffold files per scope. Current-source core suites, real tarballs and clean-install/upgrade acceptance remain open.

## SSSS required installation and CLI acceptance — 2026-11-05

- [/] SS-B01. Stop the updater from treating the managed scaffold as a consumer and use the installed package for portable maintenance. Prove scoped recovery of the observed rewrite and rejection of unrelated edits, then recheck startup and status.
- [ ] SS-B02. Reconcile owner source, packed artifact, host bundle and installed directory identity. Finish negative CLI cases, authored overlay preservation and upgrade/repair proof before card acceptance.

## Symlinked skill repair — 2026-11-06

- [x] Failing tests for a stale, dangling, foreign, current and shared link, through both `update` and `repair`.
- [x] Fix `runtime/installation.cjs`, version 0.1.2.
- [ ] Ship in Total Recall 3.43.1 and verify the MacBook layout. Later release evidence shows MacBook health at plugin 0.2.4. The 3.43.1 rollout with the legacy link layout still lacks direct evidence.

## Native Home and SSSS UI blocks — 2026-11-08

- [/] SH-01. Root `DESIGN.md` tokens and named components pass the owner contract test. Current host compilation is pending.
- [/] SH-02. Native Home manifest and click/Enter tests pass. SH-09 records an earlier authenticated preview. Rendering the current release is pending.
- [/] SH-03. Eight current blocks cover six operations and pass owner tests. SH-09 records earlier host coverage. Current host chunk validation is pending.
- [/] SH-04. Current Home, design and Auth manifest contract passed owner tests and the dry-run inventory contained the declared files. Verify the current host and actual archive.
- [x] SH-05. Mac mini `npm test` included the Home contract and interaction tests (36/36 total, exit 0).
- [/] SH-06. The retired `ui/DESIGN.md` is absent. Current Mac mini host validator, coverage and rendered acceptance remain open.

## ✅ Phase 4: Quick-start walkthrough

Goal: document the local workflow and capture evidence for the supported path.

- [x] DOCS-QS-01. Add an owner guide with command syntax, safe first run, expected result, and effect boundaries. [Quick start and screenshot](../../../QUICKSTART.md#local-verification).
- [x] Capture actual CLI or owner-fixture output and link it from the guide. [captured output](../../../evidence/quickstart-cli.png).

### Verification log

- 2026-11-21 — `total-recall ssss validate --file asset.md --json`. Synthetic asset validated as ssss:asset with zero errors and warnings (exit 0).

- [x] RELEASE-02. Carry the engine follow-up and verify the matching shared install.

## Action Log

| Timestamp (UTC) | Agent | Action | Result | Evidence |
| --- | --- | --- | --- | --- |
| 2026-11-05T04:19Z | Codex | Saved required plugin, skill and full scaffold directive | Validated global rule compiled | `required-ssss-plugin-skill-scaffold` |
| 2026-11-05T04:20Z | Codex | Ran owner scaffolder with private GitHub creation and no installation | Local repo and remote exist. Duplicate origin produced a misleading error | `gh repo view gregiteen/tr-plugin-ssss --json nameWithOwner,url,isPrivate` |
| 2026-11-05T04:21Z | Codex | Ran baseline tests and completed audit | Exit 0 across the recorded owner, core and upstream conformance baselines | Audit §8 |
| 2026-11-05T18:51Z | Codex | Reconciled the current Total Recall 3.42.1 and owner source and authored the plan in audit order | Required install and scaffold gap still present. Metaharness and context proof from the other session preserved | `required-plugins.mjs`, Metaharness tracker |
| 2026-11-05T19:42Z | Antigravity | Repaired stale portable core `core/SKILL.md` (hash pin match) and restored canonical `scaffolds/ssss/package.json`, purged stray `node_modules`; verified live `total-recall ssss status --json` (skill 11 files, scaffold 10 files) and ran full canonical conformance (24/24 engine, 128/128 kernel, 42/42 provisioning) | Complete (ok: true) | `total-recall ssss status --json`, `total-recall ssss conformance` |
| 2026-11-05T22:29:09Z | Codex | Audited the current plugin backend and CLI, ran the owner suite on the Mac mini, and updated the five project documents in order | 6 owner tests and scaffold parity passed. Shared readiness failed. | [Audit](SSSS_PLUGIN_AUDIT.md) |
| 2026-11-05T23:05Z | Codex | Traced and planned the managed asset repair | Automatic dependency discovery repinned the scaffold, and portable maintenance used a different skill source. | SS-B01 writer trace and `total-recall update --status --json` |
| 2026-11-06T00:00Z | Codex | Record SS-B03 before editing the owner CLI | Reproduced the failure after the host relocated the shared skills directory. Host fixture passed safe relocation and unsafe target denial. The actual project brain now provisions. | `brain ensure`, host relocation and required installation specs |
| 2026-11-06T00:06Z | Codex | Verify managed repair, provisioned owner project and global scope | Owner 7/7 and the related host batch 17/17. Actual global `ssss repair` and owner project `ssss status` both pass, each with 11 skill and 10 scaffold files. The prior repinned scaffold is retained by the recovery receipt. | `npm test`, `total-recall ssss repair --scope global --json`, `total-recall ssss status --scope project --json` |
- `2026-11-07T03:24Z` — Claude Opus 5.5, Mac mini. Greg approved 3.43.1. Audited the symlinked skill failure. See the 2026-11-06 audit section.
- `2026-11-08` — Claude Opus 5.5, worktree `tr-plugin-ssss-sssschunks`, file tools only. Audited the host chunk, Home and design contracts and the six operations' output fields. Added Home documents for SH-01 to SH-06. Wrote `DESIGN.md`, `ui/home.js`, `ui/chunks/{status,repair,validate,registry,scaffold,conformance}.md` and `test/ui-home.test.mjs`. Edited `plugin.json` and `package.json`. No shell was available, so no test, validator or render has run. `ui/DESIGN.md` is superseded and still needs deletion. No commit, push, deploy, spending or credential use.

### SH-07 · Legacy card retirement

- [x] Retire the old card and design and verify the existing Home and package.

2026-11-08 · Codex · SH-07. All 31 owner tests, canonical scaffold parity, and 14 candidate manifest and Home checks passed. The offline package includes the Home, root design, managed assets, and all six operation blocks.

### Installed workflow verification

- [x] SH-08. Restore click and keyboard actions and retain structured negative reports.
- [x] SH-09. Add and verify dedicated diagnosis and registry preflight blocks.

| Timestamp (UTC) | Agent | Action | Outcome |
| --- | --- | --- | --- |
| 2026-11-08T23:20Z | Codex | Read the installed Home bridge and exercised disposable owner workflows | Valid and invalid document checks, scaffold and conformance returned their real results. Installation status reported the preview's missing managed Total Recall skill. |
| 2026-11-08T23:24Z | Codex | Fixed sandbox click and Enter actions, preserved negative reports and verified the package | Owner suite passed 34 of 34 and canonical scaffold parity passed. Eight packaged blocks cover all six operations with 50 validated bindings and zero diagnostics. |
| 2026-11-08T23:24Z | Codex | Rechecked the authenticated preview after its brain was initialized | Engine 0.14.5 and spec 0.9 reported complete skill and scaffold. Matching lock and valid document passed. A tampered lock and incomplete document were rejected. Disposable scaffold produced 10 files. Installed conformance passed. |
| 2026-11-21T07:54:30Z | Codex | DOCS-QS-01 owner README, guide, local command, and linked capture | Synthetic asset validated as ssss:asset with zero errors and warnings (exit 0). | [Quick start and screenshot](../../../QUICKSTART.md#local-verification) · [captured output](../../../evidence/quickstart-cli.png) |
| 2026-11-25T00:10Z | Claude Code | Carry SSSS 0.14.6, release 0.2.2 | `@gregiteen/ssss-cli` 0.14.6 was published (docs-only release). The plugin still pinned 0.14.5, so `total-recall update --all-brains` reported "Canonical SSSS package must match 0.14.5" for 72 roots. Pin and lockfile at 0.14.6, `npm run scaffold:refresh` (10 scaffold files, 11 skill files), version 0.2.2 in `package.json`, `package-lock.json` and `plugin.json`. `npm test`: 34 of 34 passed. |

- 2026-12-01: Codex confirmed the global pin mismatch and recorded the owner-release procedure for RELEASE-02. Host application pins and production vault data are out of scope.
- 2026-12-01T20:47Z — Codex verified the 0.2.4 release on owner `origin/main` at `2868d2ae23d9d5d5cc9cb726e570b930ad6c5491`. The manifest, lockfile and canonical scaffold carry SSSS 0.14.8. `npm test` exited 0 with 36 of 36 tests passing. The scoped release checker verified plugin 0.2.4 and engine 0.14.8 on the Mac mini, cloud node and MacBook. Independent `total-recall ssss status --scope global --json` checks exited 0 on all three with `ok: true`, 11 skill files and 10 scaffold files. `ssss repair --scope project` and a separate status check verified the local owner project's scaffold at the same version.

- 2026-12-05T13:30:10Z — Codex. Reconciled the five project documents against owner `0fc9f1da26e5f4020b63a76605b8bab70e1e6702` and read-only core `38299f4419e2554cffb7f460f9b4b845b8120f22` with existing working changes. Preflight returned `ready:true` and reported Skill Manager's unresolved `leases` import. The requested skill files loaded directly. The audit checker accepted SSSS_PLUGIN. On the Mac mini, `npm test` passed 36/36, `npm run check:ssss-conformance` exited 0, and `npm pack --dry-run --json --ignore-scripts` listed 24 files. Independent global and project status checks exited 0. Canonical registry verification returned `valid:false` with exit 0 for an invalid integrity value. The wrapper differs between the owner and core bundle. The [audit reassessment](SSSS_PLUGIN_AUDIT.md#2026-12-05-ssss-p01-reassessment) records commands, source identities and evidence limits. Documentation landing awaits the harness under the worker's no-commit instruction. Phase 3 has not started.
