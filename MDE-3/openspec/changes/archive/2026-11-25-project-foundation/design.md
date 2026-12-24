# Design

## Context

The repo is the MontiGem tutorial (`models/Carrental.umlp`, package `carrental`, Gradle modules `backend` and `frontend`). Generated code lives under `backend/build` and `frontend/build` and is never edited. The hand-written `frontend/config/src/app/app.component.ts` and `index.html` also name `Carrental…` classes (the generated manager and observer for the diagram), so they must follow the rename. See `PLAN.md` section 2 for project-wide decisions.

## Goals / Non-Goals

**Goals:** a building, bootable FT-DT skeleton; the Table 3.1 model; the standing rules available to every later proposal.

**Non-Goals:** twin instances (step 02), associations, MQTT, simulation logic, any UI beyond the start page.

## Decisions

- **Model layout:** `Ftdt.umlp` follows PLAN step 01 exactly. Machine-type attributes are declared once in an abstract class; concrete `…Twin`/`…Snapshot` classes are empty subclasses. Alternative (one class per machine with a `kind` field) rejected: Figure 3 wants five snapshot types and the generator then gives typed builders.
- **Package/manager names:** `umlp Ftdt` yields `ftdt`, `FtdtManager`, `FtdtServerApplicationTOP`; the rename comes from the diagram name, not by hand.
- **Database config:** `database.properties` reads the environment if MontiGem supports placeholders; otherwise the server class reads the environment before `super.init()`. To be confirmed on first build; the observable behaviour (environment wins, H2 file default) is fixed by the spec.
- **Datasource exclusion:** Spring's DataSource/Hibernate auto-configuration is excluded through `spring.autoconfigure.exclude` in `application.properties` instead of `exclude=` on the annotation, so no hand-written Java source contains the text "jdbc" (keeps the SEC-2 grep clean).
- **Slow tests:** a `test { useJUnitPlatform { excludeTags 'slow' unless -PincludeSlow=true } }` block in both modules.
- **Constants:** `ftdt.sim.SimConstants` as a final class with `public static final` fields; the machine list as an unmodifiable `List<String>` named `MACHINES`. Simulated-time constants in `long` ms.
- **Frontend config:** `app.component.ts` and `index.html` are hand-written (not generated) and are edited to use the Ftdt manager/observer classes and the title "FT-DT".
- **Rules documentation:** the standing rules go into `openspec/config.yaml` `context:` and the editable "Project Context" section of `AGENTS.md` (outside the managed blocks); `CLAUDE.md` is managed by the toolbox and untouched.

## Risks / Trade-offs

- [Generated names differ from expectation] → Build after the model change and inspect `backend/build/umlp2java` before writing dependent code.
- [Removing `SOL` markers can break generated TOP overrides] → Remove carefully, then run `gradle build -x testApp`.
- [PostgreSQL 63-byte identifier limit] → Run the `umlp-database-schema` check on `Ftdt.sql`.
- [Frontend config files were missed by the plan's grep] → Task 4.2 greps `frontend/config/src` too.
