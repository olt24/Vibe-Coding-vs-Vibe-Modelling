# Design

## Context

See proposal.md. The "UI-only computations" decision of `PLAN.md` applies.

Observed:

- The new-run form is the page `SimulationOverview`; every field is a page parameter (`speedEntry`, `errorChanceEntry`, `recoveryEntry`, `redEntry`, `blueEntry`, `orderEntry`, `fullRun` and the six `use…` checkboxes), so a template getter that reads them recomputes whenever one changes.
- `gui/logic/SimulationForm` already parses whole numbers (`parseWhole`, -1 for anything else), knows the slot keys in line order and `RANDOM`/`COLOR_SORTED`; the error chance is a whole percent from 0 to 100, the recovery time whole seconds, the speed one of the presets.
- Table 4.1 lives in the backend's `SlotKey`, which is erased and so cannot be used by the frontend; its cycles are 4,000 (sortingLine), 7,000 (the two grippers), 4,000 (conveyorBelt), 12,000 (multiProcessing) and 10,000 ms (highBay), summing to 44,000, with 4, 6, 3, 6, 9 and 8 transitions, 36 in all. Frontend tests see the backend classes, so a test can compare the copy.
- The AC-11 numbers check by hand: 2 × 44,000 + 2 × 500 = 89,000 ms; 20 × 12,000 + 20 × 9 × 0.1 × 10,000 = 420,000 ms, ÷ 100 = 4,200 ms.

## Goals / Non-Goals

**Goals:**

- The estimate as plain, JVM-tested Java with exact arithmetic where the inputs allow it.
- A form that shows it live without any command.

**Non-Goals:**

- Changing the checks of the form, how a run starts or the simulation itself.

## Decisions

**Table copy.** `RunEstimate` holds `CYCLE_MS` and `TRANSITIONS` arrays in the line order of `SimulationForm.SLOT_KEYS`. A test compares each entry with `SlotKey.cycleMs()` and `transitions().size()` and the totals 44,000 and 36.

**Arithmetic.** The error term is N × transitions × percent × recoverySeconds × 10 ms (percent ÷ 100 × seconds × 1,000 ms), an integer for whole inputs. The inputs go up to 2³¹, so the products can leave the range of a `long`: the estimate is computed in `double`, which is exact for every realistic value (below 2⁵³) and does not overflow for the extreme ones. The flag compares plant > 600,000 × speed in `double`, exact in the same range; "just below and above" is tested with a plant time of 600,000 × speed and one more millisecond.

**Which slot gives the cycle.** For a partial run the slots are scanned in line order and a slot wins only with a strictly larger cycle, so the earlier slot (the sorting line over the conveyor belt) wins a tie; the two grippers tie with the same 6 transitions.

**Swaps.** If the sorting line takes part: RANDOM ⌊N ÷ 2⌋ + 1; COLOR_SORTED with red and blue both above 0, 2; otherwise 1.

**No estimate.** `RunEstimate.estimate(...)` returns an empty array unless red and blue are whole numbers with N ≥ 1, a full run or at least one machine, the error chance a whole number from 0 to 100, the recovery time a whole number, the speed a preset and the order one of the two; the form shows a note and no times. (An entry that the form's check would refuse also gives no estimate, so the estimate never describes a configuration that cannot start.)

**Text.** Seconds are the milliseconds divided by 1,000, rounded half up to two decimals and written without trailing zeros: `89 s`, `4.2 s`, `0.01 s`, `420 s`. A value of 10¹² s or more is written `more than 1000000000000 s`, so no exponent notation appears. The flag reads `The estimated real time is above 10 min.`

**Page.** `SimulationOverview` gets getters for the plant line, the real line, the flag and the note, all reading the parameters; they are used once each in the `.gui` file, below the workpiece row. They return the same string while nothing changes (strings compare by value, so no cache is needed).

**Tests.** Plain JVM tests: AC-11's two estimates, each swap case, the largest cycle, the tie between sorting line and conveyor belt, the grippers, no sorting line, an error chance of 0 and 100 %, the flag at exactly 10 minutes, one millisecond above and below, the empty cases, the text rounding and huge values without overflow, and the comparison with `SlotKey`. Mock tests of the page: the defaults show 89 s and 89 s, then the second AC-11 configuration shows 420 s and 4.2 s, the speed changes the real time, the flag and the note. Browser check: AC-11 in the form.

## Risks / Trade-offs

- [The frontend copy of Table 4.1 can drift from the backend] → the comparison test with `SlotKey`.
- [Doubles for huge inputs] → exact up to 2⁵³ ms; the extreme values only need to be finite and not wrong in sign.
- [The estimate shows nothing for a half-typed field] → intended: a note says that there is no estimate yet.
