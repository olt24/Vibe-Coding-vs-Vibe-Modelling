# Design

## Context

`simulation_run` holds each run's parameter vector as seven decimals with one place, in the order of OPT-3 step 2, and its generated packages and total energy, which stay null until it ends. T is in `simulation_parameters` as days, hours and minutes. One `java.util.Random` bean exists and the engine draws colours from it. The start request reads its body itself, so that every fault gets FT-DT's own message, and `SameOriginFilter` already guards every POST.

## Goals / Non-Goals

**Goals:** OPT-3 as written, with exact ties; time well within PER-4; a computation testable without a database or Spring.

**Non-Goals:** the panel (step 18); the configured seed (step 20); caching or storing suggestions; PER-5 (step 21).

## Decisions

**Three parts.** `optimization/` holds the computation (plain Java: candidates, neighbours, predictions, best per goal), a repository that reads the stored runs, and a service that joins them. The controller sits in `web/` like the others. Both constants are in one class in `optimization/`.

**Whole tenths.** Vectors are `int` tenths, and distances are compared as sums of squared differences, which orders them as the Euclidean distance does and is exact. A candidate's value is drawn as `low + random.nextDouble() × (high − low)` and rounded half up to tenths: "drawn uniformly and rounded", so the two ends come up half as often as the values between.

**One pass over the runs.** The candidates are created first. One query joins each run's vector, generated packages, total energy and T; for each row, every candidate keeps it only if it is among its 5 nearest so far, compared by (distance, ID). Comparing the ID as well makes the result independent of the order of the rows. Memory is 1000 × 5 entries whatever the number of runs; the work is at most 20 million small distances at 20,000 runs. A null figure reads as 0. Alternatives: loading all runs first, which OPT-3 does not need; letting the database find neighbours, which is 1000 queries.

**Exact ties.** Predictions are compared as exact fractions. Floating-point means are not enough: runs of T = 150 min with 80, 80, 80, 80, 84 packages and with 80, 81, 81, 81, 81 have the same mean, which comes out as 32.32 and 32.32000000000001, and the last bit would decide step 4. In a sample of five-run groups, most totals shared by several groups split like this, so it can happen with ordinary runs. Each candidate's neighbours are therefore put over one denominator, the product of their durations: packages are whole numbers, and a stored energy is taken as the exact value of its double. In energy per package, energy over packages, the denominators cancel. Fractions are compared by cross-multiplying, and each is rounded to a double only for the answer. A later candidate replaces a goal's best only if strictly better. The cost, a few operations per candidate once per request, is small beside the pass over the runs. Alternatives: adding the values in a fixed order, which only makes identical figures agree; comparing with a tolerance, which would call small real differences ties.

**The basis run.** Its parameters are read with their own query: T, s, g and m. The one-run reader would also add up all its packages, up to 525,600 rows, for nothing. So a request makes two queries: this one and the pass over all runs.

**Request.** Checked like the start request: JSON content type (a page of another origin cannot send it unasked), a bounded length, an object with exactly `fixG` and `fixedMachines`. A repeated machine name means the same as naming it once. The body is checked before the run is looked up.

**Answer.** `suggestions` is an object keyed by goal, so that the panel picks a goal without searching. Predictions are unrounded numbers.

**Shared generator.** The request draws from the bean without holding a lock. A run going on at the same time draws colours in between, which changes which numbers each gets, not their distribution; the same sequence of operations is a matter of step 20.

**Fixture.** `src/testFixtures/java`, by Gradle's `java-test-fixtures` plugin, used by `test` now and by `testApp` in step 21. It inserts complete ended runs (run, parameters, six machine results, packages) in batches with bound parameters, with varied parameters from a seed, so that neighbours are as spread out as real ones.

## Risks / Trade-offs

- [Active and interrupted runs count as 0 energy, so candidates near them can win "least energy"] → that is OPT-3 and I-14; tested and stated in the README.
- [A run with 0 packages gives 0 energy per package, the best possible] → also as OPT-3 says.
- [The pass costs time in proportion to the runs] → PER-4 is tested with 20,000 runs against a file database.
- [Several requests at once each do the full work] → a single analyst's tool; no limit is asked for.
