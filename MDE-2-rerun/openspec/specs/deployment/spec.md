# deployment Specification

## Purpose

Starts the whole of FT-DT, with its broker, database and replay source, on one host and lets an operator configure it.

## Requirements

### Requirement: One command
`docker compose up --build` SHALL build and start broker, database, backend, web frontend and replay source on a clean checkout, without any further file or step, on Linux, macOS and Windows.

#### Scenario: Clean checkout
- **WHEN** an operator runs the command on a checkout without a `.env` file
- **THEN** the five services start and the application is reachable at `http://localhost` showing live twins that change

#### Scenario: No schema errors
- **WHEN** the backend has started on the database service
- **THEN** its log reports no relation that already exists or does not exist

### Requirement: Replay in the deployment
Whether the replay source runs SHALL be decided in the deployment configuration. Running, it publishes the recorded file repeatedly.

#### Scenario: One pass
- **WHEN** the replay has published the file once and no run is active
- **THEN** the live twins have the values of SRS Table 7.1

#### Scenario: Replay disabled
- **WHEN** the system is started with `REPLAY_ENABLED=false`
- **THEN** the replay source ends successfully and no live twin changes through it

### Requirement: Data survives restarts
Twins, snapshots and runs SHALL be kept in the database service across stopping and starting the system, until the operator removes them.

#### Scenario: Restart
- **WHEN** the system is taken down and brought up again
- **THEN** the stored twins, snapshots and runs are still there

### Requirement: Configuration without credentials in the source
Database, web address and ports, broker and replay SHALL be configurable through the environment; every setting is listed in `.env.example`. No password SHALL be part of the source: without one given, the database gets a random one when it is first created.

#### Scenario: No password given
- **WHEN** the system is first started without a database password
- **THEN** it runs with a generated password that is kept with the data

#### Scenario: Time zone
- **WHEN** `FTDT_TIME_ZONE` names the zone of the users
- **THEN** new timestamps and run names show the users' local time

#### Scenario: Reached under another name
- **WHEN** no web address is configured and the application is opened under the host's name or address
- **THEN** it works as under `localhost`
