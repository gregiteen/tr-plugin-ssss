# SSSS quick start

Validate structured documents, verify registry locks and scaffold a project with the pinned canonical SSSS engine.

[Plugin overview](../README.md)

## Prerequisites and limits

Use a compatible installed Total Recall host and its pinned `@gregiteen/ssss-cli` package. A registry lock is meaningful for the exact effective registry and extensions supplied.

## First workflow

From an empty disposable directory, create a local fixture.

```sh
printf '%s\n' '---' 'type: asset' 'name: sample' 'title: Demo asset' 'description: Synthetic validation fixture.' 'timestamp: 2026-11-21T00:00:00Z' 'mime_type: text/plain' 'encoding: utf-8' '---' 'Example' > asset.md
```

```sh
total-recall ssss validate --file ./asset.md --json
```

Run on a disposable SSSS document such as an `asset` with `name`, `title`, `description`, `timestamp`, `mime_type` and `encoding`. A passing verdict reports a valid SSSS type. Validation does not commit the document.

## Next workflow

```sh
total-recall ssss scaffold --directory ./new-app --json
```

Use a fresh child directory. Scaffolding creates a local starter project and reports its files. If a registry lock exists, verify it with `total-recall ssss registry --lock ./ssss-registry.lock.json --json`. Installation repair changes managed files and is a separate operation.

## Local verification

Executed `total-recall ssss validate --file asset.md --json` on the Mac. Synthetic asset validated as ssss:asset with zero errors and warnings (exit 0).

The installed validation command was aimed at a synthetic asset. Scaffold repair and live mutation were outside this check.

The image shows captured CLI or test output in a local viewer. Temporary paths may be abbreviated.

![Actual SSSS command output](evidence/quickstart-cli.png)
