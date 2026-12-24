# Spec Delta

## Purpose

Defines how the backend sends the live twins and their recent activity to every open user interface.

## ADDED Requirements

### Requirement: WebSocket messages
The backend SHALL offer a WebSocket at `/ws` that only sends. Each message MUST be JSON of the form `{"type": ..., "data": ...}`. Anything a client sends MUST have no effect.

#### Scenario: Client sends something
- **WHEN** a connected client sends a message
- **THEN** no twin or count changes, and the client keeps receiving updates

### Requirement: Current data on connect
On each connection the backend SHALL send a `liveTwins` message with all six twins in process order, in the shape of `GET /api/twins`, and an `activity` message.

#### Scenario: New client
- **WHEN** a client connects
- **THEN** it receives all six current twins and the activity of all six machines without asking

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
The backend SHALL sample once per second whether each live twin is RUNNING and keep the last 60 samples per machine, whether or not a client is connected. It SHALL send an `activity` message with each machine's samples, oldest first, in process order, on connect and every second. (I-7)

#### Scenario: Opened later
- **WHEN** a client connects after the backend has run for more than a minute
- **THEN** it receives 60 samples per machine, including those taken before it connected

#### Scenario: Just started
- **WHEN** the backend has run for only a few seconds
- **THEN** each machine has only that many samples

### Requirement: Clients never delay the backend or each other
Sending to clients MUST NOT delay message processing or the sending to other clients. Updates that a slow client has not yet taken SHALL be replaced by newer ones rather than queued. A client that takes more than 5 s to accept one message MUST be disconnected. (ING-9)

#### Scenario: Stalled client
- **WHEN** one client stops accepting data
- **THEN** other clients keep receiving updates in time, messages are processed as before, and the stalled client is disconnected

#### Scenario: No client
- **WHEN** no client is connected
- **THEN** messages keep being processed and counted
