# Proposal

## Why

During a run a user cannot follow individual packages or see how the line performs: the monitoring view shows only the packages in the line right now. SRS SIM-8 asks for a package tracking view. This is step 14 of PLAN.md.

The user also allowed fixing defects found in earlier steps; three are small and worth fixing now.

## What Changes

- The `/tracking` view replaces its placeholder. While a run is active it lists the last `MAX_PACKETS` = 100 created packages with ID, colour, current machine and progress along the package path, and shows packages per colour, average lead time and real throughput over all packages of the run. Without a run it says that tracking is available during one.
- New WebSocket message `tracking`: on connect and every 500 ms while a run is active.
- Fixes to earlier steps:
  - the simulation view, its specification and the README call m a machine **power** multiplier; SRS Table 3.2 calls it the machine **speed** multiplier (the data name `machinePowerMultipliers` stays)
  - on connect the `run` message is sent last, so during a run the monitoring view can briefly show live twins as the current view; it becomes the first message
  - at a window width of 1024 px the top bar grows to two rows when a run starts, which moves the page down

## Capabilities

### New Capabilities

- `package-tracking`: following the packages of the active run and how the line performs.

### Modified Capabilities

- `live-push`: the `tracking` message, and the order of the messages on connect.
- `web-ui-shell`: the placeholder example moves to a view that is still a placeholder; the run indicator keeps the top bar's height.
- `simulation-view`: names m correctly.

## Impact

- Backend: the engine keeps running totals per colour and for lead times and hands out the latest packages; the run service publishes the tracking figures; the live push sends them. No change to the model, the HTTP API or storage.
- Frontend: the tracking view, the live connection, the shell's layout and the wording of the simulation form.
- Tests and README.
