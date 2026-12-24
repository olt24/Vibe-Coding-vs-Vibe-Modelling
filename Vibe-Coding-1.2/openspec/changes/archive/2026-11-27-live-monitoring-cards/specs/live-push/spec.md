# Spec Delta

## Purpose

Defines how the backend pushes the current state of the line to connected browsers, so that views update by themselves without asking.

## ADDED Requirements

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
