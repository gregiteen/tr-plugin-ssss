# SSSS_PLUGIN — PRD

> **Project Prefix**: `SSSS_PLUGIN`
> **Kanban State**: In Progress
> **Author**: Codex
> **Date**: 2026-11-05
> **Based on audit**: SSSS_PLUGIN_AUDIT.md (Complete, new owner repository)

| ID | Requirement | Acceptance |
| --- | --- | --- |
| S-R1 | Every Total Recall installation includes the required SSSS integration plugin, the canonical skill and the full project scaffold (S-001, S-002). | Clean global and project initialization, memory-only initialization, upgrades and doctor verify the package and installed payloads. Omit a required file and observe an explicit failure. |
| S-R2 | Use the canonical engine and generator (S-003, S-007). | Generate and test a real standalone scaffold from the pinned engine package. Reject an existing nonempty destination and preserve local skill wrappers and live vault data. |
| S-R3 | Give operators and agents truthful validation (S-003, S-005). | Document, registry lock and engine checks return structured verdicts with failing process exits. Include invalid document, tampered lock and missing payload cases. |
| S-R4 | Make the plugin the sole owner of SSSS installation and maintenance (S-004). | Host uses a generic required-plugin hook. One shared plugin install per machine. Scoped skills and starter assets are provisioned through the same owner. |
| S-R5 | Provide a functional SSSS workbench (S-005). | Card reads actual installation state and exposes scoped verify, repair and scaffold actions. Responsive behavior and errors are verified in a browser. |
| S-R6 | Fix plugin creator remote setup (S-006). | The private GitHub repository and its local origin can both exist after one command with a truthful successful result. Regression test avoids remote mutations. |

Required SSSS source is available offline after installation. No credential or provider account is required for this plugin.

## SSSS required installation and CLI acceptance — 2026-11-05

**SS-R7 (SS-B01/SS-B02).** A clean and upgraded install must pass the required-plugin startup gate and scoped SSSS status, and remain healthy after supported update/maintenance. Managed files match canonical source, authored overlays survive, and stale/missing payload reports identify the failed component. Pin agreement and package/source identity must be recorded.

**SS-R8.** Validate, registry, scaffold, repair and conformance are separate evidence. Invalid document, incompatible registry, unsafe destination and failed repair must remain nonzero. Verify the card only after owner and installed-host lifecycles succeed.

**SS-R9.** Ordinary package maintenance must leave managed scaffold bytes intact. Recover prior updater drift only when the receipt and all unrelated files match, retain the replaced scaffold for recovery, and reject arbitrary edits. Maintenance and installation must derive the managed portable core from the same installed package.

**SS-R10.** Installed `status` and `repair` use the host-verified shared directory after relocation. Unsafe directories and links in managed assets still fail.
