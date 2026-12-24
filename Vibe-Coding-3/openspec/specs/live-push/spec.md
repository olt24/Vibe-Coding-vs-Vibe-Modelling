# live-push Specification

## Purpose

Defines how the backend sends the live twins and their recent activity to every open user interface.

## Requirements

### Requirement: WebSocket messages
The backend SHALL offer a WebSocket at `/ws` that only sends. Each message MUST be JSON of the form `{"type": ..., "data": ...}`. Anything a client sends MUST have no effect.

#### Scenario: Client sends something
- **WHEN** a connected client sends a message
- **THEN** no twin or count changes, and the client keeps receiving updates

### Requirement: Current data on connect
On each connection the backend SHALL send a `liveTwins` message with all six twins in process order, in the shape of `GET /api/twins`, an `activity` message, and a `run` message with the current run status.

#### Scenario: New client
- **WHEN** a client connects
- **THEN** it receives all six current twins and the activity of all six machines without asking

#### Scenario: Run status for a new client
- **WHEN** a client connects, during a run or without one
- **THEN** it receives a `run` message that says whether a run is active

### Requirement: Changed twins are pushed
While a client is connected, the backend SHALL send, at most every 200 ms, a `liveTwins` message with the twins whose state or attribute values changed, with their latest values. A change MUST reach a connected client within 1 s. (MON-4)

#### Scenario: One change
- **WHEN** a message changes one twin
- **THEN** every connected client receives that twin within 1 s

#### Scenario: Many changes in a short time
- **WHEN** a twin changes many times between two sends
- **THEN** the client receives its latest values, not every value in between

#### Scenario: Nothing changes
- **WHEN** no twin changes
- **THEN** no `liveTwins` message is sent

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

### Requirement: Clients never delay the backend or each other
Sending to clients MUST NOT delay message processing, runs or the sending to other clients. Updates that a slow client has not yet taken SHALL be replaced by newer ones rather than queued, except the ends of runs. A client that takes more than 5 s to accept one message MUST be disconnected. (ING-9)

#### Scenario: Stalled client
- **WHEN** one client stops accepting data
- **THEN** other clients keep receiving updates in time, messages are processed as before, and the stalled client is disconnected

#### Scenario: No client
- **WHEN** no client is connected
- **THEN** messages keep being processed and counted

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

### Requirement: Tracking messages
While a run is active, the backend SHALL send every client a `tracking` message on connect and every 500 ms, with `data` `{runId, packages, packagesPerColour, averageLeadTimeSeconds, realThroughput}`. `packages` lists at most the 100 packages created last, in order of creation, each as `{id, colour, machine, progressPercent}`. The other values cover all packages of the run. (SIM-8, I-19)

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** each client receives its tracking about twice a second

#### Scenario: Connecting during a run
- **WHEN** a client connects while a run is active
- **THEN** it receives a `tracking` message without waiting for the next one

#### Scenario: No run
- **WHEN** no run is active
- **THEN** no `tracking` message is sent

#### Scenario: More than 100 packages
- **WHEN** a run has created more than 100 packages
- **THEN** `packages` holds the 100 created last, and the colour counts, lead time and throughput cover all of them

#### Scenario: Path progress
- **WHEN** a package passes along the line
- **THEN** its `machine` and `progressPercent` are those of path positions 0 to 6 (position ÷ 7), with `VacuumGripper01` at 3 and again at 5, and a completed package has `completed` and 100

#### Scenario: Before the first completion
- **WHEN** no package is completed yet
- **THEN** `averageLeadTimeSeconds` is null
