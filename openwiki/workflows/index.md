---
title: SSSS Workflows
description: Find the commands for scaffolding projects, validating SSSS inputs, and checking a plugin update.
type: overview
tags: [ssss, workflows, cli]
---

# SSSS Workflows

The CLI declares `repair` and `scaffold` as write operations. It declares `status`, `validate`, `registry`, and `conformance` as read operations. [Plugin manifest](../../plugin.json)

- [Scaffolding](scaffolding.md) generates a standalone project.
- [Validation](validation.md) checks a document or registry lock and explains reference conformance.
- [Plugin maintenance](maintenance.md) covers engine pins, generated payloads, and repository gates.
- [Managed installation](../architecture/installation.md) inspects and repairs the selected brain.
