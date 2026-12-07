---
title: SSSS Agent Skill
description: Locate the packaged SSSS skill and use its command and release guidance.
type: reference
tags: [ssss, agents, skills, distribution]
---

# SSSS Agent Skill

The plugin declares skill `ssss` at `./skills/ssss/SKILL.md`, and the package includes `skills/`. The packaged skill directs agents to `total-recall ssss --help` and the six plugin operations. The manifest gate directs `npx @gregiteen/ssss-cli new` and its `npx --yes` form to `total-recall ssss scaffold --directory <folder> --json`. [Skill](../../skills/ssss/SKILL.md) · [Plugin manifest](../../plugin.json) · [Package manifest](../../package.json)

The skill's release instructions pair a plugin carrying the new engine pin with scoped `ssss repair` and `ssss status` checks for managed brain assets. The installation runtime reads the canonical portable skill payload from the pinned engine package's `skills/ssss`. See [Managed Installation](../architecture/installation.md) for those assets and [Plugin Maintenance](../workflows/maintenance.md) for generator parity and verification. [Skill release guidance](../../skills/ssss/SKILL.md) · [Installation runtime](../../runtime/installation.cjs)
