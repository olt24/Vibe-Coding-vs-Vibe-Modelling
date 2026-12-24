# Tasks

## 1. Backend

- [x] 1.1 Publish the simulated machines with the status from `RunService`. Verify: service tests for the start of a run, an overheating (state, heat level, overload, counter), a completed package and no run.
- [x] 1.2 Send them in the `run` message. Verify: socket test: the status fields equal `GET /api/simulation` also in the form of its numbers, `machines` has the six with all fields, is null without a run, and the API has no such field.
- [x] 1.3 Record simulated activity and send it in `activity`. Verify: push tests for samples of the simulated machines, the limit of 60, a new run starting empty, null without a run and unchanged live samples.

## 2. Frontend: data

- [x] 2.1 Take the simulated machines in the run model and deliver simulated activity from the live connection. Verify: Karma tests, including unreadable machines and activity, and unchanged live samples keeping their arrays.

## 3. Frontend: monitoring view

- [x] 3.1 Let a card show a simulated twin. Verify: Karma tests for the state name and held package, with and without one.
- [x] 3.2 Draw packages and the legend in the schematic. Verify: Karma tests for position, colour, outline, ID, legend, moving, an empty line and nothing for live twins.
- [x] 3.3 Switch the view between live and simulated twins, with the label and the matching activity samples. Verify: Karma tests for the switch both ways, live messages during a run, samples of another run, a lost connection and the same cards throughout.
- [x] 3.4 Show the run's figures in the machine details. Verify: Karma tests for overload and counter, the live section, and the run starting and ending while open.

## 4. Integration

- [x] 4.1 Add the browser test of PLAN.md's "Done when". Verify: `gradle testApp` passes, with live messages processed before and during the run.
- [x] 4.2 Update the README for the view and the two messages. Verify: each statement matches the application.
- [x] 4.3 Verify the whole. Verify: `gradle clean build` passes; in the app started with `gradle bootRun`, screenshots of a run with s = 20 taken at intervals show packages moving along the schematic, wide and narrow.

## 5. Verification fixes

- [x] 5.1 Keep the legend beside the schematic from a window width of 1024 px. Verify: a browser test at 1920, 1280, 1024 and 360 px, which fails without the change at 1024 px.

## Workflow follow-up

- Run the verification, fix what it finds, then sync the delta specs and archive the change.
