## Why

The engine simulates a run, but nothing turns it into the results of SRS Table 4.3 that are stored, shown and learned from. The table also asks for two energy series, of which the model keeps only one.

## What Changes

- `ftdt.sim.RunResults` computes every value of Table 4.3 for a running, finished or stopped run, with the configured duration T.
- The engine notes the energy used per simulated hour for the whole run and per simulated minute for the most recent 300 minutes.
- `SimulationRun` gets a second list, `energySeriesMinutes`, which `RunStore` stores together with the hourly series.
- Out of scope: starting and storing runs from the application (step 13), any UI.

## Capabilities

### New Capabilities

- `run-results`: which results a simulation run yields and how each is defined.

### Modified Capabilities

- `run-storage`: the results stored at the end of a run include both energy series.

## Impact

- `models/Ftdt.umlp`: one new list attribute. The schema changes, so a local database in `backend/data/` has to be set aside.
- Backend: `RunResults`, energy history in `SimulationEngine`, `RunTotals`, `RunStore`, `SimulationRunDbObserver`; tests, including the frontend sync test that builds results.
