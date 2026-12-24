# Spec Delta

## MODIFIED Requirements

### Requirement: Recent activity
The backend SHALL sample once per second whether each live twin is RUNNING and keep the last 60 samples per machine, whether or not a client is connected. It SHALL send an `activity` message with each machine's samples, oldest first, in process order, on connect and every second. While a run is active, the message MUST carry the samples of the simulated twins instead. (I-7)

#### Scenario: Opened later
- **WHEN** a client connects after the backend has run for more than a minute
- **THEN** it receives 60 samples per machine, including those taken before it connected

#### Scenario: Just started
- **WHEN** the backend has run for only a few seconds
- **THEN** each machine has only that many samples

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** each `activity` entry holds the run's `runId` and one sample per second since its start, at most 60, of whether the simulated machine was RUNNING, and nothing from an earlier run

#### Scenario: Live history during a run
- **WHEN** a run ends
- **THEN** the `activity` messages again hold no `runId` and carry the live samples, including those taken during the run

#### Scenario: At the start and end of a run
- **WHEN** a run starts or ends
- **THEN** each client receives the activity that now applies without waiting for the next second
