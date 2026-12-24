# Spec Delta

## Purpose

Defines the basic behaviour of the FT-DT HTTP API under `/api`: status reporting, unknown paths and anonymous access.

## ADDED Requirements

### Requirement: Status endpoint
The backend SHALL answer `GET /api/status` with status 200 and a JSON object whose field `status` is `UP`.

#### Scenario: Backend is running
- **WHEN** a client sends `GET /api/status`
- **THEN** the response status is 200 and the body is `{"status":"UP"}`

### Requirement: Unknown API paths
A request for an unknown path under `/api`, with the method GET, HEAD, POST, PUT, PATCH, DELETE or OPTIONS, SHALL get status 404, with a JSON body `{"message": "..."}` except for HEAD. No request under `/api` SHALL get the UI page. (The server refuses TRACE on every path.)

#### Scenario: Unknown path
- **WHEN** a client sends `GET /api/does-not-exist`
- **THEN** the response status is 404, the body is JSON with a non-empty `message`, and it is not the UI page

#### Scenario: API root
- **WHEN** a client sends `GET /api`
- **THEN** the response status is 404 with a JSON `message`

#### Scenario: Unknown nested path with another method
- **WHEN** a client sends `POST /api/a/b/c`
- **THEN** the response status is 404 with a JSON `message`

#### Scenario: Options request on an unknown path
- **WHEN** a client sends `OPTIONS /api/does-not-exist`
- **THEN** the response status is 404 with a JSON `message`

### Requirement: No login for the API
The API SHALL require no login, token or other credential.

#### Scenario: Anonymous request
- **WHEN** a client without credentials sends `GET /api/status`
- **THEN** the response status is 200 with no authentication challenge
