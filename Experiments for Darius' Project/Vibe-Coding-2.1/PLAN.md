# Build Plan: Digital Twin of a Production Site (DTPS)

## Overview

### System

DTPS is a web application that mirrors a six-machine Fischertechnik production line from a replay of its recorded MQTT data (M-1, `material/simple_process.csv`), simulates the line, and plans recurring maintenance. It has four areas: data ingestion, monitoring, simulation and scheduling.

The source of truth is `material/SRS — Digital Twin of a Production Site.pdf` ("the SRS"). Where this plan and the SRS seem to differ, the SRS wins, except for the points settled under Interpretations. `material/islands2_demo.csv` and the `.mp4` files are not inputs.

Runtime parts:

```
replay (Java, Docker) --publish--> Mosquitto :1883 --PLC/#--> backend :8080 <--REST + WebSocket--> Angular UI :4200
                                                                  |
                                                             H2 in-memory
```

### Workflow (binding for every step)

Each step below is exactly one OpenSpec change, named by its change name. Every step is carried out with all five OpenSpec skills, invoked in this order:

1. `/openspec-explore`: map the problem and the current codebase
2. `/openspec-propose`: draft `proposal.md`, `specs/`, `design.md` and `tasks.md`
3. `/openspec-apply-change`: implement the tasks
4. `/openspec-verify-change`: check the implementation against the change's specs
5. `/openspec-archive-change`: archive the change

No work is done outside this workflow, and no step skips a skill. Rules for every step:

- Steps run in number order. A step starts only after the previous change is archived.
- Pass the step's Description, Covers and Done when to `/openspec-propose`. The change reads this plan's Decisions and Interpretations as binding input.
- `tasks.md` has at most about 15 implementation tasks.
- Every `design.md` is consistent with Decisions and Interpretations.
- All critical issues reported by `/openspec-verify-change` are fixed, and verification repeated, before archiving. The "Done when" check also passes before archiving.
- When `/openspec-archive-change` offers to sync delta specs, choose "Sync now".
- After every step the application compiles, `gradle build` passes and backend and UI (once it exists, from step 02) start.
- All code is hand-written. No code generator is used, including `ng generate`, `ng new`, JPA metamodel generation and OpenAPI generators. `package-lock.json` as written by npm is the only tool-written source file.

### Tech stack (fixed)

| Area | Component | Version |
|---|---|---|
| Build | Java (Gradle toolchain) | 21 |
| Build | Gradle | 8.x, no wrapper in the repo; run `gradle`, not `./gradlew` |
| Backend | Spring Boot (web, websocket, webflux) | 2.7.18 |
| Backend | Spring Shell | 2.1.8 |
| Backend | H2 (in-memory) | 2.1.214 |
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
| Tests | Karma / Jasmine (frontend unit tests, Puppeteer headless Chrome) | ~6.4 / ~4.5 |
| Tests | Playwright (browser tests) | 1.44.0 |
| CI | GitLab CI, Gradle 8 / JDK 21 image | runs `gradle build -x testApp` |

Components of the stack that no requirement needs are not added to the build, and the additions outside the stack are listed under Decisions.

### Starting point

The project is a Gradle Spring Boot template: root project `Vibe-Coding-Base`, package `com.SE.Vibe.Coding_Base`, one application class, one context test, an empty `openspec/` setup and a Gradle wrapper. Its `build.gradle` declares Spring Boot 4.1.2, which step 01 brings to the fixed stack. `.claude/`, `.agents/`, `telemetry/`, `openspec/config.yaml` and `material/` are not part of the application and are not changed.

### Project layout

```
build.gradle, settings.gradle      root project = backend; includes frontend and replay
src/main/java/com/SE/Vibe/Coding_Base/
    config/  monitoring/  ingestion/  push/  simulation/  scheduling/
src/main/resources/                application.properties, schema.sql
src/test/java/...                  JUnit tests
config/machines.json               machine instances and invented factors
frontend/                          Angular app; build.gradle with Node, Karma and Playwright tasks
    src/app/{core,shared,dashboard,monitoring,simulation,scheduling}/
    e2e/                           Playwright tests
replay/                            self-contained Java replay application, build.gradle, Dockerfile
docker/mosquitto.conf
docker-compose.yml                 services: broker, replay
.gitlab-ci.yml
README.md
```

### Commands

All run from the project root. Prerequisites are JDK 21, Gradle 8.14, and Docker with Compose (for broker and replay only). Node is downloaded by Gradle.

| Purpose | Command | Available from step |
|---|---|---|
| Build and run all tests (JUnit, Karma, Playwright) | `gradle build` | 01 (Karma and Playwright from 02) |
| CI build (without Playwright) | `gradle build -x testApp` | 02 |
| Playwright only | `gradle testApp` | 02 |
| Start backend on http://localhost:8080 | `gradle bootRun` | 01 |
| Start UI on http://localhost:4200 | `gradle :frontend:serve` | 02 |
| Start broker and endless replay | `docker compose up --build` | 03 |
| Start broker only | `docker compose up -d broker` | 03 |
| Publish exactly one pass of M-1 | `docker compose run --rm --build -e REPLAY_PASSES=1 replay` | 03 |
| Clear retained messages | `docker compose restart broker` | 03 |
| Tests against the real broker (broker running, replay stopped) | `gradle brokerTest` | 22 |

"AC-n passes by hand" in a Done when means: carry out the Setup column of AC-n in SRS Chapter 7 and observe its Expected values, with the Chapter 7 tolerances and preconditions (backend just started, no retained messages, no schedules, defaults from Table 3.3). A step whose Done when names only part of an AC checks only that part.

## Decisions

| Decision | Choice | Reason |
|---|---|---|
| Spring Boot version of the template | Replace 4.1.2 with plugin and BOM 2.7.18; `spring-boot-starter-web`, `spring-boot-starter-websocket`, `spring-boot-starter-test`; keep `io.spring.dependency-management` 1.1.7, devtools as `developmentOnly`, and `junit-platform-launcher`; `javax.*` namespace | The stack fixes 2.7.18 |
| Gradle wrapper | Delete `gradlew`, `gradlew.bat` and `gradle/wrapper/` | The stack says no wrapper; the existing one points at Gradle 9.8.2 |
| Unused stack components | Do not add WebFlux, Spring Shell, java-jwt, the PostgreSQL driver or Jib | No requirement needs them (SEC-1, CON-4, DEP-1); Spring Shell would also attach an interactive console to the backend |
| Logging | Exclude `spring-boot-starter-logging` everywhere; add `org.slf4j:slf4j-simple:1.7.10` with the explicit version | The stack names SLF4J Simple 1.7.10, and only one SLF4J binding may be present |
| Persistence | H2 2.1.214 in-memory (`jdbc:h2:mem:dtps;DB_CLOSE_DELAY=-1`) | CON-4 allows it and nothing must survive a restart |
| Database access (addition) | `spring-boot-starter-jdbc` at 2.7.18 with `JdbcTemplate`, hand-written SQL repositories and `schema.sql`; no JPA | The listed starters give no relational data access; plain SQL keeps all code hand-written and explicit |
| Table design | One table each for `monitoring_machine` (single table for all five subtypes, nullable subtype columns), `global_stats`, `simulation`, `sim_config`, `sim_machine` (same single-table rule), `sim_machine_result`, `schedule`; identifiers are `BIGINT` identity columns | Matches Table 5.1 with the fewest joins (DAT-1, DAT-2) |
| Runtime state and writes | Services hold the live objects of machines and active runs in memory and write them through to H2; machines after each message that changes them, active runs at each 250 ms tick and synchronously at slot end and run end; REST reads see persisted data | Keeps PER-1 and PER-4 while the database holds every entity |
| MQTT client (addition) | Eclipse Paho `org.eclipse.paho:org.eclipse.paho.client.mqttv3:1.2.5` in backend and replay | No listed framework speaks MQTT (ING-1, ING-3) |
| Ingestion threading | The Paho callback only puts messages into an unbounded FIFO queue; one ingest thread processes them | Preserves arrival order (ING-6) and never blocks the client (PER-1) |
| Reconnect | Own retry loop with a fixed interval; Paho automatic reconnect stays off; clean session; subscribe (QoS 0) after every successful connect | REL-2 fixes interval and attempt count, which Paho's backoff does not |
| Broker | Docker image `eclipse-mosquitto:2.0.20` in Compose, port 1883, `docker/mosquitto.conf` with `listener 1883`, `allow_anonymous true`, `persistence false` | ING-1; no persistence means a restart clears retained messages |
| Replay source | Separate Java 21 `application` project in `replay/` with its own complete `build.gradle`; multi-stage Dockerfile (`gradle:8.14-jdk21` runs `installDist`, `eclipse-temurin:21-jre` runs it); started by Compose with `./material` mounted read-only | One command starts broker and replay (DEP-1), and no publishing code is in the backend (CON-3) |
| Replay settings | Environment variables `BROKER_URL` (default `tcp://broker:1883`), `REPLAY_FILE` (`/data/simple_process.csv`), `REPLAY_PASSES` (`0` = endless, default); client ID `dtps-replay` | One pass is needed for AC-1 |
| Replay timing | Publish each message at an absolute deadline: pass start + (its receive time − first receive time); blocking `MqttClient`, `maxInflight` 1000; retry the initial connect every second | Delays do not accumulate over a pass (ING-1) |
| Node toolchain (addition) | Gradle plugin `com.github.node-gradle.node` 7.1.0 with `download = true`, Node 20.19.0; tasks run `npm ci` before use; `package-lock.json` is committed | DEP-1 needs UI start with only JDK 21 and Gradle on three systems, and the CI image has no Node |
| Frontend unit tests | Karma 6.4 with `jasmine-core` ~4.5 and `puppeteer` 22.15.0; custom launcher `ChromeHeadlessCI` (`--no-sandbox`), `CHROME_BIN` from Puppeteer; Gradle task `:frontend:testUnit` is part of `check` | Fixed stack; runs as root in CI |
| Browser tests | Playwright 1.44.0, Chromium only, one worker; task `:frontend:testApp` is part of `check`, installs Chromium, depends on the backend `bootJar`; Playwright `webServer` starts that jar from the project root on port 8090 with `--dtps.mqtt.enabled=false`, and `ng serve` on port 4300 with a proxy to 8090; tests do not assume an empty database | `-x testApp` must name a real task; separate ports and no MQTT avoid clashes with a running instance |
| CI | `.gitlab-ci.yml`: image `gradle:8-jdk21`, `before_script` installs the system libraries headless Chrome needs with `apt-get`, script `gradle build -x testApp` | Fixed CI command |
| UI structure | Angular standalone components, Angular Router, Angular Material, services with RxJS; no state library | Fixed stack |
| UI to backend | REST with JSON under `/api`; `ng serve` proxies `/api` and `/ws` (WebSocket) to 8080 | No CORS setup needed |
| Push mechanism | One Spring raw WebSocket endpoint `/ws` (`TextWebSocketHandler`, thread-safe sends through `ConcurrentWebSocketSessionDecorator`), messages `{"type": ..., "data": ...}` with types `machine`, `stats`, `simulation`, `simulationLog`, `schedules`; the UI uses RxJS `webSocket`, reconnects every 2 s and refetches REST snapshots after each connect | Meets GEN-2 and PER-2 with the listed websocket module |
| Push timing | A machine state change is sent immediately; other machine changes are coalesced and sent at most 250 ms later; `stats` is sent when its values change; `schedules` carries no data and makes the UI refetch | No state value is lost and PER-2's 1 s is kept under 416 messages per second |
| API data names | JSON fields use the exact names of Tables 3.1, 3.3, 4.3 and 5.1; invalid requests get HTTP 400 with `{"message": ...}`, unknown IDs 404, actions not allowed in the current state 409 | SRS 1.5 asks for comparable builds |
| REST endpoints | `GET /api/machines`, `GET /api/stats`; `GET, POST /api/simulations`, `GET /api/simulations/{id}`, `POST /api/simulations/{id}/stop`, `POST /api/simulations/{id}/restart`, `GET /api/simulations/{id}/export`, `POST /api/simulations/import`; `GET, POST /api/schedules`, `PUT, DELETE /api/schedules/{id}`, `GET /api/schedules/occurrences?from=&to=`, `GET /api/schedules/export`, `GET /api/schedules/suggestions`, `GET /api/schedules/timeline?machine=` | One fixed contract between backend and UI |
| Machine configuration | `config/machines.json`, path in property `dtps.machines-file` (default `config/machines.json`, relative to the working directory): `{"baseTopic": "PLC/Island 1/", "types": [{"type", "co2PerEvent", "electricityKwhPerEvent", "instances": [...]}]}`, arrays in Table 3.2 order | Editable without code or rebuild (MAI-1), and JSON arrays keep file order |
| Connection configuration | `application.properties`: `dtps.mqtt.enabled=true`, `dtps.mqtt.broker-url=tcp://127.0.0.1:1883`, `dtps.mqtt.client-id=digitaltwin-monitoring`, `dtps.mqtt.topic-filter=PLC/#`, `dtps.mqtt.reconnect-interval-ms=5000`, `dtps.mqtt.max-reconnect-attempts=5`; a `config/application.properties` overrides them; JUnit tests set `dtps.mqtt.enabled=false` unless they test MQTT | Standard Spring override without code changes (MAI-1) |
| Line order | Fixed order of the six machine IDs of Table 1.2; the API returns machines in this order, each with `machineId`, `lineIndex` and `registrationIndex`; configured instances with other IDs follow in registration order | Lists use line order; the dashboard preview uses registration order |
| Run execution | One Java virtual thread per active slot and one coordinator per run; a `Pacer` interface separates the model from waiting (real pacer in the app, instant pacer in model tests) | Simple parallel and sequential runs with fast deterministic tests |
| Pacing | Each slot waits until the absolute deadline slot start + (accumulated plant time + downtime) ÷ speed; it waits only when at least 1 ms ahead, on the run's stop latch with a timeout, checks the latch before every transition, and reaches the final deadline before it ends | Meets PER-4 despite coarse sleep timers and MOD-7's 1 s stop |
| Batch randomness | Unshuffled list red then blue, numbered 1..N in that order; for `RANDOM`, `Collections.shuffle(list, new java.util.Random(seed))`, numbers staying with their workpieces; every slot uses this same order | Reproducible (MOD-1, SIM-11) |
| Error randomness | Each slot has its own `java.util.Random(seed ^ (0x9E3779B97F4A7C15L * (lineIndex + 1)))`, lineIndex 0..5 of the slot key; per transition: `nextInt(100) < errorChancePercent`; only on an error: `nextInt(100) < nonRecoverableErrorChancePercent`, then message `nextInt(2)` in Table 4.2 order | Parallel thread timing cannot change results (SIM-11) |
| Action log storage and transfer | Each slot keeps at most 400 lines: all lines while there are ≤ 400, otherwise one `N lines skipped` line followed by the newest 399; stored as text in `sim_machine`; every 1 s each slot with new lines sends this whole window as `simulationLog`, and once more at slot end | Meets PER-5 with no merge logic in the UI and bounded memory |
| Action log line format | `yyyy-MM-dd HH:mm:ss.SSS <text>`, backend local time; texts: `Workpiece {n} ({colour}) started`, `State {STATE}`, `Tool swap to {colour} for workpiece {n} (+500 ms)`, `Colour surcharge for {colour} workpiece {n} (+{ms} ms per transition)`, `Error on workpiece {n}: {message}`, `Retry {k} of {max} for workpiece {n}`, `Fatal error: {message}`, `Slot finished: {processed}/{total} workpieces`, `Slot ended: {processed}/{total} workpieces`, `Stopped by user`; colour is `red` or `blue` | Fixed texts keep builds comparable (SIM-7) |
| Run progress updates | A 250 ms tick per active run persists it and pushes `simulation` (summary, slots, results, without logs) | Live views without flooding the UI |
| Estimate location | Pure TypeScript function in the UI (step 20) | Instant while typing (SIM-2); it needs no backend state |
| Occurrence calculation | Only in the backend, always as start + k × interval from the original start with `java.time.LocalDateTime` (`plusHours/Days/Weeks/Months/Years`) | One implementation for calendar, lists and transfer; month-end clamping does not drift |
| Slot suggestion calculation | In the backend, on exact integers: per minute the numerator is L inside the window and \|2u − L\| outside; compare slot sums S; the alternative qualifies when 10·S ≤ 10·S_best + L·duration; if L = 0 every p is 100; displayed percentages are rounded to integers | No floating-point tie errors (SCH-6, AC-14) |
| Timeline generator | `java.util.Random(lineIndex * 1000000L + year * 100 + month)`; first `nextInt(30)` is the machine offset, then per hour `nextInt(101) - 50` (throughput noise) and `nextDouble() - 0.5` (error-rate noise, percentage points) | Same values on every reopening (SCH-9) |
| Calendar and charts | Hand-written month grid component (weeks start on Monday) with six fixed machine colours; Plotly for the throughput profile and the timeline; Material datepicker with the native date adapter and `<input type="time">` | The stack has no calendar library |
| Machine flow and pictures | Hand-written inline SVG for the flow; a Font Awesome icon per machine type as its picture | No extra graph library needed (MON-4) |
| CSV export | Written by hand in the backend, UTF-8 without BOM, `\n` line ends, served as attachment `schedules.csv`, rows in creation order | Exact format of SCH-7 and AC-13 |
| Run configuration file | Pretty-printed UTF-8 JSON, file name `<run name>.json` with `\ / : * ? " < > \|` and control characters replaced by `_`; the UI reads an imported file as text and posts it unchanged to the backend, which does all import checks | One place validates files (SIM-8, SIM-9) |
| MQTT tests against a real broker | JUnit tag `broker`, Gradle task `brokerTest`, broker URL from environment variable `DTPS_TEST_BROKER_URL` (default `tcp://127.0.0.1:1883`); excluded from `test` and `build`; fails with a clear message if no broker answers | Uses the real Mosquitto without adding a test library, and keeps the fixed CI command working |

## Interpretations

- **I-1 (Table 4.1, MOD-4, AC-7).** Table 4.1 puts the tool swap on a workpiece's first transition, but AC-7 expects 500 ms for a sorting-line `INIT` that fails. Taken: extra time (tool swap and colour surcharges) is added only to a transition that succeeds. The error is therefore rolled when the transition starts, to know its length. A swap is due while the sorting line's current tool colour (none at slot start) differs from the workpiece's colour; it is applied and logged on the first successful first transition of that workpiece, and not again on later retries. A surcharge is logged once per workpiece, at its first surcharged transition. AC-5 to AC-8 all hold.
- **I-2 (ING-5, ING-6, MON-5, REL-1).** Which messages are "accepted" and counted is not fully stated. Taken: a message counts if it passes the ING-4 topic rules, is for a registered machine, is at most 102,400 bytes, and its payload is a JSON object with a `value` that has the type its signal needs. Signals not listed in Table 3.1 (including `command` and `command_feedback`) accept any non-null `value` type and count. Other invalid messages are logged, change nothing and are not counted. The exception is `isExecuting` (I-3). This reading reproduces AC-1 and AC-2 on M-1.
- **I-3 (Table 3.1, `isExecuting`).** "Empty or unreadable payload" is taken to mean empty, not a JSON object, no `value`, or a non-boolean `value`. Such a message sets ERROR, is logged, counts for MON-5, and changes no other attribute. A payload over 100 KiB is dropped first and does none of this. A payload without `timestamp` is valid (AC-3).
- **I-4 (Table 3.1, `machine_feedback`).** `status` "names a state" when it equals a state name exactly (case-sensitive). `UNINITIALIZED_ACTIVE` and `INITIALIZED_ACTIVE` are ignored as state changes but the message counts. A `value` that is not a string containing a JSON object is invalid under I-2.
- **I-5 (Table 3.1, ConveyorBelt `conveyorRunning`).** On each `conveyorActForward` or `conveyorActBackward` message, `conveyorRunning` becomes (latest forward value OR latest backward value), both starting false. `isExecuting` false sets it false until the next of those two signals.
- **I-6 (MON-3).** "Conveyor direction" is ConveyorBelt `forward` (true = forward, false = backward). MultiProcessing `conveyorForward` is an ordinary boolean shown as yes or no. If both signals of a gripper axis are true, the first one named in MON-3 wins (up, right, out).
- **I-7 (CON-3, ING-1).** CON-3 forbids publishing, yet DTPS includes a replay source. Taken: the backend and UI never publish; the separate replay source publishes only to the bundled local broker, and test code may publish to a test broker.
- **I-8 (REL-2).** The attempt limit counts retries after a failed or lost connection, not the initial connect: with the default, 5 retries 5,000 ms apart, then the backend logs that it gives up and keeps running. A successful connection resets the count.
- **I-9 (Table 3.3, SIM-1, SIM-9).** The UI form offers only `SPEED_PRESETS`. The backend and file import accept any integer speed ≥ 1, since SIM-9 rejects only speeds below 1. Backend and import also reject other values outside Table 3.3 (wrong type, negative or fractional number, chance above 100, unknown order, unknown or repeated slot key). Integers are limited to 32-bit signed range, so a seed is 0 to 2^31 − 1. Unknown JSON keys in an imported file are ignored. A missing key takes the SIM-9 default even where the form default differs (recovery time 0, not 10).
- **I-10 (SIM-3, SIM-8).** `machineKeys` "as started" is stored exactly as sent. The UI sends the selected keys in line order for a partial run and an empty string for a full run; a full run ignores the value.
- **I-11 (Table 3.3, name).** "Number of runs" counts all runs the backend holds, of any status, when the form is opened or reset.
- **I-12 (MOD-3).** The "first failure" of a partial run is the failed slot with the smallest model time (plant duration plus downtime) at failure, ties going to the earlier slot in line order, so equal seeds give equal reasons.
- **I-13 (MOD-7).** "The last of the run's slots that was still running" is the running slot latest in line order at the stop. That slot's last log line is `Stopped by user`; each stopped slot logs its `Slot ended` line first. A stop sets the run's reason to `Stopped by user` even if another slot of a partial run had already failed. Stopping an ended run changes nothing (409).
- **I-14 (PER-5, DAT-3).** "Dropped" lines are the oldest lines beyond a slot's window of 400. They are summarised, not kept, including after the run ends.
- **I-15 (Table 4.3, SIM-5).** Whole seconds are rounded down; run and slot `duration` are at least 1 when set at the end. A stopped slot keeps `duration` 0, and its other results, including `realDurationMs`, hold the values reached.
- **I-16 (SIM-10).** Average throughput is the mean over the slots that have a result (0 if none). Running runs can be compared and update live.
- **I-17 (SCH-1, SCH-8, SCH-5).** All schedule times are local date-times without time zone, in the backend host's time zone; "now" and "today" come from the backend clock; daylight-saving shifts are ignored.
- **I-18 (SCH-1, SCH-8).** SCH-8 names creation "with apply to monitoring", while SCH-1 says a new schedule is not applied. Taken: the create form has no apply option and the backend always creates schedules unapplied, so the creation trigger never has anything to transfer; the transfer runs on every save of an edit and every 30 minutes. Deleting a schedule does not trigger a transfer.
- **I-19 (SCH-5).** "A time was picked" means the user chose a suggested slot during this edit, even if it equals the old time. Typing a time counts only if the saved time of day differs from the stored one.
- **I-20 (SCH-2, SCH-3).** The calendar includes occurrences from the start up to and including start + 2 years (105 weekly ones, AC-13). The horizon does not limit "next occurrence" or SCH-8. Unconfirmed schedules are listed in creation order.
- **I-21 (MON-6).** The score is recomputed only at the events MON-6 names, not at midnight by itself; the 30-minute transfer refreshes it.
- **I-22 (SCH-9, step 6).** In the score, the error rate is a fraction (2 % = 0.02). Equal scores go to the earlier hour. A draft exists only in the open view's memory and is gone after leaving the view.
- **I-23 (ING-1).** Between two passes of the endless replay, the wait is the sixth field of the first line of M-1.

## Steps

In every description, "the SRS" is `material/SRS — Digital Twin of a Production Site.pdf`, and "Decisions" and "I-n" refer to the Decisions and Interpretations sections of `PLAN.md`, which are binding.

### 01 `backend-foundation`
**Description:** Per the SRS and `PLAN.md` (Decisions, project layout), turn the existing Gradle template into the DTPS backend base without recreating it. In `build.gradle`, replace Spring Boot 4.1.2 with 2.7.18 (starters web, websocket, jdbc, test; `javax.*`), keep Java toolchain 21, the package `com.SE.Vibe.Coding_Base`, the application class, devtools and the JUnit platform setup. Add H2 (2.1.214, in-memory URL from Decisions) and replace Spring's default logging with SLF4J Simple 1.7.10. Delete the Gradle wrapper files; `gradle` (8.14) is used. Add `schema.sql` initialisation (a first table `global_stats` with its single row: `healthScore` −1, `totalCo2Emissions` 0, `totalEnergyConsumption` 0) and `GET /api/stats` returning it. Server port 8080. No login, no security filter, no user accounts (SEC-1, AS-3) and no personal data anywhere (CON-5). Do not add WebFlux, Spring Shell, java-jwt, the PostgreSQL driver or Jib. Update `.gitignore` as needed and write `README.md` with prerequisites and commands. DEP-1 here: the backend starts with the single command `gradle bootRun` on Linux, macOS and Windows.
**Covers:** CON-1, CON-4, CON-5, AS-3, SEC-1, DEP-1, DAT-1
**Depends on:** None
**Done when:** `gradle build` passes, including a context test and a test that `GET /api/stats` returns health score −1 and both totals 0 without any credentials; `gradle bootRun` starts, and `curl http://localhost:8080/api/stats` returns the same values; no file `gradlew` exists; `gradle dependencies --configuration runtimeClasspath` shows Spring Boot 2.7.18, H2 2.1.214, slf4j-simple 1.7.10 and no logback.

### 02 `frontend-shell-and-test-pipeline`
**Description:** Per the SRS and `PLAN.md`, add the Gradle subproject `frontend/` with a hand-written Angular 17.3 single-page application in TypeScript 5.2.2 (CON-2) using the fixed versions of Angular Material, RxJS, Zone.js, Plotly (`plotly.js-dist-min` 2.18.1, with a hand-written type declaration) and Font Awesome 4.7.0. Use the node-gradle plugin with downloaded Node (Decisions). `gradle :frontend:serve` starts the UI on port 4200 with a proxy for `/api` and `/ws` (WebSocket enabled) to 8080 (DEP-1). GEN-1: routes for the home dashboard (`/dashboard`) and three areas with two views each: `/monitoring` (overview), `/monitoring/flow` (machine flow), `/simulation` (overview), `/simulation/comparison`, `/scheduling` (overview), `/scheduling/time-planning`; a navigation bar on every view reaches all seven; the empty path and unknown paths redirect to `/monitoring`, so the application opens on the monitoring overview. Views not yet built show only their title. Wire `gradle build` so that `check` runs the Karma/Jasmine tests (`:frontend:testUnit`) and Playwright (`:frontend:testApp`, setup as in Decisions, ports 8090 and 4300, MQTT disabled by the argument `--dtps.mqtt.enabled=false`). Add `.gitlab-ci.yml` that runs `gradle build -x testApp` on a Gradle 8 / JDK 21 image. There is no login screen. Update `README.md`.
**Covers:** CON-2, GEN-1, DEP-1
**Depends on:** 01
**Done when:** `gradle build` passes with at least one Karma test and a Playwright test that opens `/`, lands on `/monitoring` and reaches all seven views through the navigation from every view; `gradle build -x testApp` passes without running Playwright; with `gradle bootRun` running, `gradle :frontend:serve` serves the app at http://localhost:4200 and `http://localhost:4200/api/stats` returns data.

### 03 `broker-and-replay-source`
**Description:** Per the SRS (1.4, ING-1, DEP-1, AS-1) and `PLAN.md`, add the bundled MQTT broker and replay source. `docker-compose.yml` with service `broker` (`eclipse-mosquitto:2.0.20`, host port 1883, anonymous access, no persistence) and service `replay`, built from the new `replay/` project, which is also included in the root `settings.gradle` so that `gradle build` compiles and tests it. M-1 (`material/simple_process.csv`) has no header; each record has six comma-separated fields: topic, payload (JSON string in CSV double quotes, inner quotes doubled), QoS, retain flag (`True`/`False`), receive time (Unix seconds with fraction), seconds since the previous message. Use a correct quoted-CSV parser. Publish every one of the 31,911 messages, including punching-machine and island-level ones, with the recorded topic, unchanged payload, QoS, retain flag, order and spacing (absolute deadlines from receive times, Decisions), and repeat endlessly; between passes wait the first line's sixth field (I-23). `REPLAY_PASSES=1` publishes exactly one pass and exits. The backend gets no publishing code (CON-3, I-7). Document the commands in `README.md`. `docker compose up --build` is the one command that starts broker and replay.
**Covers:** ING-1, DEP-1, AS-1
**Depends on:** 01
**Done when:** `gradle build` passes with tests for CSV parsing (the SRS 1.4 example line, `True`/`False`) and for the deadline calculation; `docker compose up --build` starts both services, and `docker compose exec broker mosquitto_sub -t "PLC/#" -v` shows recorded topics with payloads unchanged, still arriving after more than 230 s (second pass); after `docker compose restart broker` with the replay stopped, `docker compose run --rm --build -e REPLAY_PASSES=1 replay` runs about 226 s, logs 31911 published messages and exits.

### 04 `machine-registry`
**Description:** Per the SRS (1.3, ING-2, MON-7, Tables 1.2, 3.1, 3.2, 5.1) and `PLAN.md`, create `config/machines.json` with exactly Table 3.2 in its order (types ConveyorBelt, HighBay, MultiProcessingwithOven, SortingLine, VacuumGripper; base topic `PLC/Island 1/`; instance suffixes; `co2PerEvent` in g and `electricityKwhPerEvent` in kWh) (MAI-1: instances and factors change without code). At start, register the six machines in file order as `MonitoringMachine` entities with the subtypes of Table 5.1 and all attributes of Table 3.1 with their initial values: state STOPPED (states: STOPPED, RUNNING, UNINITIALIZED_IDLE, INITIALIZED_IDLE, UNINITIALIZED_ACTIVE, INITIALIZED_ACTIVE, ERROR), booleans false, `rotation`, `height`, `forward` of grippers 0, `lastMaintenance` "Never", `maintenanceDue` "Unknown". `name` is the type; `mqttTopic` is base topic + suffix; `displayName` is type + " #" + the number ending the machine ID (`MultiProcessing01` of type `MultiProcessingwithOven` gives `MultiProcessingwithOven #1`). Note: ConveyorBelt `forward` is boolean, gripper `forward` is a number in mm. MON-7: temperature uniform 43 to 65 °C rounded to two decimals, RPM uniform integer 100 to 140 inclusive, drawn once and fixed while running. Persist in H2 with generated unique IDs (DAT-1, DAT-2) and serve `GET /api/machines` in line order with `machineId`, `lineIndex` and `registrationIndex`. A missing or invalid configuration file stops startup with a clear message.
**Covers:** ING-2, MON-7, MAI-1, DAT-1, DAT-2
**Depends on:** 01
**Done when:** `gradle build` passes with registry tests (six machines, registration order ConveyorBelt #1, HighBay #1, MultiProcessingwithOven #1, SortingLine #1, VacuumGripper #1, VacuumGripper #2; line order of Table 1.2; initial values; temperature and RPM ranges); `curl http://localhost:8080/api/machines` shows the six machines in line order; changing a factor in `config/machines.json` and restarting changes the served value with no code change.

### 05 `mqtt-ingestion`
**Description:** Per the SRS (ING-3 to ING-7, REL-1, REL-2, MAI-1, Table 3.1, AS-1) and `PLAN.md` (I-2 to I-5, I-8), implement ingestion with Eclipse Paho. Connect to the configurable broker URL with configurable client ID and topic filter (property names and defaults in Decisions: `tcp://127.0.0.1:1883`, `digitaltwin-monitoring`, `PLC/#`); startup succeeds without a broker. REL-2: after a failed or lost connection retry every 5,000 ms, up to 5 consecutive retries (both configurable), and subscribe again after reconnecting. Never publish anything (CON-3). Parse topics (ING-4): split at "/"; ignore if segment 3 is `events`, fewer than 5 segments, or segment 5 is neither `events` nor `measurements`; segments 1–4 identify the machine, the last segment is the signal; ignore unregistered machines such as `PunchingMachine01`. Parse payloads (ING-5): JSON object, field `value`; drop payloads over 102,400 bytes. Apply every rule of Table 3.1 to the matching machine type, each signal on its own, in arrival order through the single ingest queue; unlisted signals change nothing. Rules easy to miss: gripper `rotation` = (c ÷ 61.2 × 360) mod 360 kept in [0, 360) also for negative counts; `height` and `forward` = round(c × 5 ÷ 75); SortingLine `conveyorRunning` also becomes false on `isExecuting` false; ConveyorBelt `conveyorRunning` per I-5; MultiProcessing `conveyorRunning` follows `isExecuting`; `machine_feedback.value` is a JSON string with `jsonType`, `status`, `info` (I-4); invalid `isExecuting` sets ERROR (I-3). REL-1: invalid or unexpected messages are logged and never affect later ones, and no exception ends the ingest thread; ignored islands-level and unregistered messages are logged at debug level. Expose from the ingest service, per accepted message, a hook that later counting uses (I-2). Ingestion runs whether or not a UI is open; replayed and live messages are treated alike (ING-7). Persist each changed machine.
**Covers:** ING-3, ING-4, ING-5, ING-6, ING-7, REL-1, REL-2, MAI-1, CON-3, AS-1, AC-1, AC-3
**Depends on:** 03, 04
**Done when:** `gradle build` passes with unit tests for topic and payload parsing, each Table 3.1 rule, the AC-3 sequence, and a test that feeds all of M-1 through the processor and gets Table 7.1 exactly, with state changes 4, 22, 4, 7, 4, 8 and RUNNING phases 1, 7, 1, 2, 1, 2 in line order (AC-1); after one replay pass into a freshly started backend, `GET /api/machines` matches Table 7.1; AC-3 passes by hand using `docker compose exec broker mosquitto_pub` and `GET /api/machines`; starting the backend without a broker logs 5 retries 5 s apart and the API still answers; stopping and restarting the broker within 20 s while connected makes the backend reconnect and receive again.

### 06 `invented-metrics-and-health-score`
**Description:** Per the SRS (MON-5, MON-6, ING-6, PER-1, Table 1.3, `GlobalStats`) and `PLAN.md` (I-2, I-3, I-21), count accepted messages per machine; at every 100th message of a machine (`STATS_UPDATE_INTERVAL`) add 100 × `co2PerEvent` to `totalCo2Emissions` (g) and 100 × `electricityKwhPerEvent` to `totalEnergyConsumption` (kWh), using the factors of its type; counters and totals start at 0. Messages with signals not in Table 3.1 count; ignored messages do not. Implement the health score: only machines whose `lastMaintenance` and `maintenanceDue` are both dates with due after last take part; machine score = round(100 × (1 − d ÷ D)) clamped to 0–100, d = days from last maintenance to today, D = days from last maintenance to due; in ERROR the score is at most 25 (`ERROR_STATE_SCORE_CAP`); the health score is the rounded mean of machine scores, or −1 (unknown) if no machine takes part. Recompute on every machine state change, and provide a method that sets maintenance dates and recomputes (used by SCH-8 later). Persist and serve through `GET /api/stats`. Log the accepted-message count of each machine at INFO level every 10 s while the counts change. Confirm PER-1: processing must keep up with 416 messages per second without loss.
**Covers:** MON-5, MON-6, ING-6, PER-1, AC-2
**Depends on:** 05
**Done when:** `gradle build` passes with health-score tests (d = 10, D = 30 gives 67; the same machine in ERROR gives 25; no dates gives −1), an M-1 test giving CO2 41,000.00 g, energy 109.21 kWh and score −1, and a throughput test processing all 31,911 messages in under 30 s; AC-2 passes by hand with one replay pass (`GET /api/stats`), and the last logged counts are, in line order, 374, 11368, 117, 6080, 538 and 13407.

### 07 `live-monitoring-overview`
**Description:** Per the SRS (GEN-2, PER-2, MON-2, MON-3, Table 3.1) and `PLAN.md` (push mechanism and timing, I-6), add the `/ws` WebSocket push of `machine` and `stats` messages (state changes sent at once, other changes within 250 ms), the UI live-data service (initial REST snapshot, WebSocket updates, reconnect every 2 s with refetch), and the monitoring overview at `/monitoring`: six machines in line order, switchable between a grid of cards and a list of rows, each with display name, state and a Font Awesome icon for the type, each opening a machine details dialog. The dialog (MON-3), also updating live, shows display name, state, temperature (°C), RPM, last maintenance, maintenance due and all attributes of the machine's type: booleans as yes/no; ConveyorBelt direction as forward/backward; each gripper axis as one value (up/down/none from `actVerticalUp`/`actVerticalDown`; right/left/none from `actRotRight`/`actRotLeft`; out/in/none from `actArmOut`/`actArmIn`) with `compressorOn` and `valve` as yes/no; `rotation` in degrees with two decimals; `height` and `forward` in mm. Make the dialog a reusable component for later views. No view needs a page reload (GEN-2).
**Covers:** GEN-2, PER-2, MON-2, MON-3
**Depends on:** 02, 06
**Done when:** `gradle build` passes with Karma tests for the attribute formatting, a JUnit test that a state change reaches a WebSocket test client within 1 s, and a Playwright test for grid/list switching and the details dialog; with broker, replay, backend and UI running, states and gripper values in the overview and an open dialog change without reload; publishing `not json` to ConveyorBelt #1's `isExecuting` topic (as in AC-3, replay stopped) shows ERROR in under 1 s.

### 08 `dashboard-and-machine-flow`
**Description:** Per the SRS (MON-1, MON-4, MON-6, AC-4, 1.3) and `PLAN.md`, build the dashboard at `/dashboard` and the machine flow at `/monitoring/flow`, both live and both opening the existing machine details dialog. Dashboard (MON-1): health score as a percentage or "N/A" when −1, visibly distinguishing the bands ≥ 80, 50–79 and below 50; CO2 total in g and energy total in kWh, each with two decimals; a strip of the six machines in line order with display name and state, marking RUNNING ones as active, each opening details; and a preview of the first 3 (`PREVIEW_COUNT`) machines in registration order (not line order) with state, plus a link to the monitoring overview. Flow (MON-4): hand-written inline SVG with connections SortingLine #1 → VacuumGripper #1 → ConveyorBelt #1 → VacuumGripper #2 → MultiProcessingwithOven #1 → VacuumGripper #2 → HighBay #1, where VacuumGripper #2 is drawn once with two inputs (from the belt and from multi-processing) and two outputs (to multi-processing and to high bay); each machine is coloured by state with seven distinct colours, one per state value, and selecting it opens its details.
**Covers:** MON-1, MON-4, MON-6, AC-4
**Depends on:** 07
**Done when:** `gradle build` passes with Karma tests for the health bands including N/A and for the seven distinct state colours, and a Playwright test that checks six strip entries, six flow nodes, six flow edges and that both open the details dialog; AC-4 passes by hand (dashboard preview lists ConveyorBelt #1, HighBay #1, MultiProcessingwithOven #1; temperatures 43.00–65.00 °C and RPM 100–140 in details); after one replay pass the dashboard shows 41000.00 g, 109.21 kWh and N/A (AC-2).

### 09 `simulation-model`
**Description:** Per the SRS (Chapter 4, Tables 3.3, 4.1, 4.2, 4.3, 5.1, SIM-11, MOD-1, MOD-4, MOD-5, MOD-6, AS-2) and `PLAN.md` (run execution, batch and error randomness, I-1, I-15), implement the simulation model as a self-contained, tested Java library in package `simulation`, with no threads, database or REST yet (the next change adds those). It contains: the run parameters; the batch (MOD-1: numbered from 1, red ones first, then blue, shuffled with the seed only for `RANDOM`; each slot gets its own copy); the six slot processes with every transition, duration, internal-attribute effect, reset and extra time of Table 4.1 exactly (process names, slot keys and slot machine names, `vacuumGripper` for both grippers; tool swap 500 ms, red +500 ms per multiProcessing transition, blue +400 ms per highBay transition, added only to successful transitions, I-1; internal attributes change only on successful transitions, and `storedItems` starts at 0 in each run); and a slot processor that works through the batch one workpiece at a time, taking all waiting through a `Pacer` interface (tests use an instant one). MOD-4: each executed transition takes duration plus extra, consumes 2 Wh and rolls an error with chance `errorChancePercent`; without an error the slot enters the transition's state. MOD-5: a non-recoverable error is permanent at once and does not count as an error; a recoverable one sets ERROR, counts, waits the recovery time as downtime (0.2 Wh per second), and becomes permanent if the workpiece then has more than `maxRetriesPerPackage` recoverable errors, otherwise the workpiece restarts at the first transition; messages are those of Table 4.2. MOD-6: a permanent failure leaves the slot in ERROR with reason `<slot machine name>: <message>`. Compute the per-slot results of Table 4.3 other than real durations (consumption = round(2 × executed transitions + 0.2 × downtime in s); throughput = processed ÷ (plant duration + downtime) in hours, 0 if none processed). All randomness derives from the seed (SIM-11). The durations are modelling choices (AS-2).
**Covers:** SIM-11, MOD-1, MOD-4, MOD-5, MOD-6, AS-2, AC-7, AC-8
**Depends on:** 01
**Done when:** `gradle build` passes with JUnit tests asserting the six cycle times (4,000, 7,000, 4,000, 7,000, 12,000, 10,000 ms; sum 44,000) and transition counts (4, 6, 3, 6, 9, 8); every row of Table 7.2; the slot values of AC-6 (21,000 ms, 40 Wh, 857.1 pkg/h; 59,600 ms, 80 Wh, 302.0 pkg/h); the sortingLine values and reason of AC-7; the slot values and reason of AC-8; and equal results for equal seeds with errors and `RANDOM` order; `gradle bootRun` still starts.

### 10 `simulation-run-service`
**Description:** Per the SRS (SIM-3, MOD-2, MOD-3, MOD-4, MOD-8, Tables 3.3, 4.3, 5.1, DAT-1 to DAT-3, ING-7, PER-3, PER-4) and `PLAN.md` (run execution, pacing, database, REST endpoints, I-9, I-10, I-12, I-15), run the existing simulation model and add `POST /api/simulations`, `GET /api/simulations` and `GET /api/simulations/{id}`. The request uses the Table 3.3 names (percent integers, recovery in seconds); validate per SIM-1 and I-9. Create the run as RUNNING and start it at once; seed 0 draws a random 1 to 2^31 − 1; a full run gets all six slots in line order, a partial run the selected ones; several runs may be active (SIM-3). Persist `Simulation`, `SimConfig` (chances stored 0–1, recovery in ms, a copy per slot with `processName`), `SimMachine` (slot machine name, slot key, `currentState` INIT until started, `running`, internal attributes of Table 5.1) and `SimMachineResult`; runs are never deleted (DAT-3). MOD-2: full-run slots work one after another and a permanent failure ends the run at once, so later slots never start. MOD-3: partial-run slots work in parallel and independently; the run ends when all have ended and fails with the first failure's reason (I-12). MOD-8: RUNNING, then FINISHED when all slots processed all workpieces, or FAILED. MOD-4: real time = plant time ÷ speed, using deadline pacing (Decisions). Add the real-duration and run-level results of Table 4.3: results only for started slots; slot `realDurationMs` and `duration`; run `duration` in whole seconds updated every second and at least 1 at the end; `totalConsumption`; `countMachines` = slot count while running, then the number of started slots; `avgConsumption` rounded down; `failureReason`. Plant durations and all non-real results must not depend on speed (PER-3). At speed 10,000 a gripper slot processes 1,000 workpieces in under 3 s (PER-4). A run never changes a monitored machine (ING-7). Action logs and stopping come in the next change, so the API offers neither yet.
**Covers:** SIM-3, MOD-2, MOD-3, MOD-4, MOD-8, PER-3, PER-4, ING-7, DAT-1, DAT-2, DAT-3, AC-5, AC-6, AC-7, AC-8
**Depends on:** 04, 09
**Done when:** `gradle build` passes with service tests asserting every expected value of AC-5 except the comparison view (including average throughput 548.6 computed from the results), AC-6 except its log lines, AC-7 (only sortingLine has a result, the other five slots stay INIT, 1 machine) and AC-8 (about 0.3 s real), equal non-real results at two speeds, and a real-paced PER-4 test under 3 s; a `curl` POST of the AC-5 configuration returns a RUNNING run that `GET` shows as FINISHED about 1 s later with total 144 Wh.

### 11 `simulation-stop-restart-and-logs`
**Description:** Per the SRS (SIM-6, SIM-7, MOD-7, PER-5, DAT-3, AC-9, AC-10) and `PLAN.md` (action log storage, format and transfer; run progress updates; I-13, I-14, I-15), add to the backend: `POST /api/simulations/{id}/stop` for RUNNING runs only, ending every running slot within 1 s real at any speed (also during recovery waits); each stopped slot enters ERROR, keeps its results with `duration` 0; the stop is logged once, as the last line of the running slot latest in line order; the run becomes FAILED with `failureReason` "Stopped by user"; in a full run later slots never start. `POST /api/simulations/{id}/restart` for ended runs only: a new run with the same name, parameters and seed, keeping the old one. Per-slot timestamped action logs with the exact texts in Decisions: always errors, retries, fatal errors, one line per tool swap, one surcharge line per surcharged workpiece, the slot's end and the stop; with `verboseLog` also each workpiece started and each state entered. Keep the window of at most 400 lines per slot with the single "N lines skipped" line; persist it; include it in `GET /api/simulations/{id}`. Push `simulation` messages from the 250 ms tick and on run start and end, and `simulationLog` windows every 1 s when changed and at slot end (never more than 5 s apart while new lines exist). Logging must not break PER-4.
**Covers:** SIM-6, SIM-7, MOD-7, PER-5, DAT-3, AC-6, AC-9, AC-10
**Depends on:** 07, 10
**Done when:** `gradle build` passes with tests that AC-6 has exactly 2 tool-swap log lines; AC-9 (two seed-42 runs and a restart give equal state, reason and per-slot processed, errors, downtime, plant duration and consumption); the backend part of AC-10 (stop after 5 s: FAILED "Stopped by user" within 1 s, sortingLine in ERROR, `duration` 0, last log line `Stopped by user`, one stop line in the whole run); a log of more than 400 lines yields 400 with one "lines skipped" line whose count is correct; and the PER-4 test with verbose logging stays under 3 s.

### 12 `simulation-configuration-and-overview`
**Description:** Per the SRS (SIM-1, SIM-3, SIM-4, Table 3.3, GEN-2) and `PLAN.md` (I-9, I-10, I-11), build the simulation overview at `/simulation`. A new-run form with every parameter of Table 3.3 and its default (name "Simulation n" with n = number of runs + 1; speed 1 chosen only from 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000; partial with no machine selected; full-run option; error chance 0; non-recoverable 0; retries 2; recovery 10 s; red 1; blue 1; `COLOR_SORTED` or `RANDOM`; seed 0; verbose off). Before creating, the UI refuses a blank name, zero workpieces, an error chance above 100 % and a partial run without machines (also other values outside Table 3.3), shows a message naming the problem and creates no run (SIM-1). Starting sends `machineKeys` in line order (empty for full). The list shows every run with its `simulationId`, status (running, finished, failed), name, duration in s, number of machines (`countMachines`), total consumption in Wh and mode (full or partial); it filters by status and sorts by start time, status (running, finished, failed) or name (case-insensitive), ascending or descending, default newest first; it updates live.
**Covers:** SIM-1, SIM-3, SIM-4, DAT-2
**Depends on:** 11
**Done when:** `gradle build` passes with Karma tests for the four SIM-1 refusals, defaults, filtering and sorting, and a Playwright test that starts the AC-5 run from the form (speed 100) and sees it become finished with 144 Wh and 6 machines without reload, and that a blank name shows a message and adds no run.

### 13 `simulation-run-details`
**Description:** Per the SRS (SIM-5, SIM-6, SIM-7, PER-5, AC-10, GEN-2) and `PLAN.md` (action log decisions, I-13, I-15), add a run details view or dialog opened from the simulation list, showing the `simulationId`; a status summary reading "Running for d", "Completed in d", "Failed after d: <failure reason>" or "Stopped by user after d" (d in whole seconds from the run `duration`; "stopped" when `failureReason` is "Stopped by user"); the mode; and per slot its name (with slot key to tell the two grippers apart), processed and total workpieces, current state and an action log that is collapsed by default. A Stop action is offered while RUNNING and a Restart action once ended; restart opens the new run and leaves the old one listed. Logs come from the REST snapshot and then replace their window with each `simulationLog` message; each slot renders at most 400 lines, including the "lines skipped" line. A fast run with verbose logging must not freeze the UI (track lines efficiently and render collapsed logs lazily).
**Covers:** SIM-5, SIM-6, SIM-7, PER-5, AC-10
**Depends on:** 12
**Done when:** `gradle build` passes with Karma tests for the four summary texts and a Playwright test that starts a long run, stops it, sees "Stopped by user after", and restarts it; AC-10 passes by hand; a partial run of `multiProcessing` and `highBay` with 500 red and 500 blue workpieces, verbose, speed 10000 leaves the UI responsive, shows no more than 400 lines per slot and shows a "lines skipped" line.

### 14 `run-configuration-export-import`
**Description:** Per the SRS (SIM-8, SIM-9, Table 3.3, AC-12) and `PLAN.md` (run configuration file, I-9, I-10). Export: from a run's details, download `<run name>.json` containing exactly these keys and no others: `simulationName`, `simulationSpeed`, `allMachines`, `machineKeys` (as started), `errorChancePercent`, `nonRecoverableErrorChancePercent`, `maxRetriesPerPackage`, `errorRecoveryTimeSec`, `redPackagesCount`, `bluePackagesCount`, `packageOrder`, `randomSeed` (the run's actual seed, never 0), `verboseLog`; chances as integer percentages, recovery in seconds. Import: from the simulation overview, the user picks a file and a new run starts at once. Missing keys default to `maxRetriesPerPackage` 2, `redPackagesCount` 1, `bluePackagesCount` 1, `packageOrder` `COLOR_SORTED`, and every other key to 0, false or empty (so a missing recovery time is 0). Reject, starting nothing and showing the reason: not JSON or not an object, empty name, speed below 1, any failure of the SIM-1 checks, and values outside Table 3.3 (I-9). Any speed ≥ 1 is accepted; unknown keys are ignored.
**Covers:** SIM-8, SIM-9, AC-12
**Depends on:** 13
**Done when:** `gradle build` passes with tests for the exact key set, each default and each rejection (run count unchanged), and a Playwright test that exports a run and imports the downloaded file; AC-12 passes by hand.

### 15 `simulation-comparison`
**Description:** Per the SRS (SIM-10, Table 4.3, AC-5, GEN-2) and `PLAN.md` (I-16), build the comparison view at `/simulation/comparison`: the user chooses two runs, shown side by side with status, mode, duration (s), total consumption (Wh), average consumption per machine (Wh, `avgConsumption`), average throughput (mean over the run's slot results, pkg/h, one decimal; 0 if none), total downtime (s), processed workpieces and errors (each summed over the slots) and number of simulated machines (`countMachines`); each side is expandable to every machine's results of Table 4.3 (processed, errors, downtime, plant duration, real duration in ms and `duration` in s, consumption, throughput). Values of running runs update live.
**Covers:** SIM-10, AC-5
**Depends on:** 12
**Done when:** `gradle build` passes with Karma tests for the aggregations and a Playwright test comparing two finished runs and expanding the machine results; AC-5 passes by hand, with the comparison showing 548.6 pkg/h, downtime 0 s, 12 processed, 0 errors, 144 Wh total, 24 Wh average and 6 machines.

### 16 `schedule-creation-calendar-and-export`
**Description:** Per the SRS (SCH-1, SCH-2, SCH-7, Table 5.1 `Schedule`, AC-13, GEN-2) and `PLAN.md` (occurrence calculation, calendar, CSV export, I-17, I-18, I-20), persist `Schedule` (`description`, `machine` as schedule key `sortingLine`, `vacuumGripper1`, `conveyorBelt`, `vacuumGripper2`, `multiProcessing` or `highBay`; `duration`, `durationUnit` `minutes`|`hours`; `repeatEvery`, `repeatUnit` `hours`|`days`|`weeks`|`months`|`years`; `startTime`; `exactTimeSpecified`; `applyToMonitoring`) with a generated ID. Create form on `/scheduling`: description, machine, start date, duration with unit, interval with unit; all required, duration and interval positive integers; invalid input creates nothing (check in UI and backend). A new schedule starts at 00:00 of its date, with `exactTimeSpecified` false and `applyToMonitoring` false (the form offers no apply option); the form then clears. Month calendar with previous, next and today, showing every occurrence of every schedule (start + k × interval from the start up to and including start + 2 years), labelled with description and machine, coloured per machine (six colours), with a warning mark on unconfirmed ones; a day with many occurrences stays usable. Export button for `schedules.csv`: unquoted header `machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified`, then one row per schedule with every field in double quotes, inner quotes doubled, machine as schedule key, `startTime` as `yyyy-MM-ddTHH:mm`. Push `schedules` after every change so open views refetch.
**Covers:** SCH-1, SCH-2, SCH-7, DAT-1, DAT-2, AC-13
**Depends on:** 07
**Done when:** `gradle build` passes with tests for validation, occurrence expansion (105 weekly occurrences; a monthly schedule starting on 31 January gives 28/29 February then 31 March), CSV quoting and the exact AC-13 row, and a Playwright test that creates a schedule and sees it in the calendar with a warning mark; AC-13 passes by hand except its "listed as unconfirmed" check, which step 17 completes.

### 17 `schedule-lists-details-and-editing`
**Description:** Per the SRS (SCH-3, SCH-4, SCH-5, DAT-2, AC-13, GEN-2) and `PLAN.md` (I-17, I-19, I-20), add to the scheduling overview: beside the calendar, up to 3 confirmed schedules ordered by next occurrence (first at or after now), each with machine, duration and that date and time, and up to 3 unconfirmed schedules in creation order, each with machine, duration, warning mark and an action that opens it for editing; lists stay current as time passes (refetch every 60 s and on `schedules` pushes). Selecting a calendar occurrence shows description, machine, start, duration, interval, whether it is applied to monitoring and, if unconfirmed, a hint to fix its time, with Edit and Delete actions. The edit dialog changes all SCH-1 fields with the same validation, the start date and time (entered freely), and "apply to monitoring". Saving marks the schedule confirmed if it already was, if its time of day changed, or if the request says a time was picked (`timePicked`, set by suggested slots in the next change; false until then). `PUT` and `DELETE /api/schedules/{id}` work by identifier and push `schedules`.
**Covers:** SCH-3, SCH-4, SCH-5, DAT-2, AC-13
**Depends on:** 16
**Done when:** `gradle build` passes with tests for next occurrence, the three confirmation cases and the unchanged-time case that stays unconfirmed, list limits and ordering, and a Playwright test that opens an occurrence, edits its time, sees it move to the confirmed list, and deletes it; AC-13 passes by hand, including "listed as unconfirmed".

### 18 `maintenance-slot-suggestions`
**Description:** Per the SRS (SCH-6, SCH-5, steps 1–4 after the SCH table, AC-14) and `PLAN.md` (slot suggestion calculation, I-19), add to the edit dialog a peak window (default 08:00–16:00, not stored with the schedule), a Plotly chart of the daily throughput profile with the window, and up to two suggested slots for the duration currently in the form, each with time range and depletion in %. Compute in the backend (`GET /api/schedules/suggestions?duration=&unit=&windowStart=&windowEnd=`). Profile per minute: 100 % inside [start, end), which may wrap past midnight; start = end covers the whole day; outside, p = 100 × |2u − L| ÷ L (L = minutes outside the window, u = minutes since the window's end). Candidates start every 15 min from 00:00 to 23:45, last the duration in minutes (at most 1440; 60 if the duration is invalid) and may run past midnight; depletion is the mean of p over the slot's minutes. Best: least depletion, then closest to the window, then earlier start. Distance = the smaller of the forward minutes from slot end to window start and from window end to slot start, modulo 1440. Alternative: among slots within 10 percentage points of the best depletion, the closest to the window, ties to the earlier start; show it only if it differs from the best. Picking a slot sets only the time of day of the start (the date is unchanged) and sets `timePicked`.
**Covers:** SCH-6, SCH-5, AC-14
**Depends on:** 17
**Done when:** `gradle build` passes with tests of the AC-14 values for 120 and 60 minutes, a wrapping window, a whole-day window, a duration over 1440 and an invalid duration, and a Playwright test that picks a slot and saves; AC-14 passes by hand.

### 19 `maintenance-transfer-to-monitoring`
**Description:** Per the SRS (SCH-8, MON-6, Table 1.2, Table 1.3, AC-15, GEN-2) and `PLAN.md` (I-17, I-18, I-21), transfer maintenance dates to monitoring after every save of an edited schedule (and on creation of an applied one, which SCH-1 never produces) and every 30 minutes (`MAINTENANCE_APPLY_INTERVAL`). Map schedule keys to machine IDs by Table 1.2. For each machine with at least one applied schedule, whether confirmed or not: `lastMaintenance` = date (`yyyy-MM-dd`) of the latest occurrence at or before now over those schedules, or "Never"; `maintenanceDue` = date of the earliest occurrence after now, or "Unknown". Machines without an applied schedule keep their current values, including after their schedule is deleted or unapplied. Occurrences here are not limited by the calendar horizon. Then recompute the health score and push changed machines and stats, so dashboard and details update without reload. Deleting does not trigger a transfer.
**Covers:** SCH-8, MON-6, AC-15
**Depends on:** 06, 08, 17
**Done when:** `gradle build` passes with fixed-clock tests for several applied schedules on one machine, a future-only schedule ("Never"), an unapplied one (no change), the 30-minute trigger configuration and the AC-15 values; AC-15 passes by hand (details show today − 10 and today + 20, the dashboard 67 %, then 25 % after the ERROR message).

### 20 `run-time-estimate`
**Description:** Per the SRS (SIM-2, MOD-9, Table 4.1, AC-11; desirable priority), show in the new-run form, updating while the user edits, the estimated plant time and real time, flagging an estimated real time above 10 minutes. Compute in a pure TypeScript function: plant = N × cycle, where N = red + blue and the cycle is 44,000 ms for a full run, or the largest cycle among selected slots (sortingLine 4,000; vacuumGripper-1 7,000; conveyorBelt 4,000; vacuumGripper-2 7,000; multiProcessing 12,000; highBay 10,000 ms); plus 500 ms × swaps if the sorting line takes part, swaps = floor(N ÷ 2) + 1 for `RANDOM`, 2 for `COLOR_SORTED` with both colours, otherwise 1; plus N × transitions × (error chance ÷ 100) × recovery time, with 36 transitions for a full run, or those of the slot with the chosen cycle (sortingLine 4, conveyorBelt 3, grippers 6, multiProcessing 9, highBay 8; on a cycle tie use the sorting line's). Colour surcharges are not part of the estimate. Real = plant ÷ speed. Show no estimate while there is no workpiece, no selected machine in a partial run, or an invalid number.
**Covers:** SIM-2, MOD-9, AC-11
**Depends on:** 12
**Done when:** `gradle build` passes with Karma tests giving 89 s plant and 89 s real for the first AC-11 setup and 420 s plant and 4.2 s real for the second, the sorting-line/conveyor tie, and the flag only above 600 s real; AC-11 passes by hand.

### 21 `time-planning-view`
**Description:** Per the SRS (SCH-9, steps 5–6 after the SCH table, AC-16; desirable priority, a prototype) and `PLAN.md` (timeline generator, calendar and charts, I-17, I-22), build `/scheduling/time-planning`: the user picks a machine; show a Plotly hourly throughput timeline of the current month from 00:00 on day 1 to the month's end (24 points per day, 720 in a 30-day month, no daylight-saving adjustment), computed by the backend (`GET /api/schedules/timeline?machine=<scheduleKey>`). Throughput = base (00–05 h 60, 06–11 h 140, 12–17 h 180, 18–23 h 100) + machine offset 0–29 + 3 × month number (1–12) + integer noise −50 to 50, at least 0. Error rate in % = base (00–05 h 2, 06–17 h 1, 18–23 h 1.5) + 0.1 × (offset mod 5) + noise −0.5 to 0.5, at least 0. Offset and noise come from the seeded generator in Decisions, so a machine's month never changes. Score = throughput × (1 + error rate as a fraction); show the best (lowest) and second-best hour, ties to the earlier hour, each with date, one-hour range, throughput and error rate. Show all schedules read-only. Applying a suggested hour records a draft shown only on this view; it creates and changes no schedule and calls no write endpoint.
**Covers:** SCH-9, AC-16
**Depends on:** 17
**Done when:** `gradle build` passes with tests for point count, value ranges, equal output on repeated calls, and best hours lying between 00:00 and 05:59 for all six machines, and a Playwright test that applies a suggestion, sees the draft and finds the schedule list from `GET /api/schedules` unchanged; AC-16 passes by hand.

### 22 `broker-and-coverage-tests`
**Description:** Per the SRS (MAI-2; desirable priority) and `PLAN.md` (MQTT tests against a real broker, I-7), complete the automated tests. Add the Gradle task `brokerTest` running JUnit tests tagged `broker` against a real Mosquitto: the backend ingestion, with a unique test client ID, subscribes; a test publisher sends the AC-3 messages and then all of M-1 in order without the recorded delays, with retain off, pacing it so no more than 2,000 messages are sent per second; assert the AC-3 states, then on a fresh backend context the AC-1 and AC-2 values. The tag is excluded from `test` and `build`; without a reachable broker `brokerTest` fails with a message telling to run `docker compose up -d broker`. Then check that tests cover topic parsing, payload parsing, the machine registry and the simulation model (cycle time of each of the six processes, error model with recoverable, retry-limit and non-recoverable cases, and seeds), and add whatever is missing. Document the test commands in `README.md`. The product code gets no publishing function (CON-3).
**Covers:** MAI-2
**Depends on:** 05, 06, 09, 10, 11
**Done when:** with `docker compose up -d broker` running and the replay stopped, `gradle brokerTest` passes; with the broker stopped it fails with the stated message while `gradle build` still passes; a test exists and passes for each item MAI-2 lists, including one that asserts all six cycle times.

## Coverage

| Requirement | Step(s) |
|---|---|
| CON-1 | 01 |
| CON-2 | 02 |
| CON-3 | 05 |
| CON-4 | 01 |
| CON-5 | 01 |
| AS-1 | 03, 05 |
| AS-2 | 09 |
| AS-3 | 01 |
| GEN-1 | 02 |
| GEN-2 | 07 |
| ING-1 | 03 |
| ING-2 | 04 |
| ING-3 | 05 |
| ING-4 | 05 |
| ING-5 | 05 |
| ING-6 | 05, 06 |
| ING-7 | 05, 10 |
| MON-1 | 08 |
| MON-2 | 07 |
| MON-3 | 07 |
| MON-4 | 08 |
| MON-5 | 06 |
| MON-6 | 06, 08, 19 |
| MON-7 | 04 |
| SIM-1 | 12 |
| SIM-2 | 20 |
| SIM-3 | 10, 12 |
| SIM-4 | 12 |
| SIM-5 | 13 |
| SIM-6 | 11, 13 |
| SIM-7 | 11, 13 |
| SIM-8 | 14 |
| SIM-9 | 14 |
| SIM-10 | 15 |
| SIM-11 | 09 |
| SCH-1 | 16 |
| SCH-2 | 16 |
| SCH-3 | 17 |
| SCH-4 | 17 |
| SCH-5 | 17, 18 |
| SCH-6 | 18 |
| SCH-7 | 16 |
| SCH-8 | 19 |
| SCH-9 | 21 |
| MOD-1 | 09 |
| MOD-2 | 10 |
| MOD-3 | 10 |
| MOD-4 | 09, 10 |
| MOD-5 | 09 |
| MOD-6 | 09 |
| MOD-7 | 11 |
| MOD-8 | 10 |
| MOD-9 | 20 |
| DAT-1 | 01, 04, 10, 16 |
| DAT-2 | 04, 10, 12, 16, 17 |
| DAT-3 | 10, 11 |
| PER-1 | 06 |
| PER-2 | 07 |
| PER-3 | 10 |
| PER-4 | 10 |
| PER-5 | 11, 13 |
| REL-1 | 05 |
| REL-2 | 05 |
| SEC-1 | 01 |
| MAI-1 | 04, 05 |
| MAI-2 | 22 |
| DEP-1 | 01, 02, 03 |
| AC-1 | 05 |
| AC-2 | 06 |
| AC-3 | 05 |
| AC-4 | 08 |
| AC-5 | 10, 15 |
| AC-6 | 10, 11 |
| AC-7 | 09, 10 |
| AC-8 | 09, 10 |
| AC-9 | 11 |
| AC-10 | 11, 13 |
| AC-11 | 20 |
| AC-12 | 14 |
| AC-13 | 16, 17 |
| AC-14 | 18 |
| AC-15 | 19 |
| AC-16 | 21 |
