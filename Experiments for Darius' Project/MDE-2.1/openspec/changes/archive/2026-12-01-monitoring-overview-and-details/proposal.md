# Proposal

## Why

The backend now follows the production line, but no view shows a machine: the monitoring overview is an empty page with a heading. This step makes the monitored machines visible and shows their changes as they happen, and it creates the machine details view that the dashboard (step 07) and the machine flow (step 08) reuse.

## What Changes

- The monitoring overview lists the six machines in line order, each with display name and state, switchable between a grid of cards and a list of rows.
- Selecting a machine opens its details in a dialog.
- A reusable machine details view shows all values of a machine in readable form: yes or no, the belt direction, one value per gripper axis, and values with their units.
- Each of the seven machine states gets its own colour, readable in light and dark mode.
- Open views, including the open dialog, update by themselves within 1 s of the message's arrival, without reload or polling.
- Document what the overview shows.

## Capabilities

### New Capabilities

- `monitoring-views`: How the UI shows the monitored machines: the overview and its two layouts, the machine details and their readable form, state colours, and that open views stay current.

### Modified Capabilities

None. `app-shell` still holds: the overview keeps its heading and navigation.

## Impact

- `frontend/`: first hand-written frontend code (plain JSweet-safe Java), two new reusable GUI components, the monitoring overview page, styles and state colour properties in the global stylesheet.
- No model or backend changes.
- The browser now loads and subscribes to all monitored machines, so the backend sends every change to each open overview; the processing delay is measured with browsers open.
- Requirements covered: MON-2, MON-3, GEN-2, PER-2.
