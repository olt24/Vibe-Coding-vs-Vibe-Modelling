# Proposal

## Why

A run can take much longer than the user expects: a full run of 44 seconds of plant time per workpiece, speed 1 and a high error chance can last hours. SRS SIM-2 asks the new-run form to show, while the user configures a run, its estimated plant time and real time, and to flag a real-time estimate above 10 minutes; MOD-9 gives the formula.

## What Changes

- The new-run form of the simulation overview shows two lines, the estimated plant time and the estimated real time, which change as the user edits any field the estimate depends on (full run or the machines, the workpieces, their order, the error chance, the recovery time, the speed).
- Plant estimate (MOD-9) = workpieces N × cycle, where the cycle is 44,000 ms for a full run and the largest selected cycle for a partial run; plus 500 ms × the swaps if the sorting line takes part (RANDOM: ⌊N ÷ 2⌋ + 1; COLOR_SORTED with both colours: 2; otherwise 1); plus N × transitions × error chance (a fraction) × recovery time, with 36 transitions for a full run and otherwise those of the slot with the chosen cycle (on a tie the sorting line's). The red and blue surcharges of Table 4.1 are not part of it. Real estimate = plant estimate ÷ speed.
- A real-time estimate above 10 minutes is flagged with a message.
- With no machine or no workpiece selected, or with an entry that cannot be read, no estimate is shown.
- The estimate is plain Java in `gui/logic`, with its own copy of the six cycles and transition counts of Table 4.1, which a test compares with the backend's `SlotKey`.

Out of scope: the maintenance time-planning view (step 20); no change to how a run is started or simulated.

## Capabilities

### New Capabilities

- `simulation-estimate-rules`: the plant and real time estimate of a configuration and the 10-minute flag.
- `simulation-estimate-form`: how the new-run form shows the estimate, the flag and the empty case.

### Modified Capabilities

None.

## Impact

- Frontend only: a helper class `RunEstimate` in `frontend/src/main/java/gui/logic`, `UiConstants` for the 10-minute limit, a change to `gui/simulation/SimulationOverview.gui` and its Java class, tests in `frontend/src/test/java`. No model or backend change.
