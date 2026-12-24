# twin-persistence Specification

## Purpose

Defines how FT-DT keeps the live twins across restarts by storing timestamped snapshots in a relational database.

## Requirements

### Requirement: Snapshot content
Each stored snapshot SHALL hold a database-generated ID, the machine name, the state, the twin's timestamp and every attribute of SRS Table 3.1 for the machine's type, including unset and zero values. (DAT-1, CON-4)

#### Scenario: One snapshot
- **WHEN** a snapshot of `HighBay01` is stored
- **THEN** it holds its ID, name, state, timestamp and all eight attributes

### Requirement: Storing changes
FT-DT SHALL store a snapshot within 1 s after a twin's state or an attribute value changes, with at least 1 s between two snapshots of one machine. A change is written at once if the machine's last snapshot is at least 1 s old, otherwise when that interval ends, with the values current then. A new timestamp alone is not a change. (ING-8, I-5)

#### Scenario: First change
- **WHEN** a machine without a recent snapshot changes
- **THEN** a snapshot is stored at once

#### Scenario: Burst
- **WHEN** a machine changes many times within a few seconds
- **THEN** its snapshots are at least 1 s apart, and the last values are stored within about 1 s after the last change

#### Scenario: No change
- **WHEN** a message changes only a twin's timestamp
- **THEN** no snapshot is stored

### Requirement: Storing does not hold up ingestion
Snapshots SHALL be written apart from message processing. A failed write MUST be logged, MUST NOT stop ingestion and MUST be tried again, so that the last change is stored once the database works again. A normal shutdown MUST store the changes that are still waiting.

#### Scenario: Slow or failing database
- **WHEN** writing a snapshot is slow or fails
- **THEN** messages are still processed at once, the failure is logged, and the latest values are stored once writing succeeds

#### Scenario: Shutdown with a waiting change
- **WHEN** the backend is shut down while a change waits for its interval to end
- **THEN** the change is stored before the database is closed

### Requirement: Restoring the twins
At start FT-DT SHALL restore each twin's state, timestamp and attributes from its latest snapshot before it subscribes to the broker. A machine without a snapshot keeps its initial values. Restoring MUST NOT store a snapshot. (ING-8)

#### Scenario: All machine types
- **WHEN** the backend restarts after snapshots of all five machine types were stored
- **THEN** each twin has the same state, timestamp and attribute values as its latest snapshot

#### Scenario: Empty database
- **WHEN** the backend starts on an empty database
- **THEN** all twins have their initial values and no snapshot is stored

#### Scenario: Unusable stored value
- **WHEN** a stored attribute value cannot be read
- **THEN** that attribute keeps its initial value, a warning is logged and the backend starts

### Requirement: Schema kept up to date
The backend SHALL create or update the database schema at every start before any other database access, and MUST NOT delete stored data in doing so. (DAT-3)

#### Scenario: Second start
- **WHEN** the backend starts on a database that already has the schema and data
- **THEN** the start succeeds and all data is still there

### Requirement: Bound parameters
Every database query that carries a value SHALL pass it as a bound parameter. (SEC-2)

#### Scenario: Hostile text
- **WHEN** a stored or queried value contains quotes or SQL
- **THEN** it is stored and compared as plain data

### Requirement: Machine data only
The database SHALL hold only data about the machines. It MUST NOT hold user names, IP addresses, client identifiers or other personal data. (CON-5)

#### Scenario: Stored columns
- **WHEN** the snapshot table is inspected
- **THEN** it has only the ID, machine name, state, timestamp and attributes

### Requirement: Database settings from configuration
The database URL, user name and password SHALL come from configuration, each overridable by an environment variable. By default the database is an embedded file database under `./data`, user `sa` with an empty password. (SEC-3)

#### Scenario: Default location
- **WHEN** the backend starts without database settings
- **THEN** it keeps its data in files under `data/` in its working directory
