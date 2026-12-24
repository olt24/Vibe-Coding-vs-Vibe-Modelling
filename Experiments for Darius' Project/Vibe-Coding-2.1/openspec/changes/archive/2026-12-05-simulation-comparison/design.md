# Design

## Context

`LiveDataService.runs$` holds every run with its slots and their results, updated four times a second while a run is active. `/simulation/comparison` is a title-only component. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Aggregations testable without a view; no further requests.

**Non-Goals:**
- Action logs, charts, comparing more than two runs, highlighting differences.

## Decisions

**Pure aggregations.** `comparison.ts` turns a run into the compared totals; formatting of throughput and downtime lives there too.

**Layout.** Two panels with the same values in the same order, so rows line up; below 700 px they stack. A panel's machine results are one block per machine with label and value: a table with eight columns would not fit half a window.

**Units.** Total downtime is shown in s as asked; per machine, downtime, plant and real duration keep the milliseconds of Table 4.3.

**Selection.** A small root service keeps each side's chosen run and whether it is expanded, so both survive navigation. A choice is a `simulationId` with its start time, because a restarted backend counts from 1 again.

**Options.** Runs are offered newest first with identifier, name and status. The same run may be chosen twice.

## Risks / Trade-offs

- [A long list of runs makes long option lists] -> Newest first; identifiers are shown.
