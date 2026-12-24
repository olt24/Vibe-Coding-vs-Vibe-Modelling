# Spec Delta

## ADDED Requirements

### Requirement: Simulated machines in the run message
Besides the status, a `run` message SHALL carry `machines`: during a run the six simulated machines in process order, each with `machineName`, `state` (IDLE, RUNNING or OVERHEATED, MOD-9), `stateName` of Table 4.2, `heldPackage` (`id` and `colour`, or null), `heatLevel`, `overloadPercent` (heat level as % of `HEAT_THRESHOLD`) and `overheatingCounter`; without a run, null. All SHALL describe the same simulated instant as the status.

#### Scenario: Start of a run
- **WHEN** a run has just started
- **THEN** the message shows `SortingLine01` RUNNING in state `Running` with package 0, and the other machines IDLE without a package

#### Scenario: Completed package
- **WHEN** a package has been completed
- **THEN** no machine holds it any more

#### Scenario: Without a run
- **WHEN** no run is active
- **THEN** `machines` is null, and `GET /api/simulation` has no such field at any time

### Requirement: Simulated activity
While a run is active, the backend SHALL record every second whether each simulated machine is RUNNING, whether or not a client is connected, keeping the run's latest 60 samples apart from the live ones (PLAN.md I-7). Each entry of an `activity` message SHALL have `simulated`: `{"runId": n, "running": [...]}` with the active run's samples, oldest first, or null without a run or before its first sample. `running` SHALL go on holding the live samples.

#### Scenario: During a run
- **WHEN** a run has been active for some seconds
- **THEN** a newly connected client receives the live samples and the run's simulated samples

#### Scenario: Next run
- **WHEN** a run ends and another starts
- **THEN** the simulated samples of the new run hold none of the old one

#### Scenario: After the run
- **WHEN** no run is active
- **THEN** `simulated` is null, and the live samples cover the time of the run without a gap
