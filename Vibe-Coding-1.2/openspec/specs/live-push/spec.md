# live-push Specification

## Purpose

Defines how the backend pushes the current state of the line to connected browsers, so that views update by themselves without asking.

## Requirements

### Requirement: Push channel
The backend SHALL offer a WebSocket at `/ws` that sends JSON messages `{"type": ..., "data": ...}` from server to client only, without login. Whatever a client sends SHALL change nothing. It SHALL accept connections from pages of its own origin and refuse those of other origins.

#### Scenario: Client messages
- **WHEN** a connected client sends a text message
- **THEN** nothing changes and the client keeps receiving data

#### Scenario: Foreign page
- **WHEN** a browser page of another origin tries to connect
- **THEN** the connection is refused

### Requirement: Live twins message
A message of type `liveTwins` SHALL carry a list of live twins in process order, each as in `GET /api/twins`. On connect a client SHALL receive all six.

#### Scenario: On connect
- **WHEN** a client connects
- **THEN** it receives a `liveTwins` message with the current values of all six twins

### Requirement: Changes are pushed
Every 200 ms the backend SHALL send each connected client the twins whose state or attribute values changed, with their latest values (PLAN.md I-6). Without such a change it SHALL send no `liveTwins` message.

#### Scenario: One twin changes
- **WHEN** one twin's value changes
- **THEN** each client receives within 1 s a `liveTwins` message with just that twin and its new values

#### Scenario: Quick successive changes
- **WHEN** a value changes several times within 200 ms
- **THEN** clients end up with the latest value, and need not receive the ones in between

#### Scenario: Only a timestamp
- **WHEN** a message renews a twin's timestamp without changing a value
- **THEN** no `liveTwins` message is sent for it

### Requirement: Activity history
Every second the backend SHALL record for each machine whether its live twin is RUNNING, keeping the latest 60 samples, whether or not a client is connected (PLAN.md I-7, ING-9).

#### Scenario: History for a new client
- **WHEN** a client connects after a machine has been RUNNING while no client was connected
- **THEN** the samples it receives show that time

#### Scenario: Limit
- **WHEN** more than 60 samples have been recorded
- **THEN** only the latest 60 are kept, oldest first

### Requirement: Activity message
A message of type `activity` SHALL carry, for the six machines in process order, `machineName` and `running`, the recorded samples as booleans, oldest first. Clients SHALL receive it on connect and after every new sample.

#### Scenario: Every second
- **WHEN** a client stays connected
- **THEN** it receives an `activity` message about every second

### Requirement: Pushing never holds up ingestion
Sending to clients SHALL happen outside message processing. A client that reads slowly or not at all SHALL NOT delay other clients or ingestion, and SHALL be disconnected when a send to it takes longer than 5 s.

#### Scenario: Stalled client
- **WHEN** sending to one client blocks
- **THEN** the other clients keep receiving updates and messages keep being processed

#### Scenario: Slow client catches up
- **WHEN** a client's sending falls behind
- **THEN** what is sent next holds the latest values, and unsent data does not pile up

### Requirement: Ingestion independent of clients
Clients connecting, disconnecting or being absent SHALL have no effect on ingestion (ING-9).

#### Scenario: All clients leave
- **WHEN** every connected client disconnects
- **THEN** messages keep being received and processed

### Requirement: Delivery time with several clients
While 500 messages per second arrive and 5 clients are connected, each client SHALL receive at least 95 % of the live twin changes within 1 s of the message's arrival (PER-2). A change counts as received when the client has the changed value or a newer one of the same attribute (PLAN.md I-6).

#### Scenario: Five clients under load
- **WHEN** 5 clients are connected while messages that change twin values arrive at 500 per second
- **THEN** for every one of the 5 clients at least 95 % of the changes arrive within 1 s, and each client ends with the latest values

#### Scenario: One stalled client among them
- **WHEN** one more client has stopped reading, so that sending to it blocks
- **THEN** the 5 others still meet the 95 % within 1 s while the send is blocked, and messages keep being processed at their rate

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

### Requirement: Tracking message
A message of type `tracking` SHALL carry null without a run, and otherwise `runId`, `packages` (the latest 100 at most, newest first, each with `id`, `colour`, `machine` and `progressPercent`), `packagesPerColour`, `averageLeadTimeSeconds` (null before the first completion) and `realThroughput`. A client SHALL receive it on connect and every 500 ms while a run is active; a slow one SHALL get the latest.

#### Scenario: Connecting without a run
- **WHEN** a client connects while no run is active
- **THEN** it receives a `tracking` message with null, and no further one until a run starts

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** every connected client receives its figures about twice a second

#### Scenario: Size of a long run
- **WHEN** a run has created many thousands of packages
- **THEN** a `tracking` message still lists 100

#### Scenario: After the end
- **WHEN** a run has ended
- **THEN** no further `tracking` message is sent until the next run

### Requirement: Run status comes first
On connect, the `run` message SHALL be the first one a client receives, so that it knows whether a run is active before it gets any data to show.

#### Scenario: Connecting during a run
- **WHEN** a client connects while a run is active
- **THEN** it receives the `run` message before the `liveTwins`, `activity` and `tracking` messages
