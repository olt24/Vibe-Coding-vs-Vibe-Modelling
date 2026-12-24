# Design

## Context

`NewRunForm` holds all parameters as state of text and boolean fields; `RunForm` reads them. The cycle times and transition counts live in the backend's `SlotProcess`, which the frontend cannot use.

## Goals / Non-Goals

**Goals:**
- The rules of MOD-9 as plain Java.

**Non-Goals:**
- Estimating consumption or throughput; counting colour surcharges, retries' repeated transitions or permanent failures.

## Decisions

**Logic.** `gui.logic.RunEstimate` takes the form's entries and gives the plant time in ms, or nothing; it holds the six cycles and transition counts of Table 4.1 in line order, and a test compares them with the backend's processes. Arithmetic is in `double`, so large counts cannot overflow.

**View.** `RunEstimateView` inside `NewRunForm` receives the entries the estimate depends on and shows the line and, behind a guard, the flag. Times are shown in seconds with one decimal where needed, rounded half up; the flag compares the unrounded real time with 600 s.

## Risks / Trade-offs

- The cycle table exists twice; the comparing test guards it.
