# system-status Specification

## Purpose

Lets operators and tools check over HTTP whether the FT-DT backend is up and serving requests.

## Requirements

### Requirement: Status endpoint
The backend SHALL answer `GET /api/status` with status 200 and a JSON object whose `status` is `UP`, whether or not the MQTT broker is reachable.

#### Scenario: Backend is up
- **WHEN** a client sends `GET /api/status` to a running backend
- **THEN** the response is 200 with a JSON object whose `status` is `UP`

### Requirement: MQTT ingestion status
The status object SHALL have a field `mqtt` with `connected` (boolean: connected to the broker with the subscription accepted) and the numbers `received`, `applied` and `ignored`: the messages the processor got since the backend started, each counted as applied or ignored.

#### Scenario: Before any broker connection
- **WHEN** a client requests the status of a backend that has not reached a broker
- **THEN** the body is `{"status":"UP","mqtt":{"connected":false,"received":0,"applied":0,"ignored":0}}`

#### Scenario: Receiving
- **WHEN** the backend is subscribed and has received one valid and one invalid message
- **THEN** `mqtt` shows `connected` true, `received` 2, `applied` 1 and `ignored` 1
