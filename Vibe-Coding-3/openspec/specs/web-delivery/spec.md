# web-delivery Specification

## Purpose

Defines how the backend delivers the FT-DT user interface and request API from one origin, without login.

## Requirements

### Requirement: No login
FT-DT SHALL require no login, account or credential for the UI or the API. It MUST NOT define a user model. It is meant for a trusted network. (SEC-1)

#### Scenario: Anonymous access
- **WHEN** a client with no credentials requests `/` or `/api/status`
- **THEN** the response is 200, with no redirect to a login page and no authentication challenge

### Requirement: UI served by the backend
The backend SHALL serve the UI at `/`. The UI MUST show an application shell with navigation and, at `/`, the monitoring view. The UI MUST load its scripts, styles and fonts from the backend only.

#### Scenario: Open the start page
- **WHEN** a browser opens `http://localhost:8080/`
- **THEN** it shows the application shell with navigation and the monitoring view

### Requirement: Deep links
A GET request for a path that is outside `/api` and whose last segment contains no dot SHALL return the application page, unless the backend serves something else at that path.

#### Scenario: Open a deep link
- **WHEN** a browser opens a UI path such as `/runs/42` directly
- **THEN** the application shell is shown and the address is kept

#### Scenario: Missing file
- **WHEN** a client requests a file that does not exist, such as `/missing.js`
- **THEN** the response is 404 and not the application page

#### Scenario: Not a GET request
- **WHEN** a client sends a POST to a UI path
- **THEN** the application page is not returned and the response is an error

### Requirement: Status endpoint
`GET /api/status` SHALL return 200 with the JSON body `{"status":"UP","mqtt":{"connected":...,"received":...,"applied":...,"ignored":...}}`. `connected` says whether FT-DT is connected to the broker now; the three numbers count the messages processed since start. `status` is `UP` whether or not the broker is connected.

#### Scenario: Status request
- **WHEN** a client sends `GET /api/status` before any message and without a broker
- **THEN** the response is 200 with `status` `UP`, `mqtt.connected` false and the three counts 0

#### Scenario: Connection and counts
- **WHEN** FT-DT is connected and has processed messages
- **THEN** `mqtt.connected` is true and the counts show the messages received, applied and ignored

#### Scenario: Connection lost
- **WHEN** the broker connection is lost
- **THEN** `mqtt.connected` is false until FT-DT has reconnected

### Requirement: API errors
Requests under `/api` SHALL never return the application page. Error responses MUST be JSON of the form `{"message": "..."}` and MUST NOT expose stack traces or exception details.

#### Scenario: Unknown API path
- **WHEN** a client sends a GET to `/api`, `/api/unknown` or `/api/a/b`, even with an `Accept: text/html` header
- **THEN** the response is 404 with a JSON body that has a `message` text

#### Scenario: Unsupported method
- **WHEN** a client sends a POST to `/api/status`
- **THEN** the response is 405 with a JSON body that has a `message` text
