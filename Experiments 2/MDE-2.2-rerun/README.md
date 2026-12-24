# DTPS – Digital Twin of a Production Site

DTPS mirrors a six-machine Fischertechnik production line, simulates it and plans
recurring maintenance. Specification: `material/SRS — Digital Twin of a Production Site.pdf`.
Build plan: `PLAN.md`.

## Prerequisites

- JDK 21
- Gradle 8.14 (installed; the project has no wrapper)
- Docker with Docker Compose (broker and replay source)

## Layout

| Path | Content |
|---|---|
| `models/Dtps.umlp` | Domain model (CD4A); MontiGem generates entities, persistence and synchronisation from it |
| `backend/` | MontiGem backend (Java, Spring Boot, H2 in memory); hand-written code in `backend/src/main/java` |
| `frontend/src/main/gui` | GUI-DSL models of pages and components |
| `frontend/config` | Application frame, `index.html` and the global stylesheet |
| `broker/`, `docker-compose.yml` | Eclipse Mosquitto on port 1883, anonymous access, nothing persisted |
| `replay/` | Replay source: publishes the recording `material/simple_process.csv` (M-1) to the broker |

Files under any `build/` directory are generated and must not be edited. `frontend/build/hwc` and
`frontend/build/app/hwc` are links onto `frontend/src/main/gui`: editing or deleting through them
changes the sources, so never delete anything below `frontend/build/` by hand with a tool that
follows links. `gradle clean` is safe.

## Build

```sh
gradle build -x testApp
```

After changing `.gui` files, regenerate with `gradle :frontend:sync_gui2java2ts`; a running UI picks
up stylesheet changes by itself, but not changed `.gui` files.
After changing `models/Dtps.umlp`, restart the backend.

## Test

All tests are JVM tests of the modules `backend`, `frontend` (GUI and domain tests against MontiGem's
mock) and `replay`. There are no browser or Karma tests.

### Without a broker

No Docker is needed:

```sh
gradle :backend:test --rerun :frontend:test --rerun :replay:test --rerun
```

The tests that need an MQTT broker are reported as skipped. `gradle build -x testApp` runs the same
tests as part of the build.

### With the broker

Start only the broker, then run the same command:

```sh
docker compose up -d broker
gradle :backend:test --rerun :frontend:test --rerun :replay:test --rerun
docker compose stop broker
```

Nothing may be skipped now. The broker tests expect the broker at `127.0.0.1:1883`:

| Test | Checks |
|---|---|
| `EndToEndBrokerTest` (backend) | starts the backend, publishes to the broker and checks monitored attributes, totals and ignored messages |
| `LineMqttServiceBrokerTest` (backend) | subscription, accepted signals in order, reconnect |
| `HiveMqSinkBrokerTest` (replay) | what the replay source publishes: topic, payload, order, retain flag |

The backend tests publish below `dtps-test/<random id>/` only, the replay test below
`test/replay <random id>/`. `EndToEndBrokerTest` gives its backend a test
configuration with its own client ID, the topic filter `dtps-test/<random id>/#` and a copy of
`machines.json` with that base topic, so a running replay or backend does not disturb it.

The report of a module is `<module>/build/reports/tests/test/index.html`. Without `--rerun` Gradle
may keep the result of an earlier run, with other tests skipped.

## Start

Run each command in its own terminal:

```sh
docker compose up --build
gradle :backend:run
gradle :frontend:runApp
```

The UI is at <http://localhost:4200> and opens on the monitoring overview. There is no
login: DTPS is meant for a trusted local network. The database is in memory, so all data
is lost when the backend stops.

## Machine configuration

[`backend/src/main/resources/machines.json`](backend/src/main/resources/machines.json) lists the
base topic and, per machine type, its factors (`co2PerEvent` in g, `electricityKwhPerEvent` in
kWh) and instances (topic suffixes ending in the machine ID). Machines are registered in the
file's order when the backend starts. Known types are `ConveyorBelt`, `HighBay`,
`MultiProcessingwithOven`, `SortingLine` and `VacuumGripper`; others are logged and skipped.

To use a file outside the application, set the property `dtps.machines.config`, for example
through the environment variable `DTPS_MACHINES_CONFIG`:

```sh
# Linux, macOS, Git Bash
DTPS_MACHINES_CONFIG=file:/absolute/path/machines.json gradle :backend:run
```

```powershell
# Windows PowerShell
$env:DTPS_MACHINES_CONFIG = 'C:\path\machines.json'; gradle :backend:run
```

The backend logs every registered machine with its topic and factors.

## Broker connection

The backend only reads from the broker. The connection is configured in
[`application.properties`](backend/src/main/resources/application.properties):

| Property | Default |
|---|---|
| `dtps.mqtt.url` | `tcp://127.0.0.1:1883` |
| `dtps.mqtt.client-id` | `digitaltwin-monitoring` |
| `dtps.mqtt.topic-filter` | `PLC/#` |
| `dtps.mqtt.reconnect-interval-ms` | `5000` |
| `dtps.mqtt.reconnect-max-attempts` | `5` |

Each can be overridden the usual Spring ways, for example by an environment variable:

```sh
DTPS_MQTT_URL=tcp://otherhost:1883 gradle :backend:run
```

```powershell
$env:DTPS_MQTT_URL = 'tcp://otherhost:1883'; gradle :backend:run
```

The backend starts without a broker. After a failed or lost connection it retries; once all
attempts have failed it logs an error and stays without a broker connection until restarted.

## Home dashboard

**Home dashboard** shows the health score (a percentage in one of three bands, or N/A while no
machine has maintenance dates), the CO2 and energy totals, the six machines in line order with
running ones marked **Active**, and the first three registered machines with a link to the
monitoring overview. Selecting a machine of the line opens its details.

## Monitoring overview

The application opens on the monitoring overview. It lists the machines in line order as cards;
**List** switches to rows and **Cards** back. Each entry shows the machine's name and state and
opens its details: state, temperature, RPM, maintenance dates and the values of its type.
Open views and dialogs update by themselves. Every state has its own colour, in light and in
dark mode following the system setting.

## Machine flow

**Monitoring: Machine flow** draws the line: SortingLine #1, VacuumGripper #1, ConveyorBelt #1,
VacuumGripper #2, down to MultiProcessingwithOven #1 and back up, then HighBay #1. Each machine is
coloured by its state and opens its details when selected. A line machine that the configuration
does not list reads **not configured**. In a narrow window the drawing scrolls sideways.

## Simulation runs

Runs are controlled by the commands of `SimulationService`: `startSimulation` with the parameters
of SRS Table 3.3 (the package order as its name; a seed of 0 draws one), `stopSimulation` for a
running run and `restartSimulation` for an ended one, which creates a new run with the same
parameters and seed. A request that does not allow a run is refused and logged by the backend.
Runs, their slots, results and action logs are kept until the backend stops.

**Simulation: Overview** has the form for a new run with the parameters of Table 3.3 and their
defaults; a configuration that cannot run is refused with a message naming the problem. Below it
all runs are listed with ID, status, name, duration, machines, consumption and mode, filtered by
status and sorted by start time, status or name, newest first by default. The list updates by
itself.

**Details** on a row opens the run: its status summary, mode, totals and each slot with state,
processed workpieces, results and action log (collapsed until **Show log**). A running run offers
**Stop**, an ended one **Restart**, which creates a new run with the same name, parameters and
seed.

**Export configuration** in a run's details downloads `<name>.json` with the parameters of SRS
Table 3.3 and the seed the run used. **Import configuration** on the overview picks such a file and
starts a run from it at once; missing keys take their defaults, and a file that cannot start a run
is refused with a message.

The new-run form estimates the plant time and real time of the configured run and flags a real time
above 10 minutes.

## Comparing runs

**Simulation > Comparison** shows two runs side by side: status, mode, duration, total and average
consumption, average throughput over the machines that have started, total downtime, processed
workpieces, errors and the number of machines. **Show machines** lists the results of each machine.
Running runs update on the view.

## Maintenance schedules

**Scheduling > Overview** creates a schedule from a description, a machine, a start date, a duration
and an interval. A new schedule starts at 00:00 and is unconfirmed. The month calendar shows every
occurrence up to two years after the start, coloured by machine, with a warning mark while the
schedule is unconfirmed. **Export schedules** downloads `schedules.csv`.

A calendar entry opens its schedule, to look at, edit or delete it. Saving confirms a schedule when
its time of day changes; it stays confirmed from then on. Beside the calendar stand the next three
confirmed schedules and up to three without a fixed time.

While editing, the throughput profile of a day around a peak window (08:00 to 16:00 unless changed)
suggests up to two slots for the maintenance, with the throughput each would cost. Using one sets the
start time; saving then confirms the schedule.

Schedules marked **Apply to monitoring** set their machine's last maintenance and maintenance due,
from which the health score follows. The dates are brought up to date whenever a schedule is saved
and every 30 minutes.

**Scheduling > Time planning** is a prototype: it shows a simulated hourly throughput of a machine
for the current month, the two best hours for its maintenance and all schedules. Applying an hour
notes a draft on the view; no schedule is created or changed.

## Monitoring log

The backend applies every accepted message to its machine (SRS Table 3.1) and logs

- each state change, for example `ConveyorBelt #1 state STOPPED -> RUNNING`,
- every 10 s in which messages arrived, a line starting `Monitoring status:` with each
  machine's accepted message count, the CO2 and energy totals, the number of messages still
  waiting and the longest delay between arrival and processing since the previous line.

Counts and totals start at 0 with every backend start.

## Broker and replay source

`docker compose up --build` starts the broker and the replay source, which publishes M-1
with the recorded spacing (one pass takes about 226 s) and repeats it endlessly.

| Task | Command |
|---|---|
| Start only the broker | `docker compose up -d broker` |
| Publish exactly one pass, then stop | `docker compose stop replay` (if it is looping), then `docker compose run --rm --build -e REPLAY_LOOP=false replay` |
| Watch the messages | `docker compose exec broker mosquitto_sub -t "PLC/#" -v` |
| Clear retained messages | `docker compose stop replay`, then `docker compose restart broker` |
| Stop everything | `docker compose down` |

The broker keeps nothing on disk, so restarting it clears all retained messages. Stop a
looping replay source first, otherwise it publishes retained messages again.

The replay source reads the environment variables `MQTT_URL` (default `tcp://broker:1883`),
`REPLAY_FILE` and `REPLAY_LOOP` (default `true`).
