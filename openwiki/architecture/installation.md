---
title: Managed Installation
description: Inspect or repair the canonical portable skill and starter scaffold for a selected Total Recall brain.
type: architecture
tags: [ssss, installation, repair, portable-skill]
---

# Managed Installation

The manifest exposes `runtime/installation.cjs` as the `installation` module. Before checking or writing installed assets, it resolves the [pinned engine](capability.md), checks that its version matches `assets/scaffold.json`, and verifies the bundled scaffold hashes and upstream skill inventory. The `0.14.8` bundle records 10 scaffold files and 11 skill files. [Plugin manifest](../../plugin.json) · [Installation runtime](../../runtime/installation.cjs) · [Scaffold inventory](../../assets/scaffold.json)

For a resolved brain directory `<brainDir>`, the scaffold lives at `<brainDir>/scaffolds/ssss/` and the skill lives at `<parent-of-brainDir>/ssss/`. The installation input comes from the Total Recall host's brain resolver, with its required-installation path resolver used when available. Run the commands through Total Recall after initializing the selected brain. [Installation runtime](../../runtime/installation.cjs) · [CLI handler](../../cli.mjs)

## Inspect

```sh
total-recall ssss status --scope global --json
total-recall ssss status --scope project --json
```

Both `status` and `repair` accept `auto`, `global`, or `project`. The CLI defaults to `auto`. Status is read-only and reports the engine `version`, `specVersion`, and the `skill` and `scaffold` checks with paths and either file counts or errors. The top-level `ok` requires both checks to pass. [CLI handler](../../cli.mjs) · [Installation runtime](../../runtime/installation.cjs)

The scaffold check compares the `.ssss-scaffold.json` receipt and file hashes to the current inventory and rejects extra files. The skill check accepts a valid linked directory, requires a wrapper named `ssss` that references `core/SKILL.md`, checks inventory files for presence, and hashes the managed `core/` files. [Installation runtime](../../runtime/installation.cjs)

## Repair

```sh
total-recall ssss repair --scope project --json
```

Repair writes managed assets and inspects the result. It can restore missing scaffold files, and it recognizes specific prior updater drift by checking the scaffold receipt and the unaffected files. When it replaces a scaffold with recognized drift, `recoveredFrom` gives the retained directory. Other changed managed scaffold files, unmanaged files, and unsafe paths cause repair to fail. [Installation runtime](../../runtime/installation.cjs)

Repair stages skill updates, keeps compatible local wrappers and files outside the portable core, and replaces managed core content from the pinned engine. It adds a route to `core/SKILL.md` if the wrapper lacks one. A complete, current skill link stays in place. Repair can replace a stale or dangling link at its own path and reports `replacedLink.path` and `replacedLink.target`. The former target is left intact. If a project's link resolves to the shared skill and that skill needs repair, run the repair at shared scope. [Installation runtime](../../runtime/installation.cjs) · [Installation and link tests](../../test/capability.test.mjs)

The runtime also exports `inspectSource`, `inspectInstallation`, `ensureInstallation`, and `maintain`. The maintenance hook runs the packaged `core/scripts/maintain.mjs` only for an enrolled layered `ssss` skill with `source_type: portable-owner-package`, forwarding `--apply` when requested. [Installation runtime](../../runtime/installation.cjs)
