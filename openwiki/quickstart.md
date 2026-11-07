---
type: integration
title: OpenWiki Quickstart
description: Learn how to navigate and use the OpenWiki to document software projects effectively. Includes essential commands and examples for writing, validating, and managing documentation.
tags: [documentation, wiki, quickstart]
verified:
  - by: openwiki/0.7.3
    at: 2026-11-06T06:30:46.082Z
sources:
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
generated: { by: "openwiki/0.7.3", at: "2026-11-06T06:30:46.082Z" }
---

# OpenWiki Quickstart

The OpenWiki provides a structured way to document software projects directly within the repository. Here's how to get started:

## Basic Usage

### Write a New Page
Create a new Markdown file under `/openwiki/` with valid frontmatter. Example:

```markdown
---
type: concept
title: OpenWiki Overview
description: Guide to using the OpenWiki system for repository documentation
tags: [documentation, wiki]
---

# OpenWiki Overview

Content here...
```

### Validate Content
Use the following commands to validate pages:

```bash
total-recall ssss validate --file /openwiki/quickstart.md --json
```

### Scaffold New Pages
Generate new page templates with:

```bash
total-recall ssss scaffold --directory new-page --json
```

## Key Features

- Structured frontmatter for better organization
- Integrated validation system
- Automatic scaffold generation
- Centralized documentation repository

## Best Practices

1. Always validate new pages before committing
2. Use meaningful tags for better searchability
3. Keep documentation up-to-date with code changes
4. Follow the frontmatter structure
5. Link related pages using relative paths

<!-- openwiki: broken internal link [/openwiki/architecture.md] link "/openwiki/architecture.md" is root-absolute, which no real consumer resolves against the repository root (not a coding agent reading the page, not GitHub's Markdown renderer, not a local viewer); use a path relative to this file instead. Fix the href or restore the target, then delete this comment. -->
For advanced usage and troubleshooting, refer to the [OpenWiki Architecture](/openwiki/architecture.md) page.
