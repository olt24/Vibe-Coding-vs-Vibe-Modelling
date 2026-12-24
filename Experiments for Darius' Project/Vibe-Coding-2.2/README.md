# Digital Twin of a Production Site (DTPS)

Backend base for the DTPS web application (see `PLAN.md`).

## Prerequisites

- JDK 21
- Gradle 8.14 (installed system-wide; there is no wrapper, run `gradle`, not `./gradlew`)

Works the same on Linux, macOS and Windows.

## Commands

Run from the project root.

| Purpose | Command |
|---|---|
| Build and run all tests | `gradle build` |
| Start the backend on http://localhost:8080 | `gradle bootRun` |
| Check the API | `curl http://localhost:8080/api/stats` |

`GET /api/stats` returns `{"healthScore":-1,"totalCo2Emissions":0.0,"totalEnergyConsumption":0.0}` right after start. There is no login; the data is held in memory (H2) and lost on restart.

## MQTT broker and replay source (Docker)

Needs Docker with Compose. The broker is Mosquitto 2.0.20 on port 1883 (anonymous, no persistence). The replay source (`replay/`, a separate Java project) publishes the recorded run `material/simple_process.csv` (31,911 messages, about 226 s) with its original topics, payloads and spacing. The backend never publishes.

| Purpose | Command |
|---|---|
| Start broker and endless replay | `docker compose up --build` |
| Start broker only | `docker compose up -d broker` |
| Publish exactly one pass | `docker compose run --rm --build -e REPLAY_PASSES=1 replay` |
| Clear retained messages | `docker compose restart broker` |
| Watch the messages | `docker compose exec broker mosquitto_sub -t "PLC/#" -v` |

Replay settings (environment variables): `BROKER_URL` (default `tcp://broker:1883`), `REPLAY_FILE` (default `/data/simple_process.csv`), `REPLAY_PASSES` (`0` = endless, the default). Between two passes it waits the sixth field of the first line. `gradle build` compiles and tests the replay project too.

## Machines

The six machines of the line are configured in `config/machines.json` (path in the property `dtps.machines-file`, default `config/machines.json` relative to the working directory, so start the backend from the project root). It holds the base topic, the machine types in registration order, their invented factors (`co2PerEvent` in g, `electricityKwhPerEvent` in kWh) and their instances (topic suffixes below the base topic). Change a factor or add an instance, restart the backend, and `GET /api/machines` shows it; no code change is needed. A missing or invalid file stops the start with a message naming the file and the problem.

`GET /api/machines` returns the machines in line order (SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1, HighBay #1) with their attributes plus `machineId`, `lineIndex` and `registrationIndex`. Temperature (43 to 65 °C) and RPM (100 to 140) are invented once per start. Machines live in the in-memory database and are registered again at every start.

## MQTT ingestion

The backend subscribes to the broker and applies every message to the monitored machines (the backend never publishes). Settings in `application.properties`; put overrides in `config/application.properties` next to the working directory, no code change needed:

| Property | Default |
|---|---|
| `dtps.mqtt.enabled` | `true` (the JUnit tests and the Playwright backend set it to `false`) |
| `dtps.mqtt.broker-url` | `tcp://127.0.0.1:1883` |
| `dtps.mqtt.client-id` | `digitaltwin-monitoring` |
| `dtps.mqtt.topic-filter` | `PLC/#` |
| `dtps.mqtt.reconnect-interval-ms` | `5000` |
| `dtps.mqtt.max-reconnect-attempts` | `5` |

The backend starts without a broker. After a failed or lost connection it retries every interval, up to the configured number of consecutive retries, logs that it gives up and keeps running. It subscribes again after each successful connection. Messages are queued and processed in arrival order by one thread; invalid messages are logged and never affect later ones.

To try it: `docker compose up -d broker`, `gradle bootRun`, then `docker compose run --rm --build -e REPLAY_PASSES=1 replay` and `curl http://localhost:8080/api/machines`. A single message: `docker compose exec broker mosquitto_pub -t "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting" -m '{"value": true}'`.

## Statistics and health score

`GET /api/stats` returns `healthScore`, `totalCo2Emissions` (g) and `totalEnergyConsumption` (kWh). Each machine counts its accepted messages; at every 100th message of a machine the totals grow by 100 × `co2PerEvent` and 100 × `electricityKwhPerEvent` of its type (`config/machines.json`). After one replay pass of the recording the totals are 41,000.00 g and 109.21 kWh. The counts are logged every 10 s while they change.

The health score is the rounded mean of the machine scores over the machines whose last maintenance and next due date are both dates (`yyyy-MM-dd`) with due after last; a machine's score is `round(100 × (1 − days since last ÷ days from last to due))` from 0 to 100, at most 25 while the machine is in ERROR. Without such machines it is `-1` (unknown, shown as N/A). It is recomputed when a machine changes state and when maintenance dates are applied, not by itself at midnight.

## Live monitoring

The backend pushes changes to the UI over a WebSocket at `/ws` (JSON messages `{"type": "machine" | "stats", "data": ...}`). A machine's state change is sent at once; other machine changes are merged and sent within 200 ms; statistics are sent when they change. The UI loads the machines and statistics over REST, then follows the push, and after a lost connection retries every 2 s and reloads both snapshots. The monitoring overview at `/monitoring` shows the six machines as cards or rows; selecting one opens a details dialog that also updates live. The overview shows `Live` or `Reconnecting...` for the connection.

To see it: start the broker, the backend and the UI (`docker compose up -d broker`, `gradle bootRun`, `gradle :frontend:serve`), open http://localhost:4200, then publish for example `docker compose exec broker mosquitto_pub -t "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting" -m "not json"` (ConveyorBelt #1 turns ERROR) or run a replay pass.

## Dashboard and machine flow

The dashboard at `/dashboard` shows the health score as a percentage (`N/A` while it is unknown, with green for 80 and above, amber for 50 to 79 and red below 50), the CO2 total in g and the energy total in kWh with two decimals, a strip of the six machines in line order (RUNNING machines are marked active; selecting one opens its details), and a preview of the first three machines in registration order (ConveyorBelt #1, HighBay #1, MultiProcessingwithOven #1) with a link to the monitoring overview.

The machine flow at `/monitoring/flow` draws SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1 and HighBay #1 as a connected flow (gripper #2 once, with two inputs and two outputs). Each machine is coloured by its state, one colour per state value (see the legend); selecting a machine, by mouse or keyboard, opens its details. Both views update live.

## Simulation model

The package `com.SE.Vibe.Coding_Base.simulation` holds the simulation model of Chapter 4 as a self-contained library: no threads, database or REST (the run service, API and UI build on it in later steps). It has the batch of workpieces (numbered from 1, red first, shuffled with the seed for `RANDOM`), the six slot processes of Table 4.1, the error model (recoverable errors with retries and downtime, non-recoverable errors, Table 4.2 messages) and the slot results of Table 4.3 except the real durations.

- All randomness derives from the run seed: the batch order, and one generator per slot (seed mixed with the slot's line index), so equal seeds give equal results.
- All waiting goes through a `Pacer`; tests and the single-threaded reference `ModelRunner` use an instant one.
- Extra time (tool swap at the sorting line, +500 ms per transition of a red workpiece at multiProcessing, +400 ms per transition of a blue workpiece at highBay) applies only to transitions that succeed.
- The durations of the processes are modelling choices (AS-2), not measurements of the physical line.

`ModelRunner` is the oracle for the run service: for a full run of 1 red and 1 blue workpiece it gives the slot results of Table 7.2 (9,000, 14,000, 8,000, 14,000, 28,500 and 23,200 ms; 144 Wh in total).

## Simulation runs (REST)

Runs execute the simulation model in real time (plant time divided by the speed modifier) and are kept in the in-memory database. They never change the monitored machines.

| Purpose | Request |
|---|---|
| Start a run | `POST /api/simulations` (JSON, 201 with the run in state `RUNNING`) |
| List all runs | `GET /api/simulations` (ascending by `simulationId`) |
| One run with its configuration and slots | `GET /api/simulations/{id}` |

The request uses the names of Table 3.3: `simulationName`, `simulationSpeed` (any integer of at least 1), `allMachines`, `machineKeys` (comma-separated slot keys `sortingLine`, `vacuumGripper-1`, `conveyorBelt`, `vacuumGripper-2`, `multiProcessing`, `highBay`; ignored for a full run), `errorChancePercent`, `nonRecoverableErrorChancePercent`, `maxRetriesPerPackage`, `errorRecoveryTimeSec`, `redPackagesCount`, `bluePackagesCount`, `packageOrder` (`COLOR_SORTED` or `RANDOM`), `randomSeed` (0 draws a new seed) and `verboseLog`. Missing keys default to 2 retries, 1 red and 1 blue workpiece and `COLOR_SORTED`, all others to 0, false or empty. An invalid request gets HTTP 400 `{"message": ...}` and creates no run; an unknown id gets 404.

The AC-5 run (full run, 1 red and 1 blue workpiece, speed 100) finishes after about one second with 144 Wh:

```
curl -X POST http://localhost:8080/api/simulations -H "Content-Type: application/json" \
  -d '{"simulationName":"AC-5","simulationSpeed":100,"allMachines":true,"redPackagesCount":1,"bluePackagesCount":1,"packageOrder":"COLOR_SORTED"}'
curl http://localhost:8080/api/simulations/1
```

### Stop, restart and action logs

| Purpose | Request |
|---|---|
| Stop a running run | `POST /api/simulations/{id}/stop` (200 with the ended run; 409 if it is not running) |
| Start a copy of an ended run | `POST /api/simulations/{id}/restart` (201 with the new run; 409 while it runs; same name, parameters and actual seed, so the results equal the old ones) |

A stop ends every running slot within a second at any speed, also during an error recovery wait. Stopped slots are in `ERROR` with `duration` 0, the run is `FAILED` with the failure reason `Stopped by user`, and later slots of a full run never start. The old run stays in the list.

Every slot keeps an action log, returned per machine as `actionLog` in `GET /api/simulations/{id}`: lines `yyyy-MM-dd HH:mm:ss.SSS <text>` for errors, retries, fatal errors, tool swaps, colour surcharges, the slot's end and the stop, plus, with `verboseLog`, each workpiece started and each state entered. A log holds at most 400 lines: when there are more, the first line is `N lines skipped` followed by the newest 399.

The WebSocket `/ws` also sends `simulation` messages (the run's details without logs, at start, every 250 ms while running and at the end) and `simulationLog` messages (`simulationId`, `slotKey` and the slot's whole window, about once a second while it changes and once more when the slot ends).

```
curl -X POST http://localhost:8080/api/simulations/1/stop
curl -X POST http://localhost:8080/api/simulations/1/restart
```

## Simulation overview (UI)

`/simulation` has a new-run form with every parameter of Table 3.3 (name "Simulation n", speed from the thirteen presets, full run or selected machines, error and non-recoverable chances, retries, recovery time, red and blue counts, package order, seed, verbose log) and a list of all runs with id, status, name, duration, machines, consumption and mode. The form refuses a blank name, no workpiece, a chance above 100 %, a partial run without machines and other out-of-range values with a message and sends nothing. The list filters by status, sorts by start time (default, newest first), status or name, and updates live from the WebSocket.

### Run details

Selecting a run in the list opens its details: the id, a summary ("Running for 12 s", "Completed in 1 s", "Failed after 3 s: <reason>" or "Stopped by user after 5 s"), the mode and, per slot, name with slot key, processed and total workpieces, state and the action log (collapsed; at most 400 lines, drawn only when opened). Stop is offered while the run runs, Restart once it has ended (it opens the new run and keeps the old one). The details follow the `simulation` and `simulationLog` WebSocket messages.

### Configuration files (export and import)

The run details have an "Export configuration" button that downloads `<run name>.json` with exactly the 13 keys of Table 3.3 (`simulationName`, `simulationSpeed`, `allMachines`, `machineKeys`, `errorChancePercent`, `nonRecoverableErrorChancePercent`, `maxRetriesPerPackage`, `errorRecoveryTimeSec`, `redPackagesCount`, `bluePackagesCount`, `packageOrder`, `randomSeed`, `verboseLog`), chances in whole percent, the recovery time in seconds and the run's actual seed. "Import configuration" in the simulation overview starts a run from such a file at once. Missing keys default to 2 retries, 1 red, 1 blue and `COLOR_SORTED`, all others to 0, false or empty (so a missing recovery time is 0); unknown keys are ignored and any speed of 1 or more is accepted. A file that is not a JSON object, has an empty name, a speed below 1, fails a check of the form or holds a value outside Table 3.3 is refused with its reason and starts nothing.

## Simulation comparison

`/simulation/comparison` shows two chosen runs side by side with status, mode, duration, total and average consumption, average throughput (mean over the slots with a result, one decimal), total downtime, processed workpieces, errors and number of machines. Each side expands to the results of every started machine. Running runs update live. For the AC-5 run it shows 548.6 pkg/h, 0 s downtime, 12 processed, 0 errors, 144 Wh total, 24 Wh average and 6 machines.

## Scheduling: schedules, calendar and CSV

A schedule is a recurring maintenance interval for one machine (description, machine as schedule key `sortingLine`, `vacuumGripper1`, `conveyorBelt`, `vacuumGripper2`, `multiProcessing` or `highBay`, duration in minutes or hours, interval in hours, days, weeks, months or years, start date). All times are local to the backend host.

| Purpose | Request |
|---|---|
| Create a schedule | `POST /api/schedules` with `description`, `machine`, `startDate` (`yyyy-MM-dd`), `duration`, `durationUnit`, `repeatEvery`, `repeatUnit` (201; 400 with `{"message"}` creates nothing) |
| List schedules | `GET /api/schedules` (creation order) |
| Occurrences in a range | `GET /api/schedules/occurrences?from=yyyy-MM-dd&to=yyyy-MM-dd` |
| CSV export | `GET /api/schedules/export` (attachment `schedules.csv`) |

A new schedule starts at 00:00 of its date, is unconfirmed (`exactTimeSpecified` false) and is not applied to monitoring. Occurrences are start + k × interval from the original start (so a monthly schedule from 31 January falls on 28 or 29 February and 31 March), up to and including start + 2 years (a weekly schedule has 105). The CSV has the header `machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified` and one row per schedule with every field in double quotes. After every change the WebSocket sends a `schedules` message.

`/scheduling` has the create form (cleared after creating), a month calendar (weeks start on Monday, previous, next and today) with one colour per machine, a warning mark on occurrences of unconfirmed schedules, "+n more" for busy days, and an export button.

```
curl -X POST http://localhost:8080/api/schedules -H "Content-Type: application/json" \
  -d '{"description":"Belt check","machine":"conveyorBelt","startDate":"2027-03-01","duration":30,"durationUnit":"minutes","repeatEvery":1,"repeatUnit":"weeks"}'
curl http://localhost:8080/api/schedules/export
```

### Schedule lists, details and editing

Beside the calendar the scheduling overview lists up to 3 confirmed schedules ordered by next occurrence (machine, duration, date and time) and up to 3 unconfirmed ones in creation order (machine, duration, warning mark, edit action). The lists are fetched again every 60 s and after every `schedules` message. Selecting an occurrence in the calendar shows the schedule's details (with a hint to fix the time of an unconfirmed one) and offers Edit and Delete (Delete asks once more).

| Purpose | Request |
|---|---|
| Edit a schedule | `PUT /api/schedules/{id}` with `description`, `machine`, `startTime` (`yyyy-MM-ddTHH:mm`), `duration`, `durationUnit`, `repeatEvery`, `repeatUnit`, `applyToMonitoring` and optionally `timePicked` |
| Delete a schedule | `DELETE /api/schedules/{id}` (204) |

Saving marks a schedule confirmed (`exactTimeSpecified` true) if it already was, if the hour or minute of its start changed, or if `timePicked` is true; changing only the date or the description keeps an unconfirmed schedule unconfirmed. Every schedule's JSON carries `nextOccurrence`, the first occurrence at or after now by the backend clock (not limited by the two-year calendar horizon).

### Maintenance slot suggestions

While editing a schedule, the edit dialog has a peak window (default 08:00 to 16:00, not stored), a Plotly chart of the daily throughput profile with the window and the suggested slots, and up to two suggested slots for the duration in the form, each with its time range and its depletion in whole percent. Picking a slot sets only the time of day of the start and makes the save confirm the schedule (`timePicked`). They are calculated by the backend:

```
curl "http://localhost:8080/api/schedules/suggestions?duration=60&unit=minutes&windowStart=08:00&windowEnd=16:00"
```

The answer has the profile (1,440 percent values, 100 inside the window and falling to 0 halfway around the clock), the best slot and the alternative (or null). Slots start every 15 minutes, may run past midnight and last the duration (at most 1,440 minutes; 60 if it is invalid). With the default window, 120 minutes gives 23:00-01:00 at 6 % and 00:15-02:15 at 16 %, and 60 minutes gives 23:30-00:30 at 3 % and 00:30-01:30 at 12 % (AC-14).

### Maintenance dates in monitoring

A schedule that is "applied to monitoring" (set in the edit dialog) feeds the monitored machines. After every save of a schedule and every 30 minutes, for each machine with at least one applied schedule (confirmed or not), `lastMaintenance` becomes the date of the latest occurrence at or before now ("Never" if none) and `maintenanceDue` the date of the earliest occurrence after now ("Unknown" if none); the occurrences are not limited by the two-year calendar horizon. Schedule keys map to machines by Table 1.2 (`sortingLine` to SortingLine #1, `vacuumGripper1` to VacuumGripper #1, `conveyorBelt` to ConveyorBelt #1, `vacuumGripper2` to VacuumGripper #2, `multiProcessing` to MultiProcessingwithOven #1, `highBay` to HighBay #1). Machines without an applied schedule keep their values, also after the schedule is deleted or unapplied; deleting does not trigger a transfer. The health score is recomputed and the changed machines and statistics are pushed, so the dashboard and the machine details update without a reload.

### Run time estimate

While the new-run form is edited it shows the estimated plant time and real time (SIM-2, MOD-9). Plant time = workpieces × cycle (44,000 ms for a full run, the largest selected cycle for a partial run: sortingLine 4,000; vacuumGripper-1 7,000; conveyorBelt 4,000; vacuumGripper-2 7,000; multiProcessing 12,000; highBay 10,000 ms), plus 500 ms × swaps if the sorting line takes part (⌊workpieces ÷ 2⌋ + 1 for `RANDOM`, 2 for `COLOR_SORTED` with both colours, otherwise 1), plus workpieces × transitions × error chance × recovery time (36 transitions for a full run, otherwise those of the slot with the chosen cycle, the sorting line's on a tie). Colour surcharges are not included. Real time = plant time ÷ speed; a real time above 10 minutes is flagged. No estimate is shown without a workpiece, without a machine in a partial run, or with an invalid number. The AC-5 setup at speed 1 gives 89 s and 89 s; multiProcessing with 10 red and 10 blue, `RANDOM`, 10 % errors, 10 s recovery at speed 100 gives 420 s plant and 4.2 s real.

### Time planning (prototype)

`/scheduling/time-planning` lets the user pick a machine and shows a simulated hourly throughput timeline of the current month (one point per hour from 00:00 on day 1, 720 in a 30-day month) as a chart, the best and second-best maintenance hour with date, one-hour range, throughput and error rate, and all schedules read-only. Applying a suggested hour records a draft shown on this view only; it creates and changes no schedule, sends no request and is gone after leaving the view.

The values come from `GET /api/schedules/timeline?machine=<scheduleKey>` and never change for a machine and month: throughput = base for the hour (60 for 00–05 h, 140 for 06–11 h, 180 for 12–17 h, 100 for 18–23 h) + machine offset 0–29 + 3 × month number + noise −50 to 50 (at least 0); error rate = base (2 % for 00–05 h, 1 % for 06–17 h, 1.5 % for 18–23 h) + 0.1 % × (offset mod 5) + noise −0.5 to 0.5 % (at least 0). The generator is `java.util.Random(lineIndex × 1,000,000 + year × 100 + month)`. The score is throughput × (1 + error rate); the lowest score is the best hour, the next lowest the second-best, ties going to the earlier hour.

## Tests

| Command | What it runs |
|---|---|
| `gradle build` | everything that needs no broker: JUnit (backend and replay), Karma (UI unit tests) and Playwright (UI in a browser against the backend jar); the tests tagged `broker` are excluded |
| `gradle test` | the backend JUnit tests (without the `broker` tag) |
| `gradle :frontend:testUnit` / `gradle :frontend:testApp` | Karma / Playwright only |
| `docker compose up -d broker`, then `gradle brokerTest` | the JUnit tests tagged `broker` against a real Mosquitto (MAI-2) |

`brokerTest` needs the broker on `tcp://127.0.0.1:1883` (another one with `-Ddtps.test.broker=tcp://host:1883`) and the replay source stopped. Without a reachable broker it fails with the message to run `docker compose up -d broker`, while `gradle build` is not affected. The backend under test subscribes with a unique client ID and its own database; only test code publishes (the backend never does, CON-3). If the broker holds retained messages or carries live traffic on `PLC/#`, the tests stop with advice (`docker compose restart broker`, `docker compose stop replay`), because these would change the counts.

The broker tests are `BrokerAc3Test` (AC-3: `not json`, then `{"value": true}` to ConveyorBelt #1, then a message for the unregistered PunchingMachine; ConveyorBelt #1 goes ERROR, RUNNING, and nothing else changes) and `BrokerReplayTest` (a fresh backend; all 31,911 messages of M-1 in order, without the recorded delays, retain off, at most 2,000 messages per second, about 16 s; AC-1 state changes, RUNNING phases and Table 7.1, AC-2 totals 41,000.00 g and 109.21 kWh and health score N/A).

### What covers MAI-2

| MAI-2 item | Tests |
|---|---|
| topic parsing | `MessageProcessorTest` (machine from the first four segments, signal from the last, island-level and short topics ignored) |
| payload parsing | `MessageProcessorTest` (valid, over the limit, wrong type, unreadable `isExecuting`), `ReplayOfM1Test` |
| machine registry | `MachineRegistryTest`, `MachineConfigLoaderTest`, `MachinesApiTest` |
| message processing against a real broker | `BrokerAc3Test`, `BrokerReplayTest` (`gradle brokerTest`); `NoPublishingInProductTest` checks that the backend has no publish call |
| simulation: cycle times | `SlotCatalogTest` (the six cycles 4,000, 7,000, 4,000, 7,000, 12,000, 10,000 ms, sum 44,000), `CycleTimesThroughTheProcessorTest` (each process through the slot processor), `ModelRunnerTest` (Table 7.2) |
| simulation: error model | `SlotProcessorTest` (recoverable errors with retries, the retry limit, non-recoverable errors, zero retries, downtime and consumption), `ModelRunnerTest` (AC-8) |
| simulation: seeds | `ModelRunnerTest` (equal seeds give equal results, different seeds differ, per-slot generators), `SlotProcessorTest.theSlotSeedMixesTheRunSeedWithTheLineIndex`, `SimulationControlTest` (AC-9 restart) |
