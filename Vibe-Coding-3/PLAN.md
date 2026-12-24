# FT-DT Build Plan

## Overview

### System

FT-DT is a web application that mirrors the six-station Fischertechnik line "Island 1" from its MQTT data, simulates the line, analyses stored runs and suggests simulation parameters. It only reads from the line.

- **Source of truth:** `material/SRS — Fischertechnik Production Line Digital Twin.pdf`. Read the rendered pages. Plain text extraction drops `×`, `÷`, `→`, `⌈ ⌉`, `≤`, `≥`, `≠` and scrambles table columns.
- **Recording M-1:** `material/simple_process.csv`. The other files in `material/` are not part of the system and are not used.
- **Importance:** SRS `M` = Must, `D` = Should, `O` = Could. The SRS has no `O` requirement. Steps 01–18 deliver the Must requirements, steps 19–21 the Should requirements.
- **Machines, in process order** (use this order in every list and in the UI): `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`.

### Workflow (mandatory)

Each step below is exactly one OpenSpec change with the step's change name. Carry out every step with all five skills, invoked in this order:

1. `/openspec-explore`: map the problem and the current codebase.
2. `/openspec-propose`: draft `proposal.md`, `specs/`, `design.md` and `tasks.md`. Pass the step's Description, Covers and Done when as the input. `tasks.md` has at most about 15 implementation tasks.
3. `/openspec-apply-change`: implement the tasks.
4. `/openspec-verify-change`: check the implementation against the change's specs. Fix every CRITICAL and WARNING finding and verify again.
5. `/openspec-archive-change`: archive the change. When asked about delta specs, choose **Sync now**.

No work is done outside this workflow, and no skill is skipped. Steps run one at a time in numeric order. A step is finished only when its change is archived, `gradle build` passes, the application starts with `gradle bootRun`, and its Done when is observed.

All technical choices are fixed in **Decisions** and all readings of the SRS in **Interpretations**. Both are binding for every step. Do not reopen them during explore or propose. All code is hand-written: no code generator, project scaffolder or schematic (no `ng new`, no `ng generate`, no Spring Initializr).

### Tech stack (fixed)

| Area | Component | Version |
|---|---|---|
| Build | Java (Gradle toolchain) | 21 |
| Build | Gradle | 8.x, no wrapper in the repo; run `gradle`, not `./gradlew` |
| Backend | Spring Boot (web, websocket, webflux) | 2.7.18 |
| Backend | Spring Shell | 2.1.8 |
| Backend | H2 | 2.1.214 |
| Backend | PostgreSQL JDBC driver | 42.5.1 |
| Backend | Auth0 java-jwt | 4.2.1 |
| Backend | SLF4J Simple | 1.7.10 |
| Backend | Jib (container images) | 3.4.2 |
| Frontend | Angular core / CLI | 17.3.x |
| Frontend | Angular Material | 17.3.x |
| Frontend | TypeScript | 5.2.2 |
| Frontend | RxJS | 7.8.x |
| Frontend | Zone.js | 0.14.x |
| Frontend | Plotly (`plotly.js-dist-min`) | 2.18.1 |
| Frontend | Font Awesome | 4.7.0 |
| Tests | JUnit Jupiter | 5.x |
| Tests | Karma / Jasmine (Puppeteer headless Chrome) | ~6.4 / ~4.5 |
| Tests | Playwright (browser tests) | 1.44.0 |
| CI | GitLab CI, Gradle 8 / JDK 21 image | runs `gradle build -x testApp` |

Webflux, Spring Shell, the PostgreSQL driver and java-jwt are not used (see Decisions). Additions to the stack are listed in Decisions under "Addition".

### Existing project

The folder holds a Spring Initializr template: `build.gradle`, `settings.gradle` (`rootProject.name = 'Vibe-Coding-Base'`), package `com.SE.Vibe.Coding_Base` with `VibeCodingBaseApplication` and a `contextLoads` test, `openspec/` (schema `spec-driven`), `.agents/`, `.claude/` and `telemetry/`. Build on it: keep the project name, package, application class and test. The template differs from the fixed stack (Spring Boot 4.1.2, a Gradle 9.8.2 wrapper, no H2, no frontend, no CI file); step 01 aligns it. Do not change `telemetry/`, `.claude/`, `.agents/` or `material/`. `build/` and `bin/` are build output.

### Project layout (target)

```text
build.gradle, settings.gradle     root project = backend; includes :replay
src/main/java/com/SE/Vibe/Coding_Base/
  config/  twin/  ingestion/  persistence/  live/  simulation/engine/  simulation/run/  analysis/  optimization/  web/
src/main/resources/               application.properties, schema.sql
src/test/java/                    JUnit tests
src/testApp/java/                 Playwright browser tests (Gradle task testApp)
frontend/                         Angular workspace (src/app/...), package.json, package-lock.json, karma.conf.js
replay/                           plain Java subproject: M-1 replay source and load generator
mosquitto/mosquitto.conf
compose.yaml, .env
.gitlab-ci.yml, README.md
```

### Commands

| Purpose | Command | Notes |
|---|---|---|
| Build and all tests | `gradle build` | Builds frontend and backend; runs JUnit, Karma and `testApp`. The first run needs network access to download Node, npm packages and browsers. |
| CI build | `gradle build -x testApp` | |
| JUnit only | `gradle test` | Needs no MQTT broker and no Docker. |
| Browser tests only | `gradle testApp` | Starts the application itself. |
| Start the application | `gradle bootRun` | UI and API at `http://localhost:8080`. Starts even if no broker is reachable. |
| Start the whole system (from step 04) | `gradle composeUp` | Needs JDK 21, Gradle 8 and Docker with Compose. |
| Stop the whole system | `docker compose down` | Add `-v` to empty the database. |

## Decisions

| Decision | Choice | Reason |
|---|---|---|
| Template alignment | Spring Boot plugin 2.7.18 with `io.spring.dependency-management` 1.1.7; `javax.*` namespace; `spring-boot-starter-web`, `spring-boot-starter-websocket`, `spring-boot-starter-test`; remove `spring-boot-devtools`, the Boot 4 starters, `gradlew`, `gradlew.bat`, `gradle/wrapper/` and `HELP.md` | Fixed stack; no wrapper in the repo |
| Logging | Exclude `spring-boot-starter-logging`; add `slf4j-simple`; set `ext['slf4j.version'] = '1.7.10'` | The stack fixes SLF4J Simple 1.7.10 |
| Unused stack items | Do not add webflux, Spring Shell, PostgreSQL driver or java-jwt | No requirement needs them: push uses WebSocket, there is no CLI, H2 is the database, SEC-1 forbids login |
| Frontend build | Addition: Gradle plugin `com.github.node-gradle.node` 7.0.2 with `download = true`, Node 20.18.0, npm, committed `package-lock.json` | The CI image has no Node; CON-2 requires an Angular build |
| Frontend style | Standalone components, Angular router, services with RxJS, no state library; workspace files written by hand | Stays within the stack without generators |
| Frontend tests | Karma with Jasmine; addition: `puppeteer` 22.15.0 pinned exactly, `CHROME_BIN` set from `puppeteer.executablePath()`, custom launcher `ChromeHeadlessCI` with `--no-sandbox`; npm script `test:ci` wired into Gradle `check` | The stack names Puppeteer headless Chrome without a version; CI runs as root |
| Browser tests | Playwright for Java `com.microsoft.playwright:playwright:1.44.0` with JUnit 5 in source set `testApp`; Gradle task `testApp`, wired into `check`; each test starts the app on a random port with an in-memory database and MQTT disabled, and feeds twins through the message processor | Runs from Gradle without a separate server; task name matches the CI command |
| CI | `.gitlab-ci.yml`, image `gradle:8-jdk21-jammy`, `before_script` installs the Linux libraries headless Chrome needs, script `gradle build -x testApp` | Fixed CI command; the image lacks Chrome libraries |
| UI hosting | Gradle copies the Angular production build into the backend's `static/` resources; non-API, non-file GET paths forward to `index.html` | One origin and one container; the UI talks only to the backend |
| MQTT client | Addition: `org.eclipse.paho:org.eclipse.paho.client.mqttv3:1.2.5` | No stack component speaks MQTT 3.1.1 (ING-1) |
| MQTT session | Clean session, QoS 1 subscription to `PLC/#`, random client ID with prefix `ftdt-`, no last-will message, own retry loop for the first connect, automatic reconnect with resubscribe in `connectComplete` | Paho's auto reconnect does not cover the first connect; a will would be a publication (CON-3) |
| Ingestion threading | The Paho callback thread parses and applies each message synchronously; it never does database or WebSocket I/O; it catches every `Throwable` | Keeps arrival order; an exception escaping the callback disconnects Paho (REL-1) |
| MQTT broker | Eclipse Mosquitto, image `eclipse-mosquitto:2.0.18`, anonymous listener on 1883, `max_queued_messages 100000`, `max_inflight_messages 1000` | SRS example broker; default queue limits could drop messages under load (PER-1) |
| Replay source | Separate plain Java subproject `replay` with Paho; the backend contains no publish code | ING-6 needs a publisher while CON-3 forbids FT-DT from publishing to the PT |
| Containers and deployment | Jib 3.4.2 builds `ftdt-backend` and `ftdt-replay` on `eclipse-temurin:21-jre` for the host's CPU architecture; Gradle task `composeUp` runs both `jibDockerBuild` tasks, then `docker compose up -d`; replay is Compose profile `replay`, enabled by `COMPOSE_PROFILES=replay` in `.env` | One command on Linux, macOS and Windows (DEP-1) using the stack's image tool |
| Database | H2 2.1.214 embedded, file mode; default URL `jdbc:h2:file:./data/ftdt;DB_CLOSE_ON_EXIT=FALSE`; `/data` volume in Compose; tests use `jdbc:h2:mem:` | Relational and persistent with no extra service |
| Data access | Plain JDBC with `PreparedStatement` and H2 `JdbcConnectionPool`; no ORM, no spring-jdbc | Needs no addition and makes bound parameters explicit (SEC-2) |
| Schema management | Hand-written idempotent `schema.sql` (`CREATE TABLE IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`) run at every start before any other database access; never `DROP`, `DELETE` or `TRUNCATE` | Meets DAT-3 without a migration library; protects stored data |
| Configuration | `application.properties` keys under `ftdt.*`, each overridable by environment variable: `ftdt.mqtt.enabled`, `ftdt.mqtt.url` (`FTDT_MQTT_URL`, default `tcp://localhost:1883`), `ftdt.mqtt.username`, `ftdt.mqtt.password` (default empty), `ftdt.db.url` (`FTDT_DB_URL`), `ftdt.db.username` (default `sa`), `ftdt.db.password` (default empty), `ftdt.random.seed` (`FTDT_RANDOM_SEED`, default unset); HTTP port 8080 | SEC-3 |
| Request API | REST with JSON under `/api`; errors are `{"message": "..."}`; timestamps are ISO-8601 UTC strings; the UI shows them in browser local time | Simple and testable |
| Push | Raw WebSocket (no STOMP) at `/ws`, server to client only, messages `{"type": ..., "data": ...}`; full current data on connect; client reconnects every 1 s after a loss; each session is wrapped in `ConcurrentWebSocketSessionDecorator` (send time limit 5 s, buffer 1 MB) | From the stack; a slow client cannot block others or ingestion |
| Push cadence | Changed live twins and run state every 200 ms (latest values); activity samples every 1 s; package tracking every 500 ms | Meets PER-2 with margin while limiting load at 500 messages/s |
| Charts and icons | Plotly through one reusable Angular chart component using `Plotly.react`, with a local TypeScript declaration file; Font Awesome 4.7.0 icons; Angular Material components | All in the stack |
| Schematic | Hand-written inline SVG: six machine nodes and the six transfer edges of Figure 2, `VacuumGripper01` drawn once; grey IDLE, green RUNNING, red OVERHEATED; each state also written as text | No drawing library needed |
| Simulation algorithm | Pure Java discrete-event engine with no Spring, clock or I/O dependency; time as `long` microseconds; `advanceTo(simTime)` | Results do not depend on speed or host timing (PER-3) |
| Run pacing | One single-thread executor owns the engine and ticks every 100 ms: target = min(T, elapsed real time from `System.nanoTime` × s) | SIM-5 without drift; no concurrent engine access |
| Random numbers | One injected `java.util.Random` bean shared by the engine and the optimizer | SIM-11 |
| Run storage | Tables `simulation_run` (identity `BIGINT` ID, name, times, real duration, 7 parameter-vector columns, stored results; series as JSON text), `simulation_parameters` (one per run), `machine_result` (six per run), `run_package` (one row per generated package) | Table 5.1 and Figure 3; package rows allow the "computed when shown" results |
| Run name | `Run <id>` | The SRS defines no naming input |
| Snapshot storage | One table `machine_snapshot` (identity ID, machine name, state, timestamp, type-specific attributes as JSON text), index on (machine name, ID); snapshots are never removed | One shape for five snapshot types |
| Parameter format | `{"simulationDays":0,"simulationHours":2,"simulationMinutes":30,"speedMultiplier":2,"packageGenerationInterval":1.0,"machinePowerMultipliers":{"SortingLine01":1.0, ... all six}}` | Uses the SRS data names |
| Run list size | Server-side paging, 50 runs per page, newest first | All runs stay reachable and PER-5 holds with 20,000 runs |
| UI routes | `/` monitoring, `/simulation`, `/tracking`, `/runs`, `/runs/compare`, `/runs/:id` | One view per task; run views are linkable |

## Interpretations

| # | Ambiguity | Reading taken |
|---|---|---|
| I-1 | CON-3 forbids publishing, ING-6 requires a replay source that publishes. | CON-3 binds the backend and UI. The replay source is a separate program. In the Compose file it publishes only to the bundled broker, and it is switched off when FT-DT is connected to the PT's broker. |
| I-2 | ING-6 lists topics, payloads, order and spacing, but not QoS, retain flag or the gap between passes. | Publish with QoS 1 and retain false (no stale retained values after a restart). Spacing follows the receive times (field 5). The gap before each repeated pass is field 6 of the first line. |
| I-3 | ING-5: does a message that changes no value set `timestamp`? | Yes. Every message that passes the ING-2 to ING-4 filters sets `timestamp`, including a `false` ejector or gripper signal and a `command` without a colour. |
| I-4 | ING-4 "signal not in Table 3.1" and wrong types. | Signals are matched per machine (for example, `command` counts only for `SortingLine01`); `isExecuting` counts for all six. A string `command` without `<Color.X:` is not a type error: it changes no attribute and nothing is logged. A numeric encoder value may be any JSON number. |
| I-5 | ING-8 and MON-4: what is a "change"; how does "at most one per second" apply? | A change is a different state or attribute value; a new timestamp alone is not a change. Per machine, two snapshot writes are at least 1,000 ms apart. A snapshot is written at once if the last write is at least 1,000 ms old, otherwise exactly when that interval ends, with the values current then. |
| I-6 | PER-2: must every intermediate value be drawn? | No. A UI shows the latest values; a value replaced within 200 ms need not be drawn. |
| I-7 | MON-1 "recent activity over the last samples" is not defined. | One sample per real second of whether the shown twin is RUNNING; the last 60 are kept in the backend, so a newly opened UI sees them. Live and simulated twins have separate histories; the simulated one is cleared at each run start. |
| I-8 | MON-1 and MON-3 during a run: simulated twins have no Table 3.1 attributes. | The card summary shows the simulated Table 4.2 state name and the held package. The details show simulated state, state name, held package, overload and overheating counter, plus every Table 3.1 attribute with its live value under a heading that says these are live values. |
| I-9 | MOD-6 "at the start of its next processing cycle". | The cycle that starts with the receipt: detection happens at the same simulated instant as the transfer that raised the heat level above the threshold. The machine counts as being in the "on receive" target state for other machines, but takes no exit and runs no timer until the overheated and restart phases end. |
| I-10 | MOD-6 "then show IDLE" against MOD-9 "RUNNING during an activity". | OVERHEATED covers both phases. IDLE is momentary at the end of the restart; the state then follows MOD-9 (RUNNING if the continued state is an activity, IDLE if it is a wait state). |
| I-11 | Order of events at the same simulated instant, and events at exactly the end time. | At one instant: (1) finish due activities and MOD-6 phases in process order, (2) apply cooling, (3) repeat until nothing changes: package creation, transfers E1 to E6 in that order, "when" exits in process order. Events at exactly the end time (T or the stop time) do not happen; events at time 0 happen when the run starts. |
| I-12 | Table 3.2 gives only a total range for T and no number type for s. | The three duration parts are non-negative integers whose total is 1 to 525,600 min. The UI further limits days to 0–365, hours to 0–23 and minutes to 0–59. s is an integer from 1 to 500. g and m with more than one decimal are rejected. |
| I-13 | SIM-6 and SIM-9: what if the backend stops during a run? | An orderly shutdown ends the run like a user stop and stores its results. After a crash the run keeps its parameters, has no end time or results, is not flagged as running, and is shown as interrupted. |
| I-14 | OPT-3 step 2: runs without stored results (active or interrupted); equal distances; fewer than K runs. | Every run with a parameter vector counts; missing generated packages and total energy count as 0. Equal distances are ordered by lower run ID. With fewer than K runs, all are used. Distances are computed on integer tenths, so ties are exact. |
| I-15 | Table 5.1: completed packages, packages per colour, average lead time and energy per package are "computed when shown, not stored", but no listed entity holds package data. | Store one record per generated package (ID, colour, creation time, completion time) when the run ends. Compute those four values from these records and the stored totals on each request. Average lead time is shown as "—" with no completed package. |
| I-16 | ANA-2 "packages per hour": Table 4.3 defines a list per hour. | The comparison shows one number per run, N ÷ (T ÷ 60), to two decimals. The per-hour list is charted in the run view (ANA-4). |
| I-17 | Energy series: cumulative or per interval; runs stopped early. | Each entry is the energy used within that interval (not cumulative). A stopped run's series ends at the stop time. |
| I-18 | ANA-5 "most overheating events" when there are none. | The view states that no machine overheated. Share and energy per generated package are 0 when their divisor is 0. |
| I-19 | SIM-8 "progress along the package path" and throughput during a run. | The path has 7 positions: SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01 (first), MultiProcessing01, VacuumGripper01 (second), HighBay01. Progress is position index (0–6) ÷ 7 as a percentage; a completed package is 100 % with machine "completed". Real throughput during a run is N ÷ (T ÷ 60) with the configured T, as in Table 4.3. |
| I-20 | USE-1 asks for results within 5 minutes, but a default run lasts 75 minutes (150 min at s = 2). | Defaults stay unchanged. The analyst starts a default run, stops it, and opens its results from the offer shown when it ends. |
| I-21 | OPT-4 "each parameter that is not fixed". | The optimizable parameters are g and the six m. T and s are copied from the run and are not listed as suggestions. |
| I-22 | ANA-1 "list all stored runs". | All runs are listed through pages of 50. |
| I-23 | AS-1 to AS-3 have no importance and no "shall". | They are assumptions. Coverage lists the step whose design relies on each. |

## Steps

### 01 `project-foundation`
**Description:** Turn the template into the buildable skeleton of FT-DT on the fixed stack, following the PLAN.md Decisions "Template alignment", "Logging", "Unused stack items", "Frontend build", "Frontend style", "Frontend tests", "Browser tests", "CI" and "UI hosting". Keep package `com.SE.Vibe.Coding_Base`, the application class, the project name and the Java 21 toolchain. Remove the Gradle wrapper. Create `frontend/` by hand (no `ng new`): an Angular 17.3 single-page app in TypeScript 5.2.2 with Angular Material, Font Awesome 4.7.0, `plotly.js-dist-min` 2.18.1, RxJS 7.8 and Zone.js 0.14; an app shell with navigation and a placeholder start page at `/`. Gradle installs npm packages, builds the UI into the backend's static resources, and runs Karma in `check`. Add `GET /api/status` returning `{"status":"UP"}`. Unknown `/api/**` paths return 404 and are never forwarded to the UI. Add source set `testApp` with one Playwright smoke test that opens `/` and a deep link. Add `.gitlab-ci.yml`, extend `.gitignore` (`frontend/node_modules/`, `frontend/dist/`, `frontend/.angular/`, `data/`) and write `README.md` with the PLAN.md commands. There is no login, no Spring Security and no user model (SEC-1).
**Covers:** CON-1, CON-2, SEC-1
**Depends on:** none
**Done when:** `gradle build` and `gradle build -x testApp` both pass, with at least one JUnit, one Karma and (in the first) one Playwright test executed; `gradle bootRun` serves the app shell at `http://localhost:8080` without any login; `curl http://localhost:8080/api/status` returns `{"status":"UP"}`; no `gradlew` file remains.

### 02 `live-twin-ingestion-core`
**Description:** Build the six live twins and the single message processor `process(topic, payloadBytes, arrivalTime)` that every MQTT message will go through. Each twin has `machineName`, `state` (IDLE, RUNNING, OVERHEATED; initially IDLE), `timestamp` (initially null) and the attributes, initial values and rules of SRS Table 3.1, with exact attribute names. Rules: ING-2 to ING-5, REL-1, PLAN.md I-3 and I-4. Details easy to miss: split the topic at `/`; fewer than 7 segments is ignored; machine = segment 4, signal = segment 7 (segment 2 `Island 1` has a space; no island prefix on machine names, AS-1); the payload must be a JSON object whose `value` is a boolean, number or string, anything else is ignored; unknown machines (M-1 contains `PunchingMachine01`) and unlisted signals are ignored silently; wrong value types are ignored and logged. `isExecuting` sets state RUNNING/IDLE, and for `ConveyorBelt01` also sets `conveyorRunning`. `colorPresent` comes from a `command` string containing `<Color.RED:`, `<Color.BLUE:` or `<Color.WHITE:` (the value itself contains quote characters). An ejector sets `ejectedToBranch` only on `true`, from the current `colorPresent`, not from which ejector fired: BLUE→LEFT, RED→MIDDLE, WHITE→RIGHT; ignored while `colorPresent` is none. Gripper position changes only on `true`. VacuumGripper rotation = `(c / 61.2 * 360) mod 360`, non-negative, stored unrounded; height and forward = `round(c * 5 / 75)` mm; HighBay `horizontal` and `height` are raw counts. Count received, applied and ignored messages. Notify listeners when a state or attribute value changes. Expose `GET /api/twins` (six twins in process order as `{machineName, state, timestamp, attributes}`, unset enums as null). The processor never throws on any input. Add a test helper that reads M-1 (six fields, no header, quoted payload with doubled quotes) and feeds it to the processor in file order; the AC-1 test checks Table 7.1 (rotations to one decimal) and the state change counts 2, 4, 2, 14, 2, 4 in process order.
**Covers:** ING-2, ING-3, ING-4, ING-5, REL-1, AS-1, AC-1
**Depends on:** 01
**Done when:** `gradle build` passes, including `M1RecordingTest` (Table 7.1 and the six change counts) and `MessageProcessorTest` (each Table 3.1 rule; short topic, non-JSON, non-object, null or nested `value`, unknown machine, unknown signal, wrong type, followed by a valid message that is still applied); `curl http://localhost:8080/api/twins` shows six IDLE twins with initial values.

### 03 `mqtt-subscription`
**Description:** Connect the backend to a configurable MQTT broker with Paho and pass every message on topic filter `PLC/#` to the step 02 processor with its arrival time (MQTT 3.1.1, QoS 1). Follow PLAN.md Decisions "MQTT client", "MQTT session", "Ingestion threading" and "Configuration" (MQTT keys). Set the MQTT version explicitly to 3.1.1. The application must start and serve requests while the broker is absent, keep retrying, and resubscribe after every reconnect. Ingestion starts with the backend and runs whether or not any UI is connected (ING-9). Nothing in a message, including malformed bytes, may disconnect the client or affect later messages (REL-1). The backend must contain no MQTT publish call and set no will message (CON-3); add a test that scans `src/main` and fails on any use of a publish or will API. Broker URL and credentials come only from configuration (SEC-3). Extend `GET /api/status` with `mqtt: {connected, received, applied, ignored}`. Tests run with `ftdt.mqtt.enabled=false` or a closed port; no broker or Docker is needed for `gradle build`.
**Covers:** ING-1, ING-9, CON-3, SEC-3, REL-1
**Depends on:** 02
**Done when:** `gradle build` passes, including the no-publish test and a test that an exception inside processing does not leave the callback; with `docker run --rm -d --name ftdt-mq -p 1883:1883 eclipse-mosquitto:2.0.18 mosquitto -c /mosquitto-no-auth.conf` and `gradle bootRun`, `echo '{"value": true}' | docker exec -i ftdt-mq mosquitto_pub -q 1 -t "PLC/Island 1/SortingLine/SortingLine01/measurements/internal/isExecuting" -l` (works in PowerShell and POSIX shells) makes `GET /api/twins` show `SortingLine01` RUNNING; stopping and restarting the broker shows `mqtt.connected` false then true, and publishing works again without restarting the backend.

### 04 `replay-source-and-deployment`
**Description:** Add the Gradle subproject `replay` (plain Java 21 and Paho, no Spring) and the one-command deployment. The replay publishes M-1 with the recorded topics, payload bytes (CSV quoting removed), order and spacing, all through one connection in file order; QoS, retain and pass gap per PLAN.md I-2. Schedule each message against an absolute start time (offset of field 5 from the first line) so that delays do not accumulate. Use the async client with in-flight limit 1000 and wait when it is full, so no message is dropped at M-1's peak of 416 messages/s. It repeats the file `REPLAY_REPETITIONS` times (default 1000000), then exits with code 0. Settings come from environment variables `REPLAY_BROKER_URL`, `REPLAY_FILE`, `REPLAY_REPETITIONS`; it retries until the broker is reachable. Add `mosquitto/mosquitto.conf`, `compose.yaml` and `.env` per Decisions "MQTT broker" and "Containers and deployment": services `mosquitto` (port 1883 published), `backend` (port 8080, `FTDT_MQTT_URL` defaulting to the bundled broker and overridable for the PT's broker) and `replay` (profile `replay`, M-1 mounted read-only, broker fixed to the bundled one, I-1). `.env` sets `COMPOSE_PROFILES=replay`; an empty value starts without replay (ING-6). The backend treats replayed messages exactly like PT messages: no replay flag, topic or code path (ING-7). The system runs without login on a trusted local network (AS-3). Document both modes in `README.md`. `gradle build` must still need no Docker.
**Covers:** ING-6, ING-7, DEP-1, CON-3, AS-3, AC-1
**Depends on:** 03
**Done when:** `gradle build` passes, including replay tests for CSV parsing of all 31,911 lines and for publish order and schedule offsets; on a clean Docker host `gradle composeUp` alone starts broker, backend and replay, and `GET http://localhost:8080/api/status` shows a rising `received`; after `docker compose down`, starting with `COMPOSE_PROFILES` empty runs no replay container. AC-1 by hand: after `docker compose down -v`, start with replay off, then `docker compose run --rm -e REPLAY_REPETITIONS=1 replay`; after it exits (about 4 minutes) `received` is 31911 and `GET /api/twins` matches SRS Table 7.1.

### 05 `twin-snapshot-persistence`
**Description:** Introduce the database and persist live twin snapshots. Follow PLAN.md Decisions "Database", "Data access", "Schema management", "Snapshot storage" and "Configuration" (database keys), and I-5. Store a MachineSnapshot (SRS Table 5.1: ID, `machineName`, `state`, `timestamp`, all type-specific Table 3.1 attributes) within 1 s after each change, at most one per machine per second; the last change in a burst must always be stored. Writing happens on its own thread, never on the MQTT callback thread; a failed write is logged and does not stop ingestion. At startup the schema is created or updated, then each twin is restored from its latest snapshot (a machine without one keeps its initial values) before MQTT subscription starts; restoring writes no new snapshot. Add the `/data` volume to the backend in `compose.yaml`. Use only `PreparedStatement` with bound parameters for every query with a value. Store only machine data: no user names, IP addresses, client identifiers or other personal data (CON-5).
**Covers:** ING-8, DAT-1, DAT-3, CON-4, CON-5, SEC-2, SEC-3
**Depends on:** 04
**Done when:** `gradle build` passes, including tests that (a) a burst of changes yields snapshots at least 1 s apart and the final value stored within about 1 s, (b) all five twin types survive close and reopen of a file database with equal values, and (c) running the schema script twice succeeds and keeps data; by hand: after `gradle composeUp` and some replay, run `docker compose stop replay`, note the output of `GET /api/twins`, run `docker compose down` (without `-v`), then set `COMPOSE_PROFILES` empty and run `gradle composeUp`; `GET /api/twins` shows the noted values.

### 06 `live-monitoring-cards`
**Description:** Push live twins to the browser and show the monitoring view at `/`. Backend: WebSocket `/ws` per PLAN.md Decisions "Push" and "Push cadence": message `liveTwins` (all six on connect, then changed twins every 200 ms) and message `activity` (for each machine the last 60 one-second RUNNING samples, I-7, sent on connect and every second). Sending must never block ingestion. Frontend: one connection service with automatic reconnect; one Angular Material card per machine in process order showing `state`, a short summary of its attributes (rotation with one decimal and unit, mm values with unit, unset enums as "none") and a Plotly chart of recent activity (RUNNING or not over the samples). The view updates by itself with no reload and no polling button, states that it shows **live twins**, and shows when the connection to the backend is lost.
**Covers:** MON-1, MON-4, ING-9
**Depends on:** 05
**Done when:** `gradle build` passes, including a backend WebSocket test, Karma tests for the cards and a `testApp` test in which a processed message changes a card without reload; with `gradle composeUp`, six cards in process order change state and activity charts on their own, and closing all browser tabs does not stop `received` from rising.

### 07 `schematic-and-machine-details`
**Description:** Add to the monitoring view a schematic of the line along the package path (MON-2, live part) and a machine details view (MON-3, live part). Schematic per PLAN.md Decision "Schematic": six machines connected along the path SortingLine01 → VacuumGripper02 → ConveyorBelt01 → VacuumGripper01 → MultiProcessing01 → VacuumGripper01 → HighBay01, each coloured by its current state, updating live. No packages are drawn for live data. Clicking a machine card opens an Angular Material dialog with the machine name, state and every Table 3.1 attribute of its type, each with its current value (false, 0 and "none" are shown, not hidden); the dialog updates while open.
**Covers:** MON-2, MON-3
**Depends on:** 06
**Done when:** `gradle build` passes, including Karma tests that the dialog lists every attribute for each of the five machine types and a `testApp` test that processes `isExecuting` true, sees the schematic node turn green and sees an open dialog update; with the replay running, schematic colours match card states.

### 08 `ingestion-and-push-performance`
**Description:** Prove and, where needed, fix PER-1 and PER-2. Add to subproject `replay` a load generator run as `gradle :replay:loadTest -PbrokerUrl=tcp://localhost:1883 -Prate=500 -Pseconds=600`: it publishes M-1 lines cyclically at a fixed rate with QoS 1 (including all lines the backend ignores) and prints the number published and acknowledged; these are its defaults. Add a JUnit test that opens 5 WebSocket clients, feeds the processor at 500 messages/s with known twin value changes, measures from arrival to receipt by each client, and asserts at least 95 % within 1 s for every client. Add a test that one stalled client does not delay the others or ingestion. Check that browser rendering keeps up with 200 ms updates: cards and charts update without re-creating components. Record the measured results and how to repeat them in `README.md`. Performance targets assume one host with 4 CPU cores and 8 GB memory.
**Covers:** PER-1, PER-2
**Depends on:** 07
**Done when:** `gradle build` passes with both new tests; with `gradle composeUp` and replay off, the 10-minute `loadTest` at 500 messages/s publishes 300,000 messages and `mqtt.received` in `GET /api/status` rises by exactly 300,000; with 5 browser tabs open during the load test, all five keep updating.

### 09 `simulation-engine-core`
**Description:** Implement the pure Java simulation engine of SRS chapter 4 without the thermal rules, with its run results. Follow PLAN.md Decisions "Simulation algorithm" and "Random numbers" and I-11, I-17. Inputs: T, g, six m and a `Random`; s is not an engine input. Implement all states, durations and exits of Table 4.2 with their exact names, edges E1–E6 of Table 4.1, and MOD-1, MOD-2, MOD-3, MOD-4, MOD-7, MOD-8, MOD-9 and MOD-10. The durations come from Table 4.2 (AS-2); activities last duration ÷ mᵢ. Details easy to miss: a package is created at time 0; a due creation waits while SortingLine01 holds a package, and the next g interval counts from the actual creation; transfers take no time; SortingLine01 stays in its WaitingOutgoing state after ejecting, and the VacuumGripper02 P1 and P4 conditions test only that state, not whether it holds a package; VacuumGripper01 Idle3 checks exits (a), (b), (c) in that order, (c) goes to IdleToConveyor and (b) to Idle3ToConveyor; conditions are re-evaluated until nothing changes. Power is 120 W during activities and 24 W in wait states; energy is integrated exactly and split correctly at minute and hour boundaries. Provide all results of Table 4.3: expected packages = ⌈T ÷ g⌉ computed in integers with g in tenths; estimated throughput = floor(expected × 60 ÷ T); real throughput = N × 60 ÷ T; estimated time per package = floor(T ÷ max(expected,1)); real time per package = T ÷ max(N,1); packages created per simulated hour, from hour 0 to the hour of the latest package; per colour; average lead time over completed packages; energy per machine, total and per package; energy per hour for the whole run and per minute for the latest 300 minutes, a final partial interval being one entry; processedSteps (receipts by transfer, and for SortingLine01 by creation). T is always the configured duration. After the engine is ended at T or at a given stop time, nothing changes. Expose state needed by later views: each machine's state (MOD-9), Table 4.2 state name, held package, and each package's path position (I-19). AC tolerances: counts ±max(1, 5 %), energies and times ±5 %. As a check, for T = 5 min, g = 5, all m = 1 the package leaves SortingLine01 at 17.28 s, reaches MultiProcessing01 at 47.28 s and completes at 173.28 s.
**Covers:** MOD-1, MOD-2, MOD-3, MOD-4, MOD-7, MOD-8, MOD-9, MOD-10, AS-2, AC-2, AC-3
**Depends on:** 08
**Done when:** `gradle build` passes, including `SimulationAcceptanceTest` cases AC-2 and AC-3 with every expected value of SRS chapter 7 within its tolerances (AC-2 lead time 173.28 s, total 16.88 Wh, processedSteps 1, 1, 1, 2, 1, 1; AC-3 expected 4, generated 4, completed 3, total 39.78 Wh), and tests that results are identical for different `advanceTo` step sizes and random seeds (apart from colours), and that nothing changes after the end.

### 10 `simulation-thermal-model`
**Description:** Add heat and overheating to the engine: MOD-5, MOD-6, and their effect on MOD-7 energy and MOD-9 state; follow PLAN.md I-9, I-10 and I-11. Heat rises by 1 only for a receipt by transfer (not for creation at SortingLine01). At every multiple of 180 s simulated time each heat level drops by 1, not below 0. Overheating needs a heat level **above** 20 (that is, 21). On detection: count one event, reset heat to 0, 0 W for 30 s ÷ mᵢ, then 60 W for 5 s ÷ mᵢ, both shown as OVERHEATED; then continue in the state entered on receipt, whose timer starts only now. Other machines see that state from the moment of receipt, while the overheated machine takes no "when" exit until both phases end. Expose per machine heat level, overload percentage (heat ÷ 20 × 100) and `overheatingCounter`, and report each event (machine, simulated time) to a listener. Constants of Table 1.3 are named exactly and defined once. Do not widen tolerances or tune durations to pass tests; a mismatch means the model is wrong.
**Covers:** MOD-5, MOD-6, MOD-7, MOD-9, AC-4, AC-5, AC-6
**Depends on:** 09
**Done when:** `gradle build` passes, with AC-2 to AC-6 in `SimulationAcceptanceTest` within the SRS tolerances (AC-4: 40/36/33, packages per hour [36], 293.40 Wh, 2 events at VacuumGripper01; AC-5: 150/86/83, [36, 34, 16], 731.10 Wh, events 0,1,1,5,1,1; AC-6, T = 1440, g = 2.5, m = 2.0 for both VacuumGrippers: 576/576/576, 5578.14 Wh, events 0,4,4,32,4,4), plus unit tests for cooling and for the overheated and restart phases.

### 11 `run-lifecycle-and-storage`
**Description:** Run the engine in the backend in real time and store runs. Follow PLAN.md Decisions "Run pacing", "Run storage", "Run name", "Parameter format", "Request API" and I-12, I-13, I-15. Endpoints: `POST /api/simulation/start` with the parameter JSON (201 `{runId}`; 400 with a message for values outside Table 3.2; 409 with a message if a run is active, also under concurrent requests); `POST /api/simulation/stop` (409 if none); `GET /api/simulation` (`running`, `runId`, parameters, elapsed and total simulated time, percentage, expected, generated, completed, overheating events). Simulated time starts at 0 and advances at s × real time (SIM-5); the run ends at T or on stop, first advancing to the current simulated time. On start, store the run with start time, parameters and parameter vector in the order g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01 (this is not process order). On end, in one transaction store `timeEnded`, real `duration` in ms, the stored results listed in Table 5.1, six MachineResults and the package records. Completed packages, per colour, average lead time and energy per package get no columns. The running flag clears only after this commit. Run IDs are database-generated positive identities; ordering by creation is by ID. FT-DT never deletes runs: no delete endpoint and no `DELETE`, `DROP` or `TRUNCATE` SQL. A run never reads or changes a live twin, and ingestion continues during runs (ING-9). All queries use bound parameters; multi-table writes survive restarts. Batch package inserts so that a 365-day run can be stored. End the active run on orderly shutdown before the database closes.
**Covers:** SIM-3, SIM-4, SIM-5, SIM-6, SIM-9, ING-9, DAT-1, DAT-2, SEC-2, MOD-10, PER-3, AC-7, AC-8
**Depends on:** 10
**Done when:** `gradle build` passes, including tests with a controllable clock for AC-7 (stopped at exactly 5.00 min: not running, generated 2, completed 1, 20.26 Wh ±5 %), AC-8 (AC-5 parameters at s = 10 and s = 500 differ by at most 5 % in generated packages and total energy), 409 on a second start, 400 on invalid parameters, stored data surviving a database reopen, and live twins unchanged by a run; AC-7 by hand: start AC-3 parameters (`simulationMinutes` 10, s 20, g 3) with `curl`, stop after 15 s, and `GET /api/simulation` shows `running` false.

### 12 `simulation-control-ui`
**Description:** Add the `/simulation` view and global run status. A form sets days, hours, minutes, s, g and the six m (in process order) within SRS Table 3.2, with its defaults (2 h 30 min, s 2, g 1.0, all m 1.0) prefilled and limits per PLAN.md I-12; invalid input is shown and blocks starting. The form shows T in minutes and the real duration T ÷ s (in minutes divided by s, formatted as h:mm:ss) and updates as values change. Entered values are kept in a frontend service while navigating. A start button starts a run with the current values and shows the backend's rejection message if a run is already active; a stop button stops the active run. Add WebSocket message `run` (on connect, every 200 ms while active, and once when the run ends) and `runEnded` (`{runId}`, after storage). While a run is active, show elapsed and total simulated time, percentage done, expected and generated packages, completed packages and overheating events. Every route shows in the app shell that a run is active; all open browser tabs reflect starts and stops made anywhere.
**Covers:** SIM-1, SIM-3, SIM-4, SIM-6, SIM-7
**Depends on:** 11
**Done when:** `gradle build` passes, including Karma tests for validation and the T and real-duration display and a `testApp` test that starts a run, sees progress and the run indicator on another route, gets the rejection message for a second start from a second page, and stops the run; by hand with the defaults the form shows T = 150 min and real duration 1:15:00.

### 13 `simulated-twin-monitoring`
**Description:** While a run is active, switch the monitoring view to the simulated twins (MON-5) and add the run parts of MON-2 and MON-3. Follow PLAN.md I-7 and I-8. Extend the `run` message with, per machine, state (IDLE, RUNNING, OVERHEATED per MOD-9), Table 4.2 state name, held package (ID, colour), heat level, overload percentage and overheating counter; send simulated activity samples in `activity` while a run is active. Cards and schematic then show only simulated twins, and a clear label says whether **live** or **simulated** twins are shown. The schematic draws each package in the line at its machine in the package colour, with a legend beside it naming every drawn package (ID and colour) and the machine holding it; completed packages disappear from both. The details dialog shows, during a run, the overload (heat level as % of `HEAT_THRESHOLD` 20) and the overheating counter. When the run ends, everything returns to live twins, which kept updating throughout (ING-9).
**Covers:** MON-2, MON-3, MON-5
**Depends on:** 12
**Done when:** `gradle build` passes, including a `testApp` test that starts a run while processing live messages and checks the label, a drawn package with its legend entry, overload and counter in the dialog, and the return to current live values after stopping; by hand, a run with s = 20 shows packages moving along the schematic.

### 14 `package-tracking-view`
**Description:** Add the `/tracking` view (SIM-8) and the WebSocket message `tracking` (on connect and every 500 ms while a run is active). While a run is active it lists the last `MAX_PACKETS` = 100 created packages with ID (from 0), colour, current machine and progress along the package path as defined in PLAN.md I-19, and shows packages per colour, average lead time in simulated seconds and real throughput in packages/h to two decimals (Table 4.3). Colour counts, lead time and throughput cover all packages of the run, not only the 100 listed. Average lead time shows "—" before the first completion. Without an active run the view says that tracking is available during a run.
**Covers:** SIM-8
**Depends on:** 13
**Done when:** `gradle build` passes, including backend tests for the 100-package limit, progress values at both VacuumGripper01 passes and statistics over all packages, and a `testApp` test that sees a package row and statistics during a run; by hand, a run with T = 600 min, s = 500, g = 1.0 (72 s real) generates more than 100 packages and never lists more than 100 rows.

### 15 `run-list-and-comparison`
**Description:** Add the stored-run list at `/runs` (ANA-1) and the comparison at `/runs/compare` (ANA-2). Endpoints: `GET /api/runs?page=0&size=50` returning total count and summaries newest first, and `GET /api/runs/recent` returning the three most recent. Follow PLAN.md Decision "Run list size" and I-13, I-16, I-22. The list shows name, start time, real duration and the summary s, g and number of machines with m ≠ 1.0; selecting a run navigates to `/runs/:id`. In this step `/runs/:id` is a working page that shows the run's name and stored parameters (step 16 adds results); it is fed by `GET /api/runs/{id}`, which returns 404 for unknown IDs, and the page then says "Run not found". The comparison shows the three most recent runs side by side: start date, real duration, packages per hour, total energy (Wh), expected and generated packages and their difference in % = (generated − expected) ÷ expected × 100 with sign. Active and interrupted runs are listed and marked, with "—" for missing values. Fewer than three runs, or none, display sensibly. Lists refresh when a run starts or ends. Use bounded queries without a query per row.
**Covers:** ANA-1, ANA-2
**Depends on:** 14
**Done when:** `gradle build` passes, including API tests for ordering, paging, the count of m ≠ 1.0 and the difference in %, and a `testApp` test with four runs that checks list order, opening a run and exactly the three newest in the comparison.

### 16 `run-results-view`
**Description:** Complete `/runs/:id` and `GET /api/runs/{id}` (ANA-3, ANA-4, ANA-5). Show all parameters and every result of SRS Table 4.3. Compute completed packages, packages per colour, average lead time and energy per package from the package records and stored totals on each request (PLAN.md I-15). Unknown or non-numeric IDs show a "not found" message (API 404). Plotly charts: overheating events per machine; packages per simulated hour; estimated against real throughput; estimated against real time per package; total energy over simulated time, per minute when T ≤ 300 min and per hour otherwise (per-interval values, I-17); energy per machine. A table lists per machine in process order energy (Wh), share of total energy (%), energy per generated package (Wh) and overheating events, and the view names the machine or all tied machines with the most overheating events (I-18). Show energies, throughput and times with two decimals. An active run shows its parameters and that results appear when it ends (the view then updates itself); an interrupted run says it has no results.
**Covers:** ANA-3, ANA-4, ANA-5
**Depends on:** 15
**Done when:** `gradle build` passes, including tests for the 300/301-minute series switch, ties for most overheating events, no overheating, and an unknown ID; a `testApp` test opens a finished run and finds all charts and the table, and `/runs/999999` shows "not found"; by hand, a run with AC-4 parameters (T 60, s 60, g 1.5, about 1 minute) shows 40/36/33, packages per hour [36], real throughput 36.00, real time per package 1.67 min, about 293.40 Wh, and names VacuumGripper01 with 2 events, within SRS tolerances.

### 17 `optimization-service`
**Description:** Implement OPT-3 exactly as its steps 1–4 and expose `POST /api/runs/{id}/optimize` with `{"fixG": boolean, "fixedMachines": [machine names]}` (404 for unknown run, 400 for unknown machine). The response gives, for goals `MAX_PACKAGES_PER_HOUR`, `MIN_ENERGY_PER_HOUR` and `MIN_ENERGY_PER_PACKAGE`, the suggested full parameter set and its three predictions, computed in one request. Follow PLAN.md I-14 and Decision "Random numbers". `PREDICTION_RANDOM_SAMPLES` = 1000, `K` = 5. Each candidate copies T (all three parts) and s; fixed values are copied from the run; each free value is drawn uniformly from [1.0, 5.0] for g or [0.5, 2.0] for mᵢ and rounded to one decimal, drawing in the vector order g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01. Predictions are means over the K nearest runs of generated ÷ T and total energy ÷ T with each run's own configured T in hours; predicted energy per package = predicted energy per hour ÷ predicted packages per hour, or 0 if that is 0. No stored run gives all-zero predictions. Ties go to the earlier candidate. Load run data once per request with a bound-parameter-safe query, and keep only the K best while scanning. Add a reusable test fixture that bulk-inserts synthetic complete runs.
**Covers:** OPT-3, PER-4, AC-9
**Depends on:** 16
**Done when:** `gradle build` passes, including tests for hand-computed neighbour selection and predictions (including ties, a stopped run, a run without results, fewer than K and no runs), AC-9 (three suggestions; each keeps T, s and the fixed g; every m in [0.5, 2.0] with one decimal) and a PER-4 test in which a request with 20,000 stored runs completes within 10 s.

### 18 `optimization-ui`
**Description:** Add an optimization panel to the run view `/runs/:id` (OPT-1, OPT-2, OPT-4, OPT-5). Before requesting, the user can tick g and any of the six m to keep them at the run's values (none ticked by default). A request button calls the step 17 endpoint and shows progress and errors. The user selects one of the goals "most packages per hour", "least energy per hour", "least energy per package"; for the selected goal show the current (run's) and suggested value of every parameter that is not fixed (PLAN.md I-21). Switching goals uses the stored response and sends no request. The fixed set used for display is the one sent with the request. A "use these parameters" action copies the suggestion's full parameter set (T parts, s, g, six m) into the `/simulation` form and navigates there; it does not start a run by itself; the user starts it there.
**Covers:** OPT-1, OPT-2, OPT-4, OPT-5, AC-9
**Depends on:** 17
**Done when:** `gradle build` passes, including Karma tests that switching goals makes no HTTP call and fixed parameters are not listed, and a `testApp` test that follows AC-9 with g fixed, switches all three goals, copies a suggestion, finds the same values in the form and starts a run from it.

### 19 `run-convenience-actions`
**Description:** Add two desirable actions. SIM-2: one button on `/simulation` restores all defaults of Table 3.2 (0 days, 2 hours, 30 minutes, s 2, g 1.0, every m 1.0). SIM-10: when a run ends (at T or by stop), every open UI, on any route, shows a notice offering to open that run's results at `/runs/:id`; it uses the `runEnded` message, stays until the user opens or dismisses it, and never navigates by itself.
**Covers:** SIM-2, SIM-10
**Depends on:** 18
**Done when:** `gradle build` passes, including a Karma test for restoring defaults after changing every field and a `testApp` test that stops a run from `/`, sees the offer and opens the correct results with it.

### 20 `seeded-randomness-and-event-logging`
**Description:** SIM-11: package colours (MOD-2) and optimization candidates (OPT-3) draw from the one shared `Random` bean; with `ftdt.random.seed` (`FTDT_RANDOM_SEED`, also passed through `compose.yaml`) set, it is seeded with that value, otherwise randomly; no other random source is used in simulation or optimization. MAI-1: log with SLF4J at INFO or WARN each run start (ID, parameters), each run end (ID, reason: reached T, stopped or shutdown; real and simulated duration), each overheating event (run ID, machine, simulated time) and each broker connection change (connected, connection lost, reconnected, and first-connect failure once per outage, not once per retry). Never log credentials, including credentials inside a broker URL, or personal data.
**Covers:** SIM-11, MAI-1
**Depends on:** 19
**Done when:** `gradle build` passes, including tests that two fresh applications with the same seed and the same sequence of operations give identical colour sequences and optimization suggestions, and that run and overheating log lines appear; with `gradle composeUp`, `docker compose logs backend` shows lines for a run with AC-4 parameters (start, two overheating events, end) and for `docker compose restart mosquitto` (lost and reconnected).

### 21 `view-performance-and-usability`
**Description:** Meet PER-5 and USE-1. PER-5: every view (`/`, `/simulation`, `/tracking`, `/runs`, `/runs/compare`, `/runs/:id` including the optimization panel) is usable within 3 s of opening with 20,000 stored runs; add a `testApp` test that seeds 20,000 runs with the step 17 fixture into a file database, opens each route in a fresh page and asserts that its main content is visible and interactive within 3 s, including the first and last list pages and a stored 365-day run with 525,600 package records. Fix what fails with indexes, bounded queries, lazy-loaded routes, a lazily loaded Plotly bundle or HTTP compression, without changing behaviour. USE-1 (PLAN.md I-20): a first-time analyst can, without help, find the simulation view from the start page, start a run with the prefilled defaults, see how to stop it, and open its results from the end-of-run offer. Give navigation and these actions plain labels, and add a short hint on `/simulation` stating that defaults take 75 minutes and that a run can be stopped at any time with its results kept. Do not change the defaults.
**Covers:** PER-5, USE-1
**Depends on:** 20
**Done when:** `gradle build` passes, including the PER-5 test and a `testApp` test of the USE-1 path using only visible labels; a person who has not seen the application starts a default run, stops it and opens its results within 5 minutes without help, starting from `http://localhost:8080` after `gradle composeUp`.

## Coverage

| Requirement | Step(s) |
|---|---|
| CON-1 | 01 |
| CON-2 | 01 |
| CON-3 | 03, 04 |
| CON-4 | 05 |
| CON-5 | 05 |
| AS-1 | 02 |
| AS-2 | 09 |
| AS-3 | 04 |
| ING-1 | 03 |
| ING-2 | 02 |
| ING-3 | 02 |
| ING-4 | 02 |
| ING-5 | 02 |
| ING-6 | 04 |
| ING-7 | 04 |
| ING-8 | 05 |
| ING-9 | 03, 06, 11 |
| MON-1 | 06 |
| MON-2 | 07, 13 |
| MON-3 | 07, 13 |
| MON-4 | 06 |
| MON-5 | 13 |
| SIM-1 | 12 |
| SIM-2 | 19 |
| SIM-3 | 11, 12 |
| SIM-4 | 11, 12 |
| SIM-5 | 11 |
| SIM-6 | 11, 12 |
| SIM-7 | 12 |
| SIM-8 | 14 |
| SIM-9 | 11 |
| SIM-10 | 19 |
| SIM-11 | 20 |
| ANA-1 | 15 |
| ANA-2 | 15 |
| ANA-3 | 16 |
| ANA-4 | 16 |
| ANA-5 | 16 |
| OPT-1 | 18 |
| OPT-2 | 18 |
| OPT-3 | 17 |
| OPT-4 | 18 |
| OPT-5 | 18 |
| MOD-1 | 09 |
| MOD-2 | 09 |
| MOD-3 | 09 |
| MOD-4 | 09 |
| MOD-5 | 10 |
| MOD-6 | 10 |
| MOD-7 | 09, 10 |
| MOD-8 | 09 |
| MOD-9 | 09, 10 |
| MOD-10 | 09, 11 |
| DAT-1 | 05, 11 |
| DAT-2 | 11 |
| DAT-3 | 05 |
| PER-1 | 08 |
| PER-2 | 08 |
| PER-3 | 11 |
| PER-4 | 17 |
| PER-5 | 21 |
| REL-1 | 02, 03 |
| SEC-1 | 01 |
| SEC-2 | 05, 11 |
| SEC-3 | 03, 05 |
| MAI-1 | 20 |
| DEP-1 | 04 |
| USE-1 | 21 |
| AC-1 | 02, 04 |
| AC-2 | 09 |
| AC-3 | 09 |
| AC-4 | 10 |
| AC-5 | 10 |
| AC-6 | 10 |
| AC-7 | 11 |
| AC-8 | 11 |
| AC-9 | 17, 18 |
