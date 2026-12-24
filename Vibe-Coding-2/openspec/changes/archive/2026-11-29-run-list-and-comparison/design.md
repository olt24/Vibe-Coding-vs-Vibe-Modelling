# Design

## Context

`RunRepository` only writes: a row in `simulation_run` and one in `simulation_parameters` at the start, and the results, machine results and packages when a run ends. Results columns are null until then, also `expected_packages`. `real_throughput` is N ÷ (T ÷ 60), the packages per hour of I-16. There is no column for a run's state. The backend knows the active run through `RunFeed`. The UI learns of starts and ends over the live connection (`run$`, `runEnded$`). A test (`SqlRulesTest`) allows only constant SQL with bound parameters.

## Goals / Non-Goals

**Goals:**
- A state that is right also while a run starts or ends.
- Each request costs a fixed number of queries, whatever the number of runs.

**Non-Goals:**
- Results, charts and optimization (steps 16 to 20).
- Measuring PER-5 with 20,000 runs (step 21).

## Decisions

### Interrupted is what an earlier start of the backend left unfinished
When the repository is created, before any run can start, it reads the highest run ID. A run without an end is `INTERRUPTED` if its ID is at most that, and `ACTIVE` if it is higher: this process created it, and a run of this process lacks its end only until that is stored.

Comparing with the active run of `RunFeed` was rejected. The run service publishes a run just after its row is committed and the table is read at another moment, so a run that is starting or ending could be called interrupted. No order of the two reads closes every gap.

If storing an end still fails when the backend stops, that run counts as active until the backend is gone, and as interrupted afterwards.

### Reading in the repository, with one query each
`RunRepository` gets the reading methods and small records for what they return. The list is one `COUNT(*)` and one query joining `simulation_run` with `simulation_parameters`, ordered by ID descending with `OFFSET ? ROWS FETCH NEXT ? ROWS ONLY`; the recent runs and a single run are one query each. No query reads a series or the packages. The count of changed multipliers is made from the six `param_` columns, comparing decimals exactly. The two queries of the list are not one snapshot: a run starting between them can make `total` one more than the page shows, and the next refresh settles it.

The single run's parameters come from `simulation_parameters`, whose multipliers are the stored JSON object.

### `RunsController`
`/api/runs`, `/api/runs/recent` and `/api/runs/{id}`. Page and size are read as text and checked, so that every wrong value gets a message. The ID is also text: what is not a positive number is simply no run, 404. A database failure becomes the usual 500 with a message only.

`differencePercent` is worked out by the backend, so that it is one value, tested at the API; the UI formats it.

### One signal for "the runs have changed"
A root service `RunChanges` gives an Observable that emits at once, then when the active run's ID changes, when `runEnded` arrives, and each time the connection is established. That includes the first time after a page is opened, so such a page loads twice: a run can end between the first load and the connection, and nothing else would tell of it. Each view loads on every emission with `switchMap`, so a newer load replaces one still under way. A run too short to be seen as active still sends `runEnded`. A failed load is caught inside the `switchMap`; the view keeps what it has and says that loading failed.

### Views
- Three standalone components under `runs/`. Routes in this order: `runs`, `runs/compare`, `runs/:id`.
- The list keeps its page in the query parameter `page`, counted from 1, so back, reload and links work.
- The comparison is a table with one column per run and one row per value, which reads side by side and scrolls sideways within itself on a narrow screen.
- One navigation link, "Runs"; the comparison is linked from the list and back.
- Start times are shown with `DatePipe` as `yyyy-MM-dd HH:mm:ss`, in the browser's time zone; durations with the existing h:mm:ss format, to the nearest second.

## Risks / Trade-offs

- [`OFFSET` gets slower on far pages] → 20,000 rows by primary key are quick; step 21 measures it.
- [Several views refresh at once on every start and end] → Each is one or two small requests.
