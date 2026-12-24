# Proposal

## Why

Verifying `PLAN.md` steps 01 to 04 left defects and gaps open: a failed start can look like success, one kind of bad configuration produces an unhelpful error, a database console is switched on unasked, and two claims about how the project is built and runs were not met or not checked.

## What Changes

- A backend that fails to start ends with a non-zero exit status, also under `gradle bootRun`.
- Over-long machine IDs and topics are reported as configuration errors.
- The H2 web console that devtools enables is switched off.
- The seven view components, first written through a shell loop, are written out file by file, so no source file comes from a generating step.
- The full build including Playwright is run on Linux, and `README.md` states what a Linux machine needs for it.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `backend-platform`: adds how a failed start is reported and that no database console is offered.
- `machine-registry`: invalid configuration also covers names too long to store.

## Impact

- Backend: application class, `application.properties`, configuration loader and tests.
- Frontend: the seven view component files; no visible change.
- Documentation: `README.md`.
