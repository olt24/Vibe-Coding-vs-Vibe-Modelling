# Spec Delta

## Purpose

Keeps open views current: changes of the monitored machines and global statistics reach the UI by themselves.

## ADDED Requirements

### Requirement: Push endpoint
The backend SHALL offer the WebSocket endpoint `/ws` that sends text messages `{"type": ..., "data": ...}`. A `machine` message SHALL carry one machine with the fields of `GET /api/machines`, a `stats` message the fields of `GET /api/stats`.

#### Scenario: Message format
- **WHEN** a connected client sees a machine change
- **THEN** it receives a `machine` message with that machine's current values

### Requirement: State changes are pushed at once
A change of a machine's state SHALL be sent immediately, and no state value SHALL be lost.

#### Scenario: State change
- **WHEN** a message changes a machine's state
- **THEN** a connected client receives it within 1 s

#### Scenario: Quick succession
- **WHEN** a machine's state changes several times in quick succession
- **THEN** the client receives every state in order

### Requirement: Other changes are coalesced
Other machine changes SHALL be sent at most 250 ms later, several changes of a machine possibly as one message. Unchanged machines SHALL NOT be sent.

#### Scenario: Many changes
- **WHEN** a machine changes many times within 250 ms without a state change
- **THEN** the client receives few messages, the last with the latest values, within 1 s

### Requirement: Statistics are pushed when they change
A `stats` message SHALL be sent when a value of the global statistics changes.

#### Scenario: Totals grow
- **WHEN** a machine reaches its 100th accepted message
- **THEN** the client receives the new totals

### Requirement: A slow client does not delay others
Sending to a client that does not read SHALL NOT delay message ingestion or other clients.

#### Scenario: Stalled client
- **WHEN** one connected client stops reading
- **THEN** other clients still receive changes and ingestion continues

### Requirement: Views update by themselves
Open views SHALL show a change of the backend without a reload (GEN-2), a change of a monitored machine within 1 s of the message's arrival (PER-2).

#### Scenario: Live error
- **WHEN** an unreadable `isExecuting` message arrives while the overview is open
- **THEN** the machine shows ERROR in under 1 s

### Requirement: Recovery after a lost connection
When the connection is lost or cannot be made, the UI SHALL try again every 2 s, and after each connect SHALL load the current values again, without losing updates that arrive meanwhile.

#### Scenario: Backend restarted
- **WHEN** the backend is restarted while a view is open
- **THEN** the view shows the restarted backend's values without a reload

#### Scenario: Update during loading
- **WHEN** an update arrives before the loaded values do
- **THEN** the view ends up with the update
