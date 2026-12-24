# Digital Twin of a Production Site (DTPS)

Web application that mirrors a six-machine Fischertechnik production line, simulates it and plans recurring maintenance. The build plan is in [PLAN.md](PLAN.md). At present the repository contains the backend with its registry of the monitored machines, the user interface with its seven views, of which the dashboard and the two monitoring views show the live line, the simulation views start, list, stop, restart and compare runs, the scheduling overview creates, lists, edits and deletes maintenance schedules and shows them in a calendar, and the time-planning view prototype simulates a machine's monthly throughput and suggests maintenance hours, and the bundled MQTT broker with a replay of the recorded line. The backend reads from the broker, so the monitored machines mirror the line. It also runs simulations of the line.

## Prerequisites

- JDK 21
- Gradle 8.14, installed locally (the repository has no Gradle wrapper)
- Docker with Compose, for the broker and the replay only

Node is not needed: Gradle downloads it, together with the npm packages and the test browsers, on first use. That needs network access.

On Linux, the headless test browsers also need some system libraries. The `apt-get` command in [.gitlab-ci.yml](.gitlab-ci.yml) lists them for Ubuntu 24.04; with them, `gradle build` including Playwright passes. Names differ on other distributions.

## Commands

Run all commands from the project root.

| Purpose | Command |
|---|---|
| Build and run all tests (JUnit, Karma, Playwright) | `gradle build` |
| CI build (without Playwright) | `gradle build -x testApp` |
| Playwright browser tests only | `gradle testApp` |
| Backend unit and integration tests only (no broker needed) | `gradle test` |
| Frontend unit tests only | `gradle :frontend:testUnit` |
| Tests against a real MQTT broker | `docker compose up -d broker`, then `gradle brokerTest` |
| Start the backend on http://localhost:8080 | `gradle bootRun` |
| Start the UI on http://localhost:4200 | `gradle :frontend:serve` |

Start backend and UI in two terminals and open http://localhost:4200. The UI server forwards `/api` and `/ws` to the backend. Stop either with `Ctrl+C`.

The browser tests start their own backend (port 8090, MQTT disabled) and UI (port 4300), so they can run while your own instances are up.

### Tests against a broker

`gradle brokerTest` runs the JUnit tests tagged `broker`: the backend subscribes to the real broker on 127.0.0.1:1883 with a client ID of its own, a test publisher sends the AC-3 messages and then all of the recording M-1 in recorded order, without its delays and at no more than 2,000 messages a second, and the tests check the AC-3 states and, on a fresh backend, the AC-1 and AC-2 values. A pass takes about a minute. Start the broker first with `docker compose up -d broker` and stop the replay if it runs (`docker compose stop replay`), as its messages would add to the test's; without a reachable broker the task fails at once and says so. These tests are not part of `gradle test` and `gradle build`, which need no broker.

The automated tests cover, among others, topic parsing, payload parsing, the machine registry, message processing (in-process and through the broker), and the simulation model: the cycle time of each of the six processes, the error model with recoverable, retry-limit and non-recoverable cases, and seeds.

## Broker and replay

The replay stands in for the production line: it publishes the recording `material/simple_process.csv` (31,911 messages, about 226 s) to a local Mosquitto broker with the recorded topics, payloads, QoS, retain flags, order and spacing.

| Purpose | Command |
|---|---|
| Start broker and endless replay | `docker compose up --build` |
| Start the broker only | `docker compose up -d broker` |
| Publish exactly one pass | `docker compose run --rm --build -e REPLAY_PASSES=1 replay` |
| Watch the messages | `docker compose exec broker mosquitto_sub -t "PLC/#" -v` |
| Clear retained messages | `docker compose restart broker` |
| Stop and remove the containers | `docker compose down` |

To clear retained messages for good, stop a running replay first (`docker compose stop replay`). The broker listens on port 1883, accepts anonymous clients and keeps nothing across restarts. It is meant for a trusted local network.

The replay is configured by environment variables:

| Variable | Default | Meaning |
|---|---|---|
| `BROKER_URL` | `tcp://broker:1883` | Broker to publish to |
| `REPLAY_FILE` | `/data/simple_process.csv` | Recording; `material/` is mounted at `/data` |
| `REPLAY_PASSES` | `0` | Number of passes; `0` repeats endlessly |

## Ingestion

The backend subscribes to the broker and updates the monitored machines from each message, whether or not the UI is open. It only reads and never publishes. It also starts without a broker: it retries every 5 s, gives up after 5 retries and then needs a restart to connect. So start the broker first, or at the latest within about 25 s of the backend.

To try it by hand with the broker running:

```
docker compose exec broker mosquitto_pub -t "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting" -m "{\"value\": true}"
curl http://localhost:8080/api/machines
```

The quoting above is for bash and similar shells. In Windows PowerShell 5.1 write the message as `-m '{\"value\": true}'`, and use `curl.exe`.

The connection is set in `src/main/resources/application.properties`. A file `config/application.properties` in the working directory overrides it without a rebuild:

| Property | Default |
|---|---|
| `dtps.mqtt.enabled` | `true` |
| `dtps.mqtt.broker-url` | `tcp://127.0.0.1:1883` |
| `dtps.mqtt.client-id` | `digitaltwin-monitoring` |
| `dtps.mqtt.topic-filter` | `PLC/#` |
| `dtps.mqtt.reconnect-interval-ms` | `5000` |
| `dtps.mqtt.max-reconnect-attempts` | `5` |

Rejected messages are logged as warnings. To also see ignored topics, set `org.slf4j.simpleLogger.log.com.SE.Vibe.Coding_Base.ingestion=debug` in `src/main/resources/simplelogger.properties`.

## Project layout

| Path | Content |
|---|---|
| `src/` | Spring Boot backend |
| `config/machines.json` | Monitored machines and their invented factors |
| `frontend/src/app/` | Angular application: `core/` (navigation, live data), `shared/` (machine details) and one folder per area |
| `frontend/e2e/` | Playwright tests |
| `replay/` | Self-contained Java application that publishes the recording |
| `docker-compose.yml`, `docker/` | Broker and replay services |
| `.gitlab-ci.yml` | CI pipeline |

## API

No login is needed. DTPS is meant for a trusted local network.

| Request | Result |
|---|---|
| `GET /api/stats` | `healthScore` (-1 when unknown), `totalCo2Emissions` (g), `totalEnergyConsumption` (kWh) |
| `GET /api/machines` | The monitored machines in line order with their attributes |
| `POST /api/simulations` | Creates a simulation run, starts it and returns it (201); 400 with a `message` for an invalid request |
| `GET /api/simulations` | All runs, oldest first, without action logs |
| `GET /api/simulations/{id}` | One run with its configuration, slots, results and action logs; 404 if there is none |
| `POST /api/simulations/{id}/stop` | Stops a running run and returns it as ended; 409 if it is not running |
| `POST /api/simulations/{id}/restart` | Starts a new run with the name, parameters and seed of an ended one (201); 409 while it runs |
| `GET /api/simulations/{id}/export` | Downloads the configuration of a run as `<run name>.json` |
| `POST /api/simulations/import` | Starts a run from the content of such a file (201); 400 with a `message` if it is refused |
| `GET /api/schedules` | All schedules in creation order, each with its `nextOccurrence` from now on |
| `POST /api/schedules` | Creates a schedule (201); 400 with a `message` if it is invalid |
| `GET /api/schedules/occurrences?from=&to=` | `today` by the backend clock and the occurrences on the days from `from` to `to`; both default to today |
| `GET /api/schedules/export` | Downloads all schedules as `schedules.csv` |
| `PUT /api/schedules/{id}` | Changes a schedule; 400 if the request is invalid, 404 if there is no such schedule |
| `DELETE /api/schedules/{id}` | Deletes a schedule (204); 404 if there is none |
| `GET /api/schedules/timeline?machine=<key>` | The simulated hourly throughput and error rate of the machine for the current month, with its best and second-best hour; 400 for a missing or unknown key |
| `GET /api/schedules/suggestions?duration=&unit=&windowStart=&windowEnd=` | The throughput profile and the suggested slots; the window defaults to 08:00–16:00, an invalid duration counts as 60 minutes |

```
curl http://localhost:8080/api/stats
curl http://localhost:8080/api/machines
```

## Maintenance schedules

At http://localhost:4200/scheduling a schedule is created from a description, a machine, a start date (`yyyy-MM-dd`), a duration in minutes or hours and an interval in hours, days, weeks, months or years. A new schedule starts at 00:00, its time is unconfirmed and it is not applied to monitoring. The month calendar shows every occurrence up to two years after each start, in one colour per machine, with a warning mark on unconfirmed ones; a crowded day shows three entries and offers the rest. "Export schedules (CSV)" downloads `schedules.csv`.

Beside the calendar are the three confirmed schedules that are due next and the first three unconfirmed ones, each of which can be opened for editing there. Selecting a calendar entry shows the schedule's details, where it can be edited or, after asking once more, deleted. Editing changes every value, including the time of day and "Apply to monitoring". A time becomes confirmed once its time of day is changed, and stays confirmed. The lists update by themselves, at the latest every minute.

The time-planning view at http://localhost:4200/scheduling/time-planning is a prototype. After picking a machine it draws the simulated hourly throughput of the current month (24 points per day), marks the best and second-best hour for a maintenance, each with date, hour, throughput and error rate, and lists all schedules read-only. The values come from a generator seeded by machine, year and month, so a machine's month never changes. "Apply" on an hour notes a draft below the chart; drafts live only in the open view and no schedule is created or changed.

Schedules with "Apply to monitoring" set the maintenance dates of their machines after every saved edit and every 30 minutes: last maintenance is the date of the latest occurrence up to now ("Never" before the first), maintenance due that of the next one, over all applied schedules of the machine. A machine without an applied schedule keeps its dates, also after its schedule is deleted or no longer applied.

The edit dialog also suggests times of day. It shows the daily throughput profile for a peak window (08:00–16:00 unless changed; it is not saved) and up to two slots for the duration in the form: the one with the least throughput, and an alternative at most 10 percentage points worse that lies closer to the window. "Pick" sets the time of day, and saving then confirms it.

## Simulation overview

At http://localhost:4200/simulation a form starts a new run with the parameters listed below, from their defaults; the speed is chosen from 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000 and 10000. A run with a blank name, no workpiece, a value out of range or a partial run without machines is refused with a message. After a start the form keeps its settings and suggests the next name; Reset restores the defaults.

While the form is edited it shows the estimated plant time and real time of the run, and a note when the real time is estimated above 10 minutes. The plant time is the number of workpieces times the cycle (44 s for a full run, else the largest cycle of the selected machines), plus 0.5 s per tool swap of the sorting line, plus the expected recovery time of failed transitions; the real time is the plant time divided by the speed. Colour surcharges and retries are not included. Nothing is shown while there is no workpiece, no machine in a partial run or an invalid number.

Below it all runs are listed with identifier, name, status, mode, start time, duration, number of machines and consumption. They can be filtered by status and sorted by start time, status or name, by default newest first, and update by themselves.

"Details" on a run shows its identifier, mode and status ("Running for …", "Completed in …", "Failed after …: reason" or "Stopped by user after …") and, for every slot, its processed workpieces, current state and action log, which is closed until you open it. The details follow the run by themselves. While it runs it can be stopped there; once it has ended it can be restarted, which opens the new run and keeps the old one.

## Simulation comparison

At http://localhost:4200/simulation/comparison choose two runs to see them side by side: status, mode, duration, total and average consumption, average throughput (the mean over the machines that have results), total downtime, processed workpieces, errors and number of machines. "Show machine results" on a side lists every machine of that run with its processed workpieces, errors, downtime, plant, real and whole-second duration, consumption and throughput. Running runs update by themselves, and your choice stays while you move between views.

## Simulation runs

A run lets a batch of workpieces pass through simulated copies of the machines and never touches the monitored line. It takes its plant time divided by `simulationSpeed`, and its results do not depend on that speed. Runs are kept until the backend stops.

```
curl -X POST http://localhost:8080/api/simulations -H "Content-Type: application/json" -d "{\"simulationName\": \"First run\", \"allMachines\": true, \"simulationSpeed\": 100, \"redPackagesCount\": 1, \"bluePackagesCount\": 1}"
curl http://localhost:8080/api/simulations/1
```

The quoting is for bash and similar shells, as above. This run finishes after about 1 s with a `totalConsumption` of 144 Wh.

A long run can be stopped, which takes less than a second, and repeated with the same seed:

```
curl -X POST http://localhost:8080/api/simulations -H "Content-Type: application/json" -d "{\"simulationName\": \"Long run\", \"allMachines\": true}"
curl -X POST http://localhost:8080/api/simulations/2/stop
curl -X POST http://localhost:8080/api/simulations/2/restart
curl -X POST http://localhost:8080/api/simulations/3/stop
```

| Field | Default | Meaning |
|---|---|---|
| `simulationName` | required | Not blank |
| `allMachines` | `false` | `true`: a full run, the six slots one after another; `false`: a partial run, the chosen slots side by side |
| `machineKeys` | `""` | For a partial run, comma-separated: `sortingLine`, `vacuumGripper-1`, `conveyorBelt`, `vacuumGripper-2`, `multiProcessing`, `highBay` |
| `simulationSpeed` | `1` | Whole number from 1 |
| `redPackagesCount`, `bluePackagesCount` | `1` | Whole numbers from 0; together at least 1 and at most 2147483647 |
| `packageOrder` | `COLOR_SORTED` | `COLOR_SORTED` (red first) or `RANDOM` |
| `errorChancePercent`, `nonRecoverableErrorChancePercent` | `0` | Whole percentages from 0 to 100 |
| `maxRetriesPerPackage` | `2` | Whole number from 0 |
| `errorRecoveryTimeSec` | `10` | Plant seconds, whole number from 0 |
| `randomSeed` | `0` | The same seed repeats a run; `0` draws one, which the run reports |
| `verboseLog` | `false` | Also log every workpiece started and every state entered |

### Configuration files

"Export configuration" in the details of a run downloads `<run name>.json` with exactly the fields above, with the seed the run used; characters that file names cannot hold are replaced by `_`. "Import configuration" in the simulation overview starts a new run from such a file at once, or says why it cannot. A file may give any speed from 1. A missing field means 2 retries, 1 red and 1 blue workpiece and `COLOR_SORTED`; every other missing field is 0, false or empty, so unlike a request a file without `errorRecoveryTimeSec` has no recovery time.

```
curl -o first-run.json http://localhost:8080/api/simulations/1/export
curl -X POST http://localhost:8080/api/simulations/import -H "Content-Type: application/json" --data-binary @first-run.json
```

### Action logs

Every slot keeps a log in its `actionLog`: errors, retries, fatal errors, tool swaps, colour surcharges, its end and, on one slot of a stopped run, `Stopped by user`. A log holds at most 400 lines; of a longer one the oldest are replaced by a single line `N lines skipped`.

### Progress over the WebSocket

`/ws` also sends `{"type": "simulation", "data": ...}`, a run without its logs, when a run starts, every 250 ms while it runs and when it ends, and `{"type": "simulationLog", "data": {"simulationId", "slotKey", "actionLog"}}`, the whole log window of a slot, every second while it has new lines and when the slot ends.

## Metrics and health score

The totals are invented figures. The backend counts the accepted messages of each machine, and at every 100th message of a machine it adds 100 times the factors of its type (see below) to the CO2 and energy totals. While the counts change, it logs them every 10 s.

The health score is the mean over the machines that have a last maintenance and a later due date: the share of the interval still left, at most 25 for a machine in ERROR. It is -1 while no machine has such dates. The dates come from the maintenance schedules (see below). The score is recomputed when a machine changes its state or its dates and after every transfer from the schedules, not at midnight.

Counts, totals and score start afresh with every start of the backend. After one pass of the recording, `curl http://localhost:8080/api/stats` shows 41000 g, 109.21 kWh and -1.

## Dashboard and machine flow

The dashboard at http://localhost:4200/dashboard shows the health score (a percentage in the bands good from 80, fair from 50 and poor below, or N/A), the CO2 and energy totals, the six machines in line order with the running ones highlighted, and the first three machines in the order they were configured.

The machine flow at http://localhost:4200/monitoring/flow draws the way of a workpiece through the line and colours each machine by its state.

Both update by themselves, and selecting a machine opens its details.

## Live monitoring

The monitoring overview at http://localhost:4200/monitoring shows the six machines in line order, as a grid of cards or a list of rows. Selecting a machine opens its details. Both update by themselves.

Changes are pushed over the WebSocket `/ws` as `{"type": ..., "data": ...}` messages: `machine` (one machine, as in `GET /api/machines`) and `stats` (as in `GET /api/stats`). A change of state is sent at once, other changes within 250 ms. Only pages served from the same origin may connect, which the UI server's proxy preserves. If the connection is lost, the UI tries again every 2 s and loads the current values after reconnecting.

```
curl -X POST http://localhost:8080/api/schedules -H "Content-Type: application/json" -d "{\"description\": \"Belt check\", \"machine\": \"conveyorBelt\", \"startDate\": \"2026-03-04\", \"duration\": 30, \"durationUnit\": \"minutes\", \"repeatEvery\": 1, \"repeatUnit\": \"weeks\"}"
curl "http://localhost:8080/api/schedules/occurrences?from=2026-03-01&to=2026-03-31"
curl http://localhost:8080/api/schedules/export
curl -X PUT http://localhost:8080/api/schedules/1 -H "Content-Type: application/json" -d "{\"description\": \"Belt check\", \"machine\": \"conveyorBelt\", \"startTime\": \"2026-03-04T23:30\", \"duration\": 60, \"durationUnit\": \"minutes\", \"repeatEvery\": 1, \"repeatUnit\": \"weeks\", \"applyToMonitoring\": false}"
curl -X DELETE http://localhost:8080/api/schedules/1
curl "http://localhost:8080/api/schedules/suggestions?duration=2&unit=hours"
curl "http://localhost:8080/api/schedules/timeline?machine=highBay"
```

An update takes `startTime` as `yyyy-MM-ddTHH:mm` instead of `startDate`, requires `applyToMonitoring` and accepts `timePicked` for a time chosen from a suggestion. The schedule keys are `sortingLine`, `vacuumGripper1`, `conveyorBelt`, `vacuumGripper2`, `multiProcessing` and `highBay`. Changes are announced over `/ws` as `{"type": "schedules", "data": null}`.

## Machine configuration

The backend registers the machines listed in `config/machines.json` when it starts, in the order of the file:

```json
{
  "baseTopic": "PLC/Island 1/",
  "types": [
    {"type": "ConveyorBelt", "co2PerEvent": 0.8, "electricityKwhPerEvent": 0.001,
     "instances": ["ConveyorBelt/ConveyorBelt01"]}
  ]
}
```

- `type` is one of `ConveyorBelt`, `HighBay`, `MultiProcessingwithOven`, `SortingLine` and `VacuumGripper`. A new type needs code.
- `co2PerEvent` (g) and `electricityKwhPerEvent` (kWh) are invented factors.
- Each instance is a topic suffix below `baseTopic`. Together they must have four topic segments, and the last one, the machine ID, must be unique and end in a number.

Instances and factors can be changed without rebuilding; restart the backend afterwards. The path is relative to the working directory and can be changed with the property `dtps.machines-file`, for example in `config/application.properties`. If the file is missing or invalid, the backend does not start and says why.

## Data and logging

Data is held in an in-memory H2 database and is lost when the backend stops. Log output is configured in `src/main/resources/simplelogger.properties`; Spring's `logging.*` properties have no effect.
