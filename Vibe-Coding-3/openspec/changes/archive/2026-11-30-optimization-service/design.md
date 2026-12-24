# Design

## Context

`simulation_run` already stores the parameter vector of OPT-3 step 2 in seven `DECIMAL(3, 1)` columns, the generated packages and the total energy; the last two are null until a run ends. `simulation_parameters` holds the configured duration parts and speed. `RunParameters` keeps g and the multipliers in tenths and knows the vector order. `RandomConfig` provides the one `java.util.Random`. PLAN.md I-14, I-21 and the Decision "Random numbers" are binding. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- The algorithm is testable with hand-made runs and a scripted random generator, without a database.
- Ties are decided by the rules, never by rounding.
- PER-4 holds with room to spare.

**Non-Goals:**
- The panel in the UI and copying a suggestion (step 18).
- Fixing the random seed by configuration (step 20).
- Changing how predictions treat runs without results: I-14 settles it.

## Decisions

### Three parts
In `optimization/`: a pure `Optimizer` (base parameters, fixed set, past runs, random generator → three suggestions), a `RunHistory` that reads the database, and a controller with a body parser. Only the history knows SQL and only the controller knows HTTP.

### Reading the runs
One query for the parameters of the run asked about, which also answers whether it exists, so an unknown ID costs no more. Then one query without any values, prepared like every statement, that reads all runs in ID order: the seven vector columns, generated packages, total energy and the three duration parts. Each run is reduced at once to seven tenths and its two rates per hour (`generated × 60 ÷ T` and `energy × 60 ÷ T`, T in minutes; 0 for null), kept in flat arrays. The values of the run asked about come from the same vector columns, so no JSON is read.
Alternative: a query per candidate that orders by distance — rejected: 1,000 queries, each sorting 20,000 rows. Alternative: keeping the history in memory between requests — rejected: it adds a cache to keep right for a computation that is fast without it.

### Distances
The squared distance of the tenths, an `int`. It orders runs as the Euclidean distance does and ties exactly.

### Keeping the K best
For each candidate one scan in ID order keeps up to 5 entries sorted by distance. A new run enters behind all entries that are not farther, and when 5 are held only if it is strictly nearer than the last. So of equally distant runs the lower ID stays. 1,000 candidates over 20,000 runs are 20 million distances.
Alternative: sorting all distances per candidate — rejected: far more work, and PLAN.md asks for the scan.

### Same runs, same prediction
Adding the same decimals in another order can change the last bit, and then "the earlier candidate wins" would depend on distances that have nothing to do with the prediction. So the selected rates are sorted by value before they are added. A candidate replaces the best of a goal only if it is strictly better.
Alternative: comparing with a tolerance — rejected: it would make unequal predictions tie.

### Drawing
For each free value `round(low + nextDouble() × (high − low))` in tenths, with 10 to 50 for g and 5 to 20 for a multiplier. This is the SRS rule "drawn uniformly, rounded to one decimal", so the two ends of a range are half as likely as other values. All candidates are drawn before the runs are compared.

### Body
Read as run parameters are: exact fields, strict JSON, at most 4,096 characters, and only `application/json`, so a page of another site cannot make a browser send it without asking. A machine named twice is fixed once. The body is checked before the run is looked up.

### Synthetic runs
A test class inserts any number of complete runs, with parameters, six machine results, consistent series and one record per generated package, in batches in one transaction, from a seed. The PER-4 test fills a database file with it, closes it, and only then starts the application on that file, so the measured request is the first one, with nothing cached.

## Risks / Trade-offs

- [A run without results counts as 0 energy, so where such runs are nearest, "least energy" suggests a candidate predicted at 0] → this is I-14; the predictions are shown with every suggestion, and the README says it.
- [A run that is active draws colours from the same generator while candidates are drawn] → intended by the Decision "Random numbers"; step 20 compares equal sequences of operations.
- [PER-4 depends on the machine] → the test prints the measured time, so the margin is visible.
