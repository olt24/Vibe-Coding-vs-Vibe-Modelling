# Design

## Context

The engine keeps every package of a run in a list, up to 525,600. `results()` computes colour counts and lead times by looping over all of them, which has taken up to about 18 ms. The run thread alone touches the engine; others read what `RunService` publishes every 100 ms. `LivePush` marks what each client is due on its timers.

## Goals / Non-Goals

**Goals:** tracking whose cost does not grow with the length of the run.

**Non-Goals:** changes to the model, the HTTP API or storage; tracking stored runs; paging or filtering the list.

## Decisions

**Running totals in the engine.** The engine counts packages per colour when it creates one and adds up lead times when one is completed. `tracking(limit)` returns the latest packages, newest first, the counts, the average lead time and the throughput, copying only `limit` packages. A test compares it with `results()`, which keeps computing from the packages, so the two check each other. Alternative: calling `results()` twice a second, whose cost grows with the run. `MAX_PACKETS` is a constant beside the others of SRS Table 1.3.

**Path in one place.** The engine's seven path positions are named by a list of machines next to the transfer edges, and a test checks it against them. The backend turns a package into `machine` ("completed" once completed) and `progressPercent` (position ÷ 7, or 100), so the rule of I-19 is written once.

**Published like the run report.** `RunService` publishes the tracking figures of the active run on every tick, null otherwise. Building them every tick costs 100 small objects. `LivePush` marks `tracking` due every 500 ms while a run is active.

**Same rule as for `run` against stale reports**: `ClientOutbox` keeps one flag for a new client, sent whatever the data says, and one for progress, dropped if there is no active run when the message is built. So an ended run produces no further message. The view needs none: the `run` message tells it, and it shows figures only if their `runId` is that of the active run.

**Order of one send: `run` first.** An outbox now sends `run`, then `liveTwins`, `activity`, `tracking`, then `runEnded`. `runEnded` still follows a `run` message that no longer shows its run. On connect the client therefore knows the source before it has anything to show, and after a reconnect an old run status is replaced before new data arrives. Alternative: the view waiting for the first `run` message, which would not cover reconnecting.

**View.** Statistics above a table, newest first, rows tracked by package ID so that they are updated in place. Progress is a bar with the number beside it. Colours are written out next to a dot. Lead time has one decimal. Beside the throughput it says "over the whole duration T", because early in a run the figure is far below the rate seen.

**Top bar.** The gaps of the toolbar shrink so that the five entries and the indicator fit in 1024 px. With the longer text for a lost connection it may still wrap, which is acceptable: it happens only during a fault.

## Risks / Trade-offs

- [100 rows change twice a second] → rows are kept and only their cells change.
- [`tracking` goes to every client, also those on other views, about 7 kB twice a second] → the server sends all data to all clients already; PER-2 concerns live twins and its tests keep checking it.
- [At high s a package moves several positions between two messages] → the view shows the latest, as PLAN.md I-6 accepts.
