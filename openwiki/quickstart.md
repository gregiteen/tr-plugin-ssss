---
title: SSSS Quickstart
description: Validate a synthetic SSSS document and generate a standalone project through Total Recall.
type: guide
tags: [ssss, cli, quickstart]
---

# SSSS Quickstart

Use a Total Recall installation with the SSSS plugin and its pinned engine. This source declares plugin `0.2.4` and engine `@gregiteen/ssss-cli@0.14.8`. In an initialized brain, `total-recall ssss status --json` reports the engine and specification versions and the installed skill and scaffold verdicts. [Package manifest](../package.json) · [Plugin manifest](../plugin.json) · [CLI handler](../cli.mjs)

## Validate a local document

In an empty disposable directory, create an SSSS asset and check it.

```sh
cat > asset.md <<'ASSET'
---
type: asset
name: sample
title: Demo asset
description: Synthetic validation fixture.
timestamp: 2026-11-21T00:00:00Z
mime_type: text/plain
encoding: utf-8
---
Example
ASSET
total-recall ssss validate --file ./asset.md --json
```

A passing verdict reports `ok: true`, `valid: true`, and `type: "ssss:asset"`. The command reads the supplied document. This wiki uses its own page metadata. The validation command applies the SSSS document contract to the fixture. [Owner quick start and captured output](../docs/QUICKSTART.md#local-verification) · [Validator wrapper](../capability/index.mjs)

## Generate a project

```sh
total-recall ssss scaffold --directory ./new-app --json
```

The command creates a standalone project and reports its directory, file inventory, and engine version. See the [scaffolding workflow](workflows/scaffolding.md) for destination rules and optional Total Recall wiring. [CLI handler](../cli.mjs) · [Scaffold implementation](../capability/index.mjs)

The [wiki index](index.md) links to the architecture, workflows, and agent skill.
