# SSSS_PLUGIN — Development Plan

> **Project Prefix**: `SSSS_PLUGIN`
> **Kanban State**: In Progress
> **Author**: Codex
> **Date**: 2026-11-05
> **Based on audit**: SSSS_PLUGIN_AUDIT.md (Complete, 2026-12-05 reassessment)

## SSSS-P01 execution order

1. Finish the source and baseline audit, then update the five project files in order. Land the documentation through the repository-approved path before editing source. The harness owns commits for this assignment. Confirm the documentation revision on the upstream branch before beginning implementation.
2. In disposable global and project brains, exercise the supported lifecycle with the existing plugin and an older release. Trace the first writers of plugin provenance, the engine pin, the portable core and the managed scaffold through full and memory-only init, project provisioning, direct default/plugin/package updates, all-brain updates and automatic maintenance. Isolate the suspected consumer repin or dependency replacement after provisioning. Retain the existing exclusions and pinned portable source, and fix any reproduced drift at its writer.
3. Use the owner's installation module for the source and installed payload checks. Cover absent manifest-declared skill and required engine and scaffold files, inventory corruption, engine/bundle version skew, unsafe paths and conflicting unmanaged files. Report the required paths in dry-run init, add component identity to doctor, and replace the core startup help probe with the generic required installation verdict.
4. Verify clean global, project and memory-only init, prior-release upgrade, explicit missing-file failure, and preservation of authored wrappers, overlays and supported links through host entry points. Assert the package, engine, skill and scaffold identities after every writer, and confirm idempotent retry. Include owner cases and affected core host cases.
5. On the Mac mini, run `npm test`, `npm run check:ssss-conformance`, the affected core suites and the configured gates in monitored background runs. Record commands, exact source identity, actual logs and exits. Produce real owner and core tarballs, compare the bundled owner copy and declared dependency pins, and verify installation from the archives in an isolated brain. Inspect the canonical verdict field wherever a validator can exit 0 on an invalid result.
6. Record verification in the tracker, then land through review. When authorized, bump, publish, propagate and verify the coordinated release. Check global and project status and startup after rollout. Keep P02, P03 and later acceptance open pending their own evidence. Remove any temporary checkout or branch created for the assignment.

## Original implementation sequence

1. Implement the canonical capability and complete scaffold inventory. Test generated assets against the pinned upstream generator and exercise the generated project's conformance.
2. Implement the installation module. Verify source closure, scope destinations, preserve overlays and atomically publish managed assets. Add explicit repair for missing managed files.
3. Wire generic core lifecycle, upgrade, diagnostics and package validation. Remove the old per-skill init branch and SSSS-specific portable maintenance from core. Reuse the standalone scaffold and validator from the core entry points that need them.
4. Fix duplicate origin setup in plugin creation. Keep existing local origin semantics and make GitHub creation independent of adding that remote.
5. Hand-author the workbench, manifest and CLI docs. Ship through the normal scaffold sync and pins.
6. Verify clean install, previous installation upgrade, missing components, failed validators, owner/core suites, real pack inventory, browser behavior and affected code quality gates. Record actual results and source identity before completing the tracker.

## SSSS required installation and CLI acceptance — 2026-11-05

1. Reproduce drift in a disposable global/project brain. Trace the first writer between clean init, update, portable maintenance and ordinary scaffold use. Fix the owner/lifecycle source and prove authored overlays are preserved.
2. Run owner, canonical and affected core suites, then verify pack contents and an isolated clean install plus prior-install upgrade. Inject stale and missing files and verify explicit failure and authorized repair.
3. Record a fresh shared startup and per-scope CLI pass after the sanctioned rollout. Continue visual acceptance after lifecycle proof.

For SS-B01, prevent consumer discovery of managed assets, bind portable maintenance to the installed package, and stage a narrow repair for previously repinned scaffolds. Verify normal and previously corrupted installation, unrelated edit refusal, overlay preservation and a second pass without further writes.

For SS-B03, reuse host path verification in `status` and `repair`. Verify host provisioning against a real relocated scratch tree, reject unsafe targets, then verify the installed global and project commands on the Mini.

## Native Home and SSSS UI blocks — 2026-11-08

1. SH-01. Write root `DESIGN.md` with frontmatter tokens and named components (SS-R13).
2. SH-02. Hand-author `ui/home.js` as the native Home panel (SS-R11).
3. SH-03. Hand-author one block per operation in `ui/chunks/`, binding only the audited fields (SS-R12).
4. SH-04. Update the manifest (`ui.home`, `ui.design_tokens`, the `home` element, `auth`) and the package `files` (SS-R13, SS-R14).
5. SH-05. Add owner tests for the chunk contract, manifest wiring and design frontmatter.
6. SH-06. On the Mac mini: `npm test`, `total-recall plugin chunks validate` for each block, `total-recall plugin chunks coverage --plugin ssss --json`, and a rendered Home check in an isolated preview. Delete the superseded `ui/DESIGN.md`.
7. SH-07. Remove the card registration and unused module, update the Home contract test, and verify the owner tests, candidate recorder, and offline package.
8. SH-08. Replace form submission with explicit click and keyboard actions. Preserve structured negative verdicts and test the panel boundary.
9. SH-09. Add the document-diagnostics and registry-preflight blocks. Validate coverage and package inclusion. Verify installed command receipts against a disposable workspace.

## DOCS-QS-01 — Quick-start verification plan

1. Read the manifest, command help, and owner implementation.
2. Run the selected local CLI or isolated fixture and record its output and exit status.
3. Link the quick start and one shared capture, then verify all added relative links and whitespace. The [Quick start and screenshot](../../../QUICKSTART.md#local-verification) carries the outcome.

## RELEASE-02 steps

Repin to the published engine patch, refresh the scaffold, bump both plugin manifests, run owner gates, push the release and verify shared installation and status via the owning CLI.
