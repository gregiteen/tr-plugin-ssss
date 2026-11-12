---
type: workflow
title: Validation Workflow
description: Detailed process for validating SSSS documents and registries to ensure compliance with the canonical contract.
tags: [ssss, validation, quality]
sources:
  - id: openwiki-source-082f920c502f6365eb5fbe9c
    resource: repo://capability/index.mjs
  - id: openwiki-source-4fac6d67bc4ae44403aedb90
    resource: repo://plugin.json
generated: { by: "openwiki/0.7.3", at: "2026-11-08T04:03:23.249Z" }
verified:
  - by: openwiki/0.7.3
    at: 2026-11-12T21:01:58.582Z
---

# Validation Workflow
The validation workflow ensures that SSSS documents and registries comply with the canonical contract by leveraging the `validateDocument` and `verifyRegistry` functions from the capability module.

## Document Validation
SSSS documents (Markdown files) are validated against the canonical contract using the `validateDocument` function ([repo://capability/index.mjs](repo://capability/index.mjs#L30-L36)):

```javascript
import { validateDocument } from 'capability/index.mjs';

const { ok, errors } = await validateDocument({
  content: '# My Document',
  extensions: [] // Optional extensions
});
```

The validation process checks:
- Document structure and frontmatter
- Required fields and metadata
- Compliance with SSSS schema

## Registry Validation
Registry validation ensures that lock files match the composed registry layers using `verifyRegistry` ([repo://capability/index.mjs](repo://capability/index.mjs#L38-L48)):

```javascript
import { verifyRegistry } from 'capability/index.mjs';

const { ok, specVersion } = await verifyRegistry({
  lock: parsedLockFile,
  extensions: [] // Optional extensions
});
```
This process verifies:
- Core and extension registry layers
- Version compatibility
- Lock file integrity

## CLI Commands
The SSSS CLI provides built-in validation commands:

```bash
# Validate a document
total-recall ssss validate --file path/to/doc.md

# Verify a registry lock
total-recall ssss registry --lock path/to/lock.json
```

## Workflow Steps
1. **Prepare Inputs**: Ensure documents and lock files are properly formatted.
2. **Run Validation**: Use the CLI or direct API calls as shown above.
3. **Review Results**: Check the `ok` flag and any `errors` or `warnings`.
4. **Correct Issues**: Update documents or registries to resolve validation failures.
5. **Retry**: Re-validate until all issues are resolved.

## Best Practices
- Validate all documents before committing.
- Run registry checks when updating extensions.
- Integrate validation into CI/CD pipelines.
- Review warnings even if validation passes.

For related workflows, see [Scaffolding](../workflows/scaffolding.md) and the [Capability Module](../architecture/capability.md).
