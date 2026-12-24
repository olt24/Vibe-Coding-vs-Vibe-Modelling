# twin-persistence Specification

## Purpose

Defines how FT-DT keeps the live twins across restarts: the database it uses, the snapshots it stores, restoring from them and the rules for handling stored data.

## Requirements

### Requirement: Relational database
FT-DT SHALL store persistent data in a relational database whose address and credentials come only from configuration (CON-4, SEC-3): `ftdt.db.url` (default a file under `./data`), `ftdt.db.username` (default `sa`) and `ftdt.db.password` (default empty), each overridable by environment variable such as `FTDT_DB_URL`.

#### Scenario: Another location
- **WHEN** `FTDT_DB_URL` names another database
- **THEN** the backend stores its data there

#### Scenario: Database unavailable at start
- **WHEN** the configured database cannot be opened
- **THEN** the backend does not start

### Requirement: Schema at startup
At every start the backend SHALL create or update the database schema before any other database access (DAT-3). Doing so SHALL never remove or change stored data.

#### Scenario: Empty database
- **WHEN** the backend starts with a new database
- **THEN** it creates the schema and runs

#### Scenario: Existing data
- **WHEN** the schema step runs again on a database with snapshots
- **THEN** it succeeds and the snapshots are unchanged

### Requirement: Snapshot content
A stored snapshot SHALL hold a database-generated ID, `machineName`, `state`, `timestamp` and every SRS Table 3.1 attribute of the machine's type, including unset ones (Table 5.1, DAT-1). It SHALL hold no user names, network addresses, client identifiers or other personal data (CON-5).

#### Scenario: Stored columns
- **WHEN** the stored snapshots are inspected
- **THEN** they contain only the ID, the machine name, the state, the timestamp and the attributes of that machine's type

### Requirement: Snapshot timing
After a change of a twin's state or an attribute value, the backend SHALL store a snapshot of that twin within 1 s, with at least 1,000 ms between two writes for the same machine: at once if the last write is that old, otherwise when the interval ends, with the values current then (ING-8, PLAN.md I-5). A new timestamp alone SHALL store nothing.

#### Scenario: Single change
- **WHEN** a twin changes more than 1 s after its last snapshot write
- **THEN** a snapshot is stored at once

#### Scenario: Burst of changes
- **WHEN** a twin changes many times in a few seconds
- **THEN** its snapshot writes are at least 1 s apart, and the final values are stored within about 1 s after the last change

#### Scenario: Only the timestamp
- **WHEN** messages update a twin's timestamp without changing a value
- **THEN** no snapshot is stored

#### Scenario: Independent machines
- **WHEN** two machines change at the same moment
- **THEN** each gets its snapshot without waiting for the other's interval

### Requirement: Writing does not hold up ingestion
Snapshots SHALL be written on a thread other than the one that receives MQTT messages. A failed write SHALL be logged, SHALL NOT stop ingestion, and SHALL be tried again until the twin's current values are stored.

#### Scenario: Slow database
- **WHEN** a snapshot write takes a long time
- **THEN** messages keep being processed meanwhile

#### Scenario: Failed write
- **WHEN** writing snapshots fails for a while
- **THEN** the failure is logged, messages keep being processed, and the current values are stored once writing works again

### Requirement: Restore at startup
At startup the backend SHALL restore each twin from its latest stored snapshot, with equal state, timestamp and attribute values, before it subscribes to MQTT. A machine without a snapshot SHALL keep its initial values. Restoring SHALL store no snapshot (ING-8).

#### Scenario: Restart
- **WHEN** the backend restarts after snapshots of all five machine types were stored
- **THEN** each twin has the state, timestamp and attribute values of its latest snapshot

#### Scenario: No snapshot
- **WHEN** a machine has no snapshot
- **THEN** its twin has the initial values

#### Scenario: Restore is silent
- **WHEN** twins are restored
- **THEN** no snapshot is added

#### Scenario: Unreadable stored value
- **WHEN** a stored snapshot holds a value that cannot be read, such as an unknown attribute value
- **THEN** a warning is logged, that attribute keeps its initial value and the backend starts

### Requirement: Restore stays fast as snapshots accumulate
The time to find a machine's latest snapshot SHALL NOT grow noticeably with the number of stored snapshots.

#### Scenario: Large history
- **WHEN** the database holds hundreds of thousands of snapshots
- **THEN** each latest snapshot is found through an index, without reading the machine's other snapshots

### Requirement: Snapshots are kept
Stored snapshots SHALL be kept across restarts, and FT-DT SHALL never delete them (DAT-1).

#### Scenario: Destructive statements
- **WHEN** production source code or the schema contains SQL that deletes data or drops a table
- **THEN** the build fails

### Requirement: Bound parameters
Every database query that carries a value SHALL pass it as a bound parameter (SEC-2).

#### Scenario: Guard
- **WHEN** production source code creates an unprepared or callable statement, or prepares SQL that is not a named constant
- **THEN** the build fails

### Requirement: Last changes survive an orderly shutdown
When the backend is shut down normally, changes still waiting for their write SHALL be stored before the database closes.

#### Scenario: Stop right after a change
- **WHEN** the backend is stopped a moment after a twin changed
- **THEN** after the restart the twin has that change
