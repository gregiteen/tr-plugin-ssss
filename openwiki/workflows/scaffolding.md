---
title: Scaffolding Workflow
description: Generate a standalone SSSS project with the canonical scaffolder and optional Total Recall wiring.
type: guide
tags: [ssss, scaffold, project-generation]
---

# Scaffolding Workflow

Run from the workspace that should contain the new project.

```sh
total-recall ssss scaffold --directory ./my-project --json
```

`--directory` is required. The destination must be a child path inside the current working directory, with an existing parent that resolves within the workspace. The destination can be absent or an empty real directory. A file, symlink, or nonempty destination causes the command to fail. The CLI defaults to a Git-initialized scaffold, with Total Recall wiring disabled. Add `--with-total-recall` to enable that wiring and `--extension <name>` to pass an extension name to the generator. [CLI handler](../../cli.mjs) · [Host scaffold wrapper](../../runtime/project-scaffold.mjs) · [Portable generator](../../capability/index.mjs)

The capability runs the pinned engine's `new` command in a temporary sibling directory, using the destination basename as the project name by default. It checks for `test/ssss-conformance.test.mjs` before moving the project into place. The successful JSON response includes `ok`, `directory`, `files` (excluding `.git/` entries), `version`, and `checkedAt`. The manifest gate directs raw `npx @gregiteen/ssss-cli new` requests to this plugin command. [Portable generator](../../capability/index.mjs) · [CLI handler](../../cli.mjs) · [Plugin manifest](../../plugin.json)

A generated project belongs to the caller. Use the [validation workflow](validation.md) to check documents and registry locks, and [managed installation](../architecture/installation.md) to inspect or repair the separate scaffold under the selected brain. [Capability contract](../../capability/BRICK.md) · [Installation runtime](../../runtime/installation.cjs)
