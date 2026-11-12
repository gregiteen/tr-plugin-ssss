---
type: module
title: Capability Module
description: Exported functions and their usage for interacting with the SSSS engine
tags: [ssss, capability, validation]
verified:
  - by: openwiki/0.7.3
    at: 2026-11-08T04:03:23.249Z
sources:
  - id: openwiki-source-f4395c4071124182948f42ff
    resource: repo://capability/BRICK.md
  - id: openwiki-source-082f920c502f6365eb5fbe9c
    resource: repo://capability/index.mjs
  - id: openwiki-source-71283eb228367742912d0340
    resource: repo://capability/toolchain.cjs
generated: { by: "openwiki/0.7.3", at: "2026-11-08T04:03:23.249Z" }
---

# Capability Module

The Capability module provides a set of functions for interacting with the SSSS engine, including project scaffolding, document validation, registry verification, and conformance testing. It uses the pinned canonical engine dependency from the plugin package manifest.

## Functions

### `canonicalToolchain()`
Resolves the pinned engine, registry version, and executable from the installed package.

- **Returns**: An object containing:
  - `root`: The root directory of the canonical SSSS package
  - `entry`: The path to the main executable script
  - `version`: The package version
  - `specVersion`: The specification version from the core registry

### `scaffoldProject(options)`
Generates a complete standalone project in the specified directory.

- **Parameters**:
  - `directory`: Absolute or caller-relative directory path (required)
  - `name`: Optional project name
  - `extension`: Optional extension to include
  - `git`: Boolean flag to control Git repository initialization (default: true)
  - `generate`: Function to run the canonical generator (default: `runCanonical`)

- **Returns**: An object containing:
  - `ok`: Boolean indicating success
  - `directory`: The target directory path
  - `files`: Array of generated file paths
  - `version`: The SSSS version used

### `validateDocument(options)`
Validates Markdown content against the canonical document contract.

- **Parameters**:
  - `content`: Markdown content to validate
  - `extensions`: Optional array of parsed extension registry objects

- **Returns**: An object containing:
  - `ok`: Boolean indicating validity
  - `valid`: Raw validity result
  - `type`: Document type
  - `errors`: Array of validation errors
  - `warnings`: Array of validation warnings

### `verifyRegistry(options)`
Compares a lock file against the composed registry.

- **Parameters**:
  - `lock`: Parsed lock file object
  - `extensions`: Optional array of parsed extension registry objects

- **Returns**: An object containing:
  - `ok`: Boolean indicating validity
  - `valid`: Raw validity result
  - `specVersion`: The specification version
  - Additional verification result fields

### `runConformance()`
Runs the reference engine conformance suite.

- **Returns**: An object containing:
  - `ok`: Boolean indicating success
  - `exitCode`: Process exit code
  - `signal`: Termination signal (if any)
  - `output`: Standard output
  - `error`: Error message (if any)

## Usage

Import the functions from `capability/index.mjs`:

```javascript
import { scaffoldProject, validateDocument } from 'capability/index.mjs';

// Scaffold a new project
const { ok, files } = scaffoldProject({ directory: './my-project' });

// Validate a document
const { ok, errors } = await validateDocument({ content: '# My Document' });
```

The capability uses the local canonical package and requires no credentials. Repository authors own generated projects. Use the returned validity and success fields to decide whether to proceed with operations.
