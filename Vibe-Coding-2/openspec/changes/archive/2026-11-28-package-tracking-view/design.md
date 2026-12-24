# Design

## Context

The engine keeps every package of a run; each knows its colour, creation and completion time and its position (0 to 6) on the path. It belongs to the run thread alone. After every 100 ms tick the run service publishes an immutable `RunStatus` that other threads read. `LivePush` has one timer thread; each client's `ClientOutbox` keeps flags of what the client is missing and builds messages when it sends them. A run of 365 days creates up to 525,600 packages.

## Goals / Non-Goals

**Goals:**
- The cost of the tracking data does not grow with the length of a run.

**Non-Goals:**
- Sending tracking data only to clients that show it: the socket takes nothing from clients.
- Paging through older packages.

## Decisions

### Running totals in the engine
The engine counts colours when it creates a package and adds up lead times when one completes, and gives the latest n packages as a copy of the end of its list. So a tick costs the same at the end of a long run as at its start. Counting over all packages each time was rejected: half a million packages ten times a second on the run thread would slow the run itself. `results()` keeps working these values out from the packages, which gives the tests an independent value to compare with.

### A snapshot beside the status
The run service builds an immutable `RunTracking` record on the run thread, where it builds `RunStatus`, and publishes it in a volatile field; `RunFeed` gets `tracking()`. All of it is of one simulated time. Machine and progress are worked out there from the position (I-19), so the browser only shows them. It is built at every update, as the status is, although it is sent only half as often at most: 100 small objects ten times a second cost nothing noticeable.

It is not part of `RunStatus`, because that would put 100 packages into `GET /api/simulation` and into every `run` message.

When the run is no longer active, the feed gives the empty form (`runId` null, empty list, zero counts, null statistics), so the message never describes a run that has ended.

### One more flag in the outbox
The push timer gets a 500 ms task that, while a run is active, marks `tracking` as missing for every client. A new client misses it too. A client's send loop sends it after the activity and before the ended runs. As with `run`, a slow client gets the latest data and skips the rest, so what waits for it stays bounded. A message marked just before a run ends can be built after it and then has the empty form.

### Frontend
- `LiveConnectionService.tracking$`: the latest data, null until the first.
- The view takes "a run is active" from `run$`, as every view does, and shows tracking data only if its `runId` is that of the active run. Until the first matching message, within 500 ms of a start, it says that it is waiting for the packages.
- A plain HTML table tracked by package ID, so that rows stay the same elements while they move down. At most 100 rows of text twice a second need no virtual scrolling or table library.
- Progress is shown as a whole percentage with a small bar. The shares of 7 round to 0, 14, 29, 43, 57, 71 and 86 %, all distinct.
- The three package colours become variables in the global styles, used by the schematic and the table. The colour is always written as a word too.

## Risks / Trade-offs

- [About 8 KB to every client twice a second, whether or not it shows the view] → A few kilobytes a second on a local network; the push latency tests still hold the PER-2 limit.
- [At high s a package can pass positions between two messages] → Each message is one real moment of the run (I-6).
