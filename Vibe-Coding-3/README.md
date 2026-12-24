# FT-DT

Digital twin of the Fischertechnik production line "Island 1". It only reads from the line. The build plan is in [PLAN.md](PLAN.md).

At this stage the backend subscribes to an MQTT broker, keeps the six live twins up to date and keeps them across restarts, and the whole system, with a replay of a recording of the line, starts with one command. The UI shows the six machines live, or during a simulation run the simulated line, and it starts, follows and stops runs, which the API does too. Stored runs can be listed, opened with their results and charts, and compared. From a run, the UI suggests parameters for a new one, based on the stored runs. There is no login; run it only in a trusted local network.

## Prerequisites

- JDK 21
- Gradle 8.x installed on the system (the repository has no wrapper)
- Docker with Compose, only to start the whole system; building and testing need no Docker

Node and npm are not needed: the build downloads Node 20.18.0. The first build needs network access to download Maven artifacts, Node, npm packages and the headless browsers for Karma and Playwright.

## Commands

| Purpose | Command | Notes |
|---|---|---|
| Build and all tests | `gradle build` | Builds frontend and backend; runs JUnit, Karma and `testApp`. |
| CI build | `gradle build -x testApp` | |
| JUnit only | `gradle test` | Needs no MQTT broker and no Docker. Builds the frontend too. |
| Browser tests only | `gradle testApp` | Starts the application itself. |
| Start the application | `gradle bootRun` | UI and API at `http://localhost:8080`. Stop with Ctrl+C. |
| Start the whole system | `gradle composeUp` | Needs Docker. See "Run the whole system". |
| Stop the whole system | `docker compose down` | Keeps the database. Add `-v` to delete this project's volumes. |
| Load test | `gradle :replay:loadTest` | Needs a test broker. See "Performance". |

Check that the backend is up:

```sh
curl http://localhost:8080/api/status
```

It returns `{"status":"UP","mqtt":{"connected":false,"received":0,"applied":0,"ignored":0}}`. `status` is `UP` whether or not a broker is reachable. `mqtt.connected` says whether there is a broker connection now; the counts are the messages since the start.

Read the six live twins, in process order:

```sh
curl http://localhost:8080/api/twins
```

Each one is `{machineName, state, timestamp, attributes}`. `timestamp` is `null` until a message has been applied.

## Run the whole system

```sh
gradle composeUp
```

This builds the images `ftdt-backend` and `ftdt-replay` (tag `vibe-coding-3`, for this machine's CPU architecture) and starts three containers with Docker Compose: the bundled MQTT broker on port 1883, the backend with the UI on port 8080, and the replay. It works on Linux, macOS and Windows. Ports 1883 and 8080 must be free.

> **Only for a trusted local network.** There is no login. Both ports are open on all network interfaces of the host, and the broker accepts anyone, including publishers.

Stop it with:

```sh
docker compose down
```

This keeps the database, which lives in the Docker volume `<directory>_ftdt-data`. Add `-v` to also delete this project's Docker volumes, and with them all stored data.

### With the replay (default)

`.env` contains `COMPOSE_PROFILES=replay`. The replay publishes the recording M-1 (`material/simple_process.csv`) to the bundled broker with the recorded spacing, one pass in about 4 minutes, again and again. `mqtt.received` in `GET /api/status` keeps rising.

Messages the replay sends before the backend has subscribed are not received. To get exactly one complete pass, start without the replay (next section), wait until `mqtt.connected` is `true`, and then run:

```sh
docker compose run --rm -e REPLAY_REPETITIONS=1 replay
```

### Without the replay, or on the line's broker

Set the value in `.env` to empty (`COMPOSE_PROFILES=`) and run `gradle composeUp`. If the replay is already running, stop the system first with `docker compose down`, while `.env` still enables the replay. A `COMPOSE_PROFILES` variable in your shell takes precedence over `.env`.

To read the line's broker instead of the bundled one, also set `FTDT_MQTT_URL`, and if needed `FTDT_MQTT_USERNAME` and `FTDT_MQTT_PASSWORD`, in your shell or in `.env`. Do not commit passwords. For example, in a POSIX shell:

```sh
FTDT_MQTT_URL=tcp://broker.example:1883 gradle composeUp
```

In PowerShell: `$env:FTDT_MQTT_URL = 'tcp://broker.example:1883'; gradle composeUp`.

The replay always publishes to the bundled broker only, whatever the backend reads, so it can never send anything to the line. FT-DT itself never publishes.

### Replay settings

| Environment variable | Default | In Compose |
|---|---|---|
| `REPLAY_BROKER_URL` | `tcp://localhost:1883` | fixed to the bundled broker |
| `REPLAY_FILE` | `material/simple_process.csv` | the recording, mounted read-only |
| `REPLAY_REPETITIONS` | `1000000` | can be set in the shell or `.env` |

The replay waits for the broker, publishes with QoS 1 and without the retain flag, and exits with code 0 after the last repetition. If the connection drops, it resends from the oldest message the broker had not confirmed, so a message can arrive twice but none is skipped.

## Monitoring view

Open `http://localhost:8080`. While no run is active, the view shows the **live twins**: one card per machine, in process order, with its state, a summary of its attributes and a chart of whether it was RUNNING at each of the last 60 one-second samples (newest at the right). A RUNNING phase shorter than a second can fall between two samples.

Above the cards, a **schematic** shows the line along the package path: the six machines and the six transfer edges E1 to E6, with `VacuumGripper01` drawn once although every package passes it twice. Each machine is grey (IDLE), green (RUNNING) or red (OVERHEATED), with the state written in it. Live data says nothing about packages, so none are drawn for live twins.

Click a card, or use its **Details** button, to see the machine's name, state and every attribute of its type with the current value (`false`, 0 and `none` included). The details stay current while open; close them with the button, Escape or a click outside.

### While a run is active

The cards and the schematic show the **simulated twins** instead, and the heading says so and names the run. Live messages are still processed but not shown here. A card shows the simulated state, the machine's state name in SRS Table 4.2 (**Model state**), the package it holds, and a chart of its simulated activity since the run started, again one sample per real second.

The schematic draws each package in the line as a tag with its ID, in its colour, on the machine holding it. The legend beside the picture (below it in a narrow window) names exactly those packages with ID, colour and machine. A completed package disappears from both. A transfer takes no time in the model, so a package jumps from one machine to the next; at a high speed it can pass several between two updates.

A machine's details then show its simulated state, model state, held package, **overload** (its heat level in percent of the threshold, 20) and **overheating counter**. The attributes below them are those of the live twin, under a caption that says they are live values of the real line.

When the run ends, the view and open details return to the live twins as they are at that moment, including what arrived during the run.

It updates by itself. If the connection to the backend is lost, or nothing arrives for 5 seconds, it says that the values may be out of date and reconnects every second.

### Live push

The backend sends over a plain WebSocket at `/ws`, from the server to the client only, to pages of its own origin. Anything a client sends is ignored. Each message is `{"type": ..., "data": ...}`:

| `type` | `data` | When |
|---|---|---|
| `liveTwins` | a list of twins, shaped like those of `GET /api/twins` | all six on connect; afterwards those whose state or attributes changed, every 200 ms |
| `activity` | a list of `{machineName, samples}` for all six machines; `samples` are booleans, oldest first, at most 60. While a run is active they are those of its simulated twins, and each entry also has the `runId` | on connect, every second, and when a run starts or ends |
| `run` | the status of the runs, shaped like the answer of `GET /api/simulation` | on connect; every 200 ms while a run is active; once when it ends, with `running: false` |
| `runEnded` | `{runId}` | right after that last `run` message, when the run's results are stored |
| `tracking` | `{runId, packages, packagesPerColour, averageLeadTimeSeconds, realThroughput}`. `packages` are at most the 100 created last, in order of creation, each `{id, colour, machine, progressPercent}`; the other values cover all packages of the run. `averageLeadTimeSeconds` is `null` before the first completion | on connect during a run, and every 500 ms while a run is active |

A run too short to be seen while active still arrives as that last `run` message and its `runEnded`. A client receives no `runEnded` for a run that ended before it connected, except within the 200 ms before that end was sent.

A slow client receives only the latest values: apart from the ends of runs, which it receives all, in order, nothing queues up for it, and it delays neither the other clients, the processing of messages nor a run. A client that takes more than 5 seconds to accept one message is disconnected.

## Simulation view

Choose **Simulation** in the top bar, or open `http://localhost:8080/simulation`. The form takes the simulated duration T (days, hours, minutes), the speed multiplier s, the package interval g and the machine speed multipliers m, in process order. It starts with the defaults: 2 h 30 min, s 2, g 1.0 and every m 1.0. A hint above the form says what that means: with the default parameters a run takes 75 minutes, and you can stop a run at any time with its results kept. The form takes days 0 to 365, hours 0 to 23 and minutes 0 to 59, all whole, which is narrower than what the API accepts; together they must give 1 minute to 365 days. The other values are those under "Parameters" below. A value that is not allowed is explained at its field, and **Start run** is disabled while there is one.

Below the fields, the view shows T in minutes and the real duration T ÷ s as h:mm:ss, rounded to the nearest second; both follow the values as you type. With the defaults these are 150 min and 1:15:00. The values stay while you move between views; reloading the page restores the defaults. **Restore defaults** does it without a reload: it sets every field back to 0 days, 2 hours, 30 minutes, s 2, g 1.0 and every m 1.0. It starts and stops nothing.

**Start run** starts a run with these values. While a run is active, pressing it again shows the backend's refusal. **Stop run** ends the active run, wherever it was started. While a run is active, the view shows the elapsed and total simulated time, the percentage done (rounded down), the expected and generated packages, the completed packages and the overheating events.

Every view shows in the top bar that a run is active, with its number and percentage, as a link to this view. All open tabs follow starts and stops made anywhere, including through the API. While the connection to the backend is lost, what is shown about runs is marked as possibly out of date. The view does not show the results of ended runs.

### When a run ends

When a run ends, at its duration or by a stop, every open tab shows a notice at the bottom of the window, on whichever view it is: **Run <id> has ended.** **Open results** opens `/runs/<id>`; **Dismiss** removes the notice. The UI never goes there by itself. A notice stays until you use one of the two, also while you move between views or open the same run another way. Each run that ends gets its own notice, the latest first.

The notice follows the backend's `runEnded` message (see "Live push"). A tab that was not connected when a run ended, because it was opened later or had lost its connection, gets no notice; the run is in the list under **Runs**. Reloading the page removes the notices.

## Package tracking

Choose **Tracking** in the top bar, or open `http://localhost:8080/tracking`. While a run is active, the view shows:

- for all packages of the run so far: how many there are of each colour, the **average lead time** (simulated seconds from creation to completion, over the completed ones; `—` before the first) and the **real throughput** (packages created ÷ T in hours, with T the configured duration), the last two with two decimals;
- the latest 100 packages, newest first, each with its ID (counted from 0), colour, current machine and progress along the package path.

The path has seven positions: `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `VacuumGripper01` again and `HighBay01`. Progress is the position, counted from 0, divided by 7, shown as a whole percentage. A completed package shows `completed` and 100 %.

It updates about twice a second, so at a high speed a package can pass several positions between two updates. Without an active run the view says that tracking is available during a run.

## Stored runs

Choose **Runs** in the top bar, or open `http://localhost:8080/runs`. The list shows every stored run, newest first, 50 to a page: name, start time in the browser's local time, real duration, s, g and the number of machines whose multiplier is not 1.0. Click a row, or its name, to open the run at `/runs/<id>`. An address of no run says **Run not found**.

### A run and its results

The view of a run shows its start, end and parameters. Once the run has ended, it shows every result of SRS Table 4.3:

- **Figures:** expected, generated and completed packages, packages per colour, estimated and real throughput and time per package, average lead time (`—` with nothing completed), total energy and energy per generated package. Energies, throughputs and times have two decimals.
- **Charts:** overheating events per machine, packages per simulated hour, estimated against real throughput and time per package, total energy over simulated time, and energy per machine. The energy over time is that of each minute when T is at most 300 minutes, else of each hour; it is not a running total. Each chart has its values or their range in words below it.
- **Machines:** for each, its energy, share of the total, energy per generated package, overheating events and processed packages. A sentence names the machine, or all tied machines, that overheated most, or says that none did.
- **All values:** a section you can open lists the packages per hour and both energy series, per hour and per minute for the latest 300 minutes. Of a run longer than 300 minutes the minutes are numbered from the oldest one kept.

While a run is active, its view shows the parameters and says that the results appear when it ends; they then appear by themselves. An interrupted run has no results.

### Parameter suggestions in the UI

The view of every stored run, also an active or interrupted one, has a panel **Parameter suggestions** below its parameters.

1. Tick what should stay as in this run: g and any of the six machine multipliers. Nothing is ticked at first.
2. Press **Suggest parameters**. One request computes all three goals.
3. Choose a goal: **most packages per hour**, **least energy per hour** or **least energy per package**. Switching asks the backend for nothing. For every value you did not tick, a table shows this run's value and the suggested one; a suggested value that differs is bold. Below are the predicted packages per hour, energy per hour and energy per package. What is listed follows what the request kept, even if you change the ticks afterwards.
4. **Use these parameters** fills the form of the simulation view with the whole set, with the run's duration and speed, and opens it. Nothing starts until you press **Start run** there.

A run started through the API may have its duration in parts the form does not allow, such as 90 minutes. Then the same duration is written as 1 hour 30 minutes. A warning appears when a suggestion is predicted to make no packages. How the predictions are made, and when they say little, is described under [Parameter suggestions](#parameter-suggestions) below.

Suggestions stay while the view updates itself, for example when a run ends. They are not saved: leaving the view discards them.

### Comparing runs

**Compare the latest runs** (`/runs/compare`) shows the three most recent runs side by side: start, real duration, packages per hour (generated packages ÷ (T ÷ 60)), total energy in Wh, expected and generated packages and their difference, (generated − expected) ÷ expected, with its sign. With fewer than three runs it shows those there are.

A run is marked **Active** while it runs, or **Interrupted** if the backend ended without ending it, for example after a crash. Neither has a duration or results, and `—` stands for what is missing. These views update by themselves when a run starts or ends.

## Simulation runs

The backend runs the model of the line in real time. Simulated time starts at 0 and passes `speedMultiplier` times as fast as real time. A run ends when it reaches its duration, or when it is stopped. At most one run is active. A run never reads or changes the live twins.

| Request | Answer |
|---|---|
| `POST /api/simulation/start` with the parameters, as `application/json` | 201 `{"runId": 1}`. 400 for unusable parameters, 409 while a run is active, 415 for another content type |
| `POST /api/simulation/stop` | 200 `{"runId": 1}` once the run's results are stored. 409 if no run is active |
| `GET /api/simulation` | the active run, or else the one that ended last since the backend started |

`GET /api/simulation` answers with `running`, `runId`, `parameters`, `elapsedSimulatedSeconds`, `totalSimulatedSeconds`, `percentageDone`, `expectedPackages`, `generatedPackages`, `completedPackages`, `overheatingEvents` and `machines`. `machines` lists the six simulated twins in process order as `{machineName, state, stateName, heldPackage, heatLevel, overloadPercentage, overheatingCounter}`; `heldPackage` is `{id, colour}` or `null`. Before the first run, everything but `running` is `null`. Errors are `{"message": "..."}`. There is no request that deletes a run.

### Parameters

All fields are required, and no others are allowed.

| Field | Values |
|---|---|
| `simulationDays`, `simulationHours`, `simulationMinutes` | whole numbers from 0; together 1 minute to 365 days |
| `speedMultiplier` | whole number from 1 to 500 |
| `packageGenerationInterval` | 1.0 to 5.0 simulated minutes, at most one decimal |
| `machinePowerMultipliers` | 0.5 to 2.0, at most one decimal, for each of the six machines |

Start a run of 10 simulated minutes at speed 20, which takes 30 real seconds (POSIX shell):

```sh
curl -X POST http://localhost:8080/api/simulation/start -H "Content-Type: application/json" -d '{
  "simulationDays": 0, "simulationHours": 0, "simulationMinutes": 10, "speedMultiplier": 20,
  "packageGenerationInterval": 3.0,
  "machinePowerMultipliers": {"SortingLine01": 1.0, "VacuumGripper02": 1.0, "ConveyorBelt01": 1.0,
    "VacuumGripper01": 1.0, "MultiProcessing01": 1.0, "HighBay01": 1.0}}'
```

Follow it and stop it:

```sh
curl http://localhost:8080/api/simulation
curl -X POST http://localhost:8080/api/simulation/stop
```

In PowerShell, put the JSON into a file `run.json` and use `curl.exe -X POST http://localhost:8080/api/simulation/start -H "Content-Type: application/json" --data "@run.json"`.

### Reading stored runs

| Request | Answer |
|---|---|
| `GET /api/runs?page=0&size=50` | `{total, page, size, runs}`, newest first. `page` counts from 0; `size` is 1 to 100, 50 if left out. Unusable values give 400 |
| `GET /api/runs/recent` | the three runs created last, newest first, or all there are |
| `GET /api/runs/{id}` | `{id, name, status, timeStarted, timeEnded, durationMillis, parameters, results}`. 404 `{"message": "Run not found"}` for any other ID |

A listed run is `{id, name, status, timeStarted, durationMillis, speedMultiplier, packageGenerationInterval, changedMachines}`; a recent one also has `packagesPerHour`, `totalEnergyWh`, `expectedPackages`, `generatedPackages` and `differencePercent`. `status` is `ENDED`, `RUNNING` or `INTERRUPTED`. Times are ISO-8601 in UTC, durations real milliseconds, and what a run does not have is `null`.

`results` is `null` unless the run has ended. It holds `expectedPackages`, `generatedPackages`, `completedPackages`, `estimatedThroughput`, `realThroughput`, `estimatedTimePerPackage`, `realTimePerPackage` (minutes), `packagesPerHour`, `packagesPerColour`, `averageLeadTimeSeconds` (`null` with nothing completed), `totalEnergyWh`, `energyPerPackageWh`, `energyPerHourWh`, `energyPerMinuteWh` (the latest 300), `machines` and `mostOverheated`. `machines` lists the six in process order as `{machineName, energyWh, energySharePercent, energyPerPackageWh, overheatingEvents, processedPackages}`; a share or energy per package is 0 when its divisor is 0. `mostOverheated` names every machine with the most overheating events and is empty if none overheated. Completed packages, packages per colour, average lead time and energy per package are worked out from the package records on each request.

### Parameter suggestions

`POST /api/runs/{id}/optimize`, as `application/json`, suggests parameters to try after a stored run; the [panel in the UI](#parameter-suggestions-in-the-ui) uses it. The body says what stays at the run's values:

```sh
curl -X POST http://localhost:8080/api/runs/1/optimize -H "Content-Type: application/json" -d '{"fixG": true, "fixedMachines": ["HighBay01"]}'
```

`fixG` and `fixedMachines` are both required, and no other fields are allowed; `fixedMachines` may be empty. The answer is `{suggestions}`, one `{goal, parameters, predictions}` for each of `MAX_PACKAGES_PER_HOUR`, `MIN_ENERGY_PER_HOUR` and `MIN_ENERGY_PER_PACKAGE`, in this order. `parameters` is a full set as a start takes it, and `predictions` is `{packagesPerHour, energyPerHourWh, energyPerPackageWh}`. 404 `{"message": "Run not found"}` for an ID of no run, 400 for an unusable body or an unknown machine, 415 for another content type. The request changes nothing.

The backend follows SRS OPT-3. It makes 1,000 random candidates that keep the run's duration, speed and fixed values; every other g is drawn from 1.0 to 5.0 and every other multiplier from 0.5 to 2.0. Each candidate is predicted from the 5 stored runs whose g and multipliers are nearest to its own (all runs if there are fewer): the mean of their packages per hour and of their energy per hour, each worked out with the run's configured duration. For each goal the best candidate is suggested, the first of equal ones. The candidates are random, so two requests can answer differently.

The predictions are only as good as the stored runs:

- **Runs without results** (active or interrupted) count with 0 packages and 0 energy. Where they are among the nearest, they lower the predictions, and a candidate predicted at 0 Wh wins "least energy".
- **Stopped runs** are divided by their configured duration, not by the time they ran, so they lower the predictions too.
- **Few stored runs:** with 5 or fewer, every candidate gets the same predictions, and all three suggestions are the first candidate.

### What is stored

When a run starts, the backend stores it with its name (`Run <id>`), start time, parameters and parameter vector. When it ends, it stores in one transaction its end time, real duration, the results of SRS Table 5.1, six machine results and a record of each package. Completed packages, packages per colour, average lead time and energy per package are not stored; they follow from the package records. Runs are never deleted. The tables are `simulation_run`, `simulation_parameters`, `machine_result` and `run_package`. A start is on disk before it is confirmed, and an end before the run stops being flagged as running, so a crash right afterwards loses neither. After a crash the next run's ID can be up to 32 higher than the last; IDs are still unique and rising.

A run stays flagged as running until its end is stored. If that fails, for example on a full disk, the backend logs it and tries again every 2 seconds, and no other run can start. Stopping the backend normally (Ctrl+C, `docker compose stop` or `down`) ends and stores an active run first; Compose gives it 60 seconds for this. After a crash, or if the process is killed, the run keeps its parameters but has no end or results.

The largest runs are big: one of 365 days with 525,600 packages was stored in about 6 s on a developer's computer. The database file then had between 26 and 79 MB in two measurements, depending on how far H2 had compacted it.

## Repeatable random draws

Package colours and optimization candidates are drawn from one random generator. Set `ftdt.random.seed` (`FTDT_RANDOM_SEED`) to a whole number to fix its seed, for testing. Empty, the default, means a random seed. Compose passes the variable on from the shell or `.env`.

Two freshly started backends with the same seed and an empty database, doing the same operations one after the other, draw the same colours and give the same suggestions. That needs runs that end by themselves: how many packages a stopped run has depends on when the stop arrives, which changes every later draw. So does asking for suggestions while a run is active.

## Log

The backend logs with SLF4J to the console (in Compose: `docker compose logs backend`). Besides other messages, it logs at INFO:

| When | Line |
|---|---|
| A run starts | `Run 1 started: T = 60 min (simulationDays=0, simulationHours=0, simulationMinutes=60), speedMultiplier=60, packageGenerationInterval=1.5, machinePowerMultipliers={SortingLine01=1.0, …}` |
| A machine overheats in a run | `Run 1: VacuumGripper01 overheated at 1234.567 s of simulated time` |
| A run ends | `Run 1 ended: reached T; real duration 60015 ms, simulated duration 3600.000 s of 3600.000 s`. The reason is `reached T`, `stopped` or `shutdown`. The line comes when the run ends; `Run 1 is stored` follows once its results are saved |
| The broker connection is made or comes back | `Connected to the MQTT broker at tcp://mosquitto:1883`, `Reconnected to the MQTT broker at …` |

At WARN it logs `Lost the connection to the MQTT broker; reconnecting (…)`, and `Could not connect to the MQTT broker at …; will keep trying (…)` once while the first connect keeps failing, not for each retry. A long run can overheat thousands of times, with a line each.

No line or error message holds a password or user name. In a broker or database address that carries them, they appear as `***`, as does anything after `?` or `#`; the library's description of a failure is then reduced to its kind. Prefer `FTDT_MQTT_USERNAME` and `FTDT_MQTT_PASSWORD` to credentials in the address.

## MQTT broker

The backend subscribes to `PLC/#` with MQTT 3.1.1 and QoS 1. It never publishes. It starts without a broker, keeps trying, and reconnects by itself.

| Setting | Environment variable | Default |
|---|---|---|
| `ftdt.mqtt.enabled` | `FTDT_MQTT_ENABLED` | `true` |
| `ftdt.mqtt.url` | `FTDT_MQTT_URL` | `tcp://localhost:1883` |
| `ftdt.mqtt.username` | `FTDT_MQTT_USERNAME` | empty |
| `ftdt.mqtt.password` | `FTDT_MQTT_PASSWORD` | empty |

A password is sent only together with a user name. Tests run with MQTT switched off or against their own stand-in broker, so `gradle build` needs no broker and no Docker.

### Try it with a local broker

Needs Docker. Start a broker for local testing only (it accepts anyone), then run `gradle bootRun`:

```sh
docker run --rm -d --name ftdt-mq -p 1883:1883 eclipse-mosquitto:2.0.18 mosquitto -c /mosquitto-no-auth.conf
```

Publish one message as the line would. This works in PowerShell and in POSIX shells:

```sh
echo '{"value": true}' | docker exec -i ftdt-mq mosquitto_pub -q 1 -t "PLC/Island 1/SortingLine/SortingLine01/measurements/internal/isExecuting" -l
```

`GET /api/twins` now shows `SortingLine01` as `RUNNING`. Stop the broker with `docker stop ftdt-mq`.

## Database

The backend stores the live twins in an embedded H2 database: a snapshot within a second of each change, at most one per machine per second. At start it creates or updates the tables, without removing data, and restores each twin from its latest snapshot before it connects to the broker. It stores only data about the machines and their simulation: these snapshots and the simulation runs (see "Simulation runs").

A message that changes nothing but a twin's `timestamp` is not stored. After a restart a `timestamp` can therefore be older than just before it; state and attributes are the same. Stop the backend normally (Ctrl+C or `docker compose down`): a killed process or a power cut can lose the last moments.

| Setting | Environment variable | Default |
|---|---|---|
| `ftdt.db.url` | `FTDT_DB_URL` | `jdbc:h2:file:./data/ftdt;DB_CLOSE_ON_EXIT=FALSE` |
| `ftdt.db.username` | `FTDT_DB_USERNAME` | `sa` |
| `ftdt.db.password` | `FTDT_DB_PASSWORD` | empty |

Keep `DB_CLOSE_ON_EXIT=FALSE` in a file database's URL: the backend closes the database itself, after storing the last changes. Only one running backend can use a database file at a time.

- With `gradle bootRun` the files are in `data/` in the project directory. To start afresh, stop the backend and delete that directory.
- In Compose they are in the volume mounted at `/data`. To start afresh, run `docker compose down -v`.

Tests use databases in memory or in temporary directories and leave `data/` alone.

### Growth

Snapshots are never removed, so the database grows for as long as the machines change. A rough measurement with the replay running continuously (about 8 minutes, in Compose):

- about 0.9 snapshots per second over all machines, which is about 75,000 per day;
- the file grew by about 3 KB per snapshot while the backend ran (about 220 MB per day);
- after a restart it was much smaller, about 1.1 KB per snapshot of everything stored (about 80 MB per day): H2 reclaims space when it closes.

Real figures depend on how busy the line is. If the replay runs for days, empty the database from time to time (`docker compose down -v`).

## Performance

Two targets of the requirements apply to the live path, for a host with 4 CPU cores and 8 GB of memory:

- **PER-1:** the backend processes at least 500 MQTT messages a second for 10 minutes without losing one.
- **PER-2:** a twin change appears in every open UI within 1 s of the message's arrival in at least 95 % of cases, with up to 5 open UIs.

A UI gets the latest values every 200 ms, so a value that is replaced before the next update is never sent. For PER-2, a change has arrived once the UI has the machine's values from that message or a later one.

### Automated measurements

`gradle build` feeds the message processor 500 changing messages a second, without MQTT, and fails if a target is missed or the rate is not reached. Each test prints its figures into its XML report under `build/test-results/`.

| Test | What it measures | Run it alone |
|---|---|---|
| `PushLatencyTest` (also in CI) | 20 s; message to receipt by each of 5 WebSocket clients, once without and once with a sixth client that stops reading | `gradle :test --tests "*PushLatencyTest"` |
| `RenderingUnderLoadBrowserTest` (not in CI) | 15 s; message to the changed page in each of 5 open views, for the high bay's changes; that cards, charts and schematic are updated and not created anew | `gradle testApp --tests "*RenderingUnderLoadBrowserTest"` |

Measured on the machine below, in every run: each client and each view had **100 %** of the changes within 1 s, with a median of about 110 ms, a 95th percentile of about 200 ms and a maximum below 220 ms. The stalled client was disconnected during the load and changed nothing for the others. "Appeared" means that the page's content changed; the browser paints it within a frame. `PushLatencyTest` also ran in the CI image on Linux, with the container limited to 4 CPUs and 8 GB: again 100 % for every client, with a 95th percentile of about 190 ms.

### Views with many runs

A third target, **PER-5**: every view is usable within 3 s of opening with up to 20,000 stored runs. `ViewPerformanceBrowserTest` (not in CI) stores 20,000 runs and one of 365 days with 525,600 package records in a database file, closes it, starts the application on it, and opens each view in a browser context of its own. A view is usable once its main content is visible **and** something done in it has had its effect, such as following a link or ticking a box. Run it alone with `gradle testApp --tests "*ViewPerformanceBrowserTest"`; it prints each time.

Measured on the machine below, with that data and the browser on the same host:

| View | Usable after |
|---|---|
| The 365-day run, opened first, right after the start | 1.4 to 1.6 s |
| A run of ordinary size, with its optimization panel | 0.7 s |
| `/`, `/runs` (first page), `/runs` (last page), `/runs/compare` | 0.3 to 0.6 s |
| `/simulation`, `/tracking` | 0.2 to 0.3 s |

Nothing needed to be changed for this. The views with charts download about 4 MB, mostly the chart library, and the backend does not compress it: on one host that hardly matters, over a slow network it would.

### Load test of the whole system

> **Use a test broker only.** The load generator publishes the lines of M-1 under the line's own topics, so a subscriber cannot tell them from the line's messages. Never point it at the line's broker. Before you start, check with `docker compose ps` that the broker on port 1883 is the bundled one and not some other program's.

1. Start the system and stop the replay, so that nothing else publishes:

   ```sh
   gradle composeUp
   docker compose stop replay
   ```

2. Open `http://localhost:8080` in 5 browser tabs.
3. Note `mqtt.received` in `GET http://localhost:8080/api/status`.
4. Run the load test, which takes 10 minutes:

   ```sh
   gradle :replay:loadTest
   ```

5. Read `mqtt.received` again. It must have risen by exactly the number published.

`gradle :replay:loadTest -PbrokerUrl=tcp://localhost:1883 -Prate=500 -Pseconds=600` shows the settings with their defaults. The generator publishes `rate × seconds` messages, going through M-1 again and again, with QoS 1 and without the retain flag, including the lines the backend ignores. It prints its progress every 10 seconds and at the end how many messages it published and the broker acknowledged. It never sends a message twice. It exits with an error if it loses the connection, if a message stays unacknowledged, or if it could not keep the rate (the last message more than 1 s late).

To come closer to the stated host on a bigger machine, limit the containers to 4 CPUs before step 2, and restart them so that Java sees the limit:

```sh
docker update --cpuset-cpus 0-3 <the container names from "docker compose ps">
docker compose restart mosquitto backend
```

### Measured results

One run on 2026-11-29. Machine: AMD Ryzen 9 8945HS (8 cores, 16 threads), 15 GB of memory, Windows 11, Docker Desktop with 7.4 GiB. The broker and backend containers were limited to 4 CPUs, without a memory limit of their own. The load generator and a headless Chrome with 5 tabs ran outside that limit. This is not the stated host, only a stand-in for it.

| Measure | Result |
|---|---|
| Published and acknowledged | 300,000 and 300,000 in 600.0 s (500.0 a second) |
| Rise of `mqtt.received` | exactly 300,000 (114,538 applied, 185,462 ignored) |
| Backend keeping pace | 499.9 to 500.2 messages a second between samples taken every 10 s |
| Backend, sampled once a minute | 9 to 13 % of one CPU, 184 to 225 MiB of memory |
| Each of the 5 tabs | about 5 updates a second to the end, longest time without a visible change 0.76 s, cards, charts and schematic never created anew, no errors and no lost connection |
| Logs during the load | no warning or error from the backend; nothing about dropped messages or errors from the broker |

In the same run, each tab also noted how old the newest change of each updated twin was when the page had it: median 7 ms and at most 259 ms. That shows that no backlog built up. It leaves out the changes replaced within 200 ms, so it is not the PER-2 percentage, which the automated tests measure. It also compares the clocks of the container and the host.

## Layout

- `src/main/java` – Spring Boot backend; `src/test/java` – JUnit tests (some read the recording `material/simple_process.csv`)
  - `twin/` – the six live twins
  - `persistence/` – the database and the twin snapshots; the tables are in `src/main/resources/schema.sql`
  - `ingestion/` – the MQTT subscriber, the message processor and the signal rules of SRS Table 3.1
  - `live/` – the WebSocket push and the activity samples
  - `simulation/engine/` – the model of the line of SRS chapter 4 in plain Java, with heat and overheating
  - `simulation/run/` – running it in real time, storing the runs and the API
  - `analysis/` – reading the stored runs and their API
  - `optimization/` – the parameter suggestions and their API
- `src/testApp/java` – Playwright browser tests
- `replay/` – the replay program and the load generator, separate from the backend
- `compose.yaml`, `.env`, `mosquitto/` – the deployment
- `frontend/` – Angular application. The Gradle build packages it into the backend, which serves it.

## Notes

- To change npm dependencies, edit `frontend/package.json` and update `package-lock.json` with the npm of the downloaded Node (under `.gradle/nodejs/`). The build installs with `npm ci`, which fails if the two differ.
- If the project is in a synchronised folder such as OneDrive and the build reports locked files, pause synchronisation.
