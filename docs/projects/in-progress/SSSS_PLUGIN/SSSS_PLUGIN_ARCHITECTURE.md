# SSSS_PLUGIN — Architecture

> **Project Prefix**: `SSSS_PLUGIN`
> **Kanban State**: In Progress
> **Author**: Codex
> **Date**: 2026-11-05
> **Based on audit**: SSSS_PLUGIN_AUDIT.md (Complete, 2026-12-05 reassessment)

The canonical package is the sole authority for the skill, project generation, registry composition, document validation and conformance (S-R1–S-R4). A pinned generated scaffold inventory includes every file produced by the canonical generator, including dotfiles. Build and package checks compare the inventory to that generator. Template files live under the selected brain's `scaffolds/ssss/` and carry an integrity receipt. They are installation assets outside the live memory vault.

The standalone capability exposes canonical scaffold generation and validation with explicit inputs. Total Recall's required-plugin host verifies the package and invokes a declared synchronous installation module from its trusted scaffold bundle. The module owns source completeness, managed template installation, skill updates and diagnostics. An existing skill wrapper stays in place. Managed core updates and scaffold publication use staging. Invalid, unmanaged or redirected paths fail before an asset replacement. The hook returns structured verdicts and is called for global and project brains by existing initialization and update paths. Startup and doctor run the inspect side. Scheduled skill maintenance remains an existing host lifecycle and delegates SSSS enrollment behavior to the owner.

The CLI runs operations with typed arguments and distinct read/write effects. Validator output excludes document bodies. The lock verdict comes from the canonical registry implementation. Conformance runs the canonical executable with a bounded invocation and handles process failures. The native Home uses the authenticated command bridge and selects the current repository by default. Installation uses the artifacts and existing skill metadata.

The plugin and core currently pin engine 0.14.8. Core's memory engine uses that package and its existing locked registry. Current source and inventory checks cover parts of the distribution. The packed-source gate must verify the required owner artifacts and pinned dependency together. Private repository creation is independent of source push. Core's plugin creator assigns one local origin before remote creation. P03 retains regression verification (S-R6).

## Required installation boundary after the 2026-12-05 reassessment

The host's list of 13 default plugins includes `ssss`. The generic loader uses a separate bootstrap-required ID constant and reads `runtime.modules.installation` from the installed manifest. Use the constant as explicit host policy if retained. A discovery-based replacement must fail when an expected manifest is absent. Host responsibilities are selecting and validating the trusted package, resolving shared and project locations, invoking the lifecycle, and surfacing returned verdicts. The owner provides payload inventory, scope-aware inspection, installation, repair and maintenance.

Use the same hook contract for full and memory-only init, project provisioning and supported upgrades. Dry-run init needs a read-only description of the required artifacts and paths. Doctor and startup consume the owner report, including a per-component failure and provenance for plugin, engine, portable skill and scaffold. The named binary help probe in startup is residual host integration logic. Canonical memory and registry contracts stay in core.

Owner bundle content and its manifest-declared wrapper ship with the owner. The engine package supplies the canonical installed skill and spec at the coupled release pin. The managed skill's portable core and the managed starter tree have separate identities. The wrapper and other authored skill overlays survive managed refresh. The scaffold receipt permits a verified managed transition and the documented recovery of the earlier updater rewrite. A valid project link to the shared skill stays linked.

Dependency and plugin distribution must coordinate with required lifecycle checks when either changes the engine or owner source. Keep managed scaffold templates out of consumer updates. Verify writer ordering and the final scoped verdict. Synchronize the core bundle and lock from the verified owner release so a successful local link does not mask bundled drift.

## SSSS required installation and CLI acceptance — 2026-11-05

Use the canonical package as the authority for the engine, registry, portable core and scaffold receipts. Keep owner staging and host-required lifecycle idempotent. Upgrade and portable maintenance must select the same artifact and managed files. Verification compares source, packed artifacts and installed global/project paths independently.

Treat the scaffold as a generated install asset. The host updater excludes its managed tree from dependency discovery. The owner recognizes the former npm pin rewrite only if reversing that change recovers the recorded package hash and other receipt entries match. A staged replacement retains the former directory and refuses unmanaged files. Portable enrollment retains its consent and targeting while the installed owner selects the packaged portable core as the content source.

The CLI requests the host's canonical required-installation paths when available. Older hosts keep their existing explicit scope. The owner continues to check the resolved directories, asset paths and receipts.

## Native Home and SSSS UI blocks — 2026-11-08

`ui/home.js` defines `tr-ssss-home`, declared as element `home` of kind `panel` and named by `ui.home`. It runs every operation through the authenticated bridge `this.host.run(operation, [...args, '--json'])`. Opening the panel runs only the read `status`. Every write (`repair`, `scaffold`) and every slow or input-driven read (`validate`, `registry`, `conformance`) starts from an operator action. Each result is parsed and rendered field by field, as listed in the audit's field table. A missing bridge, an unparsable reply or a reply without a boolean `ok` is shown as unavailable. The native Home takes the retired card's place in the manifest and package.

Root `DESIGN.md` is the single design source. Frontmatter defines the ink, panel, line, paper, quiet, amber and gold palette, the pass and fail tones, heading, body and evidence type styles, spacing, radii and the named components `ledger-sheet`, `ledger-slot`, `evidence-readout`, `field-pointer`, `verdict-pass` and `verdict-fail`. The Home's shadow styles read the published `--color-*`, `--typography-*`, `--spacing-*`, `--radius-*` and `--component-*` variables, falling back to the same literal values when no design is published.

The core blocks in `ui/chunks/` (`status`, `repair`, `validate`, `registry`, `scaffold`, `conformance`) describe what each operation checks and which output fields carry its verdict. Each names `panel: home` so the composed page can place the live panel beside it.

## Installed workflows

Use explicit buttons and an Enter handler that validate the form and invoke the existing command bridge. Project structured negative verdicts from the owning command and reserve the unavailable state for requests without a verdict. Additional workflow blocks reuse existing operations and validated JSON pointers.

## DOCS-QS-01 — Workflow evidence boundary

The owner README links to authored documentation under `docs/`. The quick start describes local execution separately from configured runtime behavior. The installed validation command was aimed at a synthetic asset. Scaffold repair and live mutation were outside this check. The capture is stored once and linked from the [Quick start and screenshot](../../../QUICKSTART.md#local-verification).

## RELEASE-02 release scope

The existing engine release helper accepts the owner checkout for bundled installs. The plugin manager installs the released plugin at shared scope, and the SSSS CLI repairs and verifies only globally managed assets for this distribution. The owner generator remains the authority for scaffold and skill receipts.
