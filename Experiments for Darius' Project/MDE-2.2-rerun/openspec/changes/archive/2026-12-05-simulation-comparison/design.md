# Design

## Context

`Simulation` already holds status, mode, duration, total and average consumption and the number of machines; each slot holds its result. Average throughput, total downtime, processed workpieces and errors exist per machine only. `SimulationComparison` is an empty page. The details view of a run (`SlotResultView`) shows the real duration in s only.

## Goals / Non-Goals

**Goals:**
- Aggregates as plain Java, testable on the JVM.

**Non-Goals:**
- Comparing more than two runs, charts, highlighting of differences, export.
- New attributes in the model or changes in the backend.

## Decisions

**Aggregates are computed in the frontend** by `gui.logic.RunComparison` from the run's slot results. They are display values of this view only; storing them would add model attributes that Table 5.1 does not have.

**Composition.** The page passes a copy of its growing list to `ComparisonBoard`, which holds both choices. Each side shows its chosen run through a loop over a list of at most one run, so that a new choice builds the side anew (and collapsed). `ComparedRun(run)` shows the values and the expand button; `ComparedMachine(slot, config)` one machine, with `ComparedResult` behind a guard for the result, so that its values are read by attribute path.

**Own result component.** The comparison needs the real duration in ms as well as in s, so it does not reuse `SlotResultView`.

**Choices** are dropdowns of all runs, newest first, labelled with name and identifier. The status is not part of the label, so the options only change when runs appear.

**Side by side** is a wrapping row of two columns; on a narrow window the second goes below the first.

## Risks / Trade-offs

- Whether values computed over several results refresh while a run is going, and whether later runs appear in the dropdowns, depends on the browser; both were checked there and work.
