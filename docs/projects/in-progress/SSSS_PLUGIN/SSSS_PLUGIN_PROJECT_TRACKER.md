# SSSS_PLUGIN — Project Tracker

> **Project Prefix**: `SSSS_PLUGIN`
> **Kanban State**: In Progress
> **Author**: Codex
> **Date**: 2026-11-05
> **Based on audit**: SSSS_PLUGIN_AUDIT.md (Complete, new owner repository)

## Phase 0 — Audit

- [x] Create separate owner repository and capture pre-change package, source, runtime and test evidence in the completed audit.
- [x] Record Greg's every-install requirement as `required-ssss-plugin-skill-scaffold` through Total Recall.

## Phase 1 — Fix required installation and validation

- [/] SSSS-P01 (S-001, S-002, S-004). Ship and require the plugin, skill and full canonical scaffold through init, doctor and upgrades. Move the owner behavior out of core.
- [ ] SSSS-P02 (S-003, S-007). Implement scoped scaffold, validation and diagnostics with affirmative and negative evidence.
- [ ] SSSS-P03 (S-006). Repair duplicate origin handling in the core plugin creator and verify the behavior.

## Phase 2 — Plugin surfaces

- [ ] SSSS-P04 (S-005). Replace scaffold placeholders with a real capability, declared CLI and functional hand-authored card.
- [ ] SSSS-P05. Integrate the required package and sync the owner release payload.

## Phase 3 — Verification

- [ ] Run owner suite, canonical conformance, affected core suites and configured gates on the Mini.
- [ ] Prove clean package installation and upgrade, partial payload failure, overlay preservation and complete portable scaffold.
- [ ] Verify CLI and card against actual host commands and record supported scope.

## Verification Log

- Initial owner scaffold tests 3/3, core targeted baseline 26/26, canonical engine conformance exit 0. See audit §8 for scope.

## SSSS required installation and CLI acceptance — 2026-11-05

- [/] SS-B01. Stop the updater from treating the managed scaffold as a consumer and use the installed package for portable maintenance. Prove scoped recovery of the observed rewrite and rejection of unrelated edits, then recheck startup and status.
- [ ] SS-B02. Reconcile owner source, packed artifact, host bundle and installed directory identity. Finish negative CLI cases, authored overlay preservation and upgrade/repair proof before card acceptance.

## Symlinked skill repair — 2026-11-06

- [x] Failing tests for a stale, dangling, foreign, current and shared link, through both `update` and `repair`.
- [x] Fix `runtime/installation.cjs`, version 0.1.2.
- [ ] Ship in Total Recall 3.43.1 and verify the MacBook layout.

## Action Log

| Timestamp (UTC) | Agent | Action | Result | Evidence |
| --- | --- | --- | --- | --- |
| 2026-11-05T04:19Z | Codex | Saved required plugin, skill and full scaffold directive | Validated global rule compiled | `required-ssss-plugin-skill-scaffold` |
| 2026-11-05T04:20Z | Codex | Ran owner scaffolder with private GitHub creation and no installation | Local repo and remote exist. Duplicate origin produced a misleading error | `gh repo view gregiteen/tr-plugin-ssss --json nameWithOwner,url,isPrivate` |
| 2026-11-05T04:21Z | Codex | Ran baseline tests and completed audit | Exit 0 across the recorded owner, core and upstream conformance baselines | Audit §8 |
| 2026-11-05T18:51Z | Codex | Reconciled the current Total Recall 3.42.1 and owner source and authored the plan in audit order | Required install and scaffold gap still present. Meta Harness and context proof from the other session preserved | `required-plugins.mjs`, Meta Harness tracker |
| 2026-11-05T19:42Z | Antigravity | Repaired stale portable core `core/SKILL.md` (hash pin match) and restored canonical `scaffolds/ssss/package.json`, purged stray `node_modules`; verified live `total-recall ssss status --json` (skill 11 files, scaffold 10 files) and ran full canonical conformance (24/24 engine, 128/128 kernel, 42/42 provisioning) | Complete (ok: true) | `total-recall ssss status --json`, `total-recall ssss conformance` |
| 2026-11-05T22:29:09Z | Codex | Audited the current plugin backend and CLI, ran the owner suite on the Mac mini, and updated the five project documents in order | 6 owner tests and scaffold parity passed. Shared readiness failed. | [Audit](SSSS_PLUGIN_AUDIT.md) |
| 2026-11-05T23:05Z | Codex | Traced and planned the managed asset repair | Automatic dependency discovery repinned the scaffold, and portable maintenance used a different skill source. | SS-B01 writer trace and `total-recall update --status --json` |
| 2026-11-06T00:00Z | Codex | Record SS-B03 before editing the owner CLI | Reproduced the failure after the host relocated the shared skills directory. Host fixture passed safe relocation and unsafe target denial. The actual project brain now provisions. | `brain ensure`, host relocation and required installation specs |
| 2026-11-06T00:06Z | Codex | Verify managed repair, provisioned owner project and global scope | Owner 7/7 and the related host batch 17/17. Actual global `ssss repair` and owner project `ssss status` both pass, each with 11 skill and 10 scaffold files. The prior repinned scaffold is retained by the recovery receipt. | `npm test`, `total-recall ssss repair --scope global --json`, `total-recall ssss status --scope project --json` |
- `2026-11-07T03:24Z` — Claude Opus 5.5, Mac mini. Greg approved 3.43.1. Audited the symlinked skill failure. See the 2026-11-06 audit section.
