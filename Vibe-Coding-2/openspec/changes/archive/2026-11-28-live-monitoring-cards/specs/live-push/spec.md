# Spec Delta

## Purpose

Delivers the live twins and their recent activity to open browsers as they change, without letting any browser hold back the ingestion of the line's messages.

## ADDED Requirements

### Requirement: WebSocket endpoint
The backend SHALL offer a plain WebSocket (no sub-protocol) at `/ws` that sends text messages of the form `{"type": ..., "data": ...}`. It SHALL accept connections without login from its own origin only, and SHALL change nothing because of what a client sends.

#### Scenario: Own origin
- **WHEN** a client connects to `/ws` without credentials from the backend's origin, or without an origin header
- **THEN** the connection is accepted

#### Scenario: Foreign origin
- **WHEN** a web page of another origin tries to connect
- **THEN** the connection is refused

#### Scenario: Client sends data
- **WHEN** a client sends a text message
- **THEN** no twin changes

### Requirement: Full data on connect
On each connection the backend SHALL send a `liveTwins` message with all six twins and an `activity` message with every machine's samples.

#### Scenario: New connection
- **WHEN** a client connects
- **THEN** it receives all six twins in process order, as `GET /api/twins` shows them, and the activity of all six machines

### Requirement: Changed twins
At most every 200 ms the backend SHALL send each client a `liveTwins` message with the twins whose state or an attribute changed since its last one, each with its latest values, in process order. It SHALL send none when nothing changed. A value replaced before it is sent need not be sent (I-6).

#### Scenario: One change
- **WHEN** a message changes one twin
- **THEN** within 1 s every client receives a `liveTwins` message with that twin and its new values, and no other twin

#### Scenario: Many changes
- **WHEN** a twin changes many times within a short time
- **THEN** clients receive at most one message about it per 200 ms, and the last one holds its final values

#### Scenario: No change
- **WHEN** only a twin's timestamp moves
- **THEN** no `liveTwins` message follows

### Requirement: Activity samples
The backend SHALL take one sample per second, for every machine, of whether its live twin is RUNNING, keep the last 60 of each, and send them to every client once per second (I-7). The data SHALL list the six machines in process order, each as `{machineName, samples}` with the samples as booleans, oldest first. The samples SHALL be taken whether or not a client is connected.

#### Scenario: Running machine
- **WHEN** a machine becomes RUNNING
- **THEN** the later `activity` messages end with true for it

#### Scenario: Late client
- **WHEN** a client connects after the backend has run for more than a minute
- **THEN** it receives 60 samples per machine, taken before it connected

#### Scenario: Young backend
- **WHEN** the backend has run for less than a minute
- **THEN** each machine has only the samples taken so far

### Requirement: Slow clients are isolated
Sending SHALL never block ingestion, and a client that stops reading SHALL NOT delay messages to other clients (PLAN.md Decision "Push"). What waits for one client SHALL stay bounded, and messages to a client SHALL arrive in the order of the values they carry. A send that does not finish within 5 s SHALL end that connection.

#### Scenario: Stalled client
- **WHEN** one client stops reading while twins keep changing
- **THEN** other clients keep receiving updates in time, messages are applied to the twins without delay, and the stalled connection is closed after about 5 s

#### Scenario: Order
- **WHEN** a twin counts upward while a client receives updates
- **THEN** the client never receives a value lower than one it already received

### Requirement: Independent of clients
Connecting, disconnecting or having no client SHALL NOT affect ingestion or the live twins (ING-9).

#### Scenario: All clients gone
- **WHEN** every client has disconnected
- **THEN** messages are still applied to the live twins
