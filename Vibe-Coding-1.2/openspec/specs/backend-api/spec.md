# backend-api Specification

## Purpose

Defines the basic behaviour of the FT-DT HTTP API under `/api`: status reporting, unknown paths and anonymous access.

## Requirements

### Requirement: Status endpoint
The backend SHALL answer `GET /api/status` with status 200 and a JSON object with the field `status`, always `UP`, and the object `mqtt` with `connected` (whether the broker connection is up) and the numbers `received`, `applied` and `ignored` of messages since the start.

#### Scenario: Backend is running
- **WHEN** a client sends `GET /api/status` to a backend with no broker connection and no messages
- **THEN** the response status is 200 and the body is `{"status":"UP","mqtt":{"connected":false,"received":0,"applied":0,"ignored":0}}`

#### Scenario: Receiving messages
- **WHEN** the backend is connected and has received one applied and one ignored message
- **THEN** `status` is `UP` and `mqtt` shows `connected` true, `received` 2, `applied` 1 and `ignored` 1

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

### Requirement: No changes from other sites
A request under `/api` with a method that can change something (POST, PUT, PATCH or DELETE) whose `Origin` header names another origin than FT-DT's own SHALL be refused with 403 and `{"message": "..."}`, without effect. Requests without an `Origin` header, as from command-line tools, are not affected.

#### Scenario: Another site's page
- **WHEN** a browser page of another origin posts a request to start or stop a run
- **THEN** the answer is 403 with a message, and no run starts or stops

#### Scenario: Own page and tools
- **WHEN** a page served by FT-DT, or a client that sends no `Origin`, posts such a request
- **THEN** it is handled normally
