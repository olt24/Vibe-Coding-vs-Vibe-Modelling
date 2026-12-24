# live-push Specification

## Purpose
Defines the WebSocket push of machine and statistics changes to the UI: the message format, the timing of state changes and other changes, and the robustness of client sessions.

## Requirements

### Requirement: WebSocket endpoint
The backend SHALL offer a WebSocket endpoint at `/ws` that sends JSON messages `{"type": ..., "data": ...}` of the types `machine` and `stats` to every connected client. A `machine` message SHALL carry the whole machine as `GET /api/machines` shows it; a `stats` message SHALL carry the global statistics as `GET /api/stats` shows them. Text sent by clients SHALL be ignored.

#### Scenario: Message shape
- **WHEN** a machine changes while a client is connected
- **THEN** the client receives `{"type":"machine","data":{...}}` with the machine's `machineId` and attributes

### Requirement: State changes at once
A state change of a machine SHALL be sent immediately, and SHALL reach a connected client within 1 s.

#### Scenario: ERROR shown quickly
- **WHEN** `isExecuting` of ConveyorBelt #1 arrives with an unreadable payload
- **THEN** the client receives that machine with state ERROR within 1 s

### Requirement: Other changes coalesced
Machine changes that do not change the state SHALL be sent within 250 ms. Several changes of one machine within that time SHALL be sent as one message with the latest values, and no state value SHALL be lost.

#### Scenario: Quick changes
- **WHEN** 50 non-state changes of one machine arrive within 100 ms
- **THEN** the client receives at most 2 messages for it, the last carrying the final values

#### Scenario: State change not delayed
- **WHEN** a state change arrives while other changes are waiting to be sent
- **THEN** the state change is sent at once

### Requirement: Statistics pushed on change
A `stats` message SHALL be sent when a value of the global statistics changes, including the health score after maintenance dates are applied. Applying maintenance dates SHALL also push the changed machine.

#### Scenario: Totals step
- **WHEN** a machine counts its 100th accepted message
- **THEN** the client receives a `stats` message with the new totals

### Requirement: Robust sessions
A client that disconnects or is too slow SHALL be removed without affecting the other clients or the processing of messages.

#### Scenario: Closed client
- **WHEN** one client closes its connection
- **THEN** later pushes still reach the other clients
