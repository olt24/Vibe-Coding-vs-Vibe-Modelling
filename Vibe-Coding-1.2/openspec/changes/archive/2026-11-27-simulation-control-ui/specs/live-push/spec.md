# Spec Delta

## ADDED Requirements

### Requirement: Run message
A message of type `run` SHALL carry the run status as in `GET /api/simulation`. A client SHALL receive it on connect, every 200 ms while a run is active, and once when a run ends, also when its results could not be stored. A client that falls behind SHALL be sent the latest status.

#### Scenario: Connecting without a run
- **WHEN** a client connects while no run is active
- **THEN** it receives a `run` message with `running` false, and no further one until a run starts

#### Scenario: While a run is active
- **WHEN** a run is active
- **THEN** every connected client receives its progress about five times a second

#### Scenario: Connecting during a run
- **WHEN** a client connects while a run is active
- **THEN** the first `run` message shows that run

#### Scenario: End of a run
- **WHEN** a run ends or is stopped
- **THEN** each client receives a `run` message with `running` false, and no more until the next run

### Requirement: Run ended message
Once a run's results are stored, each connected client SHALL receive one `runEnded` message with `{"runId": n}`, after a `run` message that no longer shows that run as active. A run whose results are not stored SHALL send none. A client that connects later SHALL NOT receive it.

#### Scenario: Stored
- **WHEN** a run ends, by itself or stopped, and is stored
- **THEN** each client receives `run` without it and then one `runEnded` with its ID, when the results can already be read from the database

#### Scenario: Not stored
- **WHEN** storing the results fails
- **THEN** clients receive `run` with `running` false and no `runEnded`

#### Scenario: Slow client
- **WHEN** two runs end while a client's sending is held up
- **THEN** that client receives a `runEnded` for each of them
