# Design

## Context

`SimulationEngine` advances only when asked, is not thread-safe, and gives results by walking all its packages. `Database` applies `schema.sql` at every start and hands out pooled connections. Twin persistence stops in lifecycle phase `Integer.MAX_VALUE - 1000`, after the web server and the MQTT subscriber; the database closes when the context destroys its beans, after all lifecycles. PLAN.md Decisions "Run pacing", "Run storage", "Run name", "Parameter format", "Request API", "Data access", "Schema management" and "Random numbers" are binding.

## Goals / Non-Goals

**Goals:**
- Start, stop, ending and storing that stay correct under concurrent requests and restarts.
- Seams for the views: step 12 pushes the progress, steps 15 and 16 read stored runs.

**Non-Goals:**
- Reading runs back through the API, WebSocket messages and views (steps 12 to 16).
- A fixed random seed (step 20).

## Decisions

### One thread owns every run
`SimulationService` runs starts, stops, ticks and storing on its single run thread, so the engine is never used concurrently and state changes need no locks. A request waits for its task. After each change and tick the thread sets an immutable `RunStatus` that `GET` reads without waiting, so progress stays readable while a large run is stored. A start is refused at once if that status is running, and checked again on the run thread, which settles concurrent starts.
*Alternative:* locks around the engine. Rejected: the "Run pacing" decision names one thread.

### Pacing and clock
A tick every 100 ms advances the engine to min(T, (now − start) × s) from a `RunClock`, which gives monotonic nanoseconds and wall-clock time. Tests replace the clock and tick on demand, so AC-7 stops at exactly 5.00 minutes. Real duration is measured on the monotonic clock until the run ends; the end time is the wall clock then.

### Ending and storing
When the engine has ended, by time or stop, the run thread stores everything in one transaction; only after the commit does the status stop saying running. If storing fails, the error is logged once, the run stays flagged, and the ticks try again every second; a stop request then gets 500 with a message. `endAt` and the results are taken once, so retries store the same values.

### Parameters
The body is read as text and parsed by hand into `RunParameters`: Jackson's binding would silently turn `2.5` or `"2"` into a whole number. Decimals are checked with `BigDecimal`. Only `application/json` is accepted for a start, which a page of another site cannot send without the browser asking first.

### Tables
`simulation_run` (identity ID, name, times, real duration, the seven vector values as `DECIMAL(4,1)` columns named by what they are, and the stored results, with series as JSON text), `simulation_parameters`, `machine_result` and `run_package`, with foreign keys to the run and no cascading deletes. All result columns are nullable, as an unfinished run has none. Package times are simulated microseconds. The name is set in the same transaction as the insert, once the ID is known. Packages are inserted in JDBC batches of 1000. After each of the two commits `CHECKPOINT SYNC` writes to disk at once: H2 otherwise writes up to 500 ms later, and a crash right after a start lost the run altogether, as a test that cuts the database off showed.

### Stopping
The service is a `SmartLifecycle` in phase `Integer.MAX_VALUE - 500`: it stops after the web server, so no new request starts a run meanwhile, and before the database closes. Stopping ends the active run at the simulated time then reached, stores it, and waits up to 30 s. A start during stopping gets 503.
In Compose the backend gets a `stop_grace_period` of 40 s. The check of task 6.3 found the development host giving new containers a stop timeout of 1 s, so that the backend was killed (exit code 137) while disconnecting from the broker, before it could end the run. The period covers the 30 s wait and the disconnect before it.

### Progress counts
The engine gives the generated and completed packages and the overheating events directly, so a tick does not walk hundreds of thousands of packages.

## Risks / Trade-offs

- [A stop that cannot store at shutdown leaves the run without results] → it counts as interrupted, like after a crash; the error is logged.
- [Storing a 365-day run takes a few seconds, during which starts are refused] → a test stores one and records the time.
- [A page of another site could send a stop, which has no body] → no login exists by design (SEC-1), the network is trusted (AS-3), and a stopped run keeps its results.
