# Design

## Context

`SimulationService.newestRunIds` and loading a run by ID exist since the run list; `RunTexts` formats times, durations and numbers.

## Goals / Non-Goals

**Goals:** ANA-2 and PER-5 for this view.

**Non-Goals:** choosing which runs to compare; charts.

## Decisions

**D1 – Three columns, one per run**, each a card with the same lines in the same order and a button opening the run. A table would need its columns to be built from a list, which the table component does not do.

**D2 – Loading as in the run list:** the three newest IDs, then each run by ID, which also reports changes; loaded again when a run starts or ends.

**D3 – A running run is shown** among the three, marked "running"; its results are not shown as zeros. An interrupted run has expected 0 packages: its difference reads "-".

**D4 – The sign of the difference is kept**, with a minus sign before a negative value; the one-decimal text is computed in whole tenths.

**D5 – The navigation entry sits below "Runs"**, indented, and the run list has a button "Compare latest runs".

## Risks / Trade-offs

- [Browser behaviour differs from JVM tests] → checked in a real browser with 20,000 stored runs.

## Open Questions

None.
