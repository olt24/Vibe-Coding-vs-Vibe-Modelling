# FT-DT: Fischertechnik Production Line Digital Twin

FT-DT is a web application that mirrors the six-station Fischertechnik line "Island 1" from its MQTT data,
simulates the line, analyses stored runs and suggests simulation parameters. It only reads from the line.

The requirements are in `material/SRS — Fischertechnik Production Line Digital Twin.pdf`, the build plan in
[PLAN.md](PLAN.md). The application is being built step by step. So far it has the UI shell with its five views,
the six live twins, the MQTT subscription that updates them, a database that keeps them across restarts,
a monitoring view that shows them, or during a run the simulated line, in a line schematic, machine cards and
machine details,
`GET /api/status`, simulation runs that are started, watched and stopped in the browser or through the API and
stored in the database, tracking of the packages of the active run, a list of the stored runs with a comparison of
the three newest, each run's results with charts and an analysis per machine, parameter suggestions from the stored runs in each run's view and through
the API, an offer of a run's results when it ends, and a replay of the recorded line with a one-command start of the whole system.

FT-DT has no login and no user accounts. Run it only in a trusted local network.

## A first run

With the system started (`gradle composeUp`) or the application alone (`gradle bootRun`):

1. Open `http://localhost:8080` and choose **Simulation** at the top.
2. Press **Start run**. The form is filled with the default parameters, with which a run takes 75 minutes.
3. Whenever you like, press **Stop run**. The results up to then are kept.
4. At the bottom of the window, **Run 1 has ended.** appears: choose **Open results**.

## Requirements

- JDK 21
- Gradle 8.x, installed and on the `PATH`. The repository has no Gradle wrapper: run `gradle`, not `./gradlew`.
- Network access for the first build, which downloads Node 20.18.0, the npm packages and the headless
  browsers. No separate Node installation is needed.
- Docker with Compose, only to start the whole system. The build needs no Docker.

On Linux, the headless browsers need some system libraries. `.gitlab-ci.yml` lists those that a bare Ubuntu
22.04 image needs for the UI unit tests.

## Commands

Run them in the repository root.

| Purpose | Command | Notes |
|---|---|---|
| Build and all tests | `gradle build` | Builds frontend and backend; runs JUnit, Karma and `testApp`. |
| CI build | `gradle build -x testApp` | |
| JUnit only | `gradle test` | Needs no MQTT broker and no Docker. |
| Browser tests only | `gradle testApp` | Starts the application itself. |
| Load test | `gradle :replay:loadTest` | Needs a running **test** broker; see [Performance](#performance). |
| Start the application | `gradle bootRun` | UI and API at `http://localhost:8080`. Starts even if no broker is reachable. Stop it with Ctrl+C. |
| Start the whole system | `gradle composeUp` | Needs JDK 21, Gradle 8 and Docker with Compose. |
| Stop the whole system | `docker compose down` | Keeps the data. Add `-v` to delete it (the system's volumes). |

## The whole system

```sh
gradle composeUp
```

This one command, on Linux, macOS or Windows, builds the images `ftdt-backend` and `ftdt-replay` for the
host's CPU and starts three containers: the MQTT broker (Mosquitto, port 1883), the backend with the UI
(`http://localhost:8080`) and the replay. The first run downloads the base images. Stop everything with
`docker compose down`. `docker compose logs -f` shows what the containers report.

**Trusted local network only.** Nothing asks for a login. Ports 8080 and 1883 are reachable from other
machines on the network, and anyone who reaches port 1883 can publish messages to the bundled broker.

### Mode 1: with the replay (default)

The replay publishes the recording `material/simple_process.csv` to the bundled broker with the recorded
topics, payloads, order and spacing (QoS 1, not retained), again and again. One pass takes about 226 seconds.
`mqtt.received` in `GET http://localhost:8080/api/status` rises while it runs.

### Mode 2: without the replay, for example with the line's broker

In `.env`, leave the value empty:

```sh
COMPOSE_PROFILES=
```

To read from the line's broker instead of the bundled one, also set its address, in `.env` or in your shell,
and its credentials if it needs them. Keep real credentials out of files you commit.

| Variable | Meaning |
|---|---|
| `COMPOSE_PROFILES` | `replay` (as shipped) starts the replay; empty starts without it |
| `FTDT_MQTT_URL` | the backend's broker; default `tcp://mosquitto:1883`, the bundled one |
| `FTDT_MQTT_USERNAME`, `FTDT_MQTT_PASSWORD` | credentials for that broker; default none |

For a broker running on the Docker host itself, use `host.docker.internal` instead of `localhost` (Docker
Desktop). A variable set in your shell overrides `.env`; that includes `COMPOSE_PROFILES`.

The replay can only publish to the bundled broker: its address is fixed in `compose.yaml`. Switch the replay
off when FT-DT reads from the line, as its messages would then reach nobody.

Run `docker compose down` **before** you change `COMPOSE_PROFILES`. With the value already empty,
`docker compose down` leaves a replay container from an earlier start running. This command removes it too,
whatever the setting says: `docker compose --profile replay down`.

### One pass of the recording

With the backend running without the replay (mode 2, bundled broker), this publishes the recording once. The
command ends by itself after about four minutes:

```sh
docker compose run --rm -e REPLAY_REPETITIONS=1 replay
```

Started on a fresh backend, `mqtt.received` is then 31911. `docker compose down -v` followed by
`gradle composeUp` gives a fresh backend.

### The replay on its own

It is a plain Java program in `replay/`, with these environment variables:

| Variable | Default |
|---|---|
| `REPLAY_BROKER_URL` | `tcp://localhost:1883` |
| `REPLAY_FILE` | `material/simple_process.csv` |
| `REPLAY_REPETITIONS` | `1000000` |

It waits for the broker, never has more than 1,000 unacknowledged messages, and exits with code 0 after its
last pass. If it loses the broker, it sends unacknowledged messages again after reconnecting and then carries
on with the recorded spacing instead of catching up in a burst.

To check that the application is running:

```sh
curl http://localhost:8080/api/status
```

It answers with `status` `UP` and the state of message ingestion:

```json
{"status":"UP","mqtt":{"connected":false,"received":0,"applied":0,"ignored":0}}
```

`connected` tells whether the broker connection is up. The three numbers count the messages since the start;
an ignored message is one that concerns no live twin or is invalid. In Windows PowerShell, use `curl.exe`.

## MQTT broker

The backend subscribes to `PLC/#` (MQTT 3.1.1, QoS 1). It only reads: it never publishes and sets no
last-will message. It starts without a broker, keeps trying, and reconnects by itself after a lost connection.

Settings are in `src/main/resources/application.properties`. Environment variables override them:

| Setting | Environment variable | Default |
|---|---|---|
| `ftdt.mqtt.url` | `FTDT_MQTT_URL` | `tcp://localhost:1883` |
| `ftdt.mqtt.username` | `FTDT_MQTT_USERNAME` | empty: connect without credentials |
| `ftdt.mqtt.password` | `FTDT_MQTT_PASSWORD` | empty |
| `ftdt.mqtt.enabled` | `FTDT_MQTT_ENABLED` | `true` |

Put credentials in these settings, not into the address or the source code. An address that is not of a form like
`tcp://host:1883` stops the start with an error. Host names with an underscore are among them; use the IP address
or a name without one.

### Trying the connection

This needs Docker. Start a throw-away Mosquitto broker without authentication, then start the application:

```sh
docker run --rm -d --name ftdt-mq -p 1883:1883 eclipse-mosquitto:2.0.18 mosquitto -c /mosquitto-no-auth.conf
gradle bootRun
```

In a second terminal, send one line message. The command works in PowerShell and in POSIX shells:

```sh
echo '{"value": true}' | docker exec -i ftdt-mq mosquitto_pub -q 1 -t "PLC/Island 1/SortingLine/SortingLine01/measurements/internal/isExecuting" -l
```

`GET /api/twins` now shows `SortingLine01` as `RUNNING`. `docker stop ftdt-mq` stops and removes the broker;
`mqtt.connected` turns `false`. After the same `docker run` command it turns `true` again within a few
seconds, without restarting the backend.

## Monitoring view

The start page, `http://localhost:8080`, shows a schematic of the line and, below it, one card for each machine
with its state, a summary of its attributes and a chart of its recent activity: whether it was `RUNNING`,
sampled once a second over the last 60 seconds. While no run is active, both show the **live twins**. Both update
by themselves. If the connection to the backend is lost, the view says so, dims the last values and reconnects by
itself.

The schematic shows the package path as six transfers, `E1` to `E6`: from `SortingLine01` over
`VacuumGripper02`, `ConveyorBelt01` and `VacuumGripper01` to `MultiProcessing01`, back to `VacuumGripper01`
(`E5`) and on to `HighBay01`. Each machine is grey while `IDLE`, green while `RUNNING` and red while
`OVERHEATED`, with the state also written in it. With live twins it draws no packages, because the live data does
not say where they are.

A click on a machine card, or Enter or Space on its name, opens the **machine details**: the state and every
attribute of the machine under the name the requirements give it, including `false`, `0` and `none`. The
details keep updating while they are open and say so when their values may be outdated.

### During a run

While a [simulation run](#simulation-runs) is active, the schematic and the cards show the **simulated twins**
instead, and a purple banner above them says so and names the run. When the run ends, they show the live twins
again, which have gone on updating all along.

- Each card shows the machine's simulated state, its state name from SRS Table 4.2 and the package it holds, and
  charts the simulated machine's activity: the same one sample per real second, starting anew with each run.
- The schematic draws every package in the line at the machine holding it, as a dot in its colour with its
  number. A legend beside it, or below it in a narrow window, names each package, its colour and its machine. A
  completed package disappears from both. At high speed multipliers a package can pass a machine too quickly to be
  seen there.
- The machine details show the simulated state, state name, held package, **overload** (the heat level as a
  percentage of `HEAT_THRESHOLD` = 20) and **overheating counter**. Below them are all attributes of the machine,
  and its state, as **live values**: the simulation has none of these attributes.

The backend collects activity whether or not a browser is open, and keeps ingesting messages in any case, also
during a run. It does not store activity: after a restart of the backend the charts start empty.

### The push channel `/ws`

The browser receives the data over a WebSocket at `/ws`. It sends from the server to the client only, as JSON
messages `{"type": ..., "data": ...}`, and needs no login. Only pages that FT-DT itself serves may connect
(same origin). On connect, `run` is the first message, so that a client knows whether a run is active before it
gets anything to show.

| `type` | `data` | Sent |
|---|---|---|
| `liveTwins` | list of twins, each as in `GET /api/twins` | all six on connect, then the changed ones, at most every 200 ms |
| `activity` | list of `{machineName, running, simulated}`; `running` holds up to 60 booleans of the live twin, oldest first. `simulated` is `{"runId": 1, "running": [...]}`, the same for the active run's simulated machine, or `null` | on connect, then every second |
| `run` | the run status, as in `GET /api/simulation`, plus `machines` (`null` without a run) | on connect, every 200 ms while a run is active, and once when it ends |
| `tracking` | the package tracking of the active run, or `null` without one | on connect, and every 500 ms while a run is active; not when a run ends |
| `runEnded` | `{"runId": 1}` | once a run's results are stored, after the `run` message that no longer shows it; not to clients that connect later, and not if storing failed |

`machines` lists the six simulated machines, each as
`{"machineName": "VacuumGripper02", "state": "RUNNING", "stateName": "P2toP3", "heldPackage": {"id": 0, "colour": "RED"}, "heatLevel": 1, "overloadPercent": 5.0, "overheatingCounter": 0}`;
`heldPackage` is `null` for a machine without one.

The data of `tracking` is
`{"runId": 1, "packages": [{"id": 130, "colour": "RED", "machine": "VacuumGripper01", "progressPercent": 42.857142857142854}], "packagesPerColour": {"RED": 40, "BLUE": 47, "WHITE": 44}, "averageLeadTimeSeconds": 205.3, "realThroughput": 13.1}`:
the latest 100 packages at most, newest first, and figures over all packages. `machine` is `"completed"` for a
completed package, and `averageLeadTimeSeconds` is `null` before the first completion.

A client that does not take its data cannot slow the others or ingestion down; after a send has been stuck for
5 seconds the backend disconnects it.

## Database

FT-DT keeps its data in an embedded H2 database; there is no separate database server. The schema is created or
updated at every start, without removing anything.

| Setting | Environment variable | Default |
|---|---|---|
| `ftdt.db.url` | `FTDT_DB_URL` | `jdbc:h2:file:./data/ftdt;DB_CLOSE_ON_EXIT=FALSE` |
| `ftdt.db.username` | `FTDT_DB_USERNAME` | `sa` |
| `ftdt.db.password` | `FTDT_DB_PASSWORD` | empty |

With `gradle bootRun` the database is in the folder `data/`. In the whole system it is in a Docker volume,
mounted at `/data`. Only one running backend can open a database file at a time. If you change the address, keep
`DB_CLOSE_ON_EXIT=FALSE`: without it H2 may close before FT-DT has stored the last changes on shutdown.

**What is stored.** After a live twin's state or an attribute value changes, a snapshot of it is stored within
about a second, at most once a second for each machine. Only machine data is stored, nothing about people,
clients or the network. Snapshots are never deleted, so the database keeps growing while the line is active, by
up to six snapshots a second.

**After a restart** every twin has the state, attribute values and `timestamp` of its latest snapshot. A message
that changes no value only renews the `timestamp` and stores nothing, so the restored `timestamp` can be older
than the one shown just before the restart. A normal stop stores pending changes first; a crash or forced kill
can lose those of the last second.

To start again with empty data, delete the folder `data/` (`bootRun`) or run `docker compose down -v`.

## Live twins

```sh
curl http://localhost:8080/api/twins
```

It returns the six machines in process order, each as `{machineName, state, timestamp, attributes}`. The
attributes and their names are those of SRS Table 3.1. `timestamp` is the arrival time of the latest message
that concerned the machine, or `null`; an attribute with no value yet, such as `colorPresent`, is also `null`.

The tests feed the recording `material/simple_process.csv` to the message processor, so the file must be part
of the checkout.

## Simulation engine

The model of the line (SRS chapter 4) is in `src/main/java/com/SE/Vibe/Coding_Base/simulation/engine/`. It is
plain Java: it takes the simulated duration T, the package interval g, a speed multiplier m for each machine and a
random generator, and simulated time moves only when the caller asks. The random generator only chooses package
colours, so the same inputs give the same run, however time is advanced. It computes all run results of SRS Table
4.3 and meets the acceptance criteria AC-2 to AC-6.

**Heat:** a machine heats up by 1 with each package it receives from another and cools by 1 every 180 simulated
seconds. Above 20 it overheats: 30 s at 0 W, then 5 s restarting at 60 W, both divided by its speed multiplier,
before it goes on with the package. The engine gives each machine's heat level, overload and overheating count,
and reports every overheating to the caller. `SortingLine01` never overheats, as it gets its packages by creation.

## Simulation runs

FT-DT runs the engine in real time, one run at a time. A run's simulated time advances at s times real time until
it reaches the duration T or is stopped. A run never reads or changes the live twins, and messages from the line
keep being processed.

### Simulation view

`http://localhost:8080/simulation` has a form for the parameters of a run, prefilled with the defaults: a duration
of 2 h 30 min, s = 2, a package every g = 1.0 minutes and a machine speed multiplier m = 1.0 for each of the six
machines: at m = 2.0 a machine works twice as fast.
It shows the duration T in minutes and how long the run will really take, T ÷ s, here 150 min and 1:15:00. A value
that is not allowed is pointed out at once, and **Start run** stays disabled until it is corrected. The values you
enter stay while you move between views; a reload brings the defaults back. **Restore defaults** sets all eleven
values back at once, also during a run, which it leaves as it is.

While a run is active the view shows its simulated time, the percentage done, expected, generated and completed
packages and overheating events. **Stop run** ends it. **Start run** stays usable during a run and then shows why it is
refused. On every view, the top bar shows that a run is active and links to this view. All open tabs follow runs
started or stopped anywhere, also through the API. If the connection to the backend is lost, what is shown about
the run stays and is marked as possibly outdated.

The view does not show the results of a run; see [Stored runs](#stored-runs) and the offer below.

### When a run ends

When a run ends, at T or by **Stop run**, wherever it was started or stopped, every open tab shows a notice at the
bottom of the window, on whatever view it is: **Run 5 has ended.** with **Open results** and a button to dismiss it.
It stays until you do one of the two; the view never changes by itself. Each ended run has its own notice, the
latest first. With many of them, they scroll in a box of their own, and the end of the view can still be scrolled
into sight above them.

There is no notice for a run whose results could not be stored. A tab that had lost its connection to the backend
when a run ended gets none either, as the message is not sent again; the run is in the
[list of runs](#stored-runs). Reloading a tab clears its notices.

### Package tracking view

While a run is active, `http://localhost:8080/tracking` lists the latest 100 packages created (`MAX_PACKETS`),
newest first, each with its number (counted from 0), colour, the machine holding it and its progress along the
package path. Without a run it says that tracking is available during one.

The path has seven places: `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`,
`MultiProcessing01`, `VacuumGripper01` again and `HighBay01`. Progress is the place, counted from 0, out of 7: the
two visits to `VacuumGripper01` show 42.9 % and 71.4 %. A completed package stays listed as "completed", 100 %.

Above the list are figures over **all** packages of the run, also those no longer listed: how many of each colour,
the **average lead time** from creation to completion in simulated seconds ("—" until a package is completed), and
the **real throughput**, the packages created divided by the **whole** duration T in hours. Early in a run it is
therefore far below the rate at which packages appear; at the end of the run it is the run's real throughput. The
list and the figures are renewed twice a second.

### Run API

| Request | Answer |
|---|---|
| `POST /api/simulation/start` with the parameters as `application/json` | `201 {"runId": 1}`. `400` names a parameter that is not allowed, `409` means a run is active, `415` a wrong content type |
| `POST /api/simulation/stop` | `200 {"runId": 1}` once the run is stored; `409` if none is active |
| `GET /api/simulation` | `running`, `runId`, `parameters`, `elapsedSimulatedSeconds`, `totalSimulatedSeconds`, `percentage`, `expectedPackages`, `generatedPackages`, `completedPackages`, `overheatingEvents`; all but `running` are `null` without a run |

Errors are `{"message": "..."}`. If a run cannot be stored, the answer is `500`.

To try it, save the parameters as `run.json`. These are 10 simulated minutes at s = 20, 30 s of real time, with
a package every 3 minutes:

```json
{"simulationDays":0,"simulationHours":0,"simulationMinutes":10,"speedMultiplier":20,"packageGenerationInterval":3.0,
 "machinePowerMultipliers":{"SortingLine01":1.0,"VacuumGripper02":1.0,"ConveyorBelt01":1.0,"VacuumGripper01":1.0,
 "MultiProcessing01":1.0,"HighBay01":1.0}}
```

```sh
curl -H "Content-Type: application/json" --data-binary "@run.json" http://localhost:8080/api/simulation/start
curl http://localhost:8080/api/simulation
curl -X POST http://localhost:8080/api/simulation/stop
```

In Windows PowerShell, use `curl.exe`.

The allowed values are those of SRS Table 3.2: a duration of 1 minute to 365 days, given by
`simulationDays`, `simulationHours` and `simulationMinutes` together; `speedMultiplier` a whole number from
1 to 500; `packageGenerationInterval` from 1.0 to 5.0 and every multiplier from 0.5 to 2.0, each with at most one
decimal. All fields and all six machines are required.

**Other web sites** cannot start or stop runs: a request that changes something is refused with `403` when its
`Origin` is not FT-DT's own address. Tools like `curl` send no `Origin`. A reverse proxy in front of FT-DT would
have to keep the host and port the browser uses.

**What is stored.** A run is stored with its parameters when it starts, and with its results, each machine's
results and every package when it ends. Both are on disk before the answer is sent. FT-DT never deletes runs. On an
orderly stop of the backend an active run is ended and stored; `docker compose down` waits up to
2 minutes for this. A year with 525,600 packages, the largest run possible, was computed and stored in about 7 s
on the development PC and took 27 to 83 MB in the database file. If the backend is killed instead, the run keeps
its parameters but has no end and no results. The same happens, with an error in the log, if the results cannot
be stored.

## Stored runs

- `http://localhost:8080/runs` lists **all stored runs**, newest first, 50 to a page (`/runs?page=2`, and so on),
  with name, start time, real duration, s, g and the number of machines with m other than 1.0. Selecting a run
  opens it. Times are shown in the browser's time zone.
- `http://localhost:8080/runs/compare` compares the **three most recent runs** side by side: start, real
  duration, packages per hour (the generated packages divided by the whole duration T), total energy in Wh,
  expected and generated packages, and their difference in %, (generated − expected) ÷ expected × 100.
- `http://localhost:8080/runs/1` shows one run's name, **parameters** and **results**, or "Run not found". See
  [Results of a run](#results-of-a-run).

A run that is going on is marked **Active**. A run that has no results and will get none, because FT-DT was killed
during it or could not store them, is marked **Interrupted**. Both show "—" for what they lack. The three views
reload by themselves when a run starts or ends, wherever that happens.

| Request | Answer |
|---|---|
| `GET /api/runs?page=0&size=50` | `{"total", "page", "size", "runs": [...]}`, newest first; `page` counts from 0, `size` is 1 to 100, and both may be left out. Each run has `id`, `name`, `state`, `timeCreated`, `durationMillis`, `speedMultiplier`, `packageGenerationInterval` and `adjustedMachines` (machines with m ≠ 1.0). `400` for another `page` or `size` |
| `GET /api/runs/recent` | the three most recent runs at most, newest first, each with `id`, `name`, `state`, `timeCreated`, `durationMillis`, `packagesPerHour`, `totalEnergy`, `expectedPackages`, `generatedPackages` and `differencePercent` |
| `GET /api/runs/{id}` | `id`, `name`, `state`, `timeCreated`, `timeEnded`, `durationMillis`, `parameters` and `results`; `404 {"message": "Run not found"}` for an ID that no run has |

`state` is `ENDED`, `ACTIVE` or `INTERRUPTED`. A run without results has `null` for its duration, end and results.
Times are ISO-8601 in UTC.

`results` has `expectedPackages`, `generatedPackages`, `completedPackages`, `estimatedThroughput`,
`realThroughput` (packages/h), `estimatedTimePerPackage`, `realTimePerPackage` (min), `packagesPerHour`,
`packagesPerColour`, `averageLeadTimeSeconds` (`null` without a completed package), `totalEnergy`,
`energyPerPackage` (Wh), `hourlyEnergy` and `minuteEnergy` (Wh used within each simulated hour, and within
each of the latest 300 simulated minutes), `machines` (in process order, each with `machineName`, `energy`,
`energyShare` in %, `energyPerPackage`, `overheatingEvents` and `processedPackages`) and `mostOverheated`
(names; empty if no machine overheated).

### Results of a run

The page of an ended run shows every result of SRS Table 4.3. Energies, throughput, times and shares have two
decimals.

- **Figures:** expected, generated and completed packages, packages per colour, estimated and real throughput,
  estimated and real time per package, average lead time in simulated seconds ("—" without a completed package),
  total energy, energy per generated package, and the packages created in each simulated hour. As in the
  requirements, throughput and times per package are over the configured duration T, also for a run that was
  stopped early, and the two estimated figures are rounded down to whole numbers.
- **Per machine:** a table of energy, share of the total energy, energy per generated package, overheating events and
  processed packages, and the name of the machine, or of all tied machines, with the most overheating events, or
  that none overheated.
- **Six charts:** overheating events per machine, packages per simulated hour, estimated against real throughput,
  estimated against real time per package, total energy over simulated time, and energy per machine. The energy
  over time is the energy used **in** each simulated minute if T is at most 300 min, and in each simulated hour
  otherwise; the values are not added up.

Completed packages, packages per colour, average lead time and energy per package are not stored but worked out from
the stored packages and totals each time. For the largest possible run, with 525,600 packages, reading its results
took under 1 s on the development PC. An **active** run's page says that the results appear when it ends, and shows
them then by itself; an **interrupted** run has none.

## Parameter suggestions

FT-DT suggests run parameters from the stored runs for three goals: most packages per hour, least energy per hour
and least energy per package.

### In the browser

The page of a stored run, `http://localhost:8080/runs/<id>`, has the panel **Parameter suggestions** below the run's
parameters:

1. Tick **g** and any machine's **m** that shall stay at this run's value. Nothing is ticked at first.
2. Select **Suggest parameters**. This one request brings the suggestions of all three goals.
3. Select a goal. For every value that was not kept, the table shows this run's value and the suggested one, and
   below it what is predicted for that goal. Switching goals computes nothing anew. If you change the ticks
   afterwards, the table stays that of the request and says what it kept; ask again to apply new ticks.
4. **Use these parameters** fills the form on the [Simulation view](#simulation-view) with all parameters of the
   suggestion and opens it. No run starts until you select **Start run** there.

The form accepts hours up to 23 and minutes up to 59. A run started through the API may have its duration as, say,
600 minutes; the form then gets the same duration as 10 hours.

Suggestions are not kept when you leave the run's page, and asking again can give others.

### Through the API

```sh
curl -X POST http://localhost:8080/api/runs/1/optimize -H "Content-Type: application/json" -d '{"fixG": true, "fixedMachines": ["HighBay01"]}'
```

`fixG` keeps the package generation interval g at the run's value, `fixedMachines` the speed multiplier m of each
machine it names. Any stored run can be the basis. The answer is
`{"runId", "suggestions": {"MAX_PACKAGES_PER_HOUR", "MIN_ENERGY_PER_HOUR", "MIN_ENERGY_PER_PACKAGE"}}`; each
suggestion has `parameters`, in the form a run is started with, and `predictedPackagesPerHour`,
`predictedEnergyPerHour` (Wh) and `predictedEnergyPerPackage` (Wh). Nothing is stored. Errors have a `message`:
`404` for an unknown run, `400` for an unknown machine or another body, `415` for a body not sent as JSON.

How a request works (SRS OPT-3):

1. It makes 1000 candidates with the run's T and s. Each value that is not fixed is drawn at random, g from 1.0 to
   5.0 and each m from 0.5 to 2.0, and rounded to one decimal.
2. For each candidate it takes the 5 stored runs whose g and six m are nearest; of equally near ones, the older.
3. It predicts packages and energy per hour as the means over those 5, each run's totals divided by its own
   configured T. Energy per package is the one divided by the other, or 0 without predicted packages.
4. For each goal it returns the best candidate.

**What to keep in mind:** the predictions are only what similar stored runs did; nothing is simulated, so with few
or one-sided runs they say little. Candidates are random, so two requests can answer differently. As the
requirements define it, every stored run counts: one **stopped** early counts with what it did until then over its
whole configured T, and an **active** or **interrupted** one as 0 packages and 0 energy. Such runs lower the
predictions around them and can make their surroundings look best for "least energy". Where only runs without
packages are near, the energy per package is 0, which no other candidate can beat.

## Repeatable results

Package colours and the candidates of [parameter suggestions](#parameter-suggestions) are random, drawn from one
generator. For testing, set `ftdt.random.seed` (environment variable `FTDT_RANDOM_SEED`) to a whole number, with
Compose in the shell or in `.env`. Two freshly started applications with the same seed that do the same things in
the same order then give the same colours and the same suggestions. The start logs which seed is in use. Empty, the
default, means a random seed.

Two things make results depend on timing, so avoid them when results must repeat:

- **Stopping a run.** It has drawn a colour for each package created until the stop arrived, which depends on the
  real time that passed. Let runs reach their duration T.
- **Asking for suggestions during a run.** The request and the run then take turns at the generator by chance.

"The same things" includes the stored data: start from an empty database, since suggestions are made from the
stored runs.

## Log

FT-DT logs to the console; with Compose, read it with `docker compose logs backend`. These events have their own
lines:

| Event | Line, after the level and class |
|---|---|
| A run starts | `Run 1 started: T = 0 d 1 h 0 min (60 min), s = 60, g = 1.5, m: SortingLine01 1.0, …` |
| A machine overheats | `Run 1: VacuumGripper01 overheated at simulated time 2210.000 s (0:36:50)` |
| A run ends | `Run 1 ended (reached T): real duration 60.0 s, simulated duration 3600.000 s (1:00:00)` |
| Broker | `Connected to the MQTT broker`, `Lost the connection to the MQTT broker; reconnecting: …`, `Reconnected to the MQTT broker`, `Cannot reach the MQTT broker, retrying until it is there: …` |

The reason a run ended is `reached T`, `stopped` or `shutdown`; a run stopped after it reached T counts as
`reached T`. If its results could not be stored, the line is a warning and says so. A run that failed inside the
simulation is logged as an error instead. Each change of the broker connection is logged once, however many attempts
an outage takes.

The log holds no passwords or user names, also none inside a broker address, and no personal data. Spring Boot's
`Starting …` and `Started …` lines are switched off for that reason: they name the computer, the operating
system account and folders. Error messages can hold paths too, so in everything the application writes to the
console, your home folder appears as `~`. Output of Gradle itself is not filtered.

## Performance

The requirements set two targets for one host with 4 CPU cores and 8 GB of memory that runs the whole system:

- **PER-1:** the backend processes at least 500 line messages per second for 10 minutes without losing one.
- **PER-2:** a live twin change appears in every open UI, up to 5, within 1 s of the message's arrival in at least
  95 % of cases.

Both were met when measured on 2026-11-27.

**PER-4** asks for suggestions within 10 s with 20,000 stored runs. A test of `gradle build` fills a database file
with that many and times the request over HTTP; on the development PC it took about 0.3 s. To run it alone:
`gradle :test --tests "*OptimizationTimeTest"`; the time is in the line that starts with `PER4`.

**PER-5** asks for every view to be usable within 3 s of being opened with 20,000 stored runs. A browser test of
`gradle build` fills a database file with that many, one of them a run of 365 days with 525,600 packages, starts the
application on it, and opens each view in a browser with nothing cached. It times each view until its content is
there and it has responded to something, such as a ticked box or a followed link. On the development PC the run of
365 days took 2.2 to 2.7 s the first time after a start and 2.1 to 2.3 s after that, and every other view under 0.8 s.
These are times of a PC with other programs running; the margin of the largest run is the smallest. To
run it alone: `gradle testApp --tests "*ViewSpeedAppTest"`; the times are in the lines that start with `PER5`. Like
all browser tests it is not part of `gradle build -x testApp`, which CI runs.

Two things keep the largest run within the limit: an index from which its packages are added up, and the chart
library being fetched while the run is. The index takes room, about 11 MB for a run of 525,600 packages, and a
database that has runs already gets it once, at the next start.

### Ten minutes at 500 messages per second (PER-1)

Host: a Windows 11 PC with 16 logical CPUs and 15 GB of memory, running Docker Desktop (7.95 GB for its virtual
machine). Broker and backend were limited to the same 4 CPUs and the backend's container to 8 GB; inside it Java
saw 4 CPUs and set its largest heap to 2 GB, as on an 8 GB host. The load test and 5 headless browser tabs ran on
the same PC, outside these limits. The replay was off.

| Measured | Result |
|---|---|
| Load test | 300,000 published, 300,000 acknowledged, in 600.0 s (500.0 messages/s) |
| `mqtt.received` | rose by exactly 300,000 (114,538 applied to a twin; 185,462 ignored, as most line messages are) |
| 5 open tabs | all updated throughout, never more than 0.62 s apart; no lost connection or reload; at the end all showed the same values as a newly opened page |
| Backend | CPU 6.6 % of one core on average, 10.8 % in the highest sample; at most 230 MiB of memory |
| Broker | CPU 3.6 % of one core on average, 6.5 % in the highest sample; at most 2 MiB |
| Logs | no warning, error or dropped message |

CPU and memory were sampled about every 30 s with `docker stats`, so shorter peaks can be missing.

### Time until a change is visible (PER-2)

These figures come from automated tests on the same PC **without** the CPU limit. The tests hand 500 messages per
second straight to the message processor, which is what the MQTT connection does with each message, so the broker
is not part of the time. Three twin attributes get running numbers. A change counts as visible once its value, or
a newer one that replaced it, is there: changes are pushed every 200 ms with the latest values.

| Test | Changes within 1 s | Median / 95th percentile / longest |
|---|---|---|
| 5 WebSocket clients, 10 s | 100 % for every client | 94 / 187 / 216 ms |
| 5 clients and one that has stopped reading, 12 s | 100 % for every one of the 5, also while the send to the sixth was blocked | about 105 / 190 / 204 ms |
| 5 browser views, until the frame that shows the change, 10 s | 100 % in every view | about 100 / 189 / 231 ms |

The client that stops reading is disconnected after its send has been blocked for 5 s. Meanwhile 99 % of the
messages were processed in under 0.25 ms each. With 12 of the 16 CPUs kept busy by other programs, all three
tests still had 100 % within 1 s, the longest 254 ms. In
the CI image on Linux, limited to 2 CPUs, both WebSocket tests had 100 % within 1 s too, the longest 202 ms.

### Repeating the measurements

The PER-2 tests are part of `gradle build`; `gradle build -x testApp`, as in CI, leaves out the browser test. To
run them alone:

```sh
gradle :test --tests "*PushLatencyTest"
gradle testApp --tests "*BusyLineAppTest"
```

Their figures are in the XML reports under `build/test-results/`, in the lines that start with `PUSH_LATENCY`,
`STALLED`, `INGESTION` and `BROWSER_LATENCY`.

> **Only ever run the load test against a test broker.** It publishes recorded and therefore false line data on
> the line's own topics. Never point it at the broker of the real line.

For the ten-minute run:

1. In `.env`, leave the value of `COMPOSE_PROFILES` empty, so that no replay adds messages. Run
   `docker compose --profile replay down` if a replay is already running.
2. To imitate the target host on a bigger one, save this as `target-host.yaml` outside the repository:

   ```yaml
   services:
     mosquitto:
       cpuset: "0-3"
     backend:
       cpuset: "0-3"
       mem_limit: 8g
       memswap_limit: 8g
   ```

   Then tell Compose to read both files. The limits must be there when the containers are created. In PowerShell:
   `$env:COMPOSE_FILE = "compose.yaml;C:\path\to\target-host.yaml"`. On Linux and macOS, where this was not tried:
   `export COMPOSE_FILE=compose.yaml:/path/to/target-host.yaml`.
3. Run `gradle composeUp`, open `http://localhost:8080` in up to 5 tabs and note `mqtt.received` from
   `GET /api/status`.
4. Run `gradle :replay:loadTest`. Without properties it means
   `-PbrokerUrl=tcp://localhost:1883 -Prate=500 -Pseconds=600`.
5. It ends by printing the numbers published and acknowledged, and fails if they differ or the rate was not kept.
   `mqtt.received` has then risen by 300,000. After a lost broker connection some messages can arrive twice, so
   the exact number holds for an undisturbed run.
6. Run `docker compose down`, restore `.env` and remove the variable `COMPOSE_FILE`.

## Project layout

| Path | Content |
|---|---|
| `src/main/java` | Spring Boot backend: `twin/` (live twins), `ingestion/` (MQTT subscription and message processor), `persistence/` (database and snapshots), `live/` (push to the browser), `analysis/` (reading stored runs), `optimization/` (parameter suggestions), `simulation/engine/` (model of the line), `simulation/run/` (runs in real time and their storage), `config/` (settings), `web/` (API and UI hosting) |
| `src/test/java` | JUnit tests |
| `src/testApp/java` | Playwright browser tests |
| `src/testFixtures/java` | Test code that both kinds of tests use, such as bulk synthetic runs |
| `replay/` | The replay source and the load test, programs of their own; the backend does not depend on them |
| `compose.yaml`, `.env`, `mosquitto/` | Deployment of the whole system |
| `frontend/` | Angular UI; Gradle builds it into the backend's static resources |

After changing the dependencies in `frontend/package.json`, update the lock file with the same Node version
that the build uses: `gradle npm_install`. Commit `frontend/package-lock.json`; the build installs exactly
what it lists.
