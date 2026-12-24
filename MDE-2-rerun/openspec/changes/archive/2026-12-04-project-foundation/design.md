# Design

## Context

The repository is the MontiGem 7.9.0-SNAPSHOT tutorial template: `models/Carrental.umlp`, package `carrental`, eight tutorial pages and one GUI test. The Angular shell `frontend/config/src/app/app.component.ts` imports the Carrental manager classes directly. `backend/src/main/resources/database.properties` configures an in-memory H2 database with a literal user and password.

The runtime loads `database.properties` as plain `java.util.Properties` (no placeholder syntax) and then copies the process environment over it. It skips an environment variable named `user` (every Unix shell sets `USER`) and maps `db_user` to the property `user`.

## Goals / Non-Goals

**Goals:** a buildable, startable FT-DT skeleton with the twin model; no tutorial code left in `backend/src`, `frontend/src`, `models`.

**Non-Goals:** creating the six twins, signal handling, any simulation behaviour, PostgreSQL or Docker deployment. Tutorial files outside the source roots that the step does not name (README, images under `frontend/config/src/assets`, root `build.gradle` training tasks, CI file) stay untouched.

## Decisions

1. **One diagram `models/Ftdt.umlp`, no package statement**, so the generator yields package `ftdt`, `FtdtManager` and `FtdtServerApplicationTOP`, mirroring how `Carrental` is generated today.

2. **Twin hierarchy:** `abstract MachineData` ← five abstract type classes ← one `…Twin` and one `…Snapshot` each. Table 3.1 attributes are declared once per type. "(none)" is an explicit enum constant `NONE`, which avoids `Optional` handling in `.gui`. No associations, so no association tables.

3. **Environment configuration relies on the runtime overlay.** `database.properties` holds only local defaults (`jdbc:h2:file:./data/ftdt`, `user=sa`, empty `password`); the environment variables `jdbc_driver`, `database_url`, `password` override them directly and the user is overridden with `db_user`. Alternatives rejected: `${VAR:default}` placeholders (not resolved by the runtime); Gradle resource filtering (bakes values, possibly secrets, into the jar); subclassing the database manager to honour `user` (replaces framework start-up code and would pick up the shell's `USER`). PLAN.md names the variable `user`; the difference is recorded in `AGENTS.md` for the deployment step.

4. **The database path is relative** to the working directory, so `bootRun` creates `backend/data/ftdt`. `.gitignore` gets `data/`.

5. **Server class:** HWC `FtdtServerApplication` extends the TOP class, `@PostConstruct init()` calls `super.init()` then an empty `initEntities()` hook for step 02. It declares no `@SpringBootApplication` of its own: the annotation of the generated base class is inherited and already scans the runtime service packages and `ftdt.service` and excludes the data source auto-configuration. Repeating it, as the template did, would need an import from a `jdbc` package and break the SEC-2 source check. The inherited list also names `umlp.frontend` and `service`, which hold no hand-written code. Unused chart imports are dropped.

6. **Angular shell** switches to `FtdtManagerClientImpl` and `FtdtComponentObserverManager`; the chart deserialiser registration and the bundle budget patch stay because later steps use charts. The page title becomes "FT-DT".

7. **Slow tests:** each Java module configures its `Test` tasks with `useJUnitPlatform` and `excludeTags 'slow'` unless the Gradle property `includeSlow` equals `true`.

8. **`SimConstants`** is a final class in `backend/src/main/java/ftdt/sim` without framework types. Powers are `double` watts, durations `long` simulated milliseconds, counts `int`. `OVERHEAT_TIMEOUT` and `RESTART_TIME` hold the undivided values; the multiplier is applied by the engine later.

## Risks / Trade-offs

- [Stale Carrental output in `build/` folders can break compilation] → run `gradle clean` before the verification build.
- [An unrelated environment variable named `password` or `database_url` would override the defaults] → runtime behaviour; documented in `AGENTS.md`.
- [Schema is only created once; later model changes do not migrate an existing `data/ftdt`] → delete `backend/data` after model changes; documented in `AGENTS.md`.
- [Removing the tutorial GUI test leaves the frontend without tests] → backend tests cover the model and constants; GUI tests arrive with the pages that need them.

## Migration Plan

No deployed instance and no data to migrate. Rollback is a git revert.
