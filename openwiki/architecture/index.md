---
title: SSSS Plugin Architecture
description: Find the boundaries between the portable capability, host installation hooks, and dashboard Home.
type: architecture
tags: [ssss, architecture, total-recall]
---

# SSSS Plugin Architecture

The `ssss` manifest declares `cli.mjs` as the command handler, `capability/index.mjs` as the portable capability, and `installation` and `project-scaffold` as the runtime modules. It lists `total-recall auth session` and `total-recall decision status` in `reuse.commands`. The CLI dispatches the six SSSS operations to the capability or runtime modules. [Plugin manifest](../../plugin.json) · [CLI handler](../../cli.mjs)

- [Capability module](capability.md) for engine resolution and the in-process API.
- [Managed installation](installation.md) for payload verification, scoped repair, and skill maintenance.
- [Dashboard Home](home.md) for the authenticated command bridge and UI blocks.
