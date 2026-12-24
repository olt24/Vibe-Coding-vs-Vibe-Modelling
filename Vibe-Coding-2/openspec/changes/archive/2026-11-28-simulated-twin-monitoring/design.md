# Design

## Context

`SimulationService` publishes an immutable `RunStatus` after every 100 ms tick; `LivePush` serialises it for `run` and reads the live twins for `liveTwins` and `activity`. The engine already gives a `MachineStatus` per machine. Every package that is not completed is held by exactly one machine, because creation and each transfer put it into one in the same instant. In the frontend the cards and the details dialog are built around a live `Twin`; the schematic already takes only names and states.

## Goals / Non-Goals

**Goals:**
- At no moment can the view show data of one kind under the label of the other.
- Cards, charts and schematic stay the same elements when the view switches.

**Non-Goals:**
- The tracking view and its list of packages (step 14).
- Showing simulated values of the Table 3.1 attributes; simulated twins have none (I-8).

## Decisions

### The machines are part of `RunStatus`
`RunStatus` gets `machines`, a list of a small record `RunMachine`, built from `engine.machines()` on the run thread where the other values are taken, so all are of one simulated time. The `run` message and `GET /api/simulation` stay one form. A second message for machine data was rejected: two messages could show different moments. Six small entries every 100 ms cost nothing noticeable.

### Two activity histories, and each entry names its source
`LivePush` keeps the live history and a second `ActivityHistory` for the simulated twins, with the ID of the run it belongs to. Both are written only on the push timer thread. `activity` entries carry `runId`: the message stays an array, and a client can tell for certain what it was given. A client shows samples only if their `runId` is that of the twins it shows (null for live). Without the tag, the samples and the `run` message that arrive around a start or end would have to be trusted to match.

The message is built when it is sent: if the status says running, the simulated samples if they are of that run, otherwise six empty lists with its ID; else the live samples.

### The timer notices that the shown twins change
Each 200 ms tick compares the running run's ID (or none) with that of the tick before. On a change it restarts the simulated history for a new run and marks the activity as missing for all clients. The 1 s sampling uses the same method before it samples, so a sample can never go into the history of another run. A run that starts and ends between two ticks changes nothing in what is shown.

### The outbox sends the run first
The order becomes `run`, `liveTwins`, `activity`, `runEnded`. A new client then knows of an active run before it has anything it could show as live; it counts as connected only with the twins. `runEnded` stays after `run`.

### The frontend maps both kinds to what is shown
- `LiveConnectionService.activity$` gives `{runId, samples}`.
- The monitoring component derives one list of `{machineName, state, summary}` from either the live twins or `run.machines`, plus the samples whose `runId` matches. The card takes this model and no longer a `Twin`, so it cannot mix the two. Cards are tracked by machine name, so switching updates them in place.
- "A run is active" is taken from `run$` only, as in step 12.
- The details dialog combines `state$`, `liveTwins$` and `run$` itself, as it does now.

### Package markers
A node that holds a package draws, at the right end of its state line, a rounded rectangle in the package's colour with the ID in it; the state text moves left to make room. The rectangle is wide enough for six digits (the longest run has 525,600 packages). A black outline inside a white one separates it from grey, green and red nodes, so that a red package on a red node is still seen. The text is white on red and blue and black on white. The legend is an HTML list beside the SVG, below it on narrow screens, sorted by ID, with each colour also written as a word.

### The label
The line above the cards says "Showing live twins" or "Showing simulated twins of run N", with a different icon and background, and is a polite live region, so a change is also read out. It does not get `role="status"`: that is the lost-connection notice.

## Risks / Trade-offs

- [A browser drawing at most five updates a second skips short simulated states at high s; a package may pass a machine unseen] → Inherent in I-6; the values shown are always one moment of the run.
- [After a reconnect the old run could be shown for the moment between two messages of one burst] → It is marked as out of date until the twins arrive, which now come after the run.
