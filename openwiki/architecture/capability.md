---
title: Capability Module
description: Resolve the pinned canonical SSSS engine and call the portable scaffold, validation, registry, and conformance functions.
type: reference
tags: [ssss, capability, engine, validation]
---

# Capability Module

Import the five exported functions from `capability/index.mjs`. They use the local canonical package and accept explicit inputs without a Total Recall brain or provider credentials. [Capability implementation](../../capability/index.mjs) · [Capability contract](../../capability/BRICK.md) · [Manifest exports](../../plugin.json)

## Engine resolution

`canonicalToolchain()` reads the exact dependency pin, currently `0.14.8`, from the plugin's package manifest. It attempts to resolve `@gregiteen/ssss-cli/package.json` and then `@ssss/cli/package.json`. A candidate qualifies only when its manifest declares the canonical name `@gregiteen/ssss-cli` and the pinned version. An ancestor installation at a different version can therefore be skipped in favor of a matching package at the alias. [Package manifest](../../package.json) · [Resolver](../../capability/toolchain.cjs) · [Shadowed-engine regression tests](../../test/capability.test.mjs)

If both lookups are missing, the error is `The pinned canonical SSSS package is missing`. When a mismatched candidate resolves and no candidate qualifies, the error is `Canonical SSSS package must match <pin>; found <name>@<version> at <path>`, using the first mismatch. The resolver reads `registry/core.json` and checks for the CLI, validator, engine, fixtures, and reference bundle. It returns `{ root, entry, version, specVersion }`, where `entry` is `scripts/ssss.mjs` under the resolved package and `specVersion` comes from the registry's `spec_version`. [Resolver](../../capability/toolchain.cjs)

## Functions

| Function | Inputs and behavior | Result |
| --- | --- | --- |
| `scaffoldProject(options)` | Requires `directory`. Defaults `name` to the destination basename, `git` to `true`, and `generate` to the canonical runner. Accepts an optional extension name in `extension`. | Returns `{ ok, directory, files, version }` on success and throws on failure. |
| `await validateDocument(options)` | Takes Markdown `content` and optional parsed registry `extensions`, defaulting to `[]`. | Returns `{ ok, valid, type, errors, warnings }`, with `ok` set only for `valid === true`. |
| `await verifyRegistry(options)` | Takes a parsed `lock` and optional parsed registry `extensions`, defaulting to `[]`. Composes extensions as repository layers over core. | Returns the canonical lock verdict, including integrity fields, plus `ok` and `specVersion`. |
| `runConformance()` | Executes `conformance --engine` with a 120-second timeout. | Returns `{ ok, exitCode, signal, output, error }`. The runner throws on a spawn error or timeout. |

The runner uses the current Node executable, passes arguments as an array, and defaults to a 30-second timeout and a 4 MiB output buffer. [Capability implementation](../../capability/index.mjs) · [Canonical runner](../../capability/toolchain.cjs)

For CLI inputs and verdicts, see [Validation](../workflows/validation.md) and [Scaffolding](../workflows/scaffolding.md).
