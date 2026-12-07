---
title: SSSS Plugin Maintenance
description: Refresh the generated payload when carrying an engine release and verify the owner package and installed assets.
type: guide
tags: [ssss, maintenance, release, quality-gates]
---

# SSSS Plugin Maintenance

Plugin `0.2.4` carries `@gregiteen/ssss-cli@0.14.8`. The managed scaffold generator pins the starter project's dependency to `github:gregiteen/ssss#v0.14.8`. The plugin package includes that scaffold inventory and the manifest-declared agent skill. The pinned engine supplies the separate portable skill files checked by the installation runtime. [Package manifest](../../package.json) · [Plugin manifest](../../plugin.json) · [Generated inventory](../../assets/scaffold.json) · [Installation runtime](../../runtime/installation.cjs)

## Refresh the generated payload

When carrying a new engine version, update the plugin dependency pin, install the matching canonical package, and run `npm run scaffold:refresh`. The script generates a temporary project named `ssss-project` with Git initialization disabled. It writes the engine version, the scaffold contents and SHA-256 hashes, and the canonical skill file hashes to `assets/scaffold.json`. Keep the plugin version in `package.json` and `plugin.json` aligned. [Package manifest](../../package.json) · [Plugin manifest](../../plugin.json) · [Refresh script](../../scripts/refresh-scaffold.mjs) · [Owner release plan](../../docs/projects/in-progress/SSSS_PLUGIN/SSSS_PLUGIN_DEVELOPMENT_PLAN.md#release-02-steps)

## Verify the release

| Command | Evidence |
| --- | --- |
| `total-recall code-quality plugin-check` | The repository's fast plugin-compliance gate. |
| `npm run test` | The full configured gate, which compares the generated inventory and runs `test/*.test.mjs`. |
| `npm run check:ssss-conformance` | The canonical engine suite via `node cli.mjs conformance`. |
| `total-recall ssss status --scope global --json` and `total-recall ssss status --scope project --json` | The engine and asset verdicts for the selected installed scopes. |

At this revision, the packaged skill declares version `0.2.0` and the plugin declares `0.2.4`. The installed `plugin-check` gate reports this mismatch. [Packaged skill](../../skills/ssss/SKILL.md) · [Plugin manifest](../../plugin.json)

[Quality gate configuration](../../.agent/skills/code-quality/config.json) · [Package scripts](../../package.json) · [CLI handler](../../cli.mjs)

The packaged skill identifies the upstream `verify-publish.mjs` step, which calls `propagate-release.mjs <version>`. The procedure pairs the updated shared plugin pin with scoped `repair` and `status` for each managed brain. Check `ok`, the engine `version`, and both component verdicts after repair. See [Managed Installation](../architecture/installation.md) for repair behavior and the [owner tracker](../../docs/projects/in-progress/SSSS_PLUGIN/SSSS_PLUGIN_PROJECT_TRACKER.md#action-log) for the recorded 0.2.4 rollout. [Skill release guidance](../../skills/ssss/SKILL.md) · [Installation runtime](../../runtime/installation.cjs)
