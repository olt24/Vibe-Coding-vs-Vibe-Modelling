# live-push Specification

## Purpose

Delivers the live twins and their recent activity to open browsers as they change, without letting any browser hold back the ingestion of the line's messages.

## Requirements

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
On each connection the backend SHALL send a `liveTwins` message with all six twins, an `activity` message with every machine's samples, a `run` message with the current or last run, and a `tracking` message.

#### Scenario: New connection
- **WHEN** a client connects
- **THEN** it receives all six twins in process order, as `GET /api/twins` shows them, and the activity of all six machines

#### Scenario: Connecting during a run
- **WHEN** a client connects while a run is active, or while none is
- **THEN** it receives a `run` message with what `GET /api/simulation` gives

#### Scenario: Tracking on connect
- **WHEN** a client connects while a run is active, or while none is
- **THEN** it receives a `tracking` message with the packages of the active run, or one that says that no run is active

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
Once a second the backend SHALL sample whether each live twin, and during a run each simulated twin, is RUNNING, whether or not a client is connected. It SHALL keep the last 60 of each kind apart, the simulated ones empty at each run start (I-7), and send every client once a second the simulated ones during a run, else the live ones: the six machines in process order as `{machineName, runId, samples}`, booleans oldest first, with `runId` null for live ones.

#### Scenario: Running machine
- **WHEN** a machine becomes RUNNING
- **THEN** the later `activity` messages end with true for it

#### Scenario: Late client
- **WHEN** a client connects after the backend has run for more than a minute
- **THEN** it receives 60 samples per machine, taken before it connected

#### Scenario: Young backend
- **WHEN** the backend has run for less than a minute
- **THEN** each machine has only the samples taken so far

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** every `activity` message carries that run's ID and samples of its simulated twins, whatever the live twins do

#### Scenario: Next run
- **WHEN** a run starts after an earlier one
- **THEN** its samples include none of the earlier run

#### Scenario: Live history during a run
- **WHEN** a run ends
- **THEN** the `activity` messages carry the live samples again, including those taken during the run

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

### Requirement: Changes reach clients in time
With up to 5 connected clients and 500 messages per second, at least 95 % of live twin changes SHALL reach every client within 1 s of the message's arrival (PER-2). A change reaches a client when the client receives its value or a newer one of the same attribute (I-6). A change that never reaches a client counts as late.

#### Scenario: Five clients under load
- **WHEN** 5 clients are connected while messages change twins at 500 per second
- **THEN** for each client at least 95 % of the changes arrive within 1 s, and each client ends with the final values

#### Scenario: One of them stops reading
- **WHEN** one of the 5 clients stops reading its network connection under that load
- **THEN** the other 4 still get at least 95 % of changes within 1 s, messages are applied without delay, and the backend ends the stalled connection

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

### Requirement: Activity follows the shown twins
When a run starts or ends, the backend SHALL send every client an `activity` message with the samples then to be shown within 400 ms, without waiting for the next sample.

#### Scenario: Run starts
- **WHEN** a run starts
- **THEN** every client soon receives activity with that run's ID, even before its first sample

#### Scenario: Run ends
- **WHEN** a run ends
- **THEN** every client soon receives activity with `runId` null

### Requirement: Run comes first on connect
Of the data sent on connect, the `run` message SHALL come first.

#### Scenario: Connecting during a run
- **WHEN** a client connects while a run is active
- **THEN** it receives the run before any twin or activity data

### Requirement: Tracking messages
During a run the backend SHALL send each client a `tracking` message every 500 ms; a slow one MAY miss some. Else it SHALL send one only on connect, or when due as a run ends. Its data is that of the active run when sent: `runId`, `generatedPackages`, `packagesPerColour`, `averageLeadTimeSeconds`, `realThroughputPerHour` and `packages`, the latest up to 100, newest first, each `{id, colour, machine, progressPercent}`. Without an active run `runId` is null and there are no packages.

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** every client receives `tracking` messages about 500 ms apart, no more than 2 per second on average

#### Scenario: No run
- **WHEN** no run is active
- **THEN** no `tracking` message follows the one sent on connect

#### Scenario: One moment
- **WHEN** a `tracking` message is sent
- **THEN** its counts, statistics and packages are all of the same simulated time
