# Spec Delta

## ADDED Requirements

### Requirement: Run messages
While a run is active, the backend SHALL send every client a `run` message with the run's current status at most every 200 ms, and once more when the run has ended. Its `data` has the shape of `GET /api/simulation`. (SIM-7)

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** each client receives its status several times a second

#### Scenario: When it ends
- **WHEN** a run ends, by itself or by a stop
- **THEN** each client receives one `run` message with `running` false and the values at its end, and no further `run` message until another run starts

### Requirement: Run end message
After a run's results are stored, the backend SHALL send every connected client a `runEnded` message with `data` `{"runId": ...}`, after the `run` message with that run's end. This MUST hold also for a run that starts and ends between two sends, and the ends of several runs MUST arrive in their order. (SIM-6)

#### Scenario: A very short run
- **WHEN** a run starts and ends within 200 ms
- **THEN** each client still receives its end and its `runEnded`

#### Scenario: The next run at once
- **WHEN** a run ends and another starts before the next send
- **THEN** each client receives the first run's end and `runEnded` before any status of the second

#### Scenario: Not yet stored
- **WHEN** a run has ended but its results cannot be stored yet
- **THEN** clients receive it as still running, and its end and `runEnded` only once it is stored

## MODIFIED Requirements

### Requirement: Current data on connect
On each connection the backend SHALL send a `liveTwins` message with all six twins in process order, in the shape of `GET /api/twins`, an `activity` message, and a `run` message with the current run status.

#### Scenario: New client
- **WHEN** a client connects
- **THEN** it receives all six current twins and the activity of all six machines without asking

#### Scenario: Run status for a new client
- **WHEN** a client connects, during a run or without one
- **THEN** it receives a `run` message that says whether a run is active

### Requirement: Clients never delay the backend or each other
Sending to clients MUST NOT delay message processing, runs or the sending to other clients. Updates that a slow client has not yet taken SHALL be replaced by newer ones rather than queued, except the ends of runs. A client that takes more than 5 s to accept one message MUST be disconnected. (ING-9)

#### Scenario: Stalled client
- **WHEN** one client stops accepting data
- **THEN** other clients keep receiving updates in time, messages are processed as before, and the stalled client is disconnected

#### Scenario: No client
- **WHEN** no client is connected
- **THEN** messages keep being processed and counted
