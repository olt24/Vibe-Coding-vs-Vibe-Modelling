## Context

The simulation overview lists runs (`simulation-overview`). Runs, their slots, results and logs are domain data that the backend updates while they execute; the stored log of a slot already has at most 400 lines and is written once a second (`simulation-runs`). `stopSimulation` and `restartSimulation` exist.

A slot stores its slot machine name, which is the same for both grippers, and a configuration with its process name. The database keeps no order column for the slots of a run.

## Goals / Non-Goals

**Goals:** the details view with summary, slots, logs, stop and restart.

**Non-Goals:** results beyond processed workpieces (comparison, step 14), export (step 13), any backend or model change.

## Decisions

### A dialog opened from the list
Each row gets a "Details" button; the page keeps the identifier of the selected run and shows `gui.simulation.RunDetails` in a `GemDialog`, as the machine details are shown. The dialog content scrolls.

### One component per slot
`RunDetails` iterates over the slots and shows each in `gui.simulation.SlotDetails`, which owns the "log shown" flag. The flag is therefore per slot and starts false. Angular keeps the component while the slot object stays the same, so a shown log stays shown during updates; this is checked in the browser.

### Slot key and order from the process name
`gui.logic.RunDetailsFormat` maps the process name of a slot's configuration to the slot key (SRS Table 1.2) and sorts the slots in line order by it, so the view depends neither on the shared gripper name nor on the order of the association. A test compares keys and process names with the backend's `SlotType`.

### Summary and stop reason
The summary is built from state, duration and failure reason. A failed run counts as stopped when its reason is "Stopped by user"; the UI constant is tested against a stopped run.

### Processed workpieces
They come from the slot's result, 0 without one; the total is red plus blue of the slot's configuration. The method that reads them passes the result to a component method, so that changes of the result re-evaluate the text.

### Logs
The log is one text shown by one `GemText`, which keeps line breaks. The helper cuts it to 400 lines as a guard, keeping the newest 399 behind a "skipped" line that also counts lines already summarised. The backend never exceeds the limit.

### Stop and restart
Stop sends `StopSimulation`; the dialog stays open and follows the run. Restart sends `RestartSimulation` and closes the dialog, so that the new run at the top of the list is seen. `RunDetails` asks to be closed through an event that the page handles; a two-way parameter set by the component's own code does not reach the page (seen in the browser).

## Risks / Trade-offs

- [Logs of six slots re-rendered while a fast run publishes] → one text node per slot, collapsed by default; responsiveness is measured in the browser.
- [MontiGem view reactivity or component reuse differs in the browser from SimulatedGUI tests] → AC-5 to AC-10 and the verbose run are checked in the running UI.
