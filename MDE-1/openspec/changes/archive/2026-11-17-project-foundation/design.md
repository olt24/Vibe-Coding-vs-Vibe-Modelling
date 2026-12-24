# Design

## Context

The repository is the MontiGem tutorial template: diagram `Carrental` in `models/Carrental.umlp`, server class `carrental.CarrentalServerApplication`, three tutorial commands under `backend/src/main/java/carrental/commands`, tutorial pages and HWC in `frontend/src/main`, and `database.properties` pointing at `jdbc:h2:mem:umlpdb`. See proposal.md for motivation. `PLAN.md` (Overview, Decisions, step 01) fixes the target; this design only records how step 01 is carried out.

Constraints: generated code under `backend/build/` and `frontend/build/` and all `...TOP.*` files are never edited; hand-written code lives in `models/`, `backend/src/main/java`, `frontend/src/main/java`, `frontend/src/main/gui` and tests; the project is built with `gradle`, not `gradlew`; a model change needs a backend restart; the frontend must stay JSweet-safe.

## Goals / Non-Goals

**Goals:**
- A compiling, bootable FT-DT skeleton with the full twin data model and no remnants of Carrental.
- Standing rules available to every later OpenSpec proposal (`openspec/config.yaml`) and to every agent (`AGENTS.md`).

**Non-Goals:**
- Creating the six live twins at start-up (step 02), MQTT, simulation, run entities, real UI pages.
- Any association in the model.

## Decisions

1. **One diagram, one manager.** `models/Ftdt.umlp` replaces `Carrental.umlp` (`umlp Ftdt`, package `ftdt`), giving `FtdtManager` and `FtdtServerApplicationTOP`. Alternative: keep Carrental alongside; rejected, the tutorial domain is not part of FT-DT and a second diagram would create a second manager.
2. **Hierarchy as in PLAN.md.** `abstract MachineData` with `machineName`, `state`, `timestamp`; one abstract class per machine type; a `...Twin` and `...Snapshot` leaf per type. Defaults are written as attribute initialisers in the model, so builders need no explicit initial values. Alternative: one flat class with all attributes; rejected, it would blur which Table 3.1 attributes belong to which type.
3. **`NONE` constants** in `Colour`, `Branch`, `GripperPosition` model the SRS initial value "(none)" without optional handling in `.gui`.
4. **Server class move.** `ftdt.FtdtServerApplication` extends the generated `FtdtServerApplicationTOP`, with `scanBasePackages = "ftdt.service"` (the package is created later; an empty scan target is fine). Hand-written `SimConstants` lives in `ftdt.sim` and is not scanned.
5. **Tutorial removal is a deletion, not a rewrite.** The `carrental` backend package, `Car*`, `Customer*`, `SimpleCarList` GUI files, their HWC, the GUI test and the redirect to `gui/SimpleCarList` are removed; `guiCreateModels` becomes `[]`. `NavContainer` stays; `Start` shows only "FT-DT" inside it.
6. **Configuration through the environment with defaults.** `database.properties` takes the four variables from the environment and falls back to `jdbc:h2:file:./data/ftdt`. The exact placeholder mechanism (property placeholders vs. a small hand-written reader) is chosen by what the generated server already supports; to be checked in the first task, because the template reads this file through generated code.
7. **Slow-test tag** is implemented in the Gradle test configuration (`useJUnitPlatform { excludeTags 'slow' }` unless `-PincludeSlow=true`).
8. **Standing rules** from PLAN.md Overview are copied into `openspec/config.yaml` `context:` (string, below 50 KB) and the editable "Project Context" section of `AGENTS.md` (above the managed block), together with Table 1.2 and Table 1.3.

## Risks / Trade-offs

- [Generator rejects an initialiser or abstract/inheritance combination] → Build after each model edit (`gradle :backend:build -x test`) and run the 63-byte schema check on `Ftdt.sql` (standing rule 3).
- [Deleting tutorial files leaves dangling references in routing or `AppGemModuleConfig.ts`] → Run `gradle :frontend:sync_gui2java2ts` and the full `gradle build -x testApp`, then `grep -ri carrental backend/src frontend/src models`.
- [Existing `data/` or in-memory defaults hide a schema problem] → Verify first-start schema creation against a fresh `data/ftdt`.
- [`SimConstants` values read wrongly from the SRS] → The PDF in `material/` is the source of truth; values are checked against it when the constants are written.
