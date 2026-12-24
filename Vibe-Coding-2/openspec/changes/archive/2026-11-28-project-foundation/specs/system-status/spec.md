# Spec Delta

## Purpose

Lets operators and tools check over HTTP whether the FT-DT backend is up and serving requests.

## ADDED Requirements

### Requirement: Status endpoint
The backend SHALL answer `GET /api/status` with status 200 and a JSON object whose `status` is `UP`.

#### Scenario: Backend is up
- **WHEN** a client sends `GET /api/status` to a running backend
- **THEN** the response is 200 with the JSON body `{"status":"UP"}`
