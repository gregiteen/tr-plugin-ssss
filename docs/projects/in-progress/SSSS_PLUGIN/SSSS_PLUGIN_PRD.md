# SSSS_PLUGIN — PRD

> **Project Prefix**: `SSSS_PLUGIN`
> **Kanban State**: In Progress
> **Author**: Codex
> **Date**: 2026-11-05
> **Based on audit**: SSSS_PLUGIN_AUDIT.md (Complete, 2026-12-05 reassessment)

| ID | Requirement | Acceptance |
| --- | --- | --- |
| S-R1 | Every Total Recall installation includes the required SSSS integration plugin, the canonical portable skill and the full project scaffold (S-001, S-002). | Clean global, project and memory-only initialization, supported prior-install upgrades and doctor verify the required package and installed payloads. Both forms of dry-run init list the required payload and destination without writing files. Missing, corrupt or incompatible required components produce a nonzero exit with the failing component and path. |
| S-R2 | Use the canonical engine and generator (S-003, S-007). | Generate and test a real standalone scaffold from the pinned engine package. Reject an existing nonempty destination and preserve local skill wrappers and live vault data. |
| S-R3 | Give operators and agents truthful validation (S-003, S-005). | Require `valid: true` for canonical document and registry verdicts. The owner CLI exits nonzero for invalid verdicts. Conformance and installation have their own results. Include invalid document, tampered lock and missing payload cases. |
| S-R4 | Make the plugin the sole owner of SSSS installation, diagnostics and maintenance (S-004). | The host invokes a generic required-plugin loader and lifecycle. One shared plugin install serves each machine. Global and project brains have checked starter assets and skill files, and upgrades retain authored wrappers, overlays and existing supported links. |
| S-R5 | Provide a functional SSSS workbench (S-005). | The native Home reads actual installation state and exposes scoped verify, repair and scaffold actions. Verify responsive behavior and errors in a browser. |
| S-R6 | Fix plugin creator remote setup (S-006). | The private GitHub repository and its local origin can both exist after one command with a truthful successful result. Regression test avoids remote mutations. |

Required SSSS source is available offline after installation. Engine, scaffold and skill operations require no provider credentials. The dashboard Home uses the host's authenticated session.

## SSSS-P01 acceptance after the 2026-12-05 reassessment

- Doctor and startup use the same owner verdict. Doctor reports plugin version/source, engine and spec identity, and each scope's skill and scaffold identity and health. A raw help probe supplies no installation or validation evidence.
- Check the actual owner archive, core archive and isolated installed files. The owner publishes the starter inventory and manifest-declared skill wrapper. The pinned dependency supplies the canonical portable skill payload. The bundled owner copy, dependency pin and generated inventories must agree.
- Upgrade with the previous release's valid receipt, a supported local wrapper and authored overlay. Preserve the authored bytes and verify current managed payloads after all writers run, including dependency and plugin updates. A repeat run preserves the result. Verify required-file omissions, corrupt or version-skewed sources, and refusal to replace conflicting unmanaged files.
- P01 covers installation health and lifecycle. P02 keeps full scoped standalone scaffold, validation and diagnostics acceptance. P03 keeps the plugin creator regression. The Home and rollout items retain their own evidence.

## SSSS required installation and CLI acceptance — 2026-11-05

**SS-R7 (SS-B01/SS-B02).** A clean and upgraded install must pass the required-plugin startup gate and scoped SSSS status, and remain healthy after supported update/maintenance. Managed files match canonical source, authored overlays survive, and stale/missing payload reports identify the failed component. Pin agreement and package/source identity must be recorded.

**SS-R8.** Validate, registry, scaffold, repair and conformance each require their own evidence. Invalid document, incompatible registry, unsafe destination and failed repair must remain nonzero. Verify the Home after owner and installed-host lifecycles succeed.

**SS-R9.** Ordinary package maintenance must leave managed scaffold bytes intact. Recover prior updater drift only when the receipt and all unrelated files match, retain the replaced scaffold for recovery, and reject arbitrary edits. Maintenance and installation must derive the managed portable core from the same installed package.

**SS-R10.** Installed `status` and `repair` use the host-verified shared directory after relocation. Unsafe directories and links in managed assets still fail.

## Native Home and SSSS UI blocks — 2026-11-08

**SS-R11 (H-001).** The Home is a native panel that reads `status --json` when it opens and shows the parsed engine, spec, skill and scaffold readings. Without a bridge, or after a failed read, it says the reading is unavailable and keeps no stale values. Repair, scaffold, validate, registry and conformance run only when the operator acts, and each shows its own parsed verdict.

**SS-R12 (H-001).** Each of the six declared operations has a portable block in `ui/chunks/` that uses the frontmatter contract, names its operation and binds verified output pointers. Additional diagnostics blocks follow the same contract. Each block body is raw, scriptless HTML and refers live work to the `home` panel.

**SS-R13 (H-002).** Root `DESIGN.md` carries frontmatter tokens and named components. The Home and blocks style themselves from the published variables and `data-design-component` recipes. `ui.design_tokens` is `DESIGN.md` and the package includes `DESIGN.md` and `ui/`.

**SS-R14 (H-003).** The manifest declares `{"plugin":"auth","methods":["passkey","google-oauth2"],"session_verification":true}`.

**SS-R15.** Package the authenticated Home, root design, six operation blocks and two diagnostics blocks as the SSSS interface.

## Installed workflows

Validate, verify the lock, create a scaffold and run conformance through the authenticated Home. Support click and keyboard activation, and keep negative validation findings distinct from a transport failure. Provide dedicated blocks for diagnosing document errors and checking the effective workspace registry.

## DOCS-QS-01 — Quick-start acceptance

Link the owner explanation to a repeatable first workflow and a useful next workflow. Describe prerequisites, output, and the boundary between local reads, writes, and provider use. The evidence must say which behavior was actually exercised. See [Quick start and screenshot](../../../QUICKSTART.md#local-verification).

## RELEASE-02 requirement

Carry the published engine patch in the shared plugin dependency pin, lockfile, and generated scaffold. The plugin status must verify the matching engine and managed assets. Host application dependency upgrades and production vault changes are outside this release.
