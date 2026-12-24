# Design

## Context

Every run stores at its start the parameter vector of OPT-3 in seven decimal columns, and its parameters with the parts of T; results are added when it ends. `RunParameters` holds a run's parameters and gives the vector in the order of OPT-3, which is not process order. One `java.util.Random` bean draws the package colours on the run thread. `RunParameters.parse` reads request bodies strictly.

## Goals / Non-Goals

**Goals:**
- The computation is pure code: given the run, the fixed values, the stored runs and a `Random`, it gives the suggestions. It is tested with hand-computed numbers and no database.
- Ties are exact, both between distances and between predictions.

**Non-Goals:**
- Better search than OPT-3 describes, or caching between requests.
- The UI (step 18) and the configurable seed.

## Decisions

### A package `optimization` with a small reading interface
`Optimizer` (pure) creates the candidates, predicts them and picks the best. `PastRun` is what it needs of a stored run: ID, vector, packages per hour and energy per hour, the two worked out once when it is read. `PastRuns` is the interface the repository implements, as it implements `RunStore`: the parameters of one run, and all past runs. `OptimizationService` puts them together with the shared `Random`. Reading one run's parameters does not use `find`, which would also total its package records.

### Whole tenths
Vectors are `int[7]` in tenths. The squared distance is then an exact `int`, and comparing squares orders like comparing distances, so no square root is taken. A candidate value is `round(10 × (low + random.nextDouble() × (high − low)))`: uniform and then rounded, as OPT-3 says, which makes the two ends of a range half as likely as the values between them.

### The 5 nearest in one scan
For each candidate one pass over the past runs keeps the best 5 in a small sorted array, ordered by (distance, ID); nothing else is kept or sorted. That is 20 million cheap comparisons for 20,000 runs. A spatial index would be more code for no needed gain.

### Equal neighbours give equal predictions
A sum of doubles depends on the order of adding. The 5 values are sorted before they are added, so two candidates whose neighbours have the same values get identical predictions, whichever runs they are and in whatever order they were found. A later candidate replaces the best only if it is strictly better, so equal ones go to the earlier. This matters in practice, as equal parameters give equal results and many candidates share their neighbours.

### One query for the past runs
All runs are read with one constant query joining `simulation_run` and `simulation_parameters`, for the seven vector columns, the two results, which are null without an end, and the parts of T. It runs once per request. Generated packages per hour is `generated × 60 ÷ T in minutes`, as the stored real throughput is.

### Request and response
The body is read as strictly as the start request: one JSON object, exactly the two fields, no duplicates, nothing after it; only `application/json` is accepted, so that a page of another site cannot send it unasked. The run is looked up after the body is found valid. The suggestions are an array in the order of the goals, and `parameters` is a `RunParameters`, so it can be sent to the start request as it is.

### The fixture
`SyntheticRuns` in the test sources inserts any number of ended runs, each with parameters, six machine results and a few package records that agree with its totals, over a given JDBC connection and in one transaction. It is public, so that the later timing test of the UI (step 21) can use it once its source set is given the test classes.

## Risks / Trade-offs

- [I-14 counts a run without results as 0 packages and 0 energy] → As decided: an interrupted or still active run can make parameters near it look energy-saving. It is how the requirement is read, and the README says so.
- [The shared generator is also drawn from by an active run] → Harmless without a seed; with a fixed seed, results repeat only without concurrent use.
- [Each request reads all runs] → One query of 20,000 narrow rows is well within the limit, which a test measures.
