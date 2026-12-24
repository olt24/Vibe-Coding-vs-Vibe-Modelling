# event-logging Specification

## Purpose

Makes the backend's log tell what happened to runs and to the broker connection, without putting secrets or personal data into it.

## Requirements

### Requirement: Runs are logged
The backend SHALL log, at INFO or WARN, each start of a run with its ID and all its parameters, and each end exactly once with its ID, the reason (reached T, stopped, or shutdown) and its real and simulated duration (MAI-1). A run that has reached T when it is ended counts as reached T. The end SHALL be logged also while it cannot be stored.

#### Scenario: Reaches its duration
- **WHEN** a run reaches T
- **THEN** the log holds its start with its parameters and one end that says it reached T, with both durations

#### Scenario: Stopped or shut down
- **WHEN** a run is stopped, or ends because the backend stops
- **THEN** its end line says which of the two, with the simulated time reached

#### Scenario: End not stored at once
- **WHEN** the end of a run cannot be stored for a while
- **THEN** its end is still logged once, and the log says when it is stored after all

### Requirement: Overheating is logged
The backend SHALL log, at INFO or WARN, each overheating event of a run with the run's ID, the machine and the simulated time of the event.

#### Scenario: AC-4
- **WHEN** a run with the parameters of AC-4 reaches T
- **THEN** the log holds a line for each of its 2 overheating events, with the machine and the simulated time

### Requirement: Broker connection changes are logged
The backend SHALL log, at INFO or WARN, that it connected to the broker, that it lost the connection and that it connected again. When it cannot connect, it SHALL log that once for each outage, not for each attempt.

#### Scenario: Broker restarted
- **WHEN** the broker is restarted while the backend is connected
- **THEN** the log says that the connection was lost, and then that it was made again

#### Scenario: Broker absent
- **WHEN** no broker answers over several attempts
- **THEN** the log says so once

### Requirement: No secrets or personal data in the log
The backend's log SHALL hold no credentials, whether configured or inside the broker URL. What FT-DT logs itself, and all that is logged by a start that succeeds, SHALL hold no personal data, such as the name or home directory of the operating-system user. A library's report of a failure may name a file, and with it that directory.

#### Scenario: Credentials
- **WHEN** the broker address holds credentials, or a user name and password are configured
- **THEN** no line of the log holds them

#### Scenario: Start by a user
- **WHEN** the backend starts successfully on a user's own computer
- **THEN** no line of the log names the user or their home directory
