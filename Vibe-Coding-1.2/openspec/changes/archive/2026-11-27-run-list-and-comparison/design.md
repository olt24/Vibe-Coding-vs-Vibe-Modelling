# Design

## Context

Runs are stored by `RunStore` when they start and when they end; nothing reads them yet. A run without an end time is either the one going on or one that will never end. `RunService` knows the active run, but publishes it a moment after its row is committed and drops it a moment after its results are. The live connection sends a `run` message without an active run only on connect and when a run has ended.

## Goals / Non-Goals

**Goals:** a state that is never wrong, whatever happens while a request is answered; queries whose number does not grow with the number of runs.

**Non-Goals:** results beyond the compared figures (step 16); changes to the schema; filtering or sorting; the PER-5 timing (step 21).

## Decisions

**Interrupted is what is known; the rest without an end is active.** At its construction `RunService` reads the highest run ID stored: any run up to it without an end was left by an earlier start. Later runs without an end are interrupted only if this process gave them up without results, which it notes before it frees the run. `stateOf(id, hasEnd)` answers `ENDED`, `INTERRUPTED` or `ACTIVE`. A reader asks after its query, and the answer is right at every moment: a row read without an end belongs to a run that was active when read, unless it is one of the two kinds of interrupted. Alternative: comparing with the active run's ID. A run whose row is committed but not yet published, or whose results are committed between query and comparison, would show as interrupted. This relies on IDs only increasing (DAT-2) and on one process using the database, which the embedded H2 file enforces.

**Reading in `analysis/`.** A `RunReader` holds the queries, each a constant with bound parameters (SEC-2). A page is two statements: a count, and one join of `simulation_run` with `simulation_parameters`, ordered by ID descending with limit and offset. The recent runs use the same summary query with a limit of 3, and one run one query by ID. IDs increase with creation, so ID order is "newest first" and uses the primary key. The writer stays `RunStore`.

**Figures.** The number of machines with m ≠ 1.0 is counted in Java from the six exact decimal columns of the parameter vector. Packages per hour is the stored real throughput, which is N ÷ (T ÷ 60). The difference in % is computed by the backend, so that the API is where it is defined and tested; the UI adds sign and rounding, and shows a value that rounds to zero without a sign.

**API errors.** `page`, `size` and the ID are taken as text and checked by FT-DT, so that every refusal has a `{"message"}`. An ID that is not a positive whole number within the range of a run ID is "Run not found" like any unknown one.

**One way to load in the UI.** The three views share a small function that reloads on three things: another key (page or ID), a change of the runs, and "try again". A newer request replaces one under way. Data of another key is never shown as the new one's; a failed reload keeps the data of the same key.

**What counts as a change.** From the `run` messages: every one without an active run, and every one naming another active run than the one before. Because the backend sends the former only on connect and at the end of a run, this also catches a run that was never seen active. A lost connection returning is a trigger of its own: during a run the backend then names the same run again, and verification found that the views did not reload. Progress messages of the same run change nothing in these views. Alternative: `runEnded`, which is not sent for a run whose results were not stored, nor to a client that was away.

**Pages in the address.** `/runs?page=2`, counted from 1, so that reload, Back and links keep the place.

## Risks / Trade-offs

- [`COUNT(*)` and a large offset cost more with many runs] → bounded and index-ordered; PER-5 is measured in step 21.
- [A run starting between the count and the page query shifts the page by one] → the views reload on that start anyway.
- [An active run shows no figures in the comparison, although they are known while it runs] → they are not stored results; the simulation view shows its progress.
- [Reload on every connect and run end] → one or two small requests per open view.
