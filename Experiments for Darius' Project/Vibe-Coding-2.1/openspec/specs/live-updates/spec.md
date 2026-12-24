# live-updates Specification

## Purpose

Keeps open views current: changes of the monitored machines and global statistics reach the UI by themselves.

## Requirements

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

### Requirement: Runs are kept current
The UI SHALL load all runs after each connect and apply `simulation` messages on top, over the same connection as machines and statistics.

#### Scenario: Run started elsewhere
- **WHEN** a run is started through the API while the overview is open
- **THEN** it appears in the list without a reload

#### Scenario: Backend restarted
- **WHEN** the backend is restarted
- **THEN** the UI shows the runs of the restarted backend

### Requirement: Log windows reach the views
The UI SHALL pass every pushed `simulationLog` window on to the open views, and SHALL let them load a run again after each reconnect.

#### Scenario: Reconnect
- **WHEN** the connection is made again while run details are open
- **THEN** their logs are loaded again

### Requirement: Changes of schedules are announced
After every change of a schedule a `schedules` message without data SHALL be pushed, and open views of schedules SHALL load them again, as they SHALL after a reconnect.

#### Scenario: Created elsewhere
- **WHEN** a schedule is created through the API while the calendar is open
- **THEN** it appears without a reload
