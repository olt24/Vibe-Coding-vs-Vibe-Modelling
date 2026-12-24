# DTPS Build Plan

Specification (source of truth): `material/SRS — Digital Twin of a Production Site.pdf` (called "the SRS" below). Recording M-1: `material/simple_process.csv`.

## Overview

**System.** DTPS (Digital Twin of a Production Site) mirrors a six-machine Fischertechnik line from a replay of M-1 over MQTT, simulates the line, and plans recurring maintenance (SRS 1.1). It only reads from the line.

**Parts.**

| Part | Content |
|---|---|
| Broker | Eclipse Mosquitto in Docker Compose, port 1883, anonymous |
| Replay source | Small plain-Java program in `replay/`, run as a Docker Compose service |
| Backend | MontiGem backend: Java 21, Spring Boot, H2 in memory, built with Gradle |
| UI | MontiGem frontend: Angular SPA generated from GUI-DSL models, hand-written logic in JSweet-safe Java (TypeScript only for browser file access) |

**Tech stack.** JDK 21, Gradle 8.14 (installed Gradle; the project has no wrapper), MontiGem with `mc_version` as set in `gradle.properties` (not changed by this plan), Docker with Docker Compose.

**How the project is built.** The existing project is the MontiGem car-rental tutorial template. Step 01 turns it into DTPS in place. It is not recreated.

- `models/Dtps.umlp` (CD4A) is the single source of the domain model and of the services. MontiGem generates entities, builders, DAOs, the SQL schema, client-server synchronisation and one command class per method of a `<<singleton>>` service.
- `frontend/src/main/gui/**/*.gui` models define all pages and components. MontiGem generates the Angular code and routes from them. Co-located `.scss` files hold all styling.
- Hand-written code extends generated `...TOP` classes (TOP mechanism, with `@Override` and, in frontend Java, `@umlp.jsweet.extension.annotation.Component`). Files under any `build/` directory are never edited.
- After `.gui` changes run `gradle :frontend:sync_gui2java2ts`. After `.umlp` changes restart the backend. Add a `.scss` file only together with a new sync.
- Build and test: `python .agents/skills/quiet-gradle/scripts/quiet-gradle.py build -x testApp` (below written as `gradle build -x testApp`).
- Start: `docker compose up --build` (broker and replay source), `gradle :backend:run`, `gradle :frontend:runApp`. UI at `http://localhost:4200`.
- Tests: pure Java logic of the backend in `backend/src/test/java`, of the replay source in `replay/src/test/java`; domain, command and GUI tests with MontiGem's generated `DtpsMockTestSetup` and pure frontend logic in `frontend/src/test/java`.

**Workflow.** Every step below is exactly one OpenSpec change, named as the step. Each step must be carried out with all five OpenSpec skills, invoked in this order: `/openspec-explore`, `/openspec-propose`, `/openspec-apply-change`, `/openspec-verify-change`, `/openspec-archive-change`. No step, and no work inside a step, is done outside this workflow, and no skill is skipped. The next step starts only after the previous change is archived. Pass a step's Description to `/openspec-propose` as written. The Decisions and Interpretations of this file apply to every step. A step is complete only when `gradle build -x testApp` passes, backend and UI start, and its "Done when" check succeeds. Every step adds automated tests for the logic it introduces.

## Decisions

| Decision | Choice | Reason |
|---|---|---|
| Project naming | Replace the Carrental template: diagram `models/Dtps.umlp`, domain package `dtps`, backend sources `backend/src/main/java/dtps`, GUI packages `gui.dashboard`, `gui.monitoring`, `gui.simulation`, `gui.scheduling`, `gui.common` | One consistent name; MontiGem derives class names from the diagram name |
| Existing template | Delete all car-rental models, GUI files, HWC, tests and images; keep the Gradle layout, MontiGem plugins, `application.properties` structure and the Angular budget patch in `frontend/build.gradle` | "Build on it"; no demo data may remain |
| Database | MontiGem persistence on H2 in memory (`jdbc:h2:mem:umlpdb`, already configured) | CON-4; no data survives a restart |
| UI–backend transport | MontiGem's WebSocket command synchronisation; no REST endpoints, no custom sockets | Pages with domain parameters load and subscribe automatically (GEN-2) |
| Authentication | Keep MontiGem `umlp.service.websocket.impl=noAuth`; no login page | SEC-1, AS-3 |
| UI actions | `<<singleton>>` services `SimulationService` and `SchedulingService` in the model; their generated commands are implemented in backend HWC and called with `CommandManager.executeCommand`. The UI never creates persistent domain objects itself | One place for checks and side effects (SCH-8) |
| Domain model | Entities and attribute names of SRS Table 5.1. `MonitoringMachine` and `SimMachine` are abstract superclasses with five subclasses each; lists bound through the superclass, subtype chosen with `instanceof` in HWC. Single-instance `GlobalStats` is created at backend start | DAT-1; CD4A inheritance is supported by MontiGem |
| Identifiers | MontiGem `gemId` is the unique identifier; `simulationId` and `simMachineResultId` are string attributes set to the object's `gemId` | DAT-2 with no second ID generator |
| Run ownership | `composition [0..1] Simulation -> (config) SimConfig [1]`, `composition [0..1] SimMachine -> (config) SimConfig [1]`, ordered `Simulation -> (slots) SimMachine [*]`, `SimMachine -> (result) SimMachineResult [0..1]`; every association role named and short | DAT-1, SRS Figure 3 |
| Date-time attributes | `Schedule.startTime` is a `String` `yyyy-MM-ddTHH:mm`; `Simulation.startTime` is a `String` `yyyy-MM-ddTHH:mm:ss.SSS`; maintenance dates are `String` (`yyyy-MM-dd`, `Never`, `Unknown`). All local wall time | No time-zone conversion between H2, Java and JavaScript; sortable; matches the CSV format |
| MQTT client | Class `LineMqttService extends umlp.backendrte.service.mqtt.MqttService` (MontiGem runtime) that uses its protected HiveMQ `client` field and has its own start method; add `implementation 'com.hivemq:hivemq-mqtt-client:1.3.3'` to the backend. Do not call the inherited `connect(user, password)` and do not use `MqttSerializer` | MontiGem's MQTT service is built on this client, but its `connect` fixes port 1883, filter `#`, a random client ID and no reconnect settings, which breaks ING-3 and REL-2; `MqttSerializer` turns messages into commands, which ingestion does not need |
| MQTT reconnect | HiveMQ disconnected listener with its reconnector (delay = interval, stop after the maximum number of consecutive attempts; counter reset on success); subscribe in the connected listener | REL-2 for both first connection and lost connection |
| Broker | Image `eclipse-mosquitto:2`, `broker/mosquitto.conf` with `listener 1883`, `allow_anonymous true`, `persistence false`; Compose service `broker` publishes port 1883 | ING-1; restarting the broker clears retained messages (SRS 7) |
| Replay source | Plain Java 21 application in Gradle subproject `replay/` using the HiveMQ MQTT client; Compose service `replay` built by `replay/Dockerfile` (image `gradle:8.14-jdk21`; the folder has its own `settings.gradle` so it builds alone), M-1 mounted read-only; environment `MQTT_URL` (default `tcp://broker:1883`), `REPLAY_FILE`, `REPLAY_LOOP` (default `true`) | CON-1 language; one command with the broker (DEP-1); `REPLAY_LOOP=false` gives the single pass AC-1 needs |
| Replay timing | Publish message i at pass start + (receive time i − receive time of line 1), using absolute deadlines; before the next pass wait the sixth field of line 1 | Recorded spacing without accumulating drift |
| Connection settings | `application.properties`: `dtps.mqtt.url=tcp://127.0.0.1:1883`, `dtps.mqtt.client-id=digitaltwin-monitoring`, `dtps.mqtt.topic-filter=PLC/#`, `dtps.mqtt.reconnect-interval-ms=5000`, `dtps.mqtt.reconnect-max-attempts=5`; each overridable with Spring's standard mechanisms | ING-3, REL-2, MAI-1 |
| Machine configuration | `backend/src/main/resources/machines.json` with `baseTopic` and an ordered array `machineTypes` of `{type, co2PerEvent, electricityKwhPerEvent, instances[]}`; property `dtps.machines.config` (default `classpath:machines.json`) may point to an external file; read as a stream | ING-2 keeps file order; MAI-1 without code changes |
| Constants | The constants of SRS Table 1.3 are named constants in one backend class and one frontend helper class, each with only those it uses | One definition per side |
| Backend domain writes | All changes to domain objects made outside a command run on one single-threaded `DomainWriter`; command `doAction` and `DomainWriter` tasks hold the same lock | Safe, ordered access from MQTT, simulation and timer threads |
| Ingestion processing | One consumer thread with an unbounded queue processes messages in arrival order into in-memory snapshots (pure Java, testable without broker or database). `state` changes are written to the domain object at once; all other changed attributes and the totals are written every 200 ms, only when the value differs | PER-1 and PER-2 without a database write and broadcast per message |
| Simulation engine | Pure Java, event-driven virtual plant clock: one thread per run, a queue of next slot events ordered by plant time (tie: line order); an event is due at wall time start + plant time ÷ speed; all due events execute without sleeping; waits are interruptible by stop | PER-3, PER-4, MOD-7; per-transition sleeps cannot meet PER-4 |
| Random numbers of runs | `java.util.Random`. Order: `Collections.shuffle(batch, new Random(seed))`. Slot stream: `new Random(seed ^ (0x9E3779B97F4A7C15L * (lineIndex + 1)))`, `lineIndex` 0–5 in line order. Per transition: `nextDouble() < errorChance`; only on error `nextDouble() < nonRecoverableChance`, then `nextInt(2)` picks the message in SRS Table 4.2 order | SIM-11 independent of thread timing and speed, identical across builds |
| Publishing run progress | The engine keeps run data in memory; changed values are written to domain objects every 200 ms and at once at slot start, slot end and run end; `actionLog` and run `duration` every 1 s and at slot and run end | PER-4, PER-5, SRS Table 4.3 |
| Action log | One `String` attribute `actionLog`, lines joined by `\n`, each starting `HH:mm:ss.SSS `; at most 400 lines including one leading `<n> lines skipped` line | PER-5, `MAX_LOG_LINES`; one synchronised value instead of one object per line |
| UI-only computations | Form checks, run estimate, calendar occurrences, slot suggestions, time-planning timeline and file contents are plain JSweet-safe Java helper classes in `frontend/src/main/java/gui/logic`; calendar arithmetic uses integer year/month/day/minute values, not date-library methods | Reactive, no server round trip, testable on the JVM, JSweet-safe |
| Maintenance transfer | Computed in backend HWC; triggered by the schedule commands and by a Java `ScheduledExecutorService` with period `MAINTENANCE_APPLY_INTERVAL` (first run one period after start) | SCH-8 |
| File download and upload | Two `gui.common` components implemented as TypeScript HWC (no Java HWC for them): `FileDownloadButton(fileName, content)` using a browser Blob, and `FileUploadButton(fileRead)` using a file input and emitting the file's text | MontiGem has no file component; TypeScript HWC is its extension point for browser APIs |
| JSON and CSV | Export JSON built as text in Java with correct string escaping; import parsed with `JSON.parse` through a `@jsweet.lang.Replace` method (the JVM body for tests is provided by a test subclass); CSV built as UTF-8 with `\n` line ends and a final newline | No extra library; checks stay in Java |
| Machine details view | One reusable `MachineDetails` component shown in a `GemDialog` by dashboard, overview and flow | MON-3 once for three entry points |
| Machine pictures | None | Optional in MON-2 |
| Machine flow drawing | `GemGrid` layout: one clickable `GemButton` per machine, `GemIcon` arrows as connectors, gripper #2 once with MultiProcessing below it | MontiGem components with click events and styling per state; its graph chart offers no click |
| Colours | MontiGem central theme in the global `styles.scss`; seven state colours and six schedule-key colours as CSS custom properties with `light-dark()`; a colour is selected with `@guard` branches that use distinct instance names | `montigem-styling`: instance names are the only CSS class |
| Calendar | Own month grid with `GemGrid`/`GemRow`/`GemColumn`, weeks starting Monday | MontiGem has no calendar component |
| Date and time inputs | `GemTextInput` with `inputType` `date` and `time` (string values) | Avoids `Date` time-zone shifts |
| Charts | `GemLineChart` for the daily profile (96 points, every 15 min, series for profile and peak window); `GemTimeSeriesChart` (`chartType="line"`, live toggle hidden) for the monthly timeline; register the needed chart serialisers as the template does | `mc.fenix.charts` |
| Timeline random numbers | Park–Miller generator `s = (s × 48271) mod 2147483647` in `double` arithmetic; seed `(machineLineIndex + 1) × 100000000 + year × 100 + month`; first draw: offset = `s mod 30`; then per hour in order: throughput noise `(s mod 101) − 50`, then error noise `(s mod 1001) ÷ 1000 − 0.5` percentage points, each after one new draw | SCH-9; identical in JVM and JavaScript |
| Routes | `AppGemRouting.ts` redirects the empty path to `gui/monitoring/MonitoringOverview`. Pages: `gui.dashboard.Dashboard`, `gui.monitoring.MonitoringOverview`, `gui.monitoring.MachineFlow`, `gui.simulation.SimulationOverview`, `gui.simulation.SimulationComparison`, `gui.scheduling.SchedulingOverview`, `gui.scheduling.TimePlanning`; a shared `gui.common.NavContainer` links all seven | GEN-1 |
| Create pages | `guiCreateModels = []`; forms bind page variables, not domain builders | Persistent objects are created only by commands |
| Broker tests | JUnit tests against a Mosquitto at `127.0.0.1:1883` started with `docker compose up -d broker`; they use a JUnit assumption and are reported as skipped when no broker is reachable | MAI-2 "real broker"; the normal build does not need Docker |
| Angular tests | Build with `-x testApp` | As the project's CI does; no Karma specs are written |

## Interpretations

| # | Ambiguous point | Reading taken |
|---|---|---|
| I-1 | Table 4.1 gives extra time on transitions, but AC-7 expects 500 ms plant duration for a first sorting transition that errors, although the first workpiece counts as a colour change | Extra time (tool swap and colour surcharges) is added only to a transition that succeeds; an errored transition takes its base duration only. The tool swap is applied and logged once, at the first successful first transition of a workpiece with a colour change; a surcharge log line is written once per workpiece, at its first successful surcharged transition |
| I-2 | SCH-1 creates schedules not applied to monitoring; SCH-8 names "created with apply to monitoring" | The create form never sets the flag. The backend create logic still runs the transfer if a created schedule has the flag set |
| I-3 | SCH-8 does not name deletion as a trigger | Deleting runs no immediate transfer; the periodic one applies. A machine left without applied schedules keeps its values |
| I-4 | Whether `CALENDAR_HORIZON` limits SCH-3 and SCH-8 | It limits only the calendar. Next and latest occurrences use the unlimited series |
| I-5 | Whether the horizon end is included | Occurrences with time ≤ start + 2 years are shown (AC-13: 105) |
| I-6 | Month and year intervals from days such as 31 January or 29 February | Occurrence k is computed from the start (not from occurrence k−1) and clamped to the last day of the target month. Hour to week intervals are wall-clock arithmetic without daylight-saving shifts |
| I-7 | Time zone of "today", "now" and schedule times | The local time of the machine running DTPS (backend and browser are assumed to share it) |
| I-8 | Order of the unconfirmed list (SCH-3) | Order of creation, oldest first |
| I-9 | Which saved value "time of day changed" compares with (SCH-5) | The time of day stored before this save. Changing only the date does not confirm |
| I-10 | Which signals "empty or unreadable payload sets ERROR" applies to, and whether such messages count | Only `isExecuting`: an empty payload, a non-JSON-object, or a missing or non-boolean `value` sets ERROR, is logged, and counts for MON-5. An unreadable or wrongly typed payload on any other signal (including `machine_feedback`) is logged, changes nothing and does not count. A payload over 100 KiB is dropped for every signal: no change, no count. A valid message of a signal not in Table 3.1 counts |
| I-11 | "Ignored and logged" for expected foreign traffic | Island events, topics rejected by ING-4 and unregistered machines are logged at DEBUG; invalid payloads at WARN |
| I-12 | What counts as a REL-2 attempt | Up to 5 reconnect attempts after a failed or lost connection; the count restarts after each successful connection. After the last one DTPS logs an error and keeps running without broker connection |
| I-13 | CON-3 versus the replay source and tests, which publish | CON-3 covers the backend and UI. The replay source and test code publish to the local broker only |
| I-14 | Line order for instances not in Table 1.2 (configurable, MAI-1) | The six IDs of Table 1.2 keep line order; any other configured instance follows in registration order. A configured type without a subclass is logged and skipped |
| I-15 | "Conveyor direction" in MON-3 | `forward` of ConveyorBelt01 is shown as forward (true) or backward (false). All other booleans, including `conveyorForward`, are yes or no. If both signals of one gripper axis are true, the first named (up, right, out) is shown |
| I-16 | "One result for each slot that started" and live progress | The result is created when the slot starts and updated while it runs |
| I-17 | `currentState` of a finished slot | It keeps the last state entered (FINALIZING); `running` is false |
| I-18 | "Whole s" in the duration results | Elapsed milliseconds divided by 1,000, rounded down, at least 1 at the end |
| I-19 | Downtime when a stop interrupts a recovery wait | The error counts; its recovery time is added to downtime only when the wait completes. An interrupted transition is not executed |
| I-20 | "First failure" in a partial run | The failure earliest on the plant clock; ties go to line order |
| I-21 | Upper bound of a configured seed | 0 to 2^31 − 1 |
| I-22 | `machineKeys` of a full run, and "named after the run" (SIM-8) | A full run stores and exports `machineKeys` as the empty string; a partial run lists keys in line order, comma-separated without spaces. File name is `<simulationName>.json` with each of `\ / : * ? " < > \|` replaced by `_` |
| I-23 | Import values that SIM-9 does not mention | Any integer speed ≥ 1 is accepted, also outside `SPEED_PRESETS`. Wrong JSON types, non-integers, values outside the other ranges of Table 3.3 and unknown slot keys start nothing. Unknown extra keys are ignored; `null` counts as missing. A missing or 0 seed draws a new one |
| I-24 | Which configuration errors besides the four of SIM-1 need messages | The four named cases show messages. Other inputs are limited to Table 3.3 by the form; a value outside its range also blocks the start with a message naming the field |
| I-25 | Sort order of "status" (SIM-4) | Running, finished, failed (reversed when descending); equal values newest first |
| I-26 | Evaluation and rounding of depletion (SCH-6) | p is evaluated at the start of each minute; ranking uses unrounded values; the UI shows whole percent, rounded half up (AC-14) |
| I-27 | Units in the SCH-9 formulas | Throughput noise is a whole number; the error rate is in percent and the score uses it as a fraction (2 % → × 1.02). Ties go to the earlier hour |
| I-28 | Importance letters and AS rows | M is treated as Must and D as Should; there is no O requirement. AS-1 to AS-3 have no importance and are assigned to the steps that rely on them |
| I-29 | Upper bound of the workpiece counts, which Table 3.3 leaves open | At most 100,000 red and 100,000 blue workpieces, in the form, the import and the start action; every slot holds its batch in memory |

## Steps

Every Description starts from the SRS and this plan. "SRS" means `material/SRS — Digital Twin of a Production Site.pdf`; the Decisions and Interpretations of `PLAN.md` apply.

### 01 `project-foundation`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`) and the Decisions of `PLAN.md`, turn the car-rental MontiGem template in this project into the DTPS application skeleton, in place. Remove every car-rental model, GUI file, HWC class, test, route and image, and update `frontend/config` (`app.component.*`, `index.html` title) and `.gitlab-ci.yml` if they name removed things. Create `models/Dtps.umlp` with the single-instance class `GlobalStats` (`healthScore` int, −1 when unknown; `totalCo2Emissions` g; `totalEnergyConsumption` kWh), created by `DtpsServerApplication` at start with −1, 0, 0. Create the shared `gui.common.NavContainer` and the seven pages of the "Routes" decision: home dashboard, Monitoring (overview, machine flow), Simulation (overview, comparison), Scheduling (overview, time planning), each showing its heading and reachable from every view (GEN-1). The empty URL opens the monitoring overview. Apply the MontiGem theme in the global stylesheet. Set `guiCreateModels = []` and keep the Angular budget patch. Set up JUnit 5 for backend and frontend tests, with one `DtpsMockTestSetup` test. Java with Spring Boot and Gradle (CON-1), Angular/TypeScript SPA (CON-2), H2 in memory (CON-4), no personal data and no user entity (CON-5), no login (SEC-1, AS-3). Write the DTPS start and build commands into `README.md`.
**Covers:** CON-1, CON-2, CON-4, CON-5, AS-3, GEN-1, SEC-1, DAT-1, DAT-2
**Depends on:** none
**Done when:** `gradle build -x testApp` passes; `gradle :backend:run` and `gradle :frontend:runApp` start; `http://localhost:4200` shows the monitoring overview without login; all seven views are reachable from every view; searching `models`, `backend/src`, `frontend/src` and `frontend/config` for "carrental" (ignoring case) finds nothing.

### 02 `broker-and-replay`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, 1.4, 2.1, ING-1, DEP-1, AS-1) and the Decisions of `PLAN.md` (Broker, Replay source, Replay timing), add `docker-compose.yml`, `broker/mosquitto.conf` and the Gradle subproject `replay/` with its Dockerfile. Mosquitto listens on 1883 with anonymous access. The replay source reads `material/simple_process.csv`: no header; six comma-separated fields (topic, payload as CSV-quoted JSON with doubled quotes, QoS, retain flag `True`/`False`, receive time in Unix seconds, seconds since the previous message). Publish all 31,911 messages with unchanged topic (it contains a space), payload bytes, QoS, retain flag, order and spacing, and repeat the file endlessly; `REPLAY_LOOP=false` ends after one pass and logs the number published. Do not interpret or rewrite payload timestamps. Retry while the broker is not yet reachable. One command, `docker compose up --build`, starts both. Document in `README.md` how to start only the broker, run one pass, and clear retained messages by restarting the broker.
**Covers:** ING-1, DEP-1, AS-1
**Depends on:** 01
**Done when:** `gradle build -x testApp` passes, including tests that parse M-1 into 31,911 messages with 118 retained; `docker compose up --build` starts broker and replay and `docker compose exec broker mosquitto_sub -t "PLC/#" -v` shows messages repeating beyond one pass; `docker compose run --rm -e REPLAY_LOOP=false replay` ends after about 226 s and reports 31,911 published messages; backend and UI start with their one Gradle command each on JDK 21 and Gradle 8.14.

### 03 `machine-registry`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, 1.3, Tables 1.2, 3.1, 3.2, 5.1, ING-2, MON-7, MAI-1) and the Decisions of `PLAN.md`, add to `Dtps.umlp` the abstract `MonitoringMachine` (attributes of Table 5.1) with subclasses `MonitoringSortingLine`, `MonitoringVacuumGripper`, `MonitoringConveyorBelt`, `MonitoringMultiProcessing`, `MonitoringHighBay` holding exactly the attributes of Table 3.1 under those names, and the state enum STOPPED, RUNNING, UNINITIALIZED_IDLE, INITIALIZED_IDLE, UNINITIALIZED_ACTIVE, INITIALIZED_ACTIVE, ERROR. Add `machines.json` with exactly the rows, values and order of Table 3.2, base topic `PLC/Island 1/`. At start register one machine per instance in file order and store that order. `name` is the type, `mqttTopic` is base topic + suffix, `displayName` is type + ` #` + the number ending the machine ID without leading zeros (`MultiProcessingwithOven #1`). Initial values: STOPPED, booleans false, `rotation`, `height`, `forward` of grippers 0, `lastMaintenance` "Never", `maintenanceDue` "Unknown". Temperature uniform in 43–65 °C rounded to two decimals, RPM a uniform integer 100–140, drawn once and fixed (MON-7). Provide lookups in line order (I-14) and from schedule key to machine (Table 1.2). Editing the configuration file must change instances and factors without code changes.
**Covers:** ING-2, MON-7, MAI-1, DAT-1, DAT-2
**Depends on:** 01
**Done when:** `gradle build -x testApp` passes; tests show six machines in Table 3.2 order with the display names of Table 1.2, initial values, temperature and RPM in range, and a changed external configuration file changing a factor and the instances; a MockTestSetup test with one client loads all six through `MonitoringMachine` and reads a subclass attribute; backend and UI start.

### 04 `mqtt-connection`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, ING-3, ING-4, ING-5, REL-1, REL-2, MAI-1, AS-1, CON-3) and the Decisions of `PLAN.md` (MQTT client, MQTT reconnect, Connection settings), connect the backend to the broker and turn raw messages into accepted, typed signal events. Implement `LineMqttService` on MontiGem's `MqttService`; URL, client ID and topic filter are configurable with the stated defaults; retry interval default 5,000 ms and 5 consecutive attempts; subscribe again after every reconnect (I-12). The backend must start and pass tests without a broker. Parse topics at "/": ignore if segment 3 is `events`, if there are fewer than 5 segments, or if segment 5 is neither `events` nor `measurements`; segments 1–4 identify the machine, the last segment is the signal; ignore unregistered machines such as `PunchingMachine01`. Read the payload as a UTF-8 JSON object and use `value`: boolean, integer, or for `machine_feedback` a JSON string with `jsonType`, `status`, `info`. Drop payloads over 100 KiB (102,400 bytes). Handle invalid input per I-10 and I-11; no message may stop the processing of later ones. Hand events in arrival order to one consumer thread with an unbounded queue. The backend must contain no MQTT publish call and offer no way to command the line (CON-3). No setting is exposed in the UI.
**Covers:** ING-3, ING-4, ING-5, REL-1, REL-2, MAI-1, AS-1, CON-3
**Depends on:** 02, 03
**Done when:** `gradle build -x testApp` passes with unit tests for every topic and payload rule above; with `docker compose up -d broker`, the broker test (publishes valid, invalid and oversized messages and checks accepted events in order) runs and is not skipped; starting the backend without a broker logs 5 attempts about 5 s apart and the application stays up; restarting the broker while connected leads to reconnect and a new subscription; searching `backend/src/main` for `publishWith` and `.publish(` finds nothing.

### 05 `monitoring-signal-processing`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, Tables 1.3, 3.1, 3.2, ING-6, ING-7, MON-5, MON-6, PER-1, AC-1, AC-2, AC-3) and the Decisions of `PLAN.md` (Ingestion processing, Backend domain writes), apply every accepted event to its monitored machine, each signal on its own, in arrival order, exactly by Table 3.1. Watch: `isExecuting` true → RUNNING, false → STOPPED, unreadable → ERROR; `machine_feedback.status` sets the state only when it names one of the state values, and UNINITIALIZED_ACTIVE and INITIALIZED_ACTIVE are ignored; `isExecuting` false also clears `conveyorRunning` of the sorting line and the conveyor belt, while for MultiProcessing `conveyorRunning` takes the `isExecuting` value; gripper `rotation` = (c ÷ 61.2 × 360) mod 360, `height` and `forward` = round(c × 5 ÷ 75); belt `conveyorRunning` is true when `conveyorActForward` or `conveyorActBackward` is true, computed from the latest value of both. Log each state change at INFO. Count accepted messages per machine; at every 100th add 100 × the type's `co2PerEvent` to `totalCo2Emissions` (g) and 100 × `electricityKwhPerEvent` to `totalEnergyConsumption` (kWh); counters and totals start at 0 at backend start. Every 10 s in which messages were accepted since the previous status line, log one INFO status line with each machine's accepted count, both totals, the queue length and the longest delay between arrival and processing since the previous line. Health score (MON-6): over machines whose two maintenance values are dates with due after last; machine score round(100 × (1 − d ÷ D)) clamped to 0–100, d days from last to today, D from last to due; at most 25 while in ERROR; health is the rounded mean, −1 without such machines; recompute on every state change and through a method callable after maintenance dates change. Replayed and live messages are treated identically; ingestion runs without any UI or run.
**Covers:** ING-6, ING-7, MON-5, MON-6, PER-1, AC-1, AC-2, AC-3
**Depends on:** 04
**Done when:** `gradle build -x testApp` passes with a test that feeds all of M-1 through parsing and processing and asserts Table 7.1, state changes 4, 22, 4, 7, 4, 8 and RUNNING phases 1, 7, 1, 2, 1, 2 in line order, accepted counts 374, 11,368, 117, 6,080, 538, 13,407 in line order, CO2 41,000.00 g, energy 109.21 kWh and health −1, plus health score tests including the ERROR cap. Manually: restart the broker, start only the broker, start the backend, run one replay pass; the last status line in the backend log shows the same counts and totals and queue length 0, and no status line of the pass shows a delay of 1 s or more. Then the three messages of AC-3, sent with `mosquitto_pub` in the broker container, give ConveyorBelt #1 ERROR then RUNNING and change nothing else.

### 06 `monitoring-overview-and-details`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, MON-2, MON-3, GEN-2, PER-2) and the Decisions of `PLAN.md` (Machine details view, Machine pictures, Colours), build the monitoring overview and a reusable `MachineDetails` component in a `GemDialog`. The overview lists the six machines in line order, switchable between a grid of cards and a list of rows; each entry shows display name and state and opens the details. Details show display name, state, temperature in °C, RPM, last maintenance, maintenance due and all attributes of the machine's type from Table 3.1 in readable form: booleans yes/no; conveyor direction forward/backward (I-15); each gripper axis as one value (up, down or none; right, left or none; out, in or none); `rotation` in degrees with two decimals; `height` and `forward` in mm. Open views, including an open dialog, update by themselves through MontiGem synchronisation, without reload or polling code in the UI; a change must appear within 1 s of the message's arrival.
**Covers:** MON-2, MON-3, GEN-2, PER-2
**Depends on:** 05
**Done when:** `gradle build -x testApp` passes with SimulatedGUI tests for line order and every readable-form rule; with the looping replay running, cards, rows and the open details of VacuumGripper #1 change without reload; with only the broker running, publishing `{"value": true}` to ConveyorBelt01 `isExecuting` changes the state in two open browser tabs within 1 s.

### 07 `monitoring-dashboard`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, MON-1, AC-2, AC-4, GEN-2), build the home dashboard. Show the health score as a percentage, or N/A when it is −1, visibly distinguishing the bands ≥ 80, 50–79 and below 50; the CO2 total in g and the energy total in kWh with two decimals; a strip of the six machines in line order with display name and state that marks RUNNING machines as active and opens the `MachineDetails` dialog when selected; and a preview of the first 3 (`PREVIEW_COUNT`) machines in registration order of Table 3.2, not line order, with their state and a link to the monitoring overview. All values update live.
**Covers:** MON-1, AC-2, AC-4
**Depends on:** 06
**Done when:** `gradle build -x testApp` passes with SimulatedGUI tests for N/A, the three bands, two-decimal totals and the preview order; after a fresh start the preview lists ConveyorBelt #1, HighBay #1, MultiProcessingwithOven #1 and every machine's details show temperature 43.00–65.00 °C and RPM 100–140; after one replay pass (clean broker) the dashboard shows 41000.00 g, 109.21 kWh and N/A.

### 08 `machine-flow`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, 1.3, MON-4) and the Decisions of `PLAN.md` (Machine flow drawing, Colours), build the machine flow view: SortingLine #1 → VacuumGripper #1 → ConveyorBelt #1 → VacuumGripper #2 → MultiProcessingwithOven #1 → VacuumGripper #2 → HighBay #1, with VacuumGripper #2 drawn exactly once, having two inputs (from the belt and from MultiProcessing) and two outputs (to MultiProcessing and to HighBay), each connector showing its direction. Colour each machine by state with a different colour for each of the seven state values, distinct in light and dark mode. Selecting a machine opens its `MachineDetails` dialog. States update live.
**Covers:** MON-4
**Depends on:** 06
**Done when:** `gradle build -x testApp` passes; the view shows six nodes and six directed connectors as above; with the looping replay the node colours change without reload; publishing `not json` to one `isExecuting` topic shows that node in the ERROR colour; clicking each node opens the right details.

### 09 `simulation-engine`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, chapter 4 with Tables 4.1–4.3, MOD-1 to MOD-8, SIM-11, PER-3, PER-4, AS-2) and the Decisions of `PLAN.md` (Simulation engine, Random numbers of runs, Action log, I-1, I-17 to I-20), implement the simulation model as pure Java in the backend, without domain objects or UI, with an observer interface that reports states, results, log lines and run end. Take all processes, durations, effects, resets, extra times, error messages and result formulas from chapter 4. Watch: workpieces numbered from 1, all red then all blue, shuffled only for RANDOM; full run: slots one after another, each the whole batch, a permanent failure ends the run and later slots stay INIT; partial run: slots in parallel, each with its own copy; every transition consumes 2 Wh whether it errors or not; recovery is plant time (also divided by speed) and draws 0.2 Wh per second; the failure becomes permanent after the recovery wait when the workpiece had more than `maxRetriesPerPackage` recoverable errors, otherwise the workpiece restarts at the first transition; non-recoverable errors are not counted in `errorCount`; failure reason is `<slot machine name>: <message>` with both grippers named `vacuumGripper`; a stop ends every running slot within 1 s at any speed, puts it in ERROR, keeps its results with `duration` 0, logs the stop once on the last (line order) slot still running, and fails the run with `Stopped by user`. `countMachines` is the slot count, and the number of started slots once ended; `avgConsumption` is rounded down. Logs: always errors, retries, fatal errors, tool swaps, colour surcharges, slot end and the stop; with verbose logging also each workpiece start and each state entered; keep at most 400 lines including one `<n> lines skipped` line. Plant results must not depend on speed.
**Covers:** MOD-1, MOD-2, MOD-3, MOD-4, MOD-5, MOD-6, MOD-7, MOD-8, SIM-7, SIM-11, PER-3, PER-4, AS-2, AC-5, AC-6, AC-7, AC-8
**Depends on:** 01
**Done when:** `gradle build -x testApp` passes with engine tests that assert the values of AC-5 with Table 7.2, AC-6, AC-7 and AC-8 within the tolerances of SRS chapter 7; equal seeds give equal plant results at speed 1,000 and 10,000 for full and partial runs with errors; a partial `vacuumGripper-1` run with 1,000 workpieces at speed 10,000 takes under 3 s; a stop at speed 1 and at speed 10,000 ends within 1 s; a verbose run keeps at most 400 lines per slot; backend and UI start.

### 10 `simulation-run-service`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, Table 3.3, Table 5.1, SIM-3, SIM-6, DAT-1, DAT-2, DAT-3, ING-7, PER-4, PER-5) and the Decisions of `PLAN.md` (UI actions, Run ownership, Publishing run progress, Action log), connect the engine to the domain. Add `Simulation`, `SimConfig`, abstract `SimMachine` with `SimSortingLine`, `SimVacuumGripper`, `SimConveyorBelt`, `SimMultiProcessing`, `SimHighBay` (including the internal attributes of Table 5.1, never shown in the UI), `SimMachineResult` and their enums to `Dtps.umlp`, and `SimulationService` with `startSimulation` (all parameters of Table 3.3, as scalar arguments), `stopSimulation` and `restartSimulation`. `SimConfig` stores chances as 0–1 and recovery time in ms; each slot holds its own copy with `processName`. Start creates a RUNNING run with configuration, seed (configured, or for 0 a new random integer 1 to 2^31 − 1) and slots (all six in line order for a full run, selected ones in line order for a partial run, `machineKeys` per I-22) and starts it at once; several runs may be active. A result is created when its slot starts (I-16). Run `duration` is updated every second; new log lines reach clients in batches at most 5 s apart. Restart, allowed only for an ended run, creates a new run with the same name, parameters and seed and keeps the old one. Stop is allowed only while RUNNING. No operation deletes a run. Runs never change a monitored machine or `GlobalStats`.
**Covers:** SIM-3, SIM-6, SIM-7, SIM-11, DAT-1, DAT-2, DAT-3, ING-7, PER-4, PER-5
**Depends on:** 05, 09
**Done when:** `gradle build -x testApp` passes with MockTestSetup tests that start, stop and restart runs by command and assert on a client: AC-5 results; two concurrent runs; a restart with identical seed and plant results while the old run remains; monitored machines unchanged; a 1,000-workpiece gripper run at speed 10,000 with domain writes finishing in under 3 s; backend and UI start.

### 11 `simulation-configuration-and-overview`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, Table 1.2, Table 3.3, SIM-1, SIM-3, SIM-4) and Interpretations I-21, I-24, I-25 of `PLAN.md`, build the simulation overview with a new-run form and the run list. The form has all parameters of Table 3.3 with their defaults: name "Simulation n" (n = number of runs + 1), speed only from 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, default 1, mode partial with no machine selected, slot choice by slot key, error chance 0, non-recoverable share 0, retries 2, recovery 10 s, red 1, blue 1, COLOR_SORTED, seed 0, verbose off. Before creating a run, refuse a blank name, no workpiece, an error chance above 100 % and a partial run without machines, each with a message naming the problem, and create nothing. Starting calls `startSimulation`. The list shows all runs with `simulationId`, status (running, finished, failed), name, duration in s, number of machines, total consumption in Wh and mode (full or partial), updating live; filter by status; sort by start time, status or name, ascending or descending; default newest first.
**Covers:** SIM-1, SIM-3, SIM-4, DAT-2
**Depends on:** 10
**Done when:** `gradle build -x testApp` passes with tests for the defaults, each of the four refusals (run count unchanged), filtering and all sort orders; in the UI the AC-5 configuration (full, 1 red, 1 blue, speed 100) appears as running and becomes finished with 6 machines and 144 Wh without reload; the AC-6 run finishes after about 6 s with 120 Wh and 2 machines.

### 12 `simulation-run-details`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, SIM-5, SIM-6, SIM-7, MOD-7, PER-5, DAT-3, AC-5 to AC-10), add run details to the simulation overview, opened from the run list. Show `simulationId`; a status summary "running for d", "completed in d", "failed after d" with the failure reason, or "stopped by user after d" (d = run duration); the mode; and per slot its slot key, processed and total workpieces, current state and action log, with the log collapsed by default. Offer stop only while the run is RUNNING and restart only for ended runs (`stopSimulation`, `restartSimulation`). Render at most 400 log lines per slot, including the "lines skipped" line; a fast verbose run must not freeze the page. Details and logs stay available after the run ends and update live.
**Covers:** SIM-5, SIM-6, SIM-7, MOD-7, PER-5, DAT-3, AC-5, AC-6, AC-7, AC-8, AC-9, AC-10
**Depends on:** 11
**Done when:** `gradle build -x testApp` passes with SimulatedGUI tests for all four summaries and collapsed logs; in the UI AC-5 to AC-10 give their expected values (AC-5 without the comparison values); a verbose run with 1,000 red and 1,000 blue workpieces at speed 10,000 leaves the page responsive, shows new log lines at intervals of at most 5 s and a "lines skipped" line.

### 13 `simulation-config-export-import`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, SIM-8, SIM-9, AC-12) and the Decisions of `PLAN.md` (File download and upload, JSON and CSV, I-22, I-23), add export in the run details and import on the simulation overview. Export `<simulationName>.json` with exactly these 13 keys: `simulationName`, `simulationSpeed`, `allMachines`, `machineKeys`, `errorChancePercent`, `nonRecoverableErrorChancePercent`, `maxRetriesPerPackage`, `errorRecoveryTimeSec`, `redPackagesCount`, `bluePackagesCount`, `packageOrder`, `randomSeed`, `verboseLog`; `randomSeed` is the run's actual seed, chances are integer percentages, recovery time is in seconds, `allMachines` true for a full run, `machineKeys` as started. Import lets the user pick a file and starts a run at once. Missing keys default to `maxRetriesPerPackage` 2, `redPackagesCount` 1, `bluePackagesCount` 1, `packageOrder` COLOR_SORTED; every other missing key is 0, false or empty (so a missing recovery time is 0, and a missing name or speed is rejected). Start nothing, and show a message, for a file that is not a JSON object, has an empty name, a speed below 1 or fails the SIM-1 checks.
**Covers:** SIM-8, SIM-9, AC-12
**Depends on:** 12
**Done when:** `gradle build -x testApp` passes with tests for the exact export keys, every default, every rejection and an export–import round trip; AC-12 passes in the UI; picking a text file that is not JSON creates no run.

### 14 `simulation-comparison`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, SIM-10, Table 4.3, AC-5), build the comparison view. The user chooses two runs and sees side by side: status, mode, duration (s), total consumption (Wh), average consumption per machine (Wh, `avgConsumption`), average throughput (unrounded mean over the run's machines that have a result, pkg/h, shown with one decimal), total downtime (s), processed workpieces and errors (each summed over the machines) and the number of simulated machines (`countMachines`). Each side can be expanded to every machine's results of Table 4.3 (processed, errors, downtime, plant duration, real duration in ms and s, consumption, throughput). Values update live for running runs.
**Covers:** SIM-10, AC-5, AC-6
**Depends on:** 12
**Done when:** `gradle build -x testApp` passes with tests of the aggregates; comparing an AC-5 run with an AC-6 run shows for AC-5 144 Wh, 24 Wh per machine, 548.6 pkg/h, 0 s downtime, 12 processed, 0 errors, 6 machines, and for AC-6 120 Wh, 60 Wh, 579.6 pkg/h; expanding the AC-5 side shows Table 7.2.

### 15 `schedule-creation-calendar-export`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, Table 1.2, Table 5.1, SCH-1, SCH-2, SCH-7, AC-13) and the Decisions of `PLAN.md` (Date-time attributes, Calendar, File download and upload, I-4 to I-7), add `Schedule` with the attributes of Table 5.1 to `Dtps.umlp`, `SchedulingService.createSchedule`, and on the scheduling overview the create form, month calendar and CSV export. All of description (non-blank), machine (stored as schedule key), start date, duration with unit minutes or hours, and interval with unit hours, days, weeks, months or years are required; duration and interval are positive integers; invalid input creates nothing (checked in UI and command). A new schedule starts at 00:00 of its date, has `exactTimeSpecified` false and `applyToMonitoring` false; the form then clears. The calendar has previous, next and today navigation, shows every occurrence (start + k × interval) from start up to start + 2 years inclusive, labelled with description and machine, coloured per machine, with a warning mark on occurrences of unconfirmed schedules. Export `schedules.csv`: the unquoted header `machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified`, then one row per schedule in creation order with every field in double quotes and inner quotes doubled; machine as schedule key; `startTime` as local `yyyy-MM-ddTHH:mm`; units as lower-case words (`minutes`, `weeks`); booleans `true`/`false`.
**Covers:** SCH-1, SCH-2, SCH-7, DAT-1, DAT-2, AC-13
**Depends on:** 01
**Done when:** `gradle build -x testApp` passes with tests for validation, occurrence calculation (all five interval units, month-end and leap-day clamping, 105 weekly occurrences) and CSV quoting; creating AC-13's "Belt check" shows it marked with a warning on D and weekly after, and the exported row matches AC-13 exactly.

### 16 `schedule-details-editing-lists`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, SCH-3, SCH-4, SCH-5, DAT-2, AC-13, 1.2) and Interpretations I-4, I-8, I-9 of `PLAN.md`, add to the scheduling overview the two side lists, occurrence details, editing and deleting, with `SchedulingService.saveSchedule` and `deleteSchedule` addressing schedules by identifier. Beside the calendar list up to 3 confirmed schedules ordered by next occurrence (first at or after now), each with machine, duration and that date and time, and up to 3 unconfirmed schedules, each with machine, duration, a warning mark and an action that opens it for editing. Selecting a calendar occurrence shows description, machine, start, duration, interval, whether it is applied to monitoring and, if unconfirmed, a hint to fix its time, with edit and delete actions. Editing changes all SCH-1 fields (same validation), start date and freely entered time, and the apply-to-monitoring flag. Saving sets confirmed if it already was or if the time of day differs from the stored one; the save operation also takes a "time was picked" flag that confirms (set by the slot suggestions added in step 17, false here). A confirmed schedule never becomes unconfirmed. All views update live.
**Covers:** SCH-3, SCH-4, SCH-5, DAT-2, AC-13
**Depends on:** 15
**Done when:** `gradle build -x testApp` passes with tests for list ordering and limits, the confirmation rules (including the picked flag and a date-only change staying unconfirmed), invalid saves changing nothing, and deletion by identifier; AC-13's schedule is listed as unconfirmed; entering a new time confirms it and removes the warning marks; deleting removes it from calendar and lists.

### 17 `maintenance-slot-suggestions`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, SCH-5, SCH-6, steps 1–4 after SCH-9, AC-14) and Interpretation I-26 of `PLAN.md`, add slot suggestions to the schedule editor. The user sets a peak window (default 08:00–16:00, not stored) and sees the daily throughput profile with the window and up to two suggested slots, each with time range and depletion in %. Implement steps 1–4 exactly: the window [start, end) may wrap past midnight and start = end covers the whole day; outside it p = 100 × |2u − L| ÷ L; candidates every 15 min; length = the form's current duration in minutes, at most 1,440, 60 if invalid; slots may wrap past midnight; best slot by least depletion, then distance to the window, then earlier start; distance is the smaller of the clockwise minutes from slot end to window start and from window end to slot start; alternative = among slots at most 10 percentage points above the best, the closest to the window, then the earlier start, shown only if different from the best. Picking a slot sets only the time of day of the start and marks the save as "time was picked".
**Covers:** SCH-5, SCH-6, AC-14
**Depends on:** 16
**Done when:** `gradle build -x testApp` passes with tests for AC-14's four slots and percentages, a wrapping window, start = end and an invalid duration; AC-14 passes in the UI: after picking the 60-minute best slot and saving, the schedule is confirmed, starts on D at 23:30 and lasts 60 minutes.

### 18 `maintenance-transfer-to-monitoring`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, SCH-8, MON-6, Table 1.2, AC-15) and the Decisions of `PLAN.md` (Maintenance transfer, I-2 to I-7), transfer maintenance dates to monitoring whenever a schedule is created with apply to monitoring, whenever any schedule is saved, and every 30 min of real time (`MAINTENANCE_APPLY_INTERVAL`). For each machine (found by schedule key) with at least one applied schedule, `lastMaintenance` is the `yyyy-MM-dd` date of the latest occurrence at or before now over those schedules, "Never" if none, and `maintenanceDue` the date of the earliest occurrence after now, "Unknown" if none. Use the unlimited occurrence series with the same date rules as the calendar. Other machines keep their values. Then recompute the health score. Deletion triggers nothing immediately. Make the period injectable for tests, with the 30-minute default.
**Covers:** SCH-8, MON-6, AC-15
**Depends on:** 07, 16
**Done when:** `gradle build -x testApp` passes with tests for several applied schedules on one machine, "Never", machines without applied schedules, month intervals, and each trigger including the periodic one; AC-15 passes in the UI: ConveyorBelt #1 shows today − 10 days and today + 20 days, the dashboard shows 67 %, and after `not json` on its `isExecuting` topic 25 %.

### 19 `simulation-runtime-estimate`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, SIM-2, MOD-9, Table 4.1, AC-11), show in the new-run form, updating while the user edits, the estimated plant time and real time, and flag a real-time estimate above 10 min. Plant estimate = workpieces N × cycle (full run: 44,000 ms; partial: the largest selected cycle) + 500 ms × swaps if the sorting line takes part (RANDOM: floor(N ÷ 2) + 1; COLOR_SORTED with both colours: 2; otherwise 1) + N × transitions × error chance (as a fraction) × recovery time, with 36 transitions for a full run, otherwise those of the slot with the chosen cycle (on a tie the sorting line's). Red and blue surcharges are not part of the estimate. Real estimate = plant estimate ÷ speed. With no machine or no workpiece selected, show no estimate.
**Covers:** SIM-2, MOD-9, AC-11
**Depends on:** 11
**Done when:** `gradle build -x testApp` passes with tests for AC-11, each swap case, the tie between sorting line and conveyor belt, and the 10-minute flag just below and above; in the UI AC-11 shows 89 s plant and 89 s real, then 420 s plant and 4.2 s real.

### 20 `maintenance-time-planning`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, SCH-9, steps 5–6 after SCH-9, AC-16) and the Decisions of `PLAN.md` (Timeline random numbers, Charts, I-7, I-27), fill the time-planning view, a prototype. The user picks a machine and sees a simulated hourly throughput timeline from 00:00 on the first day of the current month to its end; the best and second-best maintenance hour with date, one-hour range, throughput and error rate; and all schedules, read-only. Throughput = base (60 for 00–05 h, 140 for 06–11, 180 for 12–17, 100 for 18–23) + machine offset 0–29 + 3 × month number + noise −50..50, at least 0. Error rate = base (2 % for 00–05, 1 % for 06–17, 1.5 % for 18–23) + 0.1 % × (offset mod 5) + noise −0.5..0.5 %, at least 0. Score = throughput × (1 + error rate); lowest is best, next lowest second. The same machine and month always give the same values. Applying a suggested hour records it as a draft shown on this view only (page state, not stored); it must create and change no schedule and send no command.
**Covers:** SCH-9, AC-16
**Depends on:** 15
**Done when:** `gradle build -x testApp` passes with tests that check for all six machines and several months: one point per hour (720 in a 30-day month), both best hours between 00:00 and 05:59 with the best scoring lower, identical results on recomputation, and fixed expected values for one machine and month; AC-16 passes in the UI, and after applying a draft the schedules and exported CSV are unchanged.

### 21 `automated-test-coverage`
**Description:** Per the SRS (`material/SRS — Digital Twin of a Production Site.pdf`, MAI-2), close the gaps in the automated tests written in earlier steps without changing behaviour: topic and payload parsing (every ING-4 and ING-5 rule), the machine registry, message processing against a real broker (an end-to-end test that publishes to the Compose broker and asserts monitored attributes, totals and an ignored invalid message, using a topic filter and base topic that a test configuration can set so it is isolated), and the simulation model (cycle times of all six slots, error model including retries, non-recoverable errors, recovery and failure reasons, and seeds). Broker tests follow the "Broker tests" decision. Document in `README.md` how to run all tests with and without the broker.
**Covers:** MAI-2
**Depends on:** 05, 10
**Done when:** with only the broker running, `gradle :backend:test --rerun` and then `gradle build -x testApp` pass and the backend test report shows the broker tests executed with none skipped; with no broker running, `gradle :backend:test --rerun` passes and reports them as skipped; backend and UI start.

## Coverage

| Requirement | Step(s) |
|---|---|
| CON-1 | 01 |
| CON-2 | 01 |
| CON-3 | 04 |
| CON-4 | 01 |
| CON-5 | 01 |
| AS-1 | 02, 04 |
| AS-2 | 09 |
| AS-3 | 01 |
| GEN-1 | 01 |
| GEN-2 | 06 |
| ING-1 | 02 |
| ING-2 | 03 |
| ING-3 | 04 |
| ING-4 | 04 |
| ING-5 | 04 |
| ING-6 | 05 |
| ING-7 | 05, 10 |
| MON-1 | 07 |
| MON-2 | 06 |
| MON-3 | 06 |
| MON-4 | 08 |
| MON-5 | 05 |
| MON-6 | 05, 18 |
| MON-7 | 03 |
| SIM-1 | 11 |
| SIM-2 | 19 |
| SIM-3 | 10, 11 |
| SIM-4 | 11 |
| SIM-5 | 12 |
| SIM-6 | 10, 12 |
| SIM-7 | 09, 10, 12 |
| SIM-8 | 13 |
| SIM-9 | 13 |
| SIM-10 | 14 |
| SIM-11 | 09, 10 |
| SCH-1 | 15 |
| SCH-2 | 15 |
| SCH-3 | 16 |
| SCH-4 | 16 |
| SCH-5 | 16, 17 |
| SCH-6 | 17 |
| SCH-7 | 15 |
| SCH-8 | 18 |
| SCH-9 | 20 |
| MOD-1 | 09 |
| MOD-2 | 09 |
| MOD-3 | 09 |
| MOD-4 | 09 |
| MOD-5 | 09 |
| MOD-6 | 09 |
| MOD-7 | 09, 12 |
| MOD-8 | 09 |
| MOD-9 | 19 |
| DAT-1 | 01, 03, 10, 15 |
| DAT-2 | 01, 03, 10, 11, 15, 16 |
| DAT-3 | 10, 12 |
| PER-1 | 05 |
| PER-2 | 06 |
| PER-3 | 09 |
| PER-4 | 09, 10 |
| PER-5 | 10, 12 |
| REL-1 | 04 |
| REL-2 | 04 |
| SEC-1 | 01 |
| MAI-1 | 03, 04 |
| MAI-2 | 21 |
| DEP-1 | 02 |
| AC-1 | 05 |
| AC-2 | 05, 07 |
| AC-3 | 05 |
| AC-4 | 07 |
| AC-5 | 09, 12, 14 |
| AC-6 | 09, 12, 14 |
| AC-7 | 09, 12 |
| AC-8 | 09, 12 |
| AC-9 | 12 |
| AC-10 | 12 |
| AC-11 | 19 |
| AC-12 | 13 |
| AC-13 | 15, 16 |
| AC-14 | 17 |
| AC-15 | 18 |
| AC-16 | 20 |
