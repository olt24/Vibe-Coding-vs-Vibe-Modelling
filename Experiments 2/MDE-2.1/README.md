# DTPS: Digital Twin of a Production Site

DTPS mirrors a six-machine Fischertechnik production line, simulates the line and plans
recurring maintenance. It is a MontiGem application: Java 21 with Spring Boot, an in-memory
H2 database and an Angular UI generated from models.

- Specification: `material/SRS — Digital Twin of a Production Site.pdf`
- Build plan: `PLAN.md`

The current state is the registry of the six monitored machines, the broker with the replay
of the recorded line, the backend that follows the line (it applies the received signals to
the machines and keeps the CO2 and energy totals and the health score), the home dashboard,
the monitoring overview with the machine details, the machine flow, and the simulation model
of SRS chapter 4 (`backend/src/main/java/dtps/simulation`). No view starts a simulation yet:
the four views of simulation and scheduling show only their headings.

## Prerequisites

- JDK 21
- Gradle 8.14, installed (the project has no wrapper)
- Access to the MontiGem Maven repository configured in `gradle.properties`
- Docker with Docker Compose, to run the broker and the replay source (not needed to build)

Node.js does not need to be installed; the build downloads its own copy.

## Build and test

Run all commands from the project root.

```sh
gradle build -x testApp
```

This generates the code from the models, builds backend and UI and runs the Java tests.
`testApp`, the Angular unit tests, is excluded: the project has no Karma specs of its own.

To run only the Java tests:

```sh
gradle :backend:test :frontend:test :replay:test
```

#### Tests with and without the broker

Some tests of the replay source and of the backend need a real broker on `127.0.0.1:1883` and are
reported as skipped without one (the normal build does not need Docker):

- `LineMqttServiceBrokerTest`: the ingestion service against the broker (delivery, retained
  messages, reconnect).
- `IngestionEndToEndBrokerTest` (the end-to-end test of SRS MAI-2): messages are published to the
  broker, received by the service, parsed and applied to the six machines; the test asserts the
  attributes, the counts, the CO2 and energy totals and that an invalid, oversized, foreign or
  unregistered message changes nothing.
- the tests of the replay source (`:replay:test`).

**Without the broker** nothing is started: `gradle :backend:test --rerun` passes and reports the
broker tests as skipped.

**With the broker**, start it and force the tests to run again:

```sh
docker compose up -d broker
gradle :replay:test --rerun :backend:test --rerun
docker compose down
```

To see the difference, open `backend/build/reports/tests/test/index.html` (the class pages list
skipped tests in grey) or look at the `skipped="n"` attribute in
`backend/build/test-results/test/TEST-dtps.ingestion.IngestionEndToEndBrokerTest.xml`: it is
`skipped="1"` without the broker and `skipped="0"` with it.

The broker tests use topics of their own, a prefix that is new for every run
(`dtps-e2e-<random>`) with a matching topic filter, so a running replay or the running
application does not disturb them and does not receive their messages.

Some tests of the simulation model run in real time and check the time limits of the SRS,
such as 1,000 workpieces in under 3 s. They take about 15 s together; on a heavily loaded
machine a time limit can be missed.

## Broker and replay of the line

The physical line is replaced by a replay of the recording `material/simple_process.csv`.
One command starts an Eclipse Mosquitto broker (port 1883, anonymous access) and the replay
source:

```sh
docker compose up --build
```

The replay publishes the 31,911 recorded messages with their recorded topics, payloads, QoS,
retain flags, order and spacing (about 226 s per pass) and repeats them endlessly. Payload
timestamps stay as recorded. It waits for the broker and reconnects if the broker restarts.
Stop both with `Ctrl+C`, then `docker compose down`.

To watch the messages, in another terminal:

```sh
docker compose exec broker mosquitto_sub -t "PLC/#" -v
```

**Only the broker:**

```sh
docker compose up -d broker
```

**One pass** instead of the endless replay. It ends after about 226 s and logs the number of
messages published. Stop a looping replay first, or the two will mix:

```sh
docker compose stop replay
docker compose run --build --rm -e REPLAY_LOOP=false replay
```

**Clear retained messages.** The broker keeps the 118 retained messages of the recording and
hands them to every new subscriber. It stores nothing on disk, so restarting it clears them.
Stop the replay first, or it publishes them again:

```sh
docker compose stop replay
docker compose restart broker
```

The replay source reads these environment variables: `MQTT_URL` (default
`tcp://broker:1883`), `REPLAY_FILE` (default `/data/simple_process.csv`, where Compose
mounts the recording) and `REPLAY_LOOP` (default `true`).

The broker accepts anyone who can reach port 1883. Run it in a trusted network only.

## Start the application

Start backend and UI in two terminals:

```sh
gradle :backend:run
```

```sh
gradle :frontend:runApp
```

Then open <http://localhost:4200>. The application opens on the monitoring overview; there
is no login (it is meant for a trusted local network). The backend listens on port 8081.
No data survives a backend restart.

At start the backend prints a `NoSuchFieldError` for `JavaVersion NINE` from Spring Boot
DevTools. The bundled DevTools version does not match the Spring Boot version of the
MontiGem runtime; the backend starts and works regardless.

## Connection to the broker

The backend subscribes to the broker of the line and never publishes anything. It starts with
or without a broker. Start the broker first (`docker compose up --build`), or within the
retries below.

| Property (`application.properties`) | Environment variable | Default |
|---|---|---|
| `dtps.mqtt.url` (`tcp://host:port`) | `DTPS_MQTT_URL` | `tcp://127.0.0.1:1883` |
| `dtps.mqtt.client-id` | `DTPS_MQTT_CLIENT_ID` | `digitaltwin-monitoring` |
| `dtps.mqtt.topic-filter` | `DTPS_MQTT_TOPIC_FILTER` | `PLC/#` |
| `dtps.mqtt.reconnect-interval-ms` | `DTPS_MQTT_RECONNECT_INTERVAL_MS` | `5000` |
| `dtps.mqtt.reconnect-max-attempts` | `DTPS_MQTT_RECONNECT_MAX_ATTEMPTS` | `5` |

Override them with the environment variables, as for the machine configuration below
(program arguments do not work). In PowerShell:

```powershell
$env:DTPS_MQTT_URL = "tcp://192.168.0.10:1883"
gradle :backend:run
```

In a POSIX shell:

```sh
DTPS_MQTT_URL=tcp://192.168.0.10:1883 gradle :backend:run
```

An invalid value stops the start, and the log names the setting.

If the connection fails or is lost, the backend retries after the interval, up to the maximum
number of retries in a row; each successful connection starts the count anew, and the
backend subscribes again. After the last retry it logs an error and keeps running **without
the broker until it is restarted**.

Ignored foreign traffic (island events, unknown machines) is logged only at the debug level
`FINE`; invalid and oversized payloads are logged as warnings.

## Monitoring

Each accepted message changes its machine as SRS Table 3.1 describes. A change of state is
written at once; other values and the totals are written every 200 ms when they differ.
Counters and totals start at 0 with each backend start. The health score stays unknown (-1)
as long as no machine has maintenance dates.

The backend log shows each state change, and every 10 s in which messages arrived one status
line:

```text
INFO: ConveyorBelt #1: INITIALIZED_IDLE -> ERROR
INFO: Ingestion status: accepted SortingLine #1=374, VacuumGripper #1=11368, ConveyorBelt #1=117, VacuumGripper #2=6080, MultiProcessingwithOven #1=538, HighBay #1=13407; CO2 41000.00 g; energy 109.21 kWh; queue 0; longest delay 1 ms
```

"Accepted" counts the messages since the backend started, "queue" the messages waiting to be
processed, and "longest delay" the longest time since the previous line from a message's
arrival until it was processed, including the write of a state change.

To check one pass of the recording, restart the broker (so that it holds no retained
messages), start the backend, then run one pass:

```sh
docker compose up -d broker
docker compose restart broker
gradle :backend:run
```

```sh
docker compose run --build --rm -e REPLAY_LOOP=false replay
```

The last status line then shows the counts and totals of the example above (the delay varies).
`gradle :backend:run` and the replay run in two terminals.

## Dashboard

**Home** in the sidebar opens the dashboard:

- the health score of the line as a percentage with its band (**Good** from 80, **Fair** from
  50 to 79, **Poor** below 50), or **N/A** while it is unknown. It stays unknown as long as
  no machine has maintenance dates;
- the CO2 total in g and the energy total in kWh;
- the six machines in line order. A running one is marked **Active**; select a machine to
  open its details;
- a preview of the first three machines of the machine configuration, and a link to the
  monitoring overview.

It follows the line by itself.

## Monitoring overview

The application opens on the monitoring overview. It lists the machines in line order, as a
grid of cards or as a list of rows (buttons **Cards** and **Rows**), each with its name and
state. Select a machine to open its details: temperature, RPM, maintenance dates and the
values of its type in readable form. Close the dialog with **Close** or by clicking beside it.
Open views, including an open dialog, follow the line by themselves.

Each state has its own colour, and its name is always shown. The state badges follow the
browser's light or dark colour scheme; the rest of the application is light only.

## Machine flow

**Machine flow** in the sidebar draws the way of a workpiece: SortingLine #1, VacuumGripper #1,
ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1, back to VacuumGripper #2 and on
to HighBay #1. VacuumGripper #2 handles each workpiece twice and is drawn once. Each machine
is filled with the colour of its state, with the state's name on it; select it to open its
details. The view shows the six machines by their machine ID: further configured machines do
not appear in it, and the place of a missing one stays empty. In a narrow window the drawing
scrolls sideways. The arrows need no internet connection.

## Simulation overview

**Simulation → Overview** in the sidebar opens the simulation overview. At the top is the form
for a new run with every parameter of SRS Table 3.3 and its default: the name `Simulation n`
(n = number of runs + 1; it counts on while you have not typed in it), speed 1 (only the
presets 1 to 10000 can be chosen), partial mode with no machine selected (choose machines by
their slot keys, or tick **Full run**), error chance 0 %, non-recoverable share 0 %, retries 2,
recovery time 10 s, 1 red and 1 blue workpiece, order COLOR_SORTED, seed 0 (0 draws a new
one) and verbose log off. **Start** checks the form first. A blank name, no workpiece, an
error chance above 100 %, a partial run without a machine, or a number field that does not
hold a whole number in its range is refused with a message that names the problem, and no run
is created. Otherwise the `startSimulation` command is sent and the run appears in the list.

Below, the list shows every run with its ID, status (Running, Finished, Failed), name,
duration in s, number of machines, total consumption in Wh and mode (Full or Partial). It
follows the runs by itself while they work. Filter by status, and sort by start time, status
or name, ascending or descending; the default is newest first.

Below the fields of the form, **Estimated plant time** and **Estimated real time** show what the
configuration will take, in seconds (`89 s`, `4.2 s`), and change as you edit. Plant time =
workpieces N × the cycle (44 s for a full run, the largest selected cycle for a partial run) +
0.5 s × the swaps if the sorting line takes part (RANDOM: ⌊N ÷ 2⌋ + 1; COLOR_SORTED with both
colours: 2; otherwise 1) + N × the transitions × the error chance × the recovery time (36
transitions for a full run, otherwise those of the slot with the largest cycle, the sorting
line's on a tie). The colour surcharges are not included. Real time = plant time ÷ speed; a real
time above 10 min is flagged. With no machine, no workpiece or an entry that is not valid, no
times are shown, only a note. Examples: a full run with 1 red and 1 blue workpiece at speed 1
shows 89 s and 89 s; multiProcessing alone with 10 red and 10 blue, RANDOM, error chance 10 %,
recovery 10 s and speed 100 shows 420 s and 4.2 s.

Select a run in the list to open its details. They show the run's ID and mode and a status
summary: **Running for d s**, **Completed in d s**, **Failed after d s: reason**, or **Stopped
by user after d s**. Below, each slot of the run is listed in line order with its slot key,
the workpieces it has processed out of the run's total (`processed / total`) and its current
state. **Show log** opens that slot's action log, which is collapsed until then; a log shows
at most 400 lines, the first being `n lines skipped` once older lines were dropped. **Stop** is
offered while the run works, **Restart** once it has ended (a restart adds a new run with the
same name, parameters and seed and keeps this one). The details follow the run by themselves
and stay available after it has ended; close them with **Close**.

**Export configuration** in a run's details downloads the run's configuration as
`<name>.json` (each of `\ / : * ? " < > |` in the name becomes `_`), holding exactly the 13
keys of SRS Table 3.3: `simulationName`, `simulationSpeed`, `allMachines`, `machineKeys`,
`errorChancePercent`, `nonRecoverableErrorChancePercent`, `maxRetriesPerPackage`,
`errorRecoveryTimeSec`, `redPackagesCount`, `bluePackagesCount`, `packageOrder`, `randomSeed`
(the seed the run actually used) and `verboseLog`. **Import configuration** on the overview lets
you pick such a file and starts a new run from it at once. A missing key takes its default (2
retries, 1 red and 1 blue workpiece, COLOR_SORTED; everything else 0, false or empty, so a
missing name or speed refuses the file), keys that are not among the 13 are ignored, and any
whole speed from 1 up is accepted. A file that is not a JSON object, has an empty name, a speed
below 1 or values that fail the checks of the form (a chance above 100 %, no workpiece, a
partial run without a machine, a wrong type, ...) starts nothing and shows a message that names
the problem.

## Simulation comparison

**Simulation → Comparison** in the sidebar compares two runs side by side. Choose a run for the
left and for the right side (each offered as `ID - name`, the newest first; the same run may be
chosen twice). The rows line up: status, mode, duration, total consumption, average consumption
per machine, average throughput, total downtime, processed workpieces, errors and the number of
simulated machines. The average throughput is the mean of the throughput of the machines that
have a result (unrounded, shown with one decimal); downtime, processed workpieces and errors
are summed over those machines, and downtime is shown in seconds (`30 s`, `1.5 s`). **Show left
machines** and **Show right machines** open a table of every machine's results (processed,
errors, downtime, plant duration, real duration in ms and s, consumption, throughput), one side
at a time. The values follow a running run, a new run appears in the choices by itself, and a
choice is kept.

## Scheduling overview

**Scheduling → Overview** in the sidebar creates maintenance schedules and shows them in a month
calendar. The form takes a description, a machine (the six machines of the line), a start date, a
duration in minutes or hours and an interval in hours, days, weeks, months or years; every field is
required and the numbers are positive whole numbers. A blank description, no machine, a date that
does not exist (31 February), or a duration or interval that is not a positive whole number is
refused with a message that names the problem, and nothing is created; the backend checks the same
again. A new schedule starts at 00:00 of its date, is unconfirmed and is not applied to monitoring,
and the form clears.

The calendar starts on the current month, weeks start on Monday, and **Previous**, **Next** and
**Today** move the month. Every occurrence of every schedule (the start plus 1, 2, 3 ... times the
interval, up to two years after the start, inclusive) is shown on its day with its time, its
description and its machine, in the colour of its machine, and with a warning mark while the schedule
is unconfirmed. Months and years keep the day of the month and use the last day of a shorter month
(31 January + 1 month = 28 February). The calendar follows schedules created while it is open.

Beside the calendar two lists show up to three schedules each: **Next maintenance** lists the
confirmed schedules by their next occurrence (the first one at or after now, taken from the whole
series, also beyond the two years of the calendar), each with description, machine, duration and
that date and time; **Time not confirmed** lists the unconfirmed ones in the order of their
creation with a warning mark and an **Edit** action. Selecting an occurrence in the calendar (or a
confirmed entry) opens its details: description, machine, start, duration, interval, whether it is
applied to monitoring and, while its time is not confirmed, a hint to fix it, with **Edit**,
**Delete** and **Close**. Editing offers every field of the create form plus the time of day
and **Apply to monitoring**, with the same checks and a real time of day (`HH:mm`); a refused save
changes nothing and names the problem. A save confirms the schedule if it already was confirmed or
the time of day differs from the stored one (a changed date alone, or the same time entered again,
does not; a save that says a time was picked confirms too, which only the later slot suggestions
use). A confirmed schedule never becomes unconfirmed again. The calendar, both lists and an open
dialog follow saves, confirmations and deletions of any client; the details of a deleted schedule
close.
**Export schedules (CSV)** downloads `schedules.csv`: the header
`machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified`
and one line per schedule in creation order, every field in double quotes (quotes inside doubled),
the machine as its schedule key, the start as local `yyyy-MM-ddTHH:mm`, units in lower case.
While a schedule is edited, the form also shows a **peak window** (two times of day, 08:00 to 16:00
when the form opens, stored nowhere), the daily throughput profile with the window as a line chart
of 96 points (every 15 minutes), and up to two suggested slots for the duration in the form (its
unit counts; at most 1,440 minutes, 60 if the duration is invalid), each with its time range and its
throughput depletion in whole percent, for example `23:30-00:30 (3 %)` and `00:30-01:30 (12 %)` for
60 minutes. They change with the duration, its unit and the window. The profile is 100 % inside the
window (which may wrap past midnight; start = end covers the whole day) and falls to 0 % halfway
between its edges; slots may wrap past midnight; the best slot has the least depletion, then the
smallest distance to the window, then the earlier start; the alternative is the slot closest to the
window among those at most 10 percentage points above the best, shown only if it differs. Picking a
slot sets only the time of day of the start; the save then confirms the schedule. Typing another
time afterwards withdraws the pick.

**Apply to monitoring** (the checkbox of the editor) makes a schedule count for the maintenance
dates of its machine. The backend transfers the dates whenever a schedule is saved, when a schedule
is created with the flag set (the create form never sets it) and every 30 minutes of real time (the
first run 30 minutes after the start). For each machine with at least one applied schedule,
`lastMaintenance` becomes the date of the latest occurrence of those schedules at or before now
(`Never` if there is none) and `maintenanceDue` the date of the earliest occurrence after now
(`Unknown` if there is none). The whole series counts, not only the two years of the calendar, with
the same date rules as the calendar. Machines without an applied schedule keep their values, also
one whose schedule was unapplied or deleted; deleting runs no transfer, the next one just no longer
counts the schedule. The health score is recomputed after each transfer, so the monitoring views and
the dashboard show the dates and the score without reloading. Example: a schedule for ConveyorBelt #1
from 10 days ago every 30 days shows last maintenance 10 days ago, due in 20 days and a health score
of 67 % (25 % while the machine is in ERROR).

## Time planning

The **Time planning** view is a prototype. Pick a machine (the first one is chosen at first): the view
draws a simulated hourly throughput timeline of the current month (one point per hour from 00:00 on the
first day, 720 in a 30-day month), names the **best** and **second-best** maintenance hour with date,
one-hour range, throughput and error rate, and lists all schedules read only. Throughput is the base of
the hour of day (60, 140, 180 or 100) plus a machine offset (0 to 29) plus 3 times the calendar month
plus noise of -50 to 50; the error rate is the base (2, 1 or 1.5 %) plus 0.1 % times (offset mod 5)
plus noise of -0.5 to 0.5 %; the score is throughput × (1 + error rate); the lowest score is best.
Offset and noise come from a Park-Miller generator seeded by machine, year and month, so the same
machine and month always show the same values. **Apply best hour** and **Apply second-best hour** only
record a draft line on this page: no schedule is created or changed, nothing is stored and no command
is sent; reloading the page forgets the draft.

## Simulation runs (backend)

The backend can start, stop and restart simulation runs and keeps them as data. The form,
the list and the details of the simulation overview start, show, stop and restart them (above).
A run is started by the
`startSimulation` command with the parameters of SRS Table 3.3 (chances in percent, recovery
time in seconds, order as the text `COLOR_SORTED` or `RANDOM`, seed 0 for a random one), and
runs at once; several runs may work at the same time. Its slots, results, state, duration and
action logs follow the run by themselves: values within 200 ms, duration and logs every
second. `stopSimulation` ends a running run as FAILED with "Stopped by user";
`restartSimulation` repeats an ended run with the same seed as a new run. Runs are never
deleted and never change the monitored machines or the statistics. Nothing survives a restart
of DTPS.

## Machine configuration

At start the backend registers the machines listed in
`backend/src/main/resources/machines.json`: the base topic of the line and, per machine
type, its instances (topic suffixes below the base topic) and its invented factors. The file
order is the registration order. Its start log names the registered machines.

To adapt DTPS to other instances or factors without changing code, copy that file, edit the
copy and start the backend with the environment variable `DTPS_MACHINES_CONFIG` naming it.
Use an absolute path (a relative one is resolved from `backend/`). In PowerShell:

```powershell
$env:DTPS_MACHINES_CONFIG = "C:/dtps/machines.json"
gradle :backend:run
```

In a POSIX shell:

```sh
DTPS_MACHINES_CONFIG=/home/me/dtps/machines.json gradle :backend:run
```

The value is a file system path, or starts with `file:` or `classpath:`. It sets the
property `dtps.machines.config`. Do **not** pass it as a program argument with
`--args="--dtps...."`: the bundled Spring Shell reads arguments as shell commands and shuts
the backend down.

Rules for the file:

- `baseTopic` ends with `/`. Base topic and suffix together have four segments, and the last
  one, the machine ID, ends in a number and occurs only once.
- `co2PerEvent` (g) and `electricityKwhPerEvent` (kWh) are numbers of 0 or more.
- Supported types are `ConveyorBelt`, `HighBay`, `MultiProcessingwithOven`, `SortingLine`
  and `VacuumGripper`. Another type is skipped with a warning; supporting it needs code.

With a file that breaks the other rules, is missing a value or holds an unknown key, the
backend does not start, and the error message names the problem. Gradle can still report
`BUILD SUCCESSFUL` in that case, so check the log.

## Working on the models

| Changed | Then |
|---|---|
| `frontend/src/main/gui/**/*.gui`, or a new `.scss` file | `gradle :frontend:sync_gui2java2ts` |
| only plain classes in `frontend/src/main/java` (such as `gui/logic`) | `gradle :frontend:gui2java2ts --rerun :frontend:sync_gui2java2ts`; without `--rerun` the UI can keep the old code |
| `models/Dtps.umlp` | restart the backend |

Never edit files under a `build/` directory. Hand-written code extends the generated `...TOP`
classes.

**Commit your GUI sources often.** `frontend/build/app/hwc` is a link to
`frontend/src/main/gui`, and MontiGem builds have deleted `.gui` and `.scss` files, apparently
through it (the typical sign is `0x00034 Component ... could not be resolved`). Never delete
anything under `frontend/build/app` by hand. As a safeguard, `frontend/build.gradle` copies
the sources aside around the task `setupFrontend` and restores what disappeared; if the build
prints `WARNING: the build removed the source file`, the safeguard has restored it (this has
happened with `gradle :frontend:runApp`).

If `gradle clean` cannot delete a `build` directory on Windows, stop the Gradle daemons with
`gradle --stop` and run it again.
