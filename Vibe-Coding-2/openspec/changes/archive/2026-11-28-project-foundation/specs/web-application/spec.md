# Spec Delta

## Purpose

Defines how users and clients reach FT-DT in a browser: one single-page application and its API on one origin, open to a trusted network without login.

## ADDED Requirements

### Requirement: App shell and start page
The UI SHALL show an app shell with the application name and navigation around the current view, and SHALL show a placeholder start page at `/`. Navigation SHALL change the view without a full page load.

#### Scenario: Open the start page
- **WHEN** a user opens `http://localhost:8080/`
- **THEN** the app shell with its navigation and the placeholder start page are shown

#### Scenario: Unknown UI route
- **WHEN** a user opens a UI path that no view handles
- **THEN** the app shell shows a "page not found" view with a link to the start page

### Requirement: Deep links load the application
The backend SHALL answer a GET request whose path is neither an API path nor a file path with the single-page application. A file path is one whose last segment contains a dot. A missing file SHALL return 404.

#### Scenario: Deep link
- **WHEN** a client sends `GET /runs/42`
- **THEN** the response is 200 with the application's HTML, and its assets load from the root of the origin

#### Scenario: Missing file
- **WHEN** a client sends `GET /missing.js`
- **THEN** the response is 404 and is not the application's HTML

### Requirement: API paths never return the UI
A request for an unknown path under `/api`, including `/api` itself, SHALL return 404 with a JSON body `{"message": "..."}`, whatever the request method or `Accept` header. It SHALL NOT return the single-page application.

#### Scenario: Unknown API path from a browser
- **WHEN** a client sends `GET /api/unknown` with `Accept: text/html`
- **THEN** the response is 404 with a JSON body that has a `message`

#### Scenario: Unknown API path with another method
- **WHEN** a client sends `POST /api/unknown`
- **THEN** the response is 404 with a JSON body that has a `message`

### Requirement: API errors are JSON messages
Error responses of the backend SHALL have the JSON body `{"message": "..."}` and SHALL NOT expose stack traces, exception class names or internal exception messages.

#### Scenario: Wrong method on a known path
- **WHEN** a client sends `POST /api/status`
- **THEN** the response is 405 with a JSON body that contains only a `message`

### Requirement: No login
FT-DT SHALL need no login (SEC-1). It SHALL have no login page, user model or authentication, and no request SHALL need credentials.

#### Scenario: Anonymous access
- **WHEN** a client without credentials requests `/` or `/api/status`
- **THEN** the response is 200, with no redirect to a login page and no authentication challenge
