# event-logging Specification

## Purpose

Defines what FT-DT logs about simulation runs and the broker connection (SRS MAI-1), and what its log never holds.

## Requirements

### Requirement: Run start
Each run that starts SHALL be logged at INFO or WARN with its ID and all its parameters: T as days, hours and minutes, s, g and the m of each machine.

#### Scenario: Start
- **WHEN** a run starts
- **THEN** one line names its ID and its parameters

#### Scenario: Refused start
- **WHEN** a start is refused
- **THEN** no run start is logged

### Requirement: Run end
Each run that started and reached an end SHALL be logged once at INFO or WARN with its ID, the reason (reached T, stopped or shutdown), and its real and simulated duration. A run whose simulated time reached T SHALL count as reached T, however it was ended. A run whose results could not be stored SHALL be logged too, saying so.

#### Scenario: Reaching T
- **WHEN** a run's simulated time reaches T
- **THEN** one line says so, with both durations

#### Scenario: Stopped
- **WHEN** a run is stopped before T
- **THEN** one line gives the reason stopped and the simulated time reached

#### Scenario: Shutdown
- **WHEN** FT-DT shuts down during a run
- **THEN** one line gives the reason shutdown

#### Scenario: Not stored
- **WHEN** the results cannot be stored
- **THEN** the end is still logged, saying that they were not stored

### Requirement: Overheating
Each overheating event SHALL be logged at INFO or WARN with the run's ID, the machine and the simulated time at which it happened.

#### Scenario: Acceptance case AC-4
- **WHEN** a run with the parameters of AC-4 ends at T
- **THEN** a line for each of its overheating events names the run, VacuumGripper01 and the simulated time

### Requirement: Broker connection changes
FT-DT SHALL log at INFO or WARN when it connects to the broker, when it loses the connection, when it reconnects, and when it cannot make the first connection. Each change SHALL be logged once: failed retries of one outage SHALL add no further line, and a connection that was never made SHALL not be reported as lost.

#### Scenario: Broker restarts
- **WHEN** a connected broker stops and comes back
- **THEN** one line says that the connection was lost and one that it was made again

#### Scenario: Broker not there at the start
- **WHEN** the broker cannot be reached for several attempts and then can
- **THEN** one line says that it cannot be reached, and one that FT-DT connected

#### Scenario: Login refused
- **WHEN** the broker refuses the login again and again
- **THEN** one line says that it cannot be reached, and none that a connection was lost

#### Scenario: A second outage
- **WHEN** the connection is lost again after it came back
- **THEN** it is logged again

### Requirement: Nothing secret or personal
The log SHALL hold no password or user name of the broker or the database, also none inside a broker address, and no personal data, such as the operating system account, the computer's name or folders of a user.

#### Scenario: Credentials in the address
- **WHEN** the broker address carries a user name and password and the connection fails, succeeds or is lost
- **THEN** no line holds either

#### Scenario: Start and stop
- **WHEN** FT-DT starts and stops
- **THEN** no line names the account, the computer or the folder it runs in

#### Scenario: Failed start
- **WHEN** FT-DT cannot start, for instance because its database is in use, and writes the error with its trace
- **THEN** what went wrong can be read, and the home folder of the account is written as `~`
