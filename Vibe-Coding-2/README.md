# FT-DT

A web application that will mirror the six-station Fischertechnik line "Island 1" from its MQTT data, simulate the line, analyse stored runs and suggest simulation parameters. It only reads from the line.

FT-DT is built step by step as described in [PLAN.md](PLAN.md). At the current stage it has a monitoring view that follows the live twins, with a schematic of the line and the details of each machine, six live twins that it updates from an MQTT broker and keeps across restarts in its database, `GET /api/status` and `GET /api/twins`, and a one-command start of the whole system with a replay of the recording of the line. It also simulates the line, with overheating: runs are started and followed through its API, and stored with their results.

FT-DT has no login. Run it only on a trusted network.

## Prerequisites

- JDK 21, built for the processor of your machine (it decides which images are built)
- Gradle 8 (installed; the repository has no wrapper, so run `gradle`, not `./gradlew`)
- To run the whole system: Docker with Compose

Gradle downloads Node, the npm packages and the test browsers itself. The first run therefore needs network access.

## Commands

| Purpose | Command | Notes |
|---|---|---|
| Build and all tests | `gradle build` | Builds frontend and backend; runs JUnit, Karma and `testApp`. |
| CI build | `gradle build -x testApp` | Used by [.gitlab-ci.yml](.gitlab-ci.yml). |
| JUnit only | `gradle test` | Needs no MQTT broker and no Docker. Takes about 2 minutes, mostly for the reconnect tests. |
| Browser tests only | `gradle testApp` | Starts the application itself. |
| Start the application | `gradle bootRun` | UI and API at `http://localhost:8080`. Stop it with Ctrl+C. |
| Start the whole system | `gradle composeUp` | Broker, FT-DT and replay in Docker. See below. |
| Stop the whole system | `docker compose down` | Keeps the database. Add `-v` to also delete it. |
| Load a broker | `gradle :replay:loadTest` | Not part of the build. See [Performance](#performance). |

Check that the backend is up:

```sh
curl http://localhost:8080/api/status
# {"status":"UP","mqtt":{"connected":false,"received":0,"applied":0,"ignored":0}}
```

In Windows PowerShell use `curl.exe`; there `curl` is an alias of another command.

## The whole system

`gradle composeUp` builds the images `ftdt-backend` and `ftdt-replay` and starts three containers with Docker Compose. The first run downloads the base images. It works the same on Linux, macOS and Windows.

| Service | What it is | Port on the host |
|---|---|---|
| `mosquitto` | MQTT broker (Eclipse Mosquitto 2.0.18) without login | 1883 |
| `backend` | FT-DT: UI and API at `http://localhost:8080`, without login | 8080 |
| `replay` | Publishes the recording `material/simple_process.csv` to the bundled broker, again and again | none |

Neither FT-DT nor the broker asks for a login, and both ports are open on the host. Run the system only on a trusted local network.

Stop it with `docker compose down`. The database stays in a Docker volume, so the next start shows the twins as they were; `docker compose down -v` deletes it, and the twins start with their initial values. Port 1883 and port 8080 must be free, so stop a broker or `gradle bootRun` that is still running.

### With replay (default)

`.env` contains `COMPOSE_PROFILES=replay`. After `gradle composeUp`, `received` in `GET /api/status` keeps rising.

### Without replay

Edit `.env` so that the line reads `COMPOSE_PROFILES=`, then run `gradle composeUp`. If the system is running with replay, run `docker compose down` first, while `.env` still says `replay`.

Edit the file rather than setting an environment variable: PowerShell cannot set a variable to an empty value. (A `COMPOSE_PROFILES` variable that is set in your shell takes precedence over `.env`.)

### With the broker of the physical line

Switch replay off as above and name the broker in the environment before starting. FT-DT only reads from it: it publishes nothing and sets no will message.

```sh
# POSIX shells
FTDT_MQTT_URL=tcp://broker.example:1883 gradle composeUp
```

```powershell
# PowerShell
$env:FTDT_MQTT_URL = 'tcp://broker.example:1883'
gradle composeUp
```

If the broker needs a login, also set `FTDT_MQTT_USERNAME` and `FTDT_MQTT_PASSWORD` in the environment. Never put credentials into `.env` or other files of the project. Replay publishes only to the bundled broker, whatever `FTDT_MQTT_URL` says; the bundled broker still starts but FT-DT does not use it.

### One pass of the recording

To check FT-DT against the recording, start the system without replay from an empty state and publish the file once. It takes about 4 minutes.

```sh
docker compose down -v
# with COMPOSE_PROFILES= in .env
gradle composeUp
# wait until GET /api/status shows "connected": true
docker compose run --rm -e REPLAY_REPETITIONS=1 replay
```

Afterwards `received` is 31911, and `GET /api/twins` shows the values of table 7.1 of the requirements.

### The replay source

`replay/` is a program of its own, not part of FT-DT. It publishes with the recorded topics, payload bytes, order and spacing, with QoS 1 and no retain flag. It waits for the broker, and keeps at most 1000 messages unacknowledged. After the last repetition it exits with code 0. If the connection is lost it exits with code 1 rather than leave a gap; Compose then starts it again from the beginning.

| Variable | Default | In Compose |
|---|---|---|
| `REPLAY_BROKER_URL` | `tcp://localhost:1883` | fixed to the bundled broker |
| `REPLAY_FILE` | `material/simple_process.csv` | the recording, mounted read-only |
| `REPLAY_REPETITIONS` | `1000000` | can be overridden |

## Database

FT-DT keeps its data in an embedded H2 database. Within 1 s after a change of a live twin it stores a snapshot, at most one per machine and second, and at start it restores each twin from its latest one before it subscribes to the broker. The restored `timestamp` is that of the last stored change: a message that repeats a value moves the timestamp but is no change. Snapshots are never removed, so the database grows while the line is active. FT-DT also stores every [simulation run](#simulation-runs) and never removes one. It stores machine and simulation data only, nothing personal.

| Setting | Environment variable | Default |
|---|---|---|
| `ftdt.db.url` | `FTDT_DB_URL` | `jdbc:h2:file:./data/ftdt;DB_CLOSE_ON_EXIT=FALSE` |
| `ftdt.db.username` | `FTDT_DB_USERNAME` | `sa` |
| `ftdt.db.password` | `FTDT_DB_PASSWORD` | empty |

Keep `DB_CLOSE_ON_EXIT=FALSE` in your own URL, so that FT-DT can store its last changes before the database closes.

- With `gradle bootRun` the database is in the folder `data/` of the project. Delete that folder to start empty. Only one running application can use it at a time.
- In the whole system it is in the Docker volume `data` of the project, mounted at `/data`.
- Tests use a database in memory.

The schema is created and updated at every start. Nothing in it is dropped.

## MQTT broker

FT-DT subscribes to `PLC/#` (MQTT 3.1.1, QoS 1) and only reads: it publishes nothing and sets no will message. The application starts without a broker and keeps trying to connect.

| Setting | Environment variable | Default |
|---|---|---|
| `ftdt.mqtt.url` | `FTDT_MQTT_URL` | `tcp://localhost:1883` |
| `ftdt.mqtt.username` | `FTDT_MQTT_USERNAME` | empty |
| `ftdt.mqtt.password` | `FTDT_MQTT_PASSWORD` | empty; used only with a user name |
| `ftdt.mqtt.enabled` | `FTDT_MQTT_ENABLED` | `true` |

Never write credentials into the sources. Set them in the environment.

In `GET /api/status`, `mqtt.connected` is `true` while FT-DT is connected and subscribed. `received`, `applied` and `ignored` count the messages since the start.

### Try it with a local broker

This needs Docker, which the build does not. Start Mosquitto without authentication, then the application:

```sh
docker run --rm -d --name ftdt-mq -p 1883:1883 eclipse-mosquitto:2.0.18 mosquitto -c /mosquitto-no-auth.conf
gradle bootRun
```

In another terminal, publish one message. `GET /api/twins` then shows `SortingLine01` as `RUNNING`. The command works in PowerShell and POSIX shells:

```sh
echo '{"value": true}' | docker exec -i ftdt-mq mosquitto_pub -q 1 -t "PLC/Island 1/SortingLine/SortingLine01/measurements/internal/isExecuting" -l
```

Stop the broker with `docker stop ftdt-mq`.

## Monitoring view

`http://localhost:8080/` shows one card for each machine, in process order: its state, a short summary of its attributes, and a chart of whether it was RUNNING during the last 60 seconds. The view updates by itself. It shows the **live twins**, or the **simulated twins** while a simulation run is active; the line above the cards always says which. When it loses the connection to the backend, it says so, greys the schematic and the cards, and connects again every second.

Above the cards, a **schematic** shows the six machines along the path of a package, with the transfers numbered 1 to 6. `VacuumGripper01` appears once, because a package passes it twice. Each machine is grey while IDLE, green while RUNNING and red when OVERHEATED (which only a simulation can cause), with the state also written in it. It shows no packages for the live twins.

**During a run**, cards and schematic show only simulated twins. A card then shows the machine's state name in the simulation model (table 4.2 of the requirements) and the package it holds, and its chart the simulated activity of the run. The schematic draws each package in the line at its machine, in the package's colour with its number, and a legend beside it names each one and the machine holding it. When the run ends, the view returns to the live twins, which kept following the line meanwhile. At high speeds a machine may pass a state, or a package a machine, between two updates.

Click a machine's card, or select it with Tab and press Enter or space, to open its **details**: the state and every attribute of its twin under the attribute's name, for example `rotation` or `colorPresent`, including values that are `false`, 0 or `none`. During a run they show the simulated state, state name, held package, **overload** (the heat level as a percentage of the 20 above which a machine overheats) and overheating counter, and below, headed **Live values**, the attributes of the live twin. The details follow the twin while open, change over when a run starts or ends, and say when the values may be out of date because the connection is lost. Escape or **Close** closes them.

The view receives its data over the WebSocket `/ws`, which only sends. Each message is `{"type": ..., "data": ...}`:

| `type` | `data` | When |
|---|---|---|
| `liveTwins` | twins in the form of `GET /api/twins` | all six on connect, then the changed ones, at most every 200 ms |
| `activity` | per machine `{machineName, runId, samples}`: up to 60 booleans, one per second, oldest first. They are of the simulated twins of run `runId` during a run, and of the live twins, with `runId` null, otherwise | on connect, every second, and when a run starts or ends |
| `run` | the simulation run in the form of `GET /api/simulation` | on connect, at most every 200 ms while a run is active, and when it ends |
| `tracking` | the packages of the active run: `runId`, `generatedPackages`, `packagesPerColour`, `averageLeadTimeSeconds`, `realThroughputPerHour` and `packages`, the latest 100 at most, newest first, each `{id, colour, machine, progressPercent}`. Without a run, `runId` is null and there are none | on connect, and every 500 ms while a run is active |
| `runEnded` | `{runId}` | once, after the end of a run is stored; it follows the `run` message that shows the end |

On connect, `run` is sent first. The socket accepts only pages of the backend's own origin, and needs no login. A client that does not take a message for 5 s is disconnected, so that it cannot hold up others.

## Live twins

`GET /api/twins` returns the six live twins in process order:

```sh
curl http://localhost:8080/api/twins
```

```json
[
  {"machineName": "SortingLine01", "state": "IDLE", "timestamp": null,
   "attributes": {"conveyorRunning": false, "colorPresent": null, "ejectedToBranch": null}},
  "... five more"
]
```

`state` is `IDLE` or `RUNNING`. `timestamp` is the arrival time (UTC) of the latest message applied to the twin. The attributes are those of SRS Table 3.1 for the machine; an enumeration without a value yet is `null`.

## Simulation model

Package `simulation/engine` models the line as chapter 4 of the requirements describes it: the six machines with their states and durations (table 4.2), the six transfers between them (table 4.1), and the packages from their creation until the high bay has stored them. The application runs it as described under [Simulation runs](#simulation-runs).

It takes the simulated duration in whole minutes, the package interval in minutes and a speed multiplier for each machine (both with at most one decimal), and a random generator that only draws the colours of the packages. The speed at which a run passes in real time is not one of its inputs: it moves only when it is asked to advance to a simulated time, so what happens does not depend on how that time is reached. Advancing to a time applies what happens before it. At the configured duration, or at an earlier time at which it is ended, the simulation stops, and nothing due at that moment happens.

**Heat and overheating.** Each package a machine receives from another raises its heat level by 1; a new package does not, so the sorting line never overheats. Every 180 s of simulated time each heat level drops by 1, not below 0. A level above 20 makes the machine overheat at once: its heat level returns to 0, and it is OVERHEATED at 0 W for 30 s and then at 60 W for a 5 s restart, both divided by its speed multiplier. Other machines see the state the package put it in from the start, but it continues from there only after the restart. At one instant, activities and these phases end first, then cooling applies, then packages are created and moved. The model reports each overheating event to a listener.

It gives the results of table 4.3 at any time, and for each machine its state, the name of its table 4.2 state, the package it holds, its heat level, its overload (the heat level as a percentage of 20) and how often it has overheated. It computes time in microseconds and energy in microjoules, so no rounding builds up.

`gradle test` checks it, among others with every state, exit and transfer of the two tables and with the acceptance criteria AC-2 to AC-6. AC-2, AC-4, AC-5 and AC-6 come out as the requirements give them, energies to two decimals. For AC-3 the total energy is 39.77 Wh, where the requirements give 39.78 Wh; they allow 5 %.

## Simulation runs

`http://localhost:8080/simulation` sets the parameters of a run, starts and stops it and follows it. The form holds the defaults of table 3.2 of the requirements: 2 h 30 min, s 2, g 1.0 and every multiplier 1.0. It shows the simulated duration T in minutes and how long the run will really take, T ÷ s, as h:mm:ss (150 min and 1:15:00 with the defaults). In the form, hours go up to 23 and minutes up to 59; a value outside the limits is marked, and no run can be started while there is one. Entered values stay while you use other views, but not after a reload of the page. **Restore defaults** sets every field back to these defaults; it starts and stops nothing.

**A first run.** On the start page, follow **Simulation** in the top bar and press **Start run**; nothing needs to be entered. With the default settings a run takes 75 minutes, as the page says, but you need not wait: **Stop run** ends it at any time and keeps its results, and the notice that then appears at the bottom has **Open results**.

While a run is active, the view shows the simulated time, the percentage done, expected, generated and completed packages and overheating events, and **every view** shows in its top bar that a run is active. All open pages follow, wherever the run was started or stopped. **Start run** stays usable during a run; the backend then answers that a run is already active. When the connection to the backend is lost, what is shown of a run is marked as possibly out of date.

**When a run ends,** at T or because it was stopped, every open page shows at its lower edge, whatever view it is on, that the run has ended, with **Open results**, which opens `/runs/<id>`, and **Dismiss**. The page never changes view by itself. A notice stays until you use one of the two, also while you move between views; if several runs have ended, each has its own, the latest first. Notices are not kept over a reload of the page, and a page that was not connected when a run ended shows none for it; the run is still listed under [Stored runs](#stored-runs).

**Package tracking.** `http://localhost:8080/tracking` follows the packages while a run is active, and otherwise says that tracking is available during a run. It lists the latest 100 created packages, newest first, with their number (from 0), colour, the machine holding them and their progress along the path: SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01, MultiProcessing01, VacuumGripper01 again and HighBay01. These seven places count as 0, 14, 29, 43, 57, 71 and 86 %; a completed package is at 100 %, with the machine `completed`. Above the list are statistics over **all** packages of the run, not only those listed: the packages of each colour, the average lead time from creation to completion in simulated seconds (— before the first completion), and the real throughput, the packages created per hour of the configured duration T. Like table 4.3 of the requirements, the throughput divides by all of T, so it rises as the run goes on.

The view uses this API, which can also be used directly. At most one run is active at a time.

| Request | Answer |
|---|---|
| `POST /api/simulation/start` with the parameters as `application/json` | 201 `{"runId": 1}` once the run is stored. 400 with a `message` for invalid parameters, 409 while a run is active, 415 for another content type. |
| `POST /api/simulation/stop` | 200 `{"runId": 1}` once its end is stored; 409 while no run is active. |
| `GET /api/simulation` | `running`, `runId`, `parameters`, `elapsedSimulatedSeconds`, `totalSimulatedSeconds`, `percentDone`, `expectedPackages`, `generatedPackages`, `completedPackages`, `overheatingEvents` and `machines`. After a run has ended, its last values with `running` false; before the first run since the backend started, all but `running` are null. |

`machines` lists the six simulated machines in process order:

```json
{"machineName": "VacuumGripper01", "state": "RUNNING", "stateName": "IdleToConveyor",
 "heldPackage": {"id": 12, "colour": "WHITE"}, "heatLevel": 7, "overloadPercent": 35.0, "overheatingCounter": 0}
```

`state` is `IDLE`, `RUNNING` or `OVERHEATED`; `heldPackage` is null for a machine that holds none.

The parameters are those of table 3.2 of the requirements, all of them required:

```json
{"simulationDays": 0, "simulationHours": 0, "simulationMinutes": 10, "speedMultiplier": 20,
 "packageGenerationInterval": 3.0,
 "machinePowerMultipliers": {"SortingLine01": 1.0, "VacuumGripper02": 1.0, "ConveyorBelt01": 1.0,
   "VacuumGripper01": 1.0, "MultiProcessing01": 1.0, "HighBay01": 1.0}}
```

The three duration parts are whole numbers of 0 or more, 1 minute to 365 days in total. `speedMultiplier` (s) is a whole number from 1 to 500, `packageGenerationInterval` is from 1.0 to 5.0 minutes and each machine's multiplier from 0.5 to 2.0, both with at most one decimal.

Saved as `run.json`, they start a run in POSIX shells and in Windows PowerShell (with `curl.exe`):

```sh
curl -H "Content-Type: application/json" --data-binary "@run.json" http://localhost:8080/api/simulation/start
curl http://localhost:8080/api/simulation
curl -X POST http://localhost:8080/api/simulation/stop
```

Simulated time starts at 0 and passes at s times real time; the example ends by itself after 30 s. A run ends when it reaches its duration or when it is stopped, and stays flagged as running until its end is stored. If storing fails, the backend tries again every second. Runs leave the live twins alone, and messages keep updating them during a run.

**Stored runs.** A run is stored when it starts, with the name `Run <id>`, its parameters and its parameter vector. When it ends, its end time, real duration, results, the six machine results and each package are stored all at once. Stopping the backend in order, for example with Ctrl+C or `docker compose stop`, first ends and stores the active run. After a crash, the run keeps what was stored at its start, without end or results. FT-DT never deletes a run.

## Stored runs

`http://localhost:8080/runs` lists **all** stored runs, newest first, 50 to a page (the page is part of the address, for example `/runs?page=2`). For each it shows the name, the start time in the browser's time zone, the real duration, s, g and the number of machines whose multiplier is not 1.0. Selecting a run opens `/runs/<id>` with its parameters and results.

**Results.** For an ended run, `/runs/<id>` shows every result of table 4.3 of the requirements, with energies, throughput and times to two decimals:

- the packages: expected, generated, completed and generated of each colour;
- estimated and real throughput, estimated and real time per package, the average lead time (— if no package was completed), total energy and energy per generated package;
- for each machine, in a table: energy, share of the total energy, energy per generated package, overheating events and processed packages. Above it, the view names the machine, or all tied machines, with the most overheating events, or says that none overheated;
- six charts: overheating events per machine, packages per simulated hour, estimated against real throughput and time per package, energy over simulated time, and energy per machine. The energy over time is that used **within** each simulated minute for a configured duration of up to 300 minutes, and within each hour for a longer one, also if the run was stopped early. Point at a bar to read its value; charts with up to 24 bars also write the values on them.

An active run says that its results appear when it ends, and the page then shows them by itself. An interrupted run has no results.

`http://localhost:8080/runs/compare` puts the three most recent runs side by side: start date, real duration, packages per hour (packages generated ÷ (T ÷ 60)), total energy in Wh, expected and generated packages, and the difference (generated − expected) ÷ expected × 100 in %.

A run that is going on is marked **active**. A run whose end was never stored, for example because the backend crashed during it, is marked **interrupted**: it keeps its parameters, but has no duration or results. Both show "—" for what they lack. The three views follow runs that start or end, wherever that happens.

| Request | Answer |
|---|---|
| `GET /api/runs?page=0&size=50` | `total`, `page`, `size` and `runs`, newest first, each `{id, name, state, timeStarted, durationMillis, speedMultiplier, packageGenerationInterval, changedMultipliers}`. Pages count from 0; `size` is 1 to 100. Other values: 400 with a `message`. |
| `GET /api/runs/recent` | The three most recent runs, or fewer, each `{id, name, state, timeStarted, durationMillis, packagesPerHour, totalEnergyWh, expectedPackages, generatedPackages, differencePercent}`. |
| `GET /api/runs/<id>` | `{id, name, state, timeStarted, timeEnded, durationMillis, parameters, results}`, with the parameters as given at the start. `results` is null unless the run has ended; see below. For an ID with no run: 404 `{"message": "Run not found"}`. |

`results` holds `expectedPackages`, `generatedPackages`, `completedPackages`, `packagesPerColour`, `estimatedThroughput`, `realThroughput`, `estimatedTimePerPackage`, `realTimePerPackage`, `packagesPerHour`, `averageLeadTimeSeconds`, `totalEnergyWh`, `energyPerPackageWh`, `energyPerHourWh`, `energyPerMinuteWh` (the latest 300 minutes), `machines` (each `{machineName, energyWh, energySharePercent, energyPerPackageWh, overheatingCounter, processedSteps}`) and `mostOverheated`, a list of machine names that is empty if none overheated. Completed packages, packages per colour, average lead time and energy per package are computed from the stored package records at each request.

`state` is `ACTIVE`, `INTERRUPTED` or `ENDED`. Times are ISO-8601 in UTC. These requests only read; there is no way to change or delete a run.

## Parameter suggestions

From the stored runs, FT-DT suggests parameters for a run (OPT-1 to OPT-5 of the requirements).

**In the run view.** Open a run at `/runs/<id>`; the panel **Parameter suggestions** is below its parameters.

1. Tick the values to keep as in this run: g and any of the six multipliers. None is ticked at first. The simulation duration and s are always kept.
2. Press **Suggest parameters**. The panel shows when it is computing, and why a request failed.
3. Select a goal: **Most packages per hour**, **Least energy per hour** or **Least energy per package**. For it, the panel lists the run's and the suggested value of every parameter that was not kept, and what is predicted for the suggestion. One request answers all three goals, so selecting another computes nothing. Boxes ticked afterwards count for the next request only.
4. **Use these parameters** copies the whole suggestion into the form at `/simulation`, replacing what was there, and opens it. No run starts until you press **Start run** there.

The suggestions are gone once you leave the run's view; a new request gives new ones, as candidates are random.

**Over HTTP.** The view uses this request:

```sh
curl -X POST http://localhost:8080/api/runs/1/optimize \
  -H "Content-Type: application/json" \
  -d '{"fixG": true, "fixedMachines": ["HighBay01"]}'
```

Both fields are required: whether the package generation interval g keeps the value of run 1, and which machines keep their multiplier of it (`[]` for none). The simulation duration and the speed multiplier are always those of the run.

The answer is `{"suggestions": [...]}` with one entry each for the goals `MAX_PACKAGES_PER_HOUR`, `MIN_ENERGY_PER_HOUR` and `MIN_ENERGY_PER_PACKAGE`, in this order. An entry holds its `goal`, the full `parameters`, which can be sent as they are to `POST /api/simulation/start`, and `predictions` with `packagesPerHour`, `energyPerHourWh` and `energyPerPackageWh`. Errors answer with a `message`: 404 for an ID with no run, 400 for an unknown machine or any other body, and 415 for a body that is not sent as JSON. The request changes nothing.

**How the suggestions come about.**

1. 1,000 random candidates are made. Each value that is not kept is drawn from 1.0 to 5.0 for g, or 0.5 to 2.0 for a multiplier, and rounded to one decimal.
2. For each candidate, the 5 stored runs closest to it are taken, or all if there are fewer. Closeness is the Euclidean distance between the vectors of g and the six multipliers; of equally close runs the lower ID counts first.
3. The predicted packages per hour and energy per hour are the means over these runs of their generated packages and total energy, each divided by the run's configured duration. Predicted energy per package is the second divided by the first, or 0 if no package is predicted. With no stored run, every prediction is 0.
4. For each goal the best candidate is suggested; of equally good ones, the first.

**Reading the predictions.** Every stored run counts, as it is. A run that was stopped early has only what happened until then, spread over its whole configured duration. A run that is still active or was interrupted counts as 0 packages and 0 Wh. Where such runs are among the 5 closest, the predictions are lower than a finished run would give; if all 5 are such runs, they are 0, and such a candidate then wins both goals that ask for little energy. Predictions are only as good as the stored runs near a candidate: with few runs, many candidates are predicted alike.

A request takes well under the 10 s that PER-4 allows with 20,000 stored runs, which `OptimizationTimeHttpTest` checks. Its fixture `SyntheticRuns` fills a database with such runs.

## Random seed

The colours of packages and the candidates of the parameter suggestions come from one random generator; nothing else in the simulation or the optimization is random. By default its seed is random. To repeat what it draws, set `ftdt.random.seed`, or the environment variable `FTDT_RANDOM_SEED`, to a whole number (64-bit); any other value stops the backend at its start. With Docker Compose, set the variable where you run `gradle composeUp` or `docker compose up`, for example `FTDT_RANDOM_SEED=42`; `compose.yaml` passes it on.

Two backends **repeat each other** if they start with the same seed and an empty database and then get the same requests in the same order, each run reaching its duration before the next request: every package then has the same colour, and every request gets the same suggestions. A run that you **stop**, and suggestions requested **while a run is active**, can change what comes after, because how much has been drawn by then depends on the moment.

## Log

The backend logs to its console with SLF4J, also under Docker: `docker compose logs backend`. Besides other messages, it logs at INFO or WARN:

| Event | Line, for example |
|---|---|
| A run starts | `Run 1 started with RunParameters[simulationDays=0, simulationHours=0, simulationMinutes=60, speedMultiplier=60, packageGenerationInterval=1.5, machinePowerMultipliers={SortingLine01=1.0, ...}]` |
| A machine overheats | `Run 1: VacuumGripper01 overheated at <seconds> s of simulated time` |
| A run ends | `Run 1 ended (reached T) after 3600 s of simulated time and 60012 ms of real time`. The reason is `reached T`, `stopped` or `shutdown`. |
| A run's end cannot be stored | `The end of run 1 could not be stored; retrying`, once, and later `The end of run 1 is stored now`. |
| The connection to the broker | `Connected to the MQTT broker at ...`, `Lost the connection to the MQTT broker at ... ; reconnecting`, `Reconnected to the MQTT broker at ...` |
| No broker answers | `Cannot connect to the MQTT broker at ... ; retrying`, once for each outage, not at every attempt. |
| A seed is set | `Random draws are seeded with 42` |

The log never holds credentials: no password or user name, and a broker address is shown without what stands before its `@`. Nor does FT-DT log personal data, and a start that succeeds logs none. The one limit: a library that reports a failure may name a file, for example the database file when it cannot be opened, and on your own computer its path can hold your user name; under Docker it is `/data/ftdt`. To keep personal data out, Spring's usual "Starting" line, which names the user of the operating system and their folder, is switched off, and with it its "Started" line; `/api/status` tells when the backend is up.

## Performance

### Views with many stored runs

The requirements ask every view to be usable within 3 s of opening it with up to 20,000 stored runs (PER-5). `ViewPerformanceBrowserTest` checks this as part of `gradle build`: it stores 19,999 runs and one of 365 days with 525,600 package records in a database file, opens each view with nothing cached, and measures from the navigation until the view shows its content and answers an interaction. To run it alone: `gradle testApp --tests "*ViewPerformanceBrowserTest"`; the times are in the report `build/reports/tests/testApp/index.html`.

Measured on 29 November 2026 on Windows 11, on an AMD Ryzen 9 8945HS, with the backend, database and browser together limited to 4 of its 16 logical processors (on 2 cores), as the requirements' host has 4 CPU cores. The limit of 8 GB of memory was not enforced.

| Measurement | Result |
|---|---|
| `/`, `/simulation`, `/tracking`, first and last page of `/runs`, an ordinary run | each under 1 s |
| The run of 365 days with its charts and suggestion panel | 2.0 s |
| `/runs/compare`, including opening that run from it | 2.0 s |
| The run of 365 days as the **first** view after a start of the backend | 2.5 s |

Without the database index `run_package_totals`, that last case took 3.1 s. The index holds what the results of a run total from its package records. Storing a run of 365 days takes about 0.8 s longer with it, and on a database made before it, the first start builds it once, in about 1.5 s for each run of that size. In that case the database file, about 200 MB, had just been copied, so Windows probably still held it in memory; read from the disk, as after the computer itself has restarted, it can take longer. The measurements are of a browser on the same computer; a slow network adds to them, above all for the application's script of about 4 MB at the first opening.

### Live monitoring

The requirements ask FT-DT to process 500 MQTT messages per second for 10 minutes without losing one (PER-1), and to show a change of a live twin in every open UI within 1 s of the message's arrival in at least 95 % of cases, with up to 5 open UIs (PER-2). Both targets assume one computer with 4 CPU cores and 8 GB of memory.

A UI shows the latest values: a value that is replaced before the next update, at most 200 ms later, is never shown. A change therefore counts as arrived when a UI receives its value or a newer one.

### Automated tests

`gradle build` runs three checks:

| Test | What it does |
|---|---|
| `PushLatencyTest` | 5 WebSocket clients, 20 s at 500 messages per second, each of which changes a twin. At least 95 % of the changes must reach every client within 1 s. |
| `StalledClientTest` | One of 5 clients stops reading its network connection while all six machines change. The other 4 stay within the same limit, no message waits to be applied, and the stalled connection is ended. It shrinks a send buffer of the test server, as one computer would otherwise take in data for a very long time. |
| `monitoring.component.spec.ts` | 150 updates of the view (30 s of pushes): the same cards, charts and schematic show the latest values, and 95 % of the updates take under 100 ms. |

To run the first two alone and read their figures, which are in the standard output of the report `build/reports/tests/test/index.html`:

```sh
gradle :test --tests "*PushLatencyTest" --tests "*StalledClientTest"
```

### Load test of the whole system

1. Switch replay off as described under [Without replay](#without-replay), so that only the load generator publishes. Then run `gradle composeUp`.
2. On a computer with more than 4 cores, limit the broker and FT-DT to 4 and restart FT-DT, so that Java counts 4. This lasts until the containers are removed:

   ```sh
   docker update --cpuset-cpus 0-3 ftdt-island1-mosquitto-1 ftdt-island1-backend-1
   docker compose restart backend
   ```

3. Open `http://localhost:8080` in 5 browser tabs or windows. Note `mqtt.received` of `GET /api/status` once `mqtt.connected` is `true`.
4. Start the load. These are the defaults, so `gradle :replay:loadTest` alone does the same:

   ```sh
   gradle :replay:loadTest -PbrokerUrl=tcp://localhost:1883 -Prate=500 -Pseconds=600
   ```

   It publishes the lines of the recording in order, over and over, including those FT-DT ignores, and prints how many it published and the broker acknowledged. It fails if a message is not acknowledged or the rate is not held. **It publishes, so never give it the broker of the physical line.**
5. `mqtt.received` must have risen by exactly rate × seconds, 300,000 with the defaults, and the tabs must have kept updating.

### Measured results

Measured on 28 November 2026 with Docker Desktop on Windows 11, on an AMD Ryzen 9 8945HS with 16 logical processors. The broker and FT-DT were limited to 4 of them, with about 7.4 GiB for Docker. The load generator and the browsers (headless Chrome) ran on the same computer, outside that limit.

| Target | Measurement | Result |
|---|---|---|
| PER-1 | 10 minutes of load, 5 tabs open | 300,000 published and acknowledged in 600.0 s (500.0 per second); `mqtt.received` rose by exactly 300,000; no warning or error in the log of FT-DT. It used 5 to 12 % of one core and about 190 MiB. |
| PER-2 | `PushLatencyTest`, 10,000 changes, 5 clients (run on the host) | Every client: 100 % within 1 s; median 94 ms, 95th percentile 186 ms, longest 206 ms. |
| PER-2 | `StalledClientTest` | The stalled client was dropped after 7.1 s. The 4 others: 100 % within 1 s, longest 205 ms; the slowest message took 5 ms to apply. |
| PER-2 | Both tests on Linux, in the image of the CI, limited to 4 CPUs and 8 GB | `PushLatencyTest`: every client 100 % within 1 s, longest 200 ms. `StalledClientTest`: dropped after 6.6 s, the others 100 % within 1 s, longest 197 ms. |
| PER-2 | 90 s of load, 5 browsers, all visible | From an update's arrival in the browser to its being painted: median 2 ms, 95th percentile 35 ms, longest 42 ms. No task of the page took 50 ms or more. |
| PER-2 | 10 minutes of load, 5 tabs of one browser | Every tab changed in each of the 59 periods of 10 s and was never unchanged for more than 601 ms. No errors, no reconnects, and no task of a page over 55 ms. |

The tests measure the push from a message's arrival at FT-DT to its receipt by a client; painting in the browser, measured separately, adds well under 100 ms. In the 10-minute run 4 of the 5 tabs were in the background, where a browser updates the page without painting it, which is why painting was measured with 5 browsers.

## Layout

| Path | Content |
|---|---|
| `src/main/java` | Spring Boot backend |
| `replay/` | Replay source of the recording, a separate Gradle project |
| `compose.yaml`, `.env`, `mosquitto/` | Deployment of the whole system |
| `src/test/java` | JUnit tests |
| `src/testApp/java` | Playwright browser tests |
| `frontend/` | Angular single-page app and its Karma tests (`src/app/**/*.spec.ts`) |

The Gradle build copies the production build of the UI into the backend's static resources, so the backend serves UI and API from one origin.
