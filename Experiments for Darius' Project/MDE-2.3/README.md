# DTPS – Digital Twin of a Production Site

DTPS mirrors a six-machine Fischertechnik production line, simulates it and plans recurring
maintenance. It only reads from the line.

- Specification: `material/SRS — Digital Twin of a Production Site.pdf`
- Build plan: `PLAN.md`

The current state is build step 21, the last of the plan: the MQTT broker with the replay of the recorded line data, a
backend whose monitored machines follow the line (states, type attributes, CO2 and energy totals,
health score), and a UI with seven views, of which the dashboard, the monitoring overview and the
machine flow show the line. The backend can also simulate the line: the simulation overview
configures and starts runs, lists them and shows each run's slots and action logs, where a run can be
stopped and restarted; run configurations can be exported to a file and imported again, and two runs
can be compared. The scheduling overview creates maintenance schedules, shows them in a month calendar,
lists the next and the unconfirmed ones, edits and deletes them, suggests maintenance slots, and
exports them. Schedules applied to monitoring give the machines their maintenance dates and with them
the health score. The time-planning view, a prototype, suggests maintenance hours from a simulated
throughput.

## Architecture

![app architecture](./arch.png)

| Part | Content |
|---|---|
| Broker | Eclipse Mosquitto in Docker Compose, port 1883, anonymous (`broker/mosquitto.conf`) |
| Replay source | Plain Java program in `replay/`, publishes `material/simple_process.csv` |
| Model | `models/Dtps.umlp` (CD4A): domain model and services |
| Backend | MontiGem on Spring Boot, Java 21, H2 in memory (no data survives a restart) |
| UI | MontiGem frontend: Angular single-page application generated from `frontend/src/main/gui` |

There is no login. DTPS is meant for a trusted local network.

## Prerequisites

- JDK 21
- Gradle 8.14, installed (the project has no wrapper)
- Access to the MontiCore/UMLP artifact repository configured in `gradle.properties`
- Docker with Docker Compose (broker and replay source; not needed to build)

## Build and test

```sh
gradle build -x testApp          # generate, compile and test everything
gradle :backend:test             # backend tests only
gradle :frontend:test            # domain, command and GUI tests
gradle :replay:test              # replay source tests
```

`-x testApp` leaves out the Angular tests; the project has none of its own. A test report is written to
`<module>/build/reports/tests/test/index.html`.

### Without a broker

No Docker is needed. Tests that need a real broker are reported as skipped:

```sh
docker compose down              # only if the broker is still running
gradle build -x testApp
gradle :backend:test --rerun     # --rerun, because Gradle does not notice that the broker is gone
gradle :replay:test --rerun
```

### With the broker

Start only the broker; the tests publish their own messages below base topics of their own, so a running
replay does not disturb them:

```sh
docker compose up -d broker
gradle :backend:test --rerun     # --rerun, because Gradle does not notice that a broker appeared
gradle :replay:test --rerun
gradle build -x testApp
docker compose down
```

The broker tests are `dtps.ingest.BrokerMonitoringTest` (from published messages to monitored
attributes and totals), `dtps.ingest.BrokerIngestionTest` (filtering and reconnecting) and
`dtps.replay.BrokerTest` (the replay source). They expect the broker at `127.0.0.1:1883`.

### What the tests cover

| Subject | Where |
|---|---|
| Topic and payload parsing | `backend`: `dtps.ingest` |
| Machine configuration and registry | `backend`: `dtps.machines`; `frontend`: `MachineRegistrationTest` |
| Message processing and monitoring | `backend`: `dtps.ingest`, `dtps.monitoring`; `frontend`: `Monitoring*Test` |
| Simulation model: process tables, results, errors, seeds | `backend`: `dtps.simulation` |
| Commands, domain data and views | `frontend`: `dtps` and `gui` |

To get a short build output with per-task logs under `build/task-logs/`, run
`python .agents/skills/quiet-gradle/scripts/quiet-gradle.py build -x testApp`.

After changing `.gui` files run `gradle :frontend:sync_gui2java2ts`. After changing
`models/Dtps.umlp` restart the backend. Never edit files below a `build/` directory.

## Start

### Broker and replay source

```sh
docker compose up --build        # broker and replay source, the recording repeats endlessly
```

| Task | Command |
|---|---|
| Only the broker | `docker compose up -d broker` |
| Replay exactly one pass (about 226 s, then reports the number published) | `docker compose run --rm -e REPLAY_LOOP=false replay` |
| Watch the messages | `docker compose exec broker mosquitto_sub -t "PLC/#" -v` |
| Clear all retained messages | `docker compose restart broker` |
| Stop everything | `docker compose down` |

Stop a looping replay (`docker compose stop replay`) before running a single pass, otherwise both
publish at the same time.

The replay source is configured by `MQTT_URL` (default `tcp://broker:1883`), `REPLAY_FILE` and
`REPLAY_LOOP` (default `true`). Payloads, including their timestamps, are published exactly as
recorded.

### Machine configuration

`backend/src/main/resources/machines.json` lists the base topic and, per machine type, the invented
factors and the instances as topic suffixes. Machines are registered in the order of the file at
backend start. Known types are `SortingLine`, `VacuumGripper`, `ConveyorBelt`,
`MultiProcessingwithOven` and `HighBay`; every instance has to end in a number. To use another file
without rebuilding, set the property `dtps.machines.config`, for example through the environment
variable `DTPS_MACHINES_CONFIG`, with an absolute path:

```sh
DTPS_MACHINES_CONFIG=file:/absolute/path/machines.json gradle :backend:run
```

```powershell
$env:DTPS_MACHINES_CONFIG = "file:C:/absolute/path/machines.json"; gradle :backend:run
```

Do not pass settings as program arguments (`--args`): the backend's Spring Shell reads them as shell
commands and exits.

An unreadable or invalid file stops the start with a message naming the problem.

### Broker connection

The backend only subscribes; it never publishes. Its settings in
`backend/src/main/resources/application.properties` can be overridden like any Spring property, for
example through environment variables such as `DTPS_MQTT_URL`:

| Property | Default |
|---|---|
| `dtps.mqtt.url` | `tcp://127.0.0.1:1883` |
| `dtps.mqtt.client-id` | `digitaltwin-monitoring` |
| `dtps.mqtt.topic-filter` | `PLC/#` |
| `dtps.mqtt.reconnect-interval-ms` | `5000` |
| `dtps.mqtt.reconnect-max-attempts` | `5` |

The backend starts without a broker. After the last attempt it logs an error and stays up without a
connection; restart it once the broker runs. Two backends need different client IDs.

### Monitoring

The backend applies every accepted message to its machine, logs each state change and counts the
messages: at every 100th message of a machine the CO2 and energy totals grow. Counters and totals
start at 0 with the backend. While messages arrive, it logs a status line every 10 s:

```
Status: accepted SortingLine #1=374, VacuumGripper #1=11368, ...; CO2 41000.00 g; energy 109.21 kWh; queue 0; longest delay 12 ms
```

To reproduce these figures, start from an empty broker and a fresh backend: restart the broker
(`docker compose restart broker`), start the backend, then replay exactly one pass.

### Simulation runs

The model of the line is plain Java in `backend/src/main/java/dtps/simulation`; `dtps/runs` connects
it to the domain model. A run executes in the backend, and its state, slots, results and action logs
are written to the domain objects at least every 200 ms (logs once a second). Runs are never deleted
and do not touch the monitored machines. Because MontiGem also compiles command classes into the
browser application, the commands reach the backend code only through `dtps.RunActions`.

In the UI, the simulation overview holds the form for a new run (checked in the browser before the
command is sent) with an estimate of the run's plant and real time, flagged above 10 minutes of real
time, and the list of all runs with a status filter and sorting by start time, status or
name. "Details" opens a run: its status summary, its slots with their processed workpieces and state,
the action log of each slot (collapsed at first, at most 400 lines) and stop or restart. "Export" in
the details downloads the run's configuration as `<name>.json`; "Import" on the overview starts a run
from such a file. A run takes at most 100,000 red and 100,000 blue workpieces (PLAN.md I-29).

The simulation comparison shows two chosen runs side by side: status, mode, duration, consumption,
average throughput, downtime, processed workpieces, errors and machine count, each side expandable
to the results of its machines.

### Maintenance schedules

On the scheduling overview a schedule is created from a description, a machine, a start date, a
duration and an interval. The calendar shows every occurrence up to two years after the start,
coloured by machine; a warning sign marks schedules whose time is not confirmed. "Export" downloads
`schedules.csv`.

Beside the calendar are the next three confirmed schedules and the three oldest unconfirmed ones.
Selecting an occurrence shows the schedule's details, from which it can be edited or deleted. Saving a
schedule with a new time of day confirms it.

While editing, a peak window (08:00 to 16:00 at first, not stored) gives a chart of the daily
throughput profile and up to two slots for the entered duration with their throughput depletion.
Picking a slot sets the start time, and the next save confirms the schedule.

For each machine with a schedule applied to monitoring, the backend sets last maintenance to the date
of the latest occurrence up to now ("Never" without one) and maintenance due to the date of the next
one ("Unknown" without one), then recomputes the health score. It does so after every save of a
schedule and every 30 minutes. Deleting a schedule has no immediate effect, and a machine left without
applied schedules keeps its dates until the backend restarts.

### Time planning

This view is a prototype: its throughput is made up and not measured. For a chosen machine it shows
a point for every hour of the current month and names the best and second-best hour for maintenance;
the same machine and month always give the same values. "Apply" notes an hour as a draft on this view
only: nothing is stored or sent, and no schedule changes. All schedules are listed below, read-only.

### Backend and UI

Run each command in its own terminal:

```sh
gradle :backend:run              # backend on port 8081
gradle :frontend:runApp          # UI on http://localhost:4200
```

Open <http://localhost:4200>; it shows the monitoring overview. The home dashboard (first menu entry)
shows:

- the health score in percent, green from 80, amber from 50 to 79 and red below 50, or "N/A" as
  long as no machine contributes to it,
- the CO2 total in g and the energy total in kWh,
- a strip of the six machines in line order with their state, where running machines are marked
  "active",
- a preview of the first three registered machines and a link to the monitoring overview.

The monitoring overview shows the six machines in line order as cards or, after "Show as list", as
rows. The machine flow draws the line as a connected flow, SortingLine #1 over VacuumGripper #1,
ConveyorBelt #1 and VacuumGripper #2 to the multi-processing station and back through that gripper
to HighBay #1, with each machine filled in the colour of its state. On all three views, selecting a
machine opens its details. Views follow the backend without reload.

If port 4200 is still occupied by an earlier run, `killfe.ps1` (Windows) or `killfe.sh` frees it.

`frontend/build/hwc` and `frontend/build/app/hwc` are links (junctions on Windows) to
`frontend/src/main/gui`. Never delete anything below a `build/` directory by hand. The generator's
task `setupFrontend` used to delete hand-written files through `build/app/hwc`;
`frontend/build.gradle` therefore removes that link before the task and restores it afterwards. Keep
that wiring, and commit your work often.
