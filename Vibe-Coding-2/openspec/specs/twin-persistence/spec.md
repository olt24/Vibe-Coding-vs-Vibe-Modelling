# twin-persistence Specification

## Purpose

Keeps the live twins across restarts of FT-DT by storing timestamped snapshots of them in a relational database and restoring each twin from its latest one.

## Requirements

### Requirement: Snapshot content
A stored MachineSnapshot SHALL hold a database-generated ID, `machineName`, `state`, `timestamp` and all attributes of SRS Table 3.1 for the machine's type, as the twin had them together at one moment (SRS Table 5.1). Snapshots SHALL be stored in a relational database and never removed or overwritten (DAT-1, CON-4).

#### Scenario: Stored values
- **WHEN** a snapshot of a twin is stored
- **THEN** the new record holds the machine name, state, timestamp and every attribute of that twin, including unset enumerations and false or zero values

#### Scenario: Earlier snapshots
- **WHEN** a further snapshot of a machine is stored
- **THEN** its earlier snapshots are unchanged

### Requirement: When snapshots are stored
A snapshot SHALL be stored within 1 s after each change of a twin's state or an attribute; a new timestamp alone is not a change (ING-8). Writes for one machine SHALL be at least 1,000 ms apart: a change is written at once if the machine's last write is at least that old, otherwise when that interval ends, with the values current then.

#### Scenario: Single change
- **WHEN** a twin changes more than 1,000 ms after the machine's last write
- **THEN** a snapshot with the new values is written at once

#### Scenario: Burst of changes
- **WHEN** a twin changes many times within a few seconds
- **THEN** its writes are at least 1,000 ms apart, and the final values are stored within about 1 s of the last change

#### Scenario: Timestamp only
- **WHEN** messages move a twin's timestamp without changing its state or an attribute
- **THEN** no snapshot is written

#### Scenario: Changes close together
- **WHEN** a further change arrives just as the writer takes a twin to store it
- **THEN** the change is part of that snapshot or of the next one, and no snapshot is stored twice

#### Scenario: Several machines
- **WHEN** two machines change at the same moment
- **THEN** neither write waits for the other machine's interval

### Requirement: Writing never holds up ingestion
Snapshots SHALL be written on a thread of their own, never on the thread that receives or applies MQTT messages. A failed write SHALL be logged, SHALL NOT stop ingestion, and SHALL be tried again until the machine's latest values are stored.

#### Scenario: Slow database
- **WHEN** a write does not return for a long time
- **THEN** messages are still applied to the twins without delay

#### Scenario: Failed write
- **WHEN** a write fails and the database works again later
- **THEN** the failure is logged and the machine's current values are then stored

### Requirement: Orderly shutdown stores pending changes
When the backend stops in an orderly way, every change not yet stored SHALL be written before the database closes, after ingestion has stopped, and still no sooner than 1,000 ms after that machine's previous write.

#### Scenario: Stop during an interval
- **WHEN** the backend stops while a change waits for the end of its machine's interval
- **THEN** the change is stored when the interval ends, and then the backend stops

### Requirement: Twins resume from their latest snapshot
At start, each twin SHALL be restored with the state, timestamp and attributes of the machine's latest snapshot, before the MQTT subscription begins and before requests are served. A machine without a snapshot SHALL keep its initial values. Restoring SHALL NOT write a snapshot (ING-8).

#### Scenario: All machine types
- **WHEN** twins of all five machine types were stored and the backend starts again on the same database
- **THEN** every twin has equal values, including its enumerations, whole and fractional numbers and timestamp

#### Scenario: First message after a restart
- **WHEN** the first message after a restart repeats a restored value
- **THEN** it counts as no change, and a rule that depends on earlier values sees the restored ones

#### Scenario: No new snapshot
- **WHEN** the backend starts and receives no message
- **THEN** the number of stored snapshots does not grow

### Requirement: Unreadable snapshots do not stop the start
If a machine's latest snapshot cannot be turned back into a twin, the backend SHALL log an error naming the machine, SHALL leave that twin at its initial values, SHALL keep the stored record, and SHALL start. An attribute missing from a snapshot SHALL keep its initial value, and an unknown one SHALL be ignored.

#### Scenario: Damaged record
- **WHEN** the latest snapshot of one machine holds unreadable attributes
- **THEN** the backend starts, the other twins are restored and the record is still there

### Requirement: Schema managed at start
The backend SHALL create or update the database schema at every start, before any other use of the database, without removing a table, column or row (DAT-3). Doing so again on an existing database SHALL succeed and keep all data.

#### Scenario: Empty database
- **WHEN** the backend starts with no database
- **THEN** it creates the database and its schema

#### Scenario: Second start
- **WHEN** the schema is applied again to a database that holds snapshots
- **THEN** it succeeds and the snapshots are unchanged

### Requirement: Safe queries
The backend SHALL run every database statement that carries a value as a prepared statement with bound parameters, never by building the value into the SQL text (SEC-2).

#### Scenario: Value with SQL characters
- **WHEN** a stored or searched value contains quotes or SQL
- **THEN** it is stored or searched as plain text

#### Scenario: Unsafe code is added
- **WHEN** main sources build SQL from values, or contain SQL that drops, deletes or truncates
- **THEN** a test of the build fails and names the place

### Requirement: No personal data
The database SHALL hold only machine and simulation data: no user names, IP addresses, client identifiers or other personal data (CON-5).

#### Scenario: Stored columns
- **WHEN** the database schema is inspected
- **THEN** every column holds a machine, its state, its attributes, a message time or a record ID, or the name, times, parameters, results or packages of a simulation run

### Requirement: Database settings from configuration
The database address and credentials SHALL come only from configuration (SEC-3): `ftdt.db.url` (environment variable `FTDT_DB_URL`, default `jdbc:h2:file:./data/ftdt;DB_CLOSE_ON_EXIT=FALSE`), `ftdt.db.username` (default `sa`) and `ftdt.db.password` (default empty), each overridable by an environment variable. Automated tests SHALL use an in-memory database.

#### Scenario: Environment override
- **WHEN** `FTDT_DB_URL` is set
- **THEN** the backend uses that database

#### Scenario: Tests
- **WHEN** `gradle build` runs
- **THEN** no test reads or writes the developer's database in `data/`
