# simulation-push Specification

## Purpose
Defines the WebSocket messages that follow simulation runs live: run progress messages and per-slot log window messages.

## Requirements

### Requirement: Simulation messages
The WebSocket SHALL send `simulation` messages `{"type":"simulation","data":...}` whose data is the run's details with `actionLog` null in every machine. They SHALL be sent when a run starts, from the 250 ms progress tick while a run is RUNNING, and when it ends.

#### Scenario: Progress
- **WHEN** a run is active and a client is connected
- **THEN** the client receives `simulation` messages for it at least every 500 ms and a last one with the final state

### Requirement: Log messages
The WebSocket SHALL send `simulationLog` messages `{"type":"simulationLog","data":{"simulationId":n,"slotKey":"...","lines":[...]}}` holding a slot's whole window. A message SHALL be sent for each slot whose log changed, at most once per second, and once more when the slot ends, so that new lines never wait more than 5 seconds.

#### Scenario: Window at slot end
- **WHEN** a slot ends
- **THEN** a `simulationLog` message with its complete final window is sent
