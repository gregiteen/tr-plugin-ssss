---
type: workflow
title: Scaffolding Workflow
description: Detailed guide to generating and managing SSSS project scaffolds using the canonical toolkit
tags: [ssss, scaffold, project-generation]
sources:
  - id: openwiki-source-c92c9cc8f2b690f4111cc8f0
    resource: repo://runtime/installation.cjs
  - id: openwiki-source-0f02475ab82f8d024c0027a1
    resource: repo://runtime/project-scaffold.mjs
generated: { by: "openwiki/0.7.3", at: "2026-11-08T04:03:23.249Z" }
verified:
  - by: openwiki/0.7.3
    at: 2026-11-12T21:01:58.582Z
---

# Scaffolding Workflow

The scaffolding workflow allows developers to generate complete SSSS projects using the canonical toolkit. It handles project setup, file generation, and validation.

## Workflow Steps

1. **Initialize Project**
   - Use the `scaffold` command to create a new project:
     ```bash
     npx @gregiteen/ssss-cli new --directory ./my-project
     ```
   - This creates a fully functional project directory with all required files.

2. **Validate Setup**
   - Verify the scaffolding using the `repair` command:
     ```bash
     total-recall ssss repair --scope project --json
     ```
   - Check for missing or modified files.

3. **Customize Project**
   - Add extensions through the CLI:
     ```bash
     total-recall ssss scaffold --extension my-extension
     ```
   - Modify project files while maintaining core SSSS contracts.

4. **Run Conformance Tests**
   - Validate setup against the reference suite:
     ```bash
     total-recall ssss conformance --json
     ```

## Core Capabilities

### Project Scaffolding
The `scaffoldProject` function ([repo://runtime/project-scaffold.mjs](repo://runtime/project-scaffold.mjs#L1-L9)) handles:
- Directory creation
- File generation
- Project validation

### Installation Validation
The installation module ([repo://runtime/installation.cjs](repo://runtime/installation.cjs#L1-L20)) ensures:
- Correct file paths
- Proper permissions
- Version consistency

## Best Practices
- Always validate generated projects
- Keep core files unchanged
- Use extensions for customization
- Regularly run conformance tests

For more details, see the [Capability Module](../architecture/capability.md) and [Quickstart Guide](../quickstart.md).
