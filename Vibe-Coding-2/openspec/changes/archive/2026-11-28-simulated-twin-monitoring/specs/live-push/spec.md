# Spec Delta

## MODIFIED Requirements

### Requirement: Activity samples
Once a second the backend SHALL sample whether each live twin, and during a run each simulated twin, is RUNNING, whether or not a client is connected. It SHALL keep the last 60 of each kind apart, the simulated ones empty at each run start (I-7), and send every client once a second the simulated ones during a run, else the live ones: the six machines in process order as `{machineName, runId, samples}`, booleans oldest first, with `runId` null for live ones.

#### Scenario: Running machine
- **WHEN** a machine becomes RUNNING
- **THEN** the later `activity` messages end with true for it

#### Scenario: Late client
- **WHEN** a client connects after the backend has run for more than a minute
- **THEN** it receives 60 samples per machine, taken before it connected

#### Scenario: Young backend
- **WHEN** the backend has run for less than a minute
- **THEN** each machine has only the samples taken so far

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** every `activity` message carries that run's ID and samples of its simulated twins, whatever the live twins do

#### Scenario: Next run
- **WHEN** a run starts after an earlier one
- **THEN** its samples include none of the earlier run

#### Scenario: Live history during a run
- **WHEN** a run ends
- **THEN** the `activity` messages carry the live samples again, including those taken during the run

## ADDED Requirements

### Requirement: Activity follows the shown twins
When a run starts or ends, the backend SHALL send every client an `activity` message with the samples then to be shown within 400 ms, without waiting for the next sample.

#### Scenario: Run starts
- **WHEN** a run starts
- **THEN** every client soon receives activity with that run's ID, even before its first sample

#### Scenario: Run ends
- **WHEN** a run ends
- **THEN** every client soon receives activity with `runId` null

### Requirement: Run comes first on connect
Of the data sent on connect, the `run` message SHALL come first.

#### Scenario: Connecting during a run
- **WHEN** a client connects while a run is active
- **THEN** it receives the run before any twin or activity data
