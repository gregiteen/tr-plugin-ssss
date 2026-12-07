---
title: SSSS Dashboard Home
description: Use the native SSSS Home and its operation blocks through the authenticated Total Recall dashboard.
type: guide
tags: [ssss, dashboard, home, ui-chunks]
---

# SSSS Dashboard Home

The manifest registers `home` as a panel with custom element `tr-ssss-home` from `ui/home.js`. It declares the Auth plugin with `passkey`, `google-oauth2`, and session verification. The manifest loads design tokens from root `DESIGN.md`. The native Home is the current UI entry point. The legacy card and `ui/DESIGN.md` have been removed. [Plugin manifest](../../plugin.json) · [Home panel](../../ui/home.js) · [Design tokens](../../DESIGN.md) · [Home contract tests](../../test/ui-home.test.mjs)

Home runs `status --scope auto --json` on opening and refreshes status when the scope changes. The scope selector maps **Current brain**, **Project**, and **Shared** to `auto`, `project`, and `global`. The remaining operations start from a button or, for a text input, Enter after form validity checks. Document and registry forms each offer one optional extension registry path. The scaffold form offers an optional extension name and an unchecked **Include Total Recall wiring** checkbox. [Home panel](../../ui/home.js)

Each command runs through the host bridge with `--json`. If the bridge throws with a structured `ok: false` report, Home can render the verdict and fields. Missing bridges and unreadable replies surface as unavailable. Installation checks clear the old readings before requesting a new result. [Home panel](../../ui/home.js) · [Interaction tests](../../test/ui-home.test.mjs)

Eight portable blocks cover the six operations in [`ui/chunks/`](../../ui/chunks/). Each names `panel: home` and declares operation result pointers in `data`. The two additional blocks explain [document validation findings](../../ui/chunks/validation-diagnostics.md) and [workspace registry preflight](../../ui/chunks/workspace-registry-preflight.md). [Chunk contract tests](../../test/ui-home.test.mjs)
