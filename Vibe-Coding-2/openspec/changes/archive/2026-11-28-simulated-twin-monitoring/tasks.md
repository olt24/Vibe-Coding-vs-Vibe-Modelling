# Tasks

## 1. Backend

- [x] 1.1 Add the simulated machines to `RunStatus`; verify with tests for the start of a run, held packages against generated and completed ones, overload of a heated machine, an overheated machine, no values before the first run, and the JSON of `GET /api/simulation`
- [x] 1.2 Add the simulated activity history, `runId` in the entries, resending when the shown twins change, and `run` first in the outbox; verify with socket tests for the order on connect, activity of a run despite live changes, the resend at start and end, an empty history in the next run and the live history afterwards, with `gradle :test` passing

## 2. Frontend

- [x] 2.1 Take over the machines of the run and the source of the activity in the models and `LiveConnectionService`; verify with Karma tests of the connection service
- [x] 2.2 Let the card take what is shown, and switch the monitoring view between live and simulated twins with its label, summaries and matching samples; verify with Karma tests for both directions, non-matching samples, a lost connection and cards that stay the same elements
- [x] 2.3 Draw packages and the legend in the schematic; verify with Karma tests for marker and legend of each colour, moving and completed packages, an empty line, six-digit IDs inside the node and nothing drawn for live twins
- [x] 2.4 Show the run part and the live values in the details dialog; verify with Karma tests for the five values, the live heading, live changes during a run and the change when a run ends

## 3. Whole system

- [x] 3.1 Add a browser test that starts a run while processing live messages and checks label, a drawn package with its legend entry, overload and counter in the dialog, that no marker covers a node's texts, and the live values after stopping; verify with `gradle :testApp`
- [x] 3.2 Update `README.md` (monitoring view and messages); verify the text against the running application
- [x] 3.3 Run `gradle clean build`, then check `gradle bootRun` by hand (headless browser) with the replay or live messages and a run with s = 20: packages move along the schematic; verify by recording their places over time, with no page errors, and look at screenshots

## Workflow follow-up

- Verify the change, then archive it with the specs synced, and check `gradle build` and `gradle bootRun` once more.
