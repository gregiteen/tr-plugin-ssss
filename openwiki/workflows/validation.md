---
title: Validation Workflow
description: Check SSSS document frontmatter and effective registry locks and interpret the CLI verdicts.
type: guide
tags: [ssss, validation, registry, conformance]
---

# Validation Workflow

## Check a document

```sh
total-recall ssss validate --file ./asset.md --json
```

The validator passes the file's Markdown to the pinned engine and returns `ok`, `valid`, `type`, `errors`, and `warnings`. The [quickstart](../quickstart.md) contains a runnable fixture. [CLI handler](../../cli.mjs) · [Capability implementation](../../capability/index.mjs)

## Verify a registry lock

```sh
total-recall ssss registry --lock ./ssss-registry.lock.json --extension ./registry/extensions/example.json --json
```

The lock and any extension inputs are JSON files. The capability composes the supplied extension registries over core, then verifies the lock against that effective registry. Use the same extension inputs when validating documents that use the locked registry. The result includes `valid`, `ok`, `specVersion`, and integrity fields such as `expected_integrity` and `actual_integrity`. [CLI handler](../../cli.mjs) · [Capability implementation](../../capability/index.mjs) · [Registry diagnostics block](../../ui/chunks/workspace-registry-preflight.md)

Both commands take repeatable `--extension <registry>` flags. All input paths must name files inside the current workspace, including after symlink resolution. A completed check sets `ok` to `true` only when `valid === true`. An invalid verdict exits 1. An argument, path, JSON parsing, or engine error also exits 1 and returns `ok: false` with an `error` message. The CLI adds `checkedAt` to each result. [CLI handler](../../cli.mjs) · [Capability implementation](../../capability/index.mjs)

## Check reference conformance

```sh
total-recall ssss conformance --json
```

This command runs the pinned CLI's `conformance --engine` with a 120-second timeout. It takes no document or registry path. A completed run reports `ok`, `exitCode`, `signal`, `output`, `error`, and `checkedAt`. [Capability implementation](../../capability/index.mjs) · [CLI handler](../../cli.mjs)
