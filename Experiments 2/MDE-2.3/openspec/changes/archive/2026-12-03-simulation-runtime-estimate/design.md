# Design

## Context

`gui.logic.RunForm` holds the values of the new-run form and their checks. The process tables live in the backend (`dtps.simulation.SlotType`), which the browser cannot use.

## Goals / Non-Goals

**Goals:** the estimate as plain, testable Java that follows the form without a server round trip.

**Non-Goals:** colour surcharges, retries or permanent failures in the estimate; an estimate for imported files.

## Decisions

- **`gui.logic.RunEstimate` computes from a `RunForm`** and returns nothing when there is none to show.
- **Cycle and transition counts of the six machines are constants of `DtpsUiConstants`.** A test compares them with `SlotType`, so that they cannot drift apart.
- **Only the values the formula uses decide whether there is an estimate.** A blank name or a bad seed does not hide it.
- **Floating point for the result**, since extreme recovery times exceed whole-number ranges in the browser.
- **Seconds with up to three decimals, trailing zeros dropped:** "89 s", "4.2 s", and still something to read at speed 10,000.
- **The view calls methods that take every field they depend on**, which is what makes them follow the input.

## Risks / Trade-offs

- [Long parameter lists in the view] -> contained in three methods of the form.
