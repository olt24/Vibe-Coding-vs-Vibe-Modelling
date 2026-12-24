<!-- SE-AI-TOOLBOX-PROFILE-CONTEXT-START (DO NOT EDIT THIS MANAGED BLOCK) -->
# MontiGem Profile Context

> **IMPORTANT NOTICE FOR DEVELOPERS:**
> Please ALWAYS document the specific context of this project in the editable project context below. AI agents read AGENTS.md on every request. If domain knowledge, terminology, or deviating architectural rules are missing there, the AI will make wrong assumptions.

You are an AI agent working on a MontiGem project. The general framework rules are not repeated here — they live in the skills installed below this section (start with `montigem-developer`, which orchestrates the rest). Read them before planning or editing.
<!-- SE-AI-TOOLBOX-PROFILE-CONTEXT-END -->

# Project Context

*This section is intentionally editable. Document the specifics of exactly this project here: domain knowledge, terminology, external systems, special workflows, and architectural deviations from the installed MontiGem skills.*

## System
FT-DT (Fischertechnik Production Line Digital Twin): mirrors the six-station line "Island 1" from MQTT data, simulates it, stores runs and suggests parameters. It only reads from the line (CON-3). No login (SEC-1), no personal data (CON-5).
Source of truth: the SRS PDF in `material/`; `PLAN.md` holds decisions, interpretations and the step order. Only `material/simple_process.csv` (M-1) is used besides the SRS.

## Standing rules
1. Exact identifiers from the SRS are used verbatim: machine names, signal names, attribute names of Table 3.1, run-parameter names of Table 3.2, and the constants of Table 1.3 as Java constants in `ftdt.sim.SimConstants`.
2. Machine lists in code and UI always use the process order of Table 1.2.
3. After every change to `models/Ftdt.umlp`, run `gradle :backend:build -x test`, then the 63-byte schema check of the `umlp-database-schema` skill on `backend/build/umlp2java/resources/Ftdt.sql`; it must print nothing. Name both ends of every association with short roles.
4. No hand-written SQL or JDBC anywhere (SEC-2); all persistence goes through generated managers/DAOs/builders. Builders get all mandatory fields before `build().get()`.
5. Backend log output uses `java.util.logging` (SLF4J is a no-op in MontiGem backends); `@Scheduled` bodies wrap everything in try/catch with a visible log line.
6. Frontend Java is JSweet-safe (no streams, no `List.of`, no `java.io`/`java.nio`, no threads); complex expressions are helper methods in the HWC class, not in `.gui`.
7. All "D"/"O" requirements are built inside the step of the capability they extend, with Must capabilities first.

## Machines (Table 1.2, process order)
| Machine | Type |
|---|---|
| `SortingLine01` | SortingLine |
| `VacuumGripper02` | VacuumGripper |
| `ConveyorBelt01` | ConveyorBelt |
| `VacuumGripper01` | VacuumGripper |
| `MultiProcessing01` | MultiProcessing |
| `HighBay01` | HighBay |

## Constants (Table 1.3)
| Name | Value |
|---|---|
| `IDLE_ENERGY_USAGE` | 24 W |
| `ACTIVE_ENERGY_USAGE` | 120 W |
| `RESTART_ENERGY_USAGE` | 60 W |
| `HEAT_THRESHOLD` | 20 |
| `COOLING_INTERVAL_MS` | 180000 ms (simulated) |
| `OVERHEAT_TIMEOUT` | 30000 ms (simulated), divided by the machine multiplier |
| `RESTART_TIME` | 5000 ms (simulated), divided by the machine multiplier |
| `MAX_PACKETS` | 100 |
| `K` | 5 |
| `PREDICTION_RANDOM_SAMPLES` | 1000 |

## Layout and commands
- Hand-written code only in `backend/src/main/java`, `frontend/src/main/java`, `frontend/src/main/gui`, `frontend/config`, `models/` and tests; never edit `*/build/` or generated `...TOP` files.
- Backend plain Java lives in `ftdt.sim`, `ftdt.ingest`, `ftdt.opt`, `ftdt.replay` (no framework types); Spring beans live in `ftdt.service`, the only hand-written package in `scanBasePackages`.
- `gradle build -x testApp`, `gradle :backend:test`, `gradle :frontend:test`, `gradle :backend:bootRun`, `gradle :frontend:runApp` (use `gradle`, not `gradlew`). Tests tagged `slow` run only with `-PincludeSlow=true`.
- Persistence of live values: `ftdt.service.LiveTwinSync` flushes `TwinState` to the live twins every 200 ms, stores snapshots and activity samples every second, and at start-up resumes from the latest snapshots before it starts the MQTT subscriber. Snapshot tables grow without limit; never load a whole snapshot list as objects (use `getIDs()` and load single objects). A test boots the whole application on its own H2 file by serving `database.properties` through the context class loader (`LiveTwinSyncApplicationTest`).
- Ingestion: `ftdt.service.MqttSubscriber` subscribes to `PLC/#` on `MQTT_BROKER_URL` (default `tcp://localhost:1883`), feeds the shared `MessageProcessor` bean and logs counts every 10 s; scheduling is enabled in `IngestionConfiguration`. The backend never publishes (CON-3). Broker and load tests are tagged `slow`, need Docker and run with `gradle :backend:test -PincludeSlow=true` (the load test takes 10 minutes). The runtime is Spring Boot 3.5, not 2.7.
- Replay source (never part of the backend): `gradle :backend:bootJar`, then from the repo root `java -Dloader.main=ftdt.replay.ReplayMain -cp backend/build/libs/backend-<version>.jar org.springframework.boot.loader.PropertiesLauncher`; settings `MQTT_BROKER_URL`, `REPLAY_FILE`, `REPLAY_ENABLED`, `REPLAY_REPETITIONS`. Local broker: `docker run --rm -p 1883:1883 eclipse-mosquitto:2 mosquitto -c /mosquitto-no-auth.conf`; on Windows run `mosquitto_sub` with `docker exec` in that container.
- Frontend Java: JSweet transpiles `LocalDateTime` getters (`getHour()` and the others) to UTC getters, but server timestamps arrive as local time. Format times with a `@jsweet.lang.Replace` method that uses the local `Date` getters (see `gui.Monitoring.formatDateTime`). JVM tests do not catch this; check in a browser.
- DANGER (Windows): `frontend/build/app/hwc` and `frontend/build/hwc` are junctions into `frontend/src/main/gui`. Gradle clean-up has deleted every `.gui`, `.scss` and routing file through them (2026-12-04, after a `.gui` file had been removed and `:frontend:runApp` was started). Before deleting or renaming GUI files, and before the next build or run after changing them, remove the links with `cmd /c rmdir frontend\build\app\hwc` and `cmd /c rmdir frontend\build\hwc` (this removes only the link); afterwards check that the sources are still there. Commit GUI sources early.
- `java` on PATH is a launcher: stopping a started `ReplayMain` needs the whole process tree (`taskkill /F /T`), otherwise it keeps publishing and locks the boot jar.
- The frontend build also transpiles hand-written backend Java and prints `internal transpiler error` for backend-only classes; the build still succeeds.
- Components (7.9.0): of the layout components only `GemButton` and `GemTreeNode` emit clicks (wrap a card in a button). `GemTimeSeriesChart` has no `chartType`, is at least 350px high and keeps its time axis in UTC; see `gui/Monitoring.scss`.
- JSweet silently drops the loop of a generic method that iterates a `List<T>` of its own type variable (2026-12-04, no error, JVM tests pass). Use the concrete element type, and check changed frontend logic in a browser or in `frontend/build/app/gui2java2ts/`.
- The GUI generator rejects calls of one helper with different literal arguments (`0x0001D`, "method overloading"); give each call its own helper.
- List attributes (7.9.0): each stored `add…` of the generated DB observer rewrites the whole list (and first rereads it). `ftdt.SimulationRunDbObserver` removes the reread; fill long lists with `NotificationScope.MINIMAL` and add only the last entry normally, as `ftdt.sim.RunStore` does.
- Mock test setups have no DAO factory, so hand-written code must not call `FtdtDAOFactory` outside DB observers.
- Mark backend-only hand-written classes `@jsweet.lang.Erased`; the frontend build transpiles the others.
- Singleton services (7.9.0): each method needs a hand-written command in `<pkg>/commands` named after the method (`StartRun`), with `doAction` marked `@BackendOnly`; call it with `SimulationService.executeStartRun(...)`. Create the singleton at start-up (`initEntities`), and in GUI tests activate the backend and read it once before a client does.
- Mock test setups answer singleton lookups by ID with "not found"; `ftdt.FtdtMock` corrects this.
- After model changes a full build can end with "JVM garbage collector is thrashing" or, in `gui2java2ts`, "Java heap space"; `gradle --stop` and building again works.
- Get `SimulationService` in components only through `gui.SimulationServiceAccess.service()`: overlapping calls of the generated `getSimulationService()` give the browser separate copies, and only the last one is updated (2026-12-04; JVM tests do not show it).
- Layout faults that GUI tests cannot show (2026-12-04): an absolutely positioned `GemText` still takes the full height of its parent unless its style sets `height: auto !important`; a `GemGrid` beside another component in a wrapping `GemRow` needs an explicit `width`, or the other one wraps below; a column stretched to its neighbour's height spreads its children. Check new layouts in a browser.
- From a browser, `loadAll<Class>WithIDs` reaches the backend with only the first ID, and objects loaded that way report no changes (2026-12-04, JVM tests pass). Load by ID with `<class>Opt`.
- The backend manager holds objects softly, and `delete<Class>` throws a `NullPointerException` for one it has let go (2026-12-04, seen with 20,000 runs). Keep the object, not just its ID, for what is deleted later; `ftdt.ShortOfMemory` reproduces it in tests.
- A list of runs must never come from `get<Class>List()` or a page parameter without a value: both load every run. Ask the backend for IDs.
- `GemTableHeader(cols = [...])` renders an empty header row (2026-12-04, JVM tests pass): use `cells` with `GemTableHeaderCell`s.
- Bar chart values are typed `List<Integer>`; `gui.RunCharts` hands decimals through to the browser with a `@jsweet.lang.Replace` method, so JVM tests see them rounded.
- Page parameters get their default values in a chain: each generated `init<Param>()` calls the next. A HWC that overrides one (such as `initRun`) must call the following one, or every later `?` variable stays `null` (2026-12-04).
- Deployment (2026-12-04): the database user variable is `db_user`; an empty `UMLP_DEPLOYED_DOMAIN` on the backend refuses every page; containers run on UTC, so the zone is set with `FTDT_TIME_ZONE`; `docker-compose.yml` has no fixed project name, so that copies do not share containers, images and volumes.
- A value a child component sets in code on its own `?` parameter does not reach the parent's binding (only user input does). Let the parent set it, e.g. through an event parameter, which must be typed (`Event<Void>`).
- Checking pages headlessly: Edge's `--virtual-time-budget` captures before WebSocket data arrives and shows an empty page; wait in real time instead.

## Configuration and database
- Defaults in `backend/src/main/resources/database.properties`: H2 file `jdbc:h2:file:./data/ftdt`, relative to `backend/`.
- Environment variables override: `jdbc_driver`, `database_url`, `password`, and `db_user` for the property `user`. The runtime ignores an environment variable named `user`, so deployment configuration must set `db_user` (this differs from the wording in `PLAN.md`).
- Tests use the in-memory database of `backend/src/test/resources/database.properties`; the generated SQL test setup drops all objects, so never point tests at `data/ftdt` (an environment variable `database_url` would override it).
- The schema is created only on the first start and is never migrated: delete `backend/data/` after a model change.
- Model defaults for `long` attributes need the `L` suffix (`long height = 0L;`), otherwise the generated Java does not compile.

<!-- SE-AI-TOOLBOX-MANAGED-START (DO NOT EDIT BELOW THIS LINE) -->
# Global Toolbox Rules (Profile: MontiGem-Full)
*This section is managed by the se_ai_toolbox and is updated on every sync.*

The following skills have been installed by the SE AI Toolbox and are available to you:
- [backend-reviewer](.agents/skills/backend-reviewer/SKILL.md)
- [cd4a-class-diagram](.agents/skills/cd4a-class-diagram/SKILL.md)
- [gui-generated-artifacts](.agents/skills/gui-generated-artifacts/SKILL.md)
- [implementation-reviewer](.agents/skills/implementation-reviewer/SKILL.md)
- [jsweet-reviewer](.agents/skills/jsweet-reviewer/SKILL.md)
- [monticore-top-mechanism](.agents/skills/monticore-top-mechanism/SKILL.md)
- [montigem-charts](.agents/skills/montigem-charts/SKILL.md)
- [montigem-component-catalog](.agents/skills/montigem-component-catalog/SKILL.md)
- [montigem-developer](.agents/skills/montigem-developer/SKILL.md)
- [montigem-gui-dsl](.agents/skills/montigem-gui-dsl/SKILL.md)
- [montigem-gui-recipes](.agents/skills/montigem-gui-recipes/SKILL.md)
- [montigem-jsweet](.agents/skills/montigem-jsweet/SKILL.md)
- [montigem-patterns-pitfalls](.agents/skills/montigem-patterns-pitfalls/SKILL.md)
- [montigem-playwright](.agents/skills/montigem-playwright/SKILL.md)
- [montigem-styling](.agents/skills/montigem-styling/SKILL.md)
- [montigem-testing](.agents/skills/montigem-testing/SKILL.md)
- [quiet-gradle](.agents/skills/quiet-gradle/SKILL.md)
- [umlp-generated-artifacts](.agents/skills/umlp-generated-artifacts/SKILL.md)

Please adhere to the guidelines specified in those skills.
<!-- SE-AI-TOOLBOX-MANAGED-END -->
