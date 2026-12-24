# Proposal

## Why

Two usability defects remain. On a sub-view the navigation bar marks two entries as current (for example Scheduling and Time Planning). And a date typed into a start-date field is read as month/day/year, so `05.03.2027` silently becomes 3 May: a schedule can be saved on the wrong day.

## What Changes

- Only the navigation entry of the current view is marked.
- Start dates are shown and typed as `yyyy-MM-dd`, as the rest of the application writes dates; other typed forms are refused with a message instead of being guessed. The calendar popup is unchanged.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `ui-navigation`: which entry is marked as current.
- `schedule-calendar`: how start dates are typed and shown.

## Impact

- Frontend only: navigation component, a date adapter replacing the native one, the two schedule forms and their tests.
