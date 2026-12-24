# Spec Delta

## ADDED Requirements

### Requirement: Run messages
At most every 200 ms while a run is active, the backend SHALL send each client a `run` message, whose data has the fields and values of `GET /api/simulation` at the time of sending. When a run ends, each client SHALL receive one with that end, also if the run began and ended between two messages. A slow client MAY miss values replaced meanwhile. While no run is active, `run` messages SHALL be sent only on connect and to show a run that has just ended.

#### Scenario: Progress
- **WHEN** a run is active
- **THEN** every client receives `run` messages with `running` true and rising simulated time, at most one per 200 ms

#### Scenario: End of a run
- **WHEN** a run ends, whether it was stopped or reached its duration
- **THEN** every client receives a `run` message with `running` false and the last values of that run

#### Scenario: Very short run
- **WHEN** a run ends within 200 ms of its start
- **THEN** every client still receives the message of its end

#### Scenario: No run
- **WHEN** no run is active and none has just ended
- **THEN** no `run` message follows the one sent on connect

### Requirement: Run ended message
After the end of a run is stored, the backend SHALL send each connected client one `runEnded` message with the data `{"runId": ...}`, after a `run` message that shows the end or something newer. A client SHALL NOT miss the `runEnded` of a run that ended while it was connected, also if further runs ended before it could be sent. While the end cannot be stored, none SHALL be sent.

#### Scenario: Stored end
- **WHEN** a run has ended and is stored
- **THEN** every client receives one `runEnded` with its ID, and the run is stored when the message arrives

#### Scenario: Several ends while a client is busy
- **WHEN** two runs end while one client is still taking an earlier message
- **THEN** that client receives a `runEnded` for each of them, after a `run` message with the latest values

#### Scenario: End not yet stored
- **WHEN** the database fails while a run's end is stored
- **THEN** clients are told that the run is still active, and `runEnded` follows only once it is stored

## MODIFIED Requirements

### Requirement: Full data on connect
On each connection the backend SHALL send a `liveTwins` message with all six twins, an `activity` message with every machine's samples, and a `run` message with the current or last run.

#### Scenario: New connection
- **WHEN** a client connects
- **THEN** it receives all six twins in process order, as `GET /api/twins` shows them, and the activity of all six machines

#### Scenario: Connecting during a run
- **WHEN** a client connects while a run is active, or while none is
- **THEN** it receives a `run` message with what `GET /api/simulation` gives
