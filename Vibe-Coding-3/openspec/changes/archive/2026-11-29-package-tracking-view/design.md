# Design

## Context

`SimulationEngine.latestPackages(n)` gives each package's colour, completion and path position (0 to 6, `VacuumGripper01` at 3 and 5), and `results()` the colour counts, average lead time and real throughput N × 60 ÷ T over all packages, kept as the run goes. `RunService` publishes the run status every 100 ms on its own thread to a `RunListener`; `LiveBroadcaster` hands what is due to one `ClientChannel` per client, which makes each message when it sends it. PLAN.md Decision "Push cadence" (tracking every 500 ms) and I-19 are binding. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- The cost of a message does not grow with the length of a run.
- Nothing of an earlier run is ever shown for the active one.

**Non-Goals:**
- Results of ended runs; filtering or sorting the list.

## Decisions

### Where the tracking comes from
`RunListener` gets a second method with an empty default, `runTracking`. With each status of an active run, the run service passes a `RunTracking` record made from `latestPackages(MAX_PACKETS)` and the same `results()`, so both are of the same moment. The backend turns a path position into the machine name and progress, with `completed` and 100 for a completed package, so I-19 is applied in one place.
Alternatives: adding the packages to `RunStatus` — rejected: that is the shape of `GET /api/simulation` and goes out five times a second. Building it only when it is sent — rejected: only the run thread may use the engine, and 100 small records ten times a second cost little.

### Sending
The broadcaster keeps the latest tracking and offers `tracking` to every channel on its own 500 ms schedule while the latest status says running, and to a client that connects then. A channel keeps only that it is due. The message is made when it is sent, and none is made unless a run is active and the tracking is that run's. So a slow client gets only the latest, and nothing of an ended run follows its end.

### View
`LiveConnection` adds `tracking$`. The lazily loaded route `/tracking` shows it only while `run$` says running and the tracking has that run's ID; until then it says it is waiting for the packages. A panel with the statistics, then the packages in a table tracked by ID, newest first, each progress as a bar with its percentage rounded to a whole number. In a narrow window the table scrolls sideways, not the page.

### Tests
Backend: the run service's tracking over a run stepped finely, giving one package's sequence of machines and progress with both visits of `VacuumGripper01`; over a run with more than 100 packages, against a separate engine; the broadcaster with fake clients; and the real-WebSocket test also receives `tracking`. Karma: connection, view and navigation. Browser: a row and the statistics during a run, and the notice after it.

## Risks / Trade-offs

- [At high s many packages change between two messages] → the view shows the latest positions.
- [100 rows updated twice a second] → rows are tracked by ID, so only changed values are touched.
