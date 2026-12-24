# event-logging Specification

## Purpose

Defines what the backend writes to its log about simulation runs and the broker connection, and what it never writes.

## Requirements

### Requirement: Run start logged
For each run start the backend SHALL log, with SLF4J at INFO or WARN, a line with the run's ID and its parameters. (MAI-1)

#### Scenario: Start
- **WHEN** a run starts
- **THEN** one line names its ID, the parts of its duration, s, g and the six multipliers

### Requirement: Run end logged
For each run end the backend SHALL log, with SLF4J at INFO or WARN, one line with the run's ID, the reason, which is reached T, stopped or shutdown, and the real and the simulated duration. A run that reached T before the backend acted on a stop or its shutdown ended because it reached T. (MAI-1)

#### Scenario: Reached T
- **WHEN** a run reaches its duration
- **THEN** one line gives this reason and both durations

#### Scenario: Stopped
- **WHEN** a user stops a run
- **THEN** one line gives the reason stopped

#### Scenario: Shutdown
- **WHEN** the backend shuts down orderly during a run
- **THEN** one line gives the reason shutdown

#### Scenario: Cannot be stored
- **WHEN** a run ends but cannot be stored at once
- **THEN** its end is logged then, and not again when it is stored later

### Requirement: Overheating logged
For each overheating event of a run the backend SHALL log, with SLF4J at INFO or WARN, a line with the run ID, the machine and the simulated time of the event. (MAI-1)

#### Scenario: AC-4
- **WHEN** a run with the parameters of AC-4 ends
- **THEN** the log has a line for each of its overheating events, naming the machine and the simulated time

### Requirement: Broker connection changes logged
The backend SHALL log, with SLF4J at INFO or WARN, each change of the broker connection: connected, connection lost and reconnected. A failure of the first connect MUST be logged once per outage, not once for each retry. (MAI-1)

#### Scenario: Broker unreachable at start
- **WHEN** the broker cannot be reached at the start, over several retries
- **THEN** the failure is logged once

#### Scenario: Lost and back
- **WHEN** the broker goes away and comes back
- **THEN** the log says that the connection was lost, and then that it was reconnected

### Requirement: No secrets in the log
The backend MUST NOT write credentials or personal data to its log or its error messages. This includes a user name or password written into a broker or database address: where such an address is shown, these parts are hidden. (MAI-1, SEC-3)

#### Scenario: Credentials in the broker address
- **WHEN** the broker address holds a user name and password, and the connection fails, succeeds, is lost and returns
- **THEN** neither of them is anywhere in the log

#### Scenario: Configured credentials
- **WHEN** a user name and password are configured for the broker
- **THEN** neither of them is anywhere in the log

#### Scenario: Unusable address
- **WHEN** the backend cannot start because an address with credentials is unusable
- **THEN** what it prints does not hold them
