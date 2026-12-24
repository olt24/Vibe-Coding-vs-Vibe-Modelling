# Spec Delta

## MODIFIED Requirements

### Requirement: Full data on connect
On each connection the backend SHALL send a `liveTwins` message with all six twins, an `activity` message with every machine's samples, a `run` message with the current or last run, and a `tracking` message.

#### Scenario: New connection
- **WHEN** a client connects
- **THEN** it receives all six twins in process order, as `GET /api/twins` shows them, and the activity of all six machines

#### Scenario: Connecting during a run
- **WHEN** a client connects while a run is active, or while none is
- **THEN** it receives a `run` message with what `GET /api/simulation` gives

#### Scenario: Tracking on connect
- **WHEN** a client connects while a run is active, or while none is
- **THEN** it receives a `tracking` message with the packages of the active run, or one that says that no run is active

## ADDED Requirements

### Requirement: Tracking messages
During a run the backend SHALL send each client a `tracking` message every 500 ms; a slow one MAY miss some. Else it SHALL send one only on connect, or when due as a run ends. Its data is that of the active run when sent: `runId`, `generatedPackages`, `packagesPerColour`, `averageLeadTimeSeconds`, `realThroughputPerHour` and `packages`, the latest up to 100, newest first, each `{id, colour, machine, progressPercent}`. Without an active run `runId` is null and there are no packages.

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** every client receives `tracking` messages about 500 ms apart, no more than 2 per second on average

#### Scenario: No run
- **WHEN** no run is active
- **THEN** no `tracking` message follows the one sent on connect

#### Scenario: One moment
- **WHEN** a `tracking` message is sent
- **THEN** its counts, statistics and packages are all of the same simulated time
