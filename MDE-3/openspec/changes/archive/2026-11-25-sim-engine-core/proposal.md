# Proposal

## Why

The digital twin predicts throughput and energy by simulating the line (SRS chapter 4). Everything after this step (overheating, run results, run control, the simulation UI and the optimization) is built on an engine that moves packages through the six machine state machines in simulated time and integrates energy. It is built first as plain, testable Java, independent of pacing, database and UI.

## What Changes

- New plain-Java classes in `ftdt.sim`: a table-driven model of the six state machines (SRS Table 4.2), the six transfer edges (Table 4.1), packages with a random colour, a shared random source, and a discrete-event `SimulationEngine` that is advanced to a simulated time in milliseconds.
- The engine implements package creation (at time 0 and every g minutes, waiting while `SortingLine01` is occupied), instantaneous transfers, timed activities scaled by the machine multiplier, "when" exits (first that holds wins), energy integration in Wh, package completion at `HighBay01`, the twin state (IDLE/RUNNING) and the end of a run (`finish()`).
- The engine exposes read-only accessors for states, held packages, packages with times and transfer counts, per-machine energy and processed steps, and package counts per colour.
- The random seed is read from `FTDT_RANDOM_SEED`.
- Out of scope: heat and overheating (step 11), result computation (step 12), pacing and persistence (step 13), any UI.

## Capabilities

### New Capabilities
- `sim-engine`: the simulated production line: machine state machines, package flow, timing, energy and run end, reproducible with a fixed random seed.

### Modified Capabilities

(none)

## Impact

- Backend only: new classes in `ftdt.sim` (all `@jsweet.lang.Erased`) and unit tests. No model change, no schema change, no frontend change.
- Covers MOD-1 to MOD-4, MOD-7 to MOD-10, SIM-11, AS-2, AC-2, AC-3. Runs are valid only while no machine receives more than 20 packages (heat comes in step 11).
