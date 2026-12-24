# Digital Twin of a Production Site (DTPS)

Web application that mirrors a Fischertechnik production line, simulates it and plans maintenance. The repository holds a Spring Boot backend and an Angular UI (`frontend/`).

## Prerequisites

- JDK 21
- Gradle 8.14 (no wrapper in the repo; run `gradle`, not `./gradlew`)
- Docker with Compose (only for the MQTT broker and the replay source)
- Internet access on the first build: Gradle downloads Node 20.19.0, npm packages and Chromium. No Node or Chrome install is needed.

## Commands

All commands run from the project root and work the same on Linux, macOS and Windows.

| Purpose | Command |
|---|---|
| Build and run all tests | `gradle build` |
| Start the backend on http://localhost:8080 | `gradle bootRun` |
| Start the UI on http://localhost:4200 (proxies `/api` and `/ws` to 8080) | `gradle :frontend:serve` |
| CI build (without Playwright) | `gradle build -x testApp` |
| Karma/Jasmine unit tests only | `gradle :frontend:testUnit` |
| Playwright browser tests only | `gradle :frontend:testApp` |
| Start broker and endless replay of the recorded line data | `docker compose up --build` |
| Start the broker only | `docker compose up -d broker` |
| Publish exactly one pass of the recorded data | `docker compose run --rm --build -e REPLAY_PASSES=1 replay` |
| Clear retained messages | `docker compose restart broker` |
| Watch the messages | `docker compose exec broker mosquitto_sub -t "PLC/#" -v` |
| List the registered machines | `curl http://localhost:8080/api/machines` |
| Check the backend | `curl http://localhost:8080/api/stats` |

`GET /api/stats` returns `{"healthScore":-1,"totalCo2Emissions":0.0,"totalEnergyConsumption":0.0}` on a fresh start. Data is kept in memory (H2) and is lost on restart. There is no login.

`gradle build` runs JUnit, Karma and Playwright. Playwright starts its own backend on port 8090 (MQTT disabled) and its own UI on port 4300, so it does not clash with a running `bootRun` or `serve`. The UI opens on `/monitoring`; the navigation bar reaches all seven views. `.gitlab-ci.yml` runs `gradle build -x testApp`.

## Broker and replay source

`docker compose up --build` starts a Mosquitto 2.0.20 broker (host port 1883, anonymous, no persistence) and the replay source (`replay/`), which publishes the 31,911 recorded messages of `material/simple_process.csv` with their original topics, payloads, QoS, retain flags and timing (one pass takes about 226 s) and repeats endlessly. Only the replay source publishes; the backend never does.

Replay settings (environment variables of the `replay` service): `BROKER_URL` (default `tcp://broker:1883`), `REPLAY_FILE` (`/data/simple_process.csv`), `REPLAY_PASSES` (`0` = endless, `N` = N passes then exit). The replay retries its first connection every second until the broker answers.

## Machines

The backend registers six machines at start from `config/machines.json` (path in the property `dtps.machines-file`, relative to the working directory; run the backend from the project root). The file lists, per machine type, the instance topic suffixes below `PLC/Island 1/` and the invented factors `co2PerEvent` (g) and `electricityKwhPerEvent` (kWh). Change instances or factors there and restart; no code change is needed. A missing or invalid file stops startup with a message naming the file and the problem. `GET /api/machines` lists the machines in line order (SortingLine, VacuumGripper #1, ConveyorBelt, VacuumGripper #2, MultiProcessing, HighBay) with `machineId`, `lineIndex` and `registrationIndex`.

## MQTT ingestion

The backend subscribes to the broker and updates the machines from the messages (SRS Table 3.1). It only listens and never publishes. Settings (defaults in `application.properties`; a `config/application.properties` overrides them without code changes):

| Property | Default |
|---|---|
| `dtps.mqtt.enabled` | `true` |
| `dtps.mqtt.broker-url` | `tcp://127.0.0.1:1883` |
| `dtps.mqtt.client-id` | `digitaltwin-monitoring` |
| `dtps.mqtt.topic-filter` | `PLC/#` |
| `dtps.mqtt.reconnect-interval-ms` | `5000` |
| `dtps.mqtt.max-reconnect-attempts` | `5` |

The backend starts without a broker. After a failed or lost connection it retries up to the configured number of times, then logs that it gives up and keeps running; after a reconnect it subscribes again. Try it: `docker compose up -d broker`, `gradle bootRun`, then `docker compose run --rm --build -e REPLAY_PASSES=1 replay` (about 226 s) and `curl http://localhost:8080/api/machines`. Unit tests run with MQTT switched off.

## Statistics and health score

Every accepted message is counted per machine. At every 100th message of a machine the invented CO2 (g) and energy (kWh) of 100 events, using the factors of the machine's type in `config/machines.json`, are added to `totalCo2Emissions` and `totalEnergyConsumption`. The counts are logged at INFO level every 10 s while they change. The health score (`healthScore`, -1 when unknown) is the rounded mean of the machine scores of machines whose `lastMaintenance` and `maintenanceDue` are dates with due after last; a machine's score is `round(100 x (1 - d / D))` between 0 and 100, at most 25 while the machine is in ERROR. It is recomputed on every machine state change and when maintenance dates are applied. All three values are served by `GET /api/stats`. One replay pass of the recorded data gives 41000.0 g, 109.21 kWh and an unknown health score.

## Live monitoring

The UI shows the machines live without reloading. The backend pushes changes over a WebSocket at `/ws` as text messages `{"type": ..., "data": ...}`: `machine` (the machine as `GET /api/machines` lists it) and `stats` (health score and totals). A state change is sent at once; other changes of a machine are collected and sent at most 250 ms later, one message per machine with its latest values. The UI loads `GET /api/machines` and `GET /api/stats` when it starts and again after every (re)connect; after a lost connection it reconnects every 2 s.

The monitoring overview at http://localhost:4200/monitoring shows the six machines in line order as a grid of cards or a list of rows; selecting one opens the details dialog (display name, state, temperature, RPM, maintenance dates and all attributes of its type), which keeps updating while it is open. To see it move: `docker compose up --build` (broker and replay), `gradle bootRun`, `gradle :frontend:serve`.

## Dashboard and machine flow

The dashboard at http://localhost:4200/dashboard shows the health score as a percentage (or N/A when unknown) in a colour band (80 and above, 50 to 79, below 50), the CO2 total in g and the energy total in kWh with two decimals, a strip of the six machines in line order (running machines are marked), and a preview of the first three machines in registration order with a link to the monitoring overview. The machine flow at http://localhost:4200/monitoring/flow draws the six machines as a connected diagram (gripper #2 has two inputs and two outputs) with each machine coloured by its state and a legend of the seven states. Selecting a machine on either view opens its details. Both views update live.

## Simulation runs (REST)

`POST /api/simulations` starts a simulation run and answers 201 with the run in state RUNNING; `GET /api/simulations` lists all runs (without their slots); `GET /api/simulations/{id}` returns one run with its slots and results. The request uses the names of the SRS run parameters; missing keys take the defaults (speed 1, 2 retries, 1 red and 1 blue workpiece, COLOR_SORTED, 0/false/empty for the rest). Invalid requests get HTTP 400 with `{"message": ...}` and create no run.

```
curl -X POST http://localhost:8080/api/simulations -H "Content-Type: application/json" -d '{
  "simulationName": "AC-5", "simulationSpeed": 100, "allMachines": true,
  "redPackagesCount": 1, "bluePackagesCount": 1, "packageOrder": "COLOR_SORTED"}'
curl http://localhost:8080/api/simulations/1
```

A full run works its slots one after another (a permanent failure ends it at once), a partial run (`"allMachines": false, "machineKeys": "sortingLine,highBay"`) works them in parallel. Plant time is paced to real time divided by the speed. The example above finishes after about 1 second with a total of 144 Wh. A run never changes the monitored machines.

### Stopping, restarting and action logs

- `POST /api/simulations/{id}/stop` stops a RUNNING run: every running slot ends within a second at any speed (also while it waits for a recovery time), the run becomes FAILED with the reason "Stopped by user", and a full run's later slots never start. A run that has ended answers 409.
- `POST /api/simulations/{id}/restart` starts a new run with the same name, parameters, machines and seed as an ended run (201); the old run stays. A RUNNING run answers 409.
- Each slot keeps a timestamped action log (`actionLog` in `GET /api/simulations/{id}`): tool swaps, colour surcharges, errors, retries, fatal errors, the slot's end and, on one slot, the stop; with `verboseLog` also each workpiece started and each state entered. At most 400 lines are kept: if there were more, the first line is `N lines skipped` followed by the newest 399.
- Over the WebSocket `/ws` the backend pushes `simulation` messages (the run without logs: at start, every 250 ms, at each slot end and at the end) and `simulationLog` messages (a slot's whole log window every second while it has new lines, and once at its end).

### Simulation overview (`/simulation`)

- The new-run form has every parameter of Table 3.3 with its default (name "Simulation n" where n is the number of runs plus 1, speed 1, partial with no machine selected, 0 %, 0 %, 2 retries, 10 s recovery, 1 red, 1 blue, `COLOR_SORTED`, seed 0, verbose off). The speed is chosen from the thirteen presets only.
- Before anything is sent the form refuses a blank name, no workpiece, an error chance above 100 %, a partial run without machines and other values outside Table 3.3, and shows a message naming the problem. A partial run sends `machineKeys` in line order, a full run an empty string. After a start the form is reset.
- The list shows every run (id, status, name, duration in s, machines, consumption in Wh, mode), filters by status and sorts by start time (default, newest first), status or name, ascending or descending. It updates live from the `simulation` push messages and is loaded again after a reconnect.

### Run details

- Click a run's name in the list to open its details: simulation id, a summary ("Running for d", "Completed in d", "Failed after d: reason" or "Stopped by user after d"), the mode and each slot with slot key, processed and total workpieces, state and action log.
- Logs are collapsed by default; an expanded log shows the slot's window of at most 400 lines. The details follow the run live and are loaded again after a reconnect.
- **Stop** is offered while the run is running, **Restart** once it has ended; restart opens the new run and keeps the old one.

### Run configuration files

- **Export** in a run's details downloads `<run name>.json` (`GET /api/simulations/{id}/export`) with exactly the keys of Table 3.3: chances in percent, recovery time in s, `machineKeys` as started and the seed the run used.
- **Import configuration** on the simulation overview starts a new run from such a file at once (`POST /api/simulations/import`). Missing keys default to 2 retries, 1 red and 1 blue workpiece and `COLOR_SORTED`, all others to 0, false or empty, so a file without a speed or a name is rejected. Any speed of at least 1 is accepted and unknown keys are ignored. A rejected file starts nothing and the reason is shown.

### Comparison (`/simulation/comparison`)

- Choose two runs to see them side by side: status, mode, duration, total and average consumption, average throughput (mean over the machines with a result), total downtime, processed workpieces, errors and number of machines.
- Each side can be expanded to every machine's results. Running runs update live.

## Scheduling (`/scheduling`)

- Create a maintenance schedule from a description, machine, start date, duration (minutes or hours) and interval (hours, days, weeks, months or years). A new schedule starts at 00:00, is unconfirmed and is not applied to monitoring.
- The month calendar shows every occurrence from the start up to two years later, coloured per machine, with a warning mark while the schedule is unconfirmed.
- **Export CSV** downloads `schedules.csv`.
- API: `GET`/`POST /api/schedules`, `GET /api/schedules/occurrences?from=&to=`, `GET /api/schedules/export`; the WebSocket sends `schedules` after a change.
- Beside the calendar: up to 3 confirmed schedules by next occurrence and up to 3 unconfirmed ones. Select a calendar entry for its details, **Edit** or **Delete** (which removes the whole schedule, after a second press).
- Editing changes every field, the start date and time and "apply to monitoring". Saving confirms a schedule if its time of day changed (or it was already confirmed).
- API: `PUT` and `DELETE /api/schedules/{id}`; every returned schedule has `nextOccurrence`.
- While editing, set a peak window (default 08:00–16:00, not stored) to see the daily throughput profile and up to two suggested slots for the duration, with their depletion. Picking a slot sets the time of day and confirms the schedule on save (`GET /api/schedules/suggestions?duration=&unit=&windowStart=&windowEnd=`).
- Schedules with "apply to monitoring" set the machine's last and next maintenance date after every save and every 30 minutes; the health score follows. A machine without an applied schedule keeps its dates.

The new-run form also shows the estimated plant time and real time of the configured run, and flags a real time above 10 minutes. Colour surcharges are not part of the estimate.

### Time planning (`/scheduling/time-planning`)

A prototype with **generated** values: pick a machine to see this month's hourly throughput, the two hours where maintenance would cost least, and all schedules. "Apply as draft" only marks an hour in the open view; nothing is saved (`GET /api/schedules/timeline?machine=<scheduleKey>`).

## Tests

| Command | What it runs |
| --- | --- |
| `gradle build` | Backend tests, UI unit tests (Karma) and browser tests (Playwright) |
| `gradle test` | Backend tests only |
| `gradle :frontend:testUnit` / `gradle :frontend:testApp` | UI unit tests / browser tests |
| `gradle brokerTest` | The backend against a real MQTT broker (AC-1 to AC-3) |

`brokerTest` is not part of `build`. Start the broker first with `docker compose up -d broker` and keep the replay stopped. Another broker can be given in `DTPS_TEST_BROKER_URL`.
