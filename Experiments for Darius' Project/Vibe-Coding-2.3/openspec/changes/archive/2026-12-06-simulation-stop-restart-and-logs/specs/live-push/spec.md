# Spec Delta

## ADDED Requirements

### Requirement: Simulation messages
The backend SHALL push a message of type `simulation` whose data is the run as `GET /api/simulations/{id}` returns it, without the action logs, when a run starts, every 250 ms while it is active, when a slot ends, and when the run ends or is stopped.

#### Scenario: Run lifecycle
- **WHEN** a client is connected while a run starts, works and ends
- **THEN** it receives a `simulation` message with state RUNNING at the start, further messages during the run, and a final one with state FINISHED or FAILED

#### Scenario: No logs inside
- **WHEN** a `simulation` message arrives
- **THEN** its slots carry no action log

### Requirement: Simulation log messages
The backend SHALL push a message of type `simulationLog` with the run's id, the slot's id and key, and the whole current log window of that slot, every second for each slot that has new lines and once more when the slot ends, so that new log lines are never more than 5 seconds old.

#### Scenario: New lines
- **WHEN** a slot logs a line during a run
- **THEN** a `simulationLog` message with the window including that line arrives within about 1 second

#### Scenario: Slot end
- **WHEN** a slot ends
- **THEN** a final `simulationLog` message with its complete window arrives

#### Scenario: Quiet slot
- **WHEN** a slot has no new lines since the last message
- **THEN** no `simulationLog` message is sent for it
