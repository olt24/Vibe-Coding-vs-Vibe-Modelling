# Tasks

## 1. Backend

- [x] 1.1 Add the simulated machines to `RunStatus`. Verify: JUnit tests that the status and `GET /api/simulation` list the six machines in process order with all values, that overload follows the heat level, that a held package has ID and colour, and that no run gives null pass
- [x] 1.2 Keep the simulated activity in `LiveBroadcaster`, send it during a run and send the activity at a run's start and end. Verify: JUnit tests with fake clients for the samples and `runId`, clearing at a new run, the live history going on and the messages at start and end pass, with the existing push tests
- [x] 1.3 Extend the real-WebSocket test: `run` carries the machines and `activity` carries the run ID during a run and none after it. Verify: it passes

## 2. Monitoring view

- [x] 2.1 Add the new types, `simulatedActivity$` and the function that decides what is shown. Verify: Karma tests for both activities, live and simulated results, samples of another run, summaries and held packages pass
- [x] 2.2 Show the shown twins in the view and cards, with the label of which they are. Verify: Karma tests for the switch to simulated and back, live changes during a run, a lost connection and cards updated in place pass
- [x] 2.3 Draw the packages in the schematic and add the legend. Verify: Karma tests for place, colour, a move, a completion, a legend matching the drawing, no package and no legend without a run pass
- [x] 2.4 Show the simulated values and the live-values heading in the details. Verify: Karma tests for overload 35 % at heat level 7, the counter, the held package, live changes, the return and the unchanged dialog without a run pass, and `gradle testFrontend buildFrontend` has no new warnings

## 3. Browser test and documentation

- [x] 3.1 Add the browser test of "Done when". Verify: `gradle testApp` passes
- [x] 3.2 Describe the simulated twins and the new message fields in `README.md`. Verify: the text matches the running UI

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp`, then with `gradle bootRun` check by hand a run with s = 20: packages move along the schematic, legend and drawing agree, and the view returns to live twins after stopping; review screenshots including a narrow window. Verify: both builds pass, the observations hold, and no page errors occur

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
