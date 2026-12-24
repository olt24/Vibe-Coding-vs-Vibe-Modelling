# Proposal

## Why

Maintenance of the line cannot be planned in DTPS: there are no schedules, and the scheduling overview is an empty page.

## What Changes

- Schedules become part of the domain model and are created only through a scheduling service.
- The scheduling overview gets a form for a new schedule, a month calendar with every occurrence and an export of all schedules as CSV.
- The download button learns its label, so that it can offer more than the run configuration.

## Capabilities

### New Capabilities
- `schedule-creation`: what a schedule needs, what a new one is like and how the form behaves.
- `schedule-calendar`: which occurrences a month shows and how they look.
- `schedule-export`: the content of `schedules.csv`.

### Modified Capabilities

## Impact

- `models/Dtps.umlp` (new class, enums and service; backend restart), a backend command and its rules, frontend GUI, logic and tests, `styles.scss`, README.
