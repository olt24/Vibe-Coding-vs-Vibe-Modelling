# Spec Delta

## MODIFIED Requirements

### Requirement: Status endpoint
The backend SHALL answer `GET /api/status` with status 200 and a JSON object with the field `status`, always `UP`, and the object `mqtt` with `connected` (whether the broker connection is up) and the numbers `received`, `applied` and `ignored` of messages since the start.

#### Scenario: Backend is running
- **WHEN** a client sends `GET /api/status` to a backend with no broker connection and no messages
- **THEN** the response status is 200 and the body is `{"status":"UP","mqtt":{"connected":false,"received":0,"applied":0,"ignored":0}}`

#### Scenario: Receiving messages
- **WHEN** the backend is connected and has received one applied and one ignored message
- **THEN** `status` is `UP` and `mqtt` shows `connected` true, `received` 2, `applied` 1 and `ignored` 1
